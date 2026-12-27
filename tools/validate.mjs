#!/usr/bin/env node
/**
 * 《64人格稀有度圖鑑》資料契約驗證腳本
 * 驗證 types.js / questions.js / guess.js 是否符合 SPEC.md 規範。
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const CODE_REGEX = /^[EI][SN][TF][JP]-[AO]-[HC]$/;
const EXPECTED_TIERS = [1, 3, 6, 8, 10, 12, 12, 12];
const AXES = {
  EI: ["E", "I"],
  SN: ["S", "N"],
  TF: ["T", "F"],
  JP: ["J", "P"],
  AO: ["A", "O"],
  HC: ["H", "C"]
};

function generateAll64Codes() {
  const codes = new Set();
  for (const e of ["E", "I"]) {
    for (const s of ["S", "N"]) {
      for (const t of ["T", "F"]) {
        for (const j of ["J", "P"]) {
          for (const a of ["A", "O"]) {
            for (const h of ["H", "C"]) {
              codes.add(`${e}${s}${t}${j}-${a}-${h}`);
            }
          }
        }
      }
    }
  }
  return codes;
}

function loadWindowFile(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    return { exists: false, window: null, error: null };
  }
  try {
    const src = fs.readFileSync(fullPath, "utf8");
    const sandbox = { window: {} };
    sandbox.globalThis = sandbox;
    vm.runInNewContext(src, sandbox, { filename: relPath });
    return { exists: true, window: sandbox.window, error: null };
  } catch (err) {
    return { exists: true, window: null, error: err };
  }
}

function isNonEmptyString(val) {
  return typeof val === "string" && val.trim().length > 0;
}

const all64Codes = generateAll64Codes();
const errors = [];
const notices = [];
let validTypeCodes = null;

// ============================================================================
// 1. Validate types.js (allow SKIP if not yet present)
// ============================================================================
const typesRes = loadWindowFile("types.js");
if (!typesRes.exists) {
  notices.push("[SKIP] types.js 尚未存在，跳過 64 型完整驗證與 guess 對照檢查");
} else if (typesRes.error) {
  errors.push(`[types.js] 載入失敗：${typesRes.error.message}`);
} else {
  const types = typesRes.window.TYPE64_TYPES;
  const typeErrors = [];

  if (!Array.isArray(types)) {
    typeErrors.push("window.TYPE64_TYPES 必須為陣列");
  } else {
    if (types.length !== 64) {
      typeErrors.push(`總筆數應為 64，實際為 ${types.length}`);
    }

    const seenCodes = new Set();
    const tierCounts = new Array(8).fill(0);
    const requiredStringFields = ["code", "name", "tag", "quote", "power", "blind", "match"];

    types.forEach((item, idx) => {
      if (!item || typeof item !== "object") {
        typeErrors.push(`第 ${idx} 筆不是物件`);
        return;
      }

      for (const field of requiredStringFields) {
        if (!isNonEmptyString(item[field])) {
          typeErrors.push(`第 ${idx} 筆 (${item.code || "未知"}) 缺少或為空欄位：${field}`);
        }
      }

      if (typeof item.code === "string") {
        if (!CODE_REGEX.test(item.code)) {
          typeErrors.push(`第 ${idx} 筆 code 格式不合法：${item.code}`);
        }
        if (seenCodes.has(item.code)) {
          typeErrors.push(`重複的 code：${item.code}`);
        } else {
          seenCodes.add(item.code);
        }
      }

      if (!Number.isInteger(item.tier) || item.tier < 0 || item.tier > 7) {
        typeErrors.push(`第 ${idx} 筆 (${item.code || "未知"}) tier 必須為 0..7 整數，實際為 ${item.tier}`);
      } else {
        tierCounts[item.tier] += 1;
      }
    });

    // Check completeness of all 64 combinations
    const missingCodes = [...all64Codes].filter((c) => !seenCodes.has(c));
    if (missingCodes.length > 0) {
      typeErrors.push(`缺少 ${missingCodes.length} 種組合：${missingCodes.slice(0, 10).join(", ")}${missingCodes.length > 10 ? " ..." : ""}`);
    }

    // Check tier distribution
    const tierMatch = EXPECTED_TIERS.every((exp, t) => tierCounts[t] === exp);
    if (!tierMatch) {
      typeErrors.push(`tier 分布不符：預期 [${EXPECTED_TIERS.join(",")}], 實際 [${tierCounts.join(",")}]`);
    }

    // Check match references exist
    types.forEach((item, idx) => {
      if (item && typeof item.match === "string" && !seenCodes.has(item.match)) {
        typeErrors.push(`第 ${idx} 筆 (${item.code}) 的 match "${item.match}" 不存在於 TYPE64_TYPES`);
      }
    });

    validTypeCodes = seenCodes;
  }

  if (typeErrors.length > 0) {
    typeErrors.forEach((e) => errors.push(`[types.js] ${e}`));
  } else {
    notices.push(`[PASS] types.js：64 筆齊全、無重複、tier 分布 [${EXPECTED_TIERS.join(",")}]、欄位與 match 合法`);
  }
}

// ============================================================================
// 2. Validate questions.js
// ============================================================================
const qRes = loadWindowFile("questions.js");
if (!qRes.exists) {
  errors.push("[questions.js] 檔案不存在");
} else if (qRes.error) {
  errors.push(`[questions.js] 載入失敗：${qRes.error.message}`);
} else {
  const questions = qRes.window.TYPE64_QUESTIONS;
  const qErrors = [];

  if (!Array.isArray(questions)) {
    qErrors.push("window.TYPE64_QUESTIONS 必須為陣列");
  } else {
    if (questions.length !== 24) {
      qErrors.push(`題數應為 24，實際為 ${questions.length}`);
    }

    const axisCounts = Object.fromEntries(Object.keys(AXES).map((k) => [k, 0]));

    questions.forEach((q, idx) => {
      if (!q || typeof q !== "object") {
        qErrors.push(`第 ${idx + 1} 題不是物件`);
        return;
      }

      const allowedSides = AXES[q.axis];
      if (!allowedSides) {
        qErrors.push(`第 ${idx + 1} 題 axis 不合法：${q.axis}`);
      } else {
        axisCounts[q.axis] += 1;
      }

      if (!isNonEmptyString(q.scene)) {
        qErrors.push(`第 ${idx + 1} 題缺少 scene`);
      } else if (q.scene.length > 30) {
        qErrors.push(`第 ${idx + 1} 題 scene 超過 30 字 (${q.scene.length} 字)：${q.scene}`);
      }

      for (const optKey of ["a", "b"]) {
        const opt = q[optKey];
        if (!opt || typeof opt !== "object") {
          qErrors.push(`第 ${idx + 1} 題缺少選項 ${optKey}`);
          continue;
        }
        if (!isNonEmptyString(opt.text)) {
          qErrors.push(`第 ${idx + 1} 題選項 ${optKey} 缺少 text`);
        } else if (opt.text.length > 18) {
          qErrors.push(`第 ${idx + 1} 題選項 ${optKey}.text 超過 18 字 (${opt.text.length} 字)：${opt.text}`);
        }
        if (allowedSides && !allowedSides.includes(opt.side)) {
          qErrors.push(`第 ${idx + 1} 題選項 ${optKey}.side "${opt.side}" 不屬於軸 ${q.axis}`);
        }
      }

      if (q.a && q.b && q.a.side === q.b.side) {
        qErrors.push(`第 ${idx + 1} 題 a.side 與 b.side 不可相同 (${q.a.side})`);
      }
    });

    for (const [axis, count] of Object.entries(axisCounts)) {
      if (count !== 4) {
        qErrors.push(`軸 ${axis} 題數應為 4，實際為 ${count}`);
      }
    }
  }

  if (qErrors.length > 0) {
    qErrors.forEach((e) => errors.push(`[questions.js] ${e}`));
  } else {
    notices.push("[PASS] questions.js：24 題、六軸各 4 題、side 合法且相反、字數全達標");
  }
}

// ============================================================================
// 3. Validate guess.js
// ============================================================================
const gRes = loadWindowFile("guess.js");
if (!gRes.exists) {
  errors.push("[guess.js] 檔案不存在");
} else if (gRes.error) {
  errors.push(`[guess.js] 載入失敗：${gRes.error.message}`);
} else {
  const guesses = gRes.window.TYPE64_GUESS;
  const gErrors = [];
  const uniqueCodes = new Set();

  if (!Array.isArray(guesses)) {
    gErrors.push("window.TYPE64_GUESS 必須為陣列");
  } else {
    if (guesses.length < 40) {
      gErrors.push(`題庫應至少 40 條，實際為 ${guesses.length}`);
    }

    const seenClues = new Set();

    guesses.forEach((item, idx) => {
      if (!item || typeof item !== "object") {
        gErrors.push(`第 ${idx + 1} 條不是物件`);
        return;
      }

      if (!isNonEmptyString(item.code)) {
        gErrors.push(`第 ${idx + 1} 條缺少 code`);
      } else if (!CODE_REGEX.test(item.code)) {
        gErrors.push(`第 ${idx + 1} 條 code 格式不合法：${item.code}`);
      } else {
        uniqueCodes.add(item.code);
        if (validTypeCodes && !validTypeCodes.has(item.code)) {
          gErrors.push(`第 ${idx + 1} 條 code "${item.code}" 不存在於 TYPE64_TYPES`);
        }
      }

      if (!isNonEmptyString(item.clue)) {
        gErrors.push(`第 ${idx + 1} 條 (${item.code || "未知"}) 缺少 clue`);
      } else {
        if (item.clue.length > 24) {
          gErrors.push(`第 ${idx + 1} 條 (${item.code}) clue 超過 24 字 (${item.clue.length} 字)：${item.clue}`);
        }
        if (seenClues.has(item.clue)) {
          gErrors.push(`第 ${idx + 1} 條 clue 重複：${item.clue}`);
        } else {
          seenClues.add(item.clue);
        }
      }
    });

    if (uniqueCodes.size < 32) {
      gErrors.push(`應涵蓋至少 32 種不同 code，實際為 ${uniqueCodes.size}`);
    }
  }

  if (gErrors.length > 0) {
    gErrors.forEach((e) => errors.push(`[guess.js] ${e}`));
  } else {
    const crossNote = validTypeCodes ? "、全部存在於 types.js" : "（types.js 尚未存在，僅驗格式）";
    notices.push(`[PASS] guess.js：${guesses.length} 條、涵蓋 ${uniqueCodes.size} 種 code、格式與字數全達標${crossNote}`);
  }
}

// ============================================================================
// Summary
// ============================================================================
console.log("=== 《64人格稀有度圖鑑》資料驗證報告 ===");
for (const line of notices) {
  console.log(line);
}

if (errors.length > 0) {
  console.error("\n發現以下錯誤：");
  for (const err of errors) {
    console.error(`  ✗ ${err}`);
  }
  console.error("\nRESULT: FAIL");
  process.exit(1);
}

console.log("\nRESULT: PASS");
process.exit(0);
