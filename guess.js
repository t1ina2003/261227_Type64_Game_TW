// 《64人格稀有度圖鑑》猜人格挑戰題庫（48 條，涵蓋 42 種不同人格代碼）
window.TYPE64_GUESS = [
  // T0 傳說級
  { code: "INFJ-A-C", clue: "「別說了，我懂。」眼神柔和卻總留著一道界線" },
  { code: "INFJ-A-C", clue: "三秒看透你的痛點，給完藥方就安靜退回角落" },

  // T1 超稀有
  { code: "INTJ-A-H", clue: "嘴上毒舌嫌你笨，轉頭卻幫你把退路全鋪好" },
  { code: "INTJ-A-H", clue: "「照我這套走，出事我扛，先去吃飯別焦慮」" },
  { code: "ENTJ-O-H", clue: "簡報改到第八版還在想，順手幫全組訂好飲料" },
  { code: "ENTJ-O-H", clue: "帶隊衝第一超罩人，收工卻獨自復盤哪步太急" },
  { code: "ENTP-O-H", clue: "先抬槓再笑著拍你肩，回家卻怕剛剛講太重" },
  { code: "ENTP-O-H", clue: "「如果反過來想呢？」嘴砲完又急著補杯奶茶" },

  // T2 稀有款
  { code: "ENFJ-O-H", clue: "怕漏掉誰的情緒，聚餐結束還在腦內重播對話" },
  { code: "ENFJ-A-H", clue: "「交給我控場！」一進包廂三分鐘就全場笑翻" },
  { code: "ESTJ-O-H", clue: "訂位確認三次怕漏單，還記得誰不吃香菜蔥花" },
  { code: "INTP-O-H", clue: "半夜傳三條冷門腦洞給你，還補一句早點睡喔" },
  { code: "INTP-O-H", clue: "為了找最優解查了兩小時，順手幫你也做筆記" },
  { code: "INFJ-O-C", clue: "早已預見結局卻遲遲不說，只想安靜守著距離" },
  { code: "INTJ-A-C", clue: "「這方案浪費時間。」講完直接交出終極版" },

  // T3 低調少見
  { code: "ENTJ-A-C", clue: "「別聊心情，看KPI。」三步拍板全場照表操課" },
  { code: "INFJ-A-H", clue: "輕輕一句話就收服全場，讓每個人覺得被接住" },
  { code: "INTJ-O-C", clue: "把最壞劇本全推演一遍，表面冷靜內心早演完" },
  { code: "INTJ-O-C", clue: "「人類好吵。」滑掉十則未讀，只回重點兩字" },
  { code: "ENTP-A-H", clue: "「規則就是拿來改的！」拉你一起玩瘋新點子" },
  { code: "ISTP-A-H", clue: "平時神隱找不到人，你車拋錨十分鐘到場修好" },
  { code: "ISTJ-O-C", clue: "出門前檢查三次瓦斯門鎖，不愛寒暄只看結果" },
  { code: "INFJ-O-H", clue: "「你最近還好嗎？」連你沒說的委屈都惦記著" },
  { code: "INTJ-O-H", clue: "嘴上冷靜分析利弊，其實反覆確認沒傷到你心" },

  // T4 偶爾撞型
  { code: "INFP-O-H", clue: "看完超商廣告都能眼眶紅，傳長文怕你太孤單" },
  { code: "ISFP-A-H", clue: "說走就走去海邊看夕陽，順手幫你拍出人生照" },
  { code: "ENFP-A-H", clue: "「等等我跟你講超猛的事！」聊完馬上約下攤" },
  { code: "INTP-O-C", clue: "默默補刀一句神吐槽，說完縮回螢幕後不想聊" },
  { code: "ENFP-A-C", clue: "「大家都在排？那我偏不去。」轉頭自己開局" },
  { code: "ESFJ-O-H", clue: "哪間店新開、誰最近分手，問他一秒全都知道" },

  // T5 經常遇到
  { code: "ISFJ-A-C", clue: "不搶話也不邀功，卻早把雨傘備品塞進你包包" },
  { code: "ISTP-O-C", clue: "盯著說明書研究半天，自己默默搞定絕不求人" },
  { code: "ENTP-A-C", clue: "講完地獄梗自己先笑，別人認真他就切換話題" },
  { code: "ISFJ-O-C", clue: "看起來安靜好說話，其實把每件小事反覆確認" },
  { code: "ESTP-A-H", clue: "「想那麼多幹嘛，衝就對了！」拉你直接上車" },
  { code: "ISFP-O-C", clue: "對細節有莫名執著，默默把作品修到滿意才交" },
  { code: "INTP-A-C", clue: "「這題我有解法，檔傳你了，別打電話過來。」" },
  { code: "INFP-A-H", clue: "「總有一天我們會做到！」眼神發亮拍拍你肩膀" },

  // T6 滿街都有
  { code: "ISTJ-A-H", clue: "「規矩就是規矩，但你先坐下喝杯熱茶再說。」" },
  { code: "ISTJ-A-C", clue: "SOP寫得像教科書，出包立刻定位，情緒免談" },
  { code: "ESFP-O-H", clue: "買杯手搖都能演成八點檔，下秒又怕你沒笑夠" },
  { code: "ENFP-O-H", clue: "整場氣氛嗨到頂點，散場卻怕剛剛太吵惹人嫌" },
  { code: "ESFP-A-H", clue: "走進陌生局十秒變熟人，連老闆都多送一盤菜" },
  { code: "ESTJ-A-C", clue: "「五點前交齊，流程照舊。」俐落到沒多餘話" },
  { code: "ESTP-A-C", clue: "「別囉嗦，直接比一場。」贏完轉身就走不黏" },

  // T7 超常見
  { code: "ESFJ-A-H", clue: "「別吵了啦大家吃甜點！」秒速化解僵局高手" },
  { code: "ISTP-A-C", clue: "「嗯。」「好。」「修了。」三句解決完收工" },
  { code: "ESFJ-O-C", clue: "客套禮貌滿分絕不得罪人，回家才鬆口氣放空" }
];
