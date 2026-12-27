window.TYPE64_TYPES = [
  // T0 傳說級
  {code:"INFJ-A-C", name:"療癒師", tier:0, tag:"一句話就讓人放下心防", quote:"沒事，我懂，你慢慢說。", power:"一眼看穿心事", blind:"累了也不說", match:"ENFP-A-H"},

  // T1 超稀有
  {code:"INTJ-A-H", name:"暗黑系", tier:1, tag:"表面冷酷，計畫裡有你的位置", quote:"放心，備案我早就想好了。", power:"三步內看穿結局", blind:"關心常被當成命令", match:"ENFP-O-H"},
  {code:"ENTJ-O-H", name:"策略王", tier:1, tag:"想贏，也想大家一起贏", quote:"這方案好，但大家會累嗎？", power:"把亂局排成作戰圖", blind:"替所有人操心過頭", match:"INTP-A-C"},
  {code:"ENTP-O-H", name:"辯論狂", tier:1, tag:"吵完架還會請你喝飲料", quote:"我不是要吵，只是好奇欸。", power:"三秒找到論點漏洞", blind:"辯贏了才發現對方難過", match:"INFJ-A-H"},

  // T2 稀有款
  {code:"ENFJ-O-H", name:"暖心派", tier:2, tag:"你還沒開口，他已經擔心了", quote:"你吃了嗎？要不要幫你帶？", power:"記得每個人的喜好", blind:"不好意思說不", match:"INFP-O-H"},
  {code:"ENFJ-A-H", name:"氣氛王", tier:2, tag:"冷場三秒內一定救回來", quote:"來來來，大家先舉杯！", power:"讓陌生人變朋友", blind:"忘了自己也要被照顧", match:"ISFP-A-H"},
  {code:"ESTJ-O-H", name:"大隊長", tier:2, tag:"帶隊很穩，心裡怕有人掉隊", quote:"大家都到了嗎？我再點一次。", power:"把一團人準時帶到", blind:"責任感重到失眠", match:"ISFP-O-H"},
  {code:"INTP-O-H", name:"腦洞王", tier:2, tag:"腦內劇場二十四小時開播", quote:"欸如果貓會講話會怎樣？", power:"冷門知識隨抽隨有", blind:"想太多忘了回訊息", match:"ENTJ-A-H"},
  {code:"INFJ-O-H", name:"深夜電台", tier:2, tag:"深夜最懂你的那個頻道", quote:"睡不著嗎？我陪你聊一下。", power:"聽出話裡沒說的事", blind:"把別人的難過扛回家", match:"ENFP-A-C"},
  {code:"INTJ-A-C", name:"冷面軍師", tier:2, tag:"話不多，每句都是結論", quote:"結論先講：這樣不行。", power:"一眼抓到問題核心", blind:"忘了解釋過程", match:"ENTP-A-H"},

  // T3 低調少見
  {code:"ISTJ-O-C", name:"穩健派", tier:3, tag:"多確認一次，比較安心", quote:"等等，我再檢查最後一遍。", power:"零失誤交件", blind:"猶豫到錯過末班車", match:"ESFP-A-H"},
  {code:"ENTJ-A-C", name:"操盤手", tier:3, tag:"不動聲色，全局盡在掌握", quote:"照計畫走，其他交給我。", power:"冷靜分配資源", blind:"效率高到有距離感", match:"INFP-A-C"},
  {code:"ISTP-A-H", name:"獨行俠", tier:3, tag:"一個人出發，順手幫你修好", quote:"壞了？給我五分鐘。", power:"什麼都能動手修", blind:"不習慣說心裡話", match:"ESFJ-O-H"},
  {code:"ENTP-A-H", name:"破框王", tier:3, tag:"規則是拿來重新設計的", quote:"為什麼一定要這樣做？", power:"把爛點子變神點子", blind:"坑挖太多填不完", match:"INTJ-A-C"},
  {code:"INFJ-A-H", name:"控場王", tier:3, tag:"溫柔地讓整場照劇本走", quote:"我們先聽聽大家的想法。", power:"看懂場面氛圍", blind:"總想照顧所有人", match:"ENTP-O-H"},
  {code:"INTJ-O-C", name:"厭世系", tier:3, tag:"看透一切，還是準時上班", quote:"算了，反正早就猜到了。", power:"預測最壞情況", blind:"悲觀到不敢期待", match:"ENFP-A-H"},
  {code:"INFJ-O-C", name:"預言家", tier:3, tag:"早就看見結局，只是沒說", quote:"我有預感…但還是先不講。", power:"直覺準到可怕", blind:"話到嘴邊又吞回去", match:"ENTP-A-C"},
  {code:"INTJ-O-H", name:"傲嬌派", tier:3, tag:"嘴上說隨便，其實全排好了", quote:"我沒有特別幫你喔，順便而已。", power:"默默把細節搞定", blind:"關心都講成反話", match:"ENFJ-A-H"},

  // T4 偶爾撞型
  {code:"INFP-O-H", name:"共感者", tier:4, tag:"你哭他也哭，你笑他更開心", quote:"我懂那種感覺，真的。", power:"瞬間接住情緒", blind:"情緒容易被帶走", match:"ENFJ-O-H"},
  {code:"ISFP-A-H", name:"藝術家", tier:4, tag:"生活隨手一拍就是作品", quote:"這個光好美，等我拍一下！", power:"美感雷達全開", blind:"靈感來了忘時間", match:"ENFJ-A-H"},
  {code:"ENFP-A-H", name:"八卦王", tier:4, tag:"全公司的大小事他最先知道", quote:"欸欸欸，你聽說了嗎！", power:"三分鐘交到朋友", blind:"嘴巴比腦袋快", match:"INTJ-O-C"},
  {code:"INTP-O-C", name:"吐槽者", tier:4, tag:"沉默三分鐘，一句吐槽全場笑", quote:"嗯…這邏輯有洞喔。", power:"精準一句命中", blind:"吐槽太準傷到人", match:"ENFP-O-H"},
  {code:"ENFP-A-C", name:"反骨派", tier:4, tag:"你說往東，他已經往西出發", quote:"大家都這樣，那我偏不要。", power:"敢走沒人走的路", blind:"為反對而反對", match:"INFJ-O-H"},
  {code:"ESFJ-O-H", name:"情報員", tier:4, tag:"誰生日誰分手，他都記得", quote:"我聽說…但你別說是我講的。", power:"人脈網路超強", blind:"太在意別人眼光", match:"ISTP-A-H"},
  {code:"ENTJ-A-H", name:"領頭羊", tier:4, tag:"第一個舉手，最後一個離開", quote:"跟我來，出事我扛。", power:"一喊就有人跟", blind:"步調快到別人喘", match:"INFP-O-C"},
  {code:"ENTP-O-C", name:"點子庫", tier:4, tag:"腦袋裡一百個企劃還沒發表", quote:"我有個想法…算了，還沒想完。", power:"隨時冒出新點子", blind:"想很多、做很少", match:"ISFJ-A-C"},
  {code:"INTP-A-H", name:"科普咖", tier:4, tag:"問一句，回你一堂小講座", quote:"這個其實有原理，我跟你說！", power:"把難懂講到秒懂", blind:"講太嗨忘了停", match:"ESFJ-A-H"},
  {code:"ENFJ-A-C", name:"幕後推手", tier:4, tag:"功勞給你，劇本是他寫的", quote:"你上台吧，後面我顧著。", power:"默默成就別人", blind:"辛苦沒人看見", match:"ISTP-O-H"},

  // T5 經常遇到
  {code:"ISFJ-A-C", name:"定心丸", tier:5, tag:"有他在，事情就不會亂", quote:"別慌，照順序來就好。", power:"危機中保持冷靜", blind:"壓力都往肚裡吞", match:"ESTP-A-H"},
  {code:"ISTP-O-C", name:"行動俠", tier:5, tag:"想很久，出手卻超俐落", quote:"嗯…好，我來試試看。", power:"一出手就到位", blind:"起步前猶豫太久", match:"ESFJ-A-C"},
  {code:"ENTP-A-C", name:"搞笑王", tier:5, tag:"面無表情講出最好笑的話", quote:"我很認真，你笑什麼？", power:"冷面笑點製造機", blind:"玩笑分寸難拿捏", match:"ISFJ-O-C"},
  {code:"ISFJ-O-C", name:"反差萌", tier:5, tag:"看起來很乖，熟了超有梗", quote:"其實…我也想去，可以嗎？", power:"熟了才解鎖的幽默", blind:"太慢才敢說需求", match:"ENTP-A-C"},
  {code:"ESTP-A-H", name:"行動派", tier:5, tag:"說走就走，順便揪你一起", quote:"還想什麼？現在出發！", power:"說做就做不拖延", blind:"計畫永遠趕不上", match:"ISFJ-A-C"},
  {code:"ISFP-O-C", name:"實幹派", tier:5, tag:"不多說，作品替他講話", quote:"我先做做看，再說吧。", power:"安靜把事做好", blind:"不擅長推銷自己", match:"ESTJ-A-H"},
  {code:"INTP-A-C", name:"獨處派", tier:5, tag:"週末沒行程就是最好的行程", quote:"今天不出門，謝謝邀請。", power:"一人也能玩整天", blind:"訊息已讀三天", match:"ENTJ-O-H"},
  {code:"INFP-A-H", name:"逐夢家", tier:5, tag:"夢想很大，腳步也很真", quote:"就算慢，我也想試試看！", power:"用熱情感染別人", blind:"現實細節常漏掉", match:"ENTJ-O-C"},
  {code:"ENTJ-O-C", name:"計畫控", tier:5, tag:"行事曆排滿，還在想備案", quote:"A計畫不行，還有B、C、D。", power:"凡事超前部署", blind:"計畫改到停不下來", match:"INFP-A-H"},
  {code:"ENFJ-O-C", name:"應援團", tier:5, tag:"不在台前，卻是最大聲的支持", quote:"我一直都在，你加油喔。", power:"默默給人力量", blind:"想幫又怕打擾", match:"ISTJ-O-H"},
  {code:"INFP-A-C", name:"文青魂", tier:5, tag:"耳機一戴，世界就是詩", quote:"這首歌，剛好是我的心情。", power:"把日常寫成詩", blind:"對瑣事提不起勁", match:"ENTJ-A-C"},
  {code:"INFP-O-C", name:"小宇宙", tier:5, tag:"安靜的外表下，藏著整個宇宙", quote:"我在想事情，不是在生氣。", power:"想像力無限大", blind:"想很多卻不敢說", match:"ENTJ-A-H"},

  // T6 滿街都有
  {code:"ISTJ-A-H", name:"正義派", tier:6, tag:"規矩就是規矩，但會陪你補救", quote:"不行就是不行，我教你改。", power:"說到做到", blind:"有點太堅持原則", match:"ESFP-O-H"},
  {code:"ISTJ-A-C", name:"工程師", tier:6, tag:"沒有修不好的問題", quote:"給我規格，其他不用說。", power:"系統化解決問題", blind:"對模糊很沒耐心", match:"ENFP-O-C"},
  {code:"ESFP-O-H", name:"戲精", tier:6, tag:"人生是舞台，每天都在加戲", quote:"天啊，這也太誇張了吧！", power:"讓平凡變好笑", blind:"反應大到被誤會", match:"ISTJ-A-H"},
  {code:"ENFP-O-H", name:"歡樂王", tier:6, tag:"有他在，笑聲不會停", quote:"好啦好啦，大家開心就好！", power:"把壞心情變好", blind:"怕衝突就硬笑", match:"INTJ-A-H"},
  {code:"ESFP-A-H", name:"社交王", tier:6, tag:"派對沒他就不算開始", quote:"今天誰都不准早走喔！", power:"三秒炒熱全場", blind:"獨處就渾身不對", match:"ISTJ-O-C"},
  {code:"ESTJ-A-C", name:"管理家", tier:6, tag:"清單一列，效率直接翻倍", quote:"截止日是明天，沒問題吧？", power:"把混亂變井然", blind:"忘了問大家感受", match:"ISFP-A-C"},
  {code:"ESTP-A-C", name:"狂戰士", tier:6, tag:"話少，但永遠衝第一個", quote:"囉嗦什麼，上就對了。", power:"壓力下反應超快", blind:"衝太快沒看路", match:"INFJ-O-C"},
  {code:"ENFP-O-C", name:"好奇寶寶", tier:6, tag:"什麼都想試，什麼都想問", quote:"這個是什麼？可以摸嗎？", power:"對世界永遠新鮮", blind:"選擇太多難決定", match:"ISTJ-A-C"},
  {code:"ESTJ-A-H", name:"熱血班長", tier:6, tag:"吼得最大聲，也最照顧人", quote:"大家衝一波，宵夜我請！", power:"團隊動員力滿點", blind:"熱血到忘了休息", match:"ISFP-O-C"},
  {code:"ESTP-O-H", name:"揪團王", tier:6, tag:"揪團超快，地點卻選不出來", quote:"大家想吃什麼？都可以啦！", power:"一句話揪滿人", blind:"最後決定拖最久", match:"ISTJ-O-H"},
  {code:"ISTP-O-H", name:"萬能手", tier:6, tag:"修電腦、搬家、組家具都找他", quote:"這我可以…吧？我看一下。", power:"生活大小事都能修", blind:"不會拒絕求救", match:"ENFJ-A-C"},
  {code:"ISFP-A-C", name:"手作控", tier:6, tag:"專注做一件小事到發光", quote:"不用買，我自己做一個。", power:"雙手做出質感", blind:"不愛被催進度", match:"ESTJ-A-C"},

  // T7 超常見
  {code:"ESFJ-A-H", name:"和平佬", tier:7, tag:"吵架現場的最佳調解員", quote:"好了好了，各退一步嘛！", power:"三句化解尷尬", blind:"太怕大家不和", match:"INTP-A-H"},
  {code:"ISTP-A-C", name:"高冷哥", tier:7, tag:"看起來很冷，其實只是懶得說", quote:"嗯，可以。", power:"冷靜處理突發狀況", blind:"常被誤會難相處", match:"ESFP-A-C"},
  {code:"ISFJ-A-H", name:"自在派", tier:7, tag:"照顧好自己，也照顧身邊人", quote:"照自己步調就好，不急。", power:"穩定的安全感", blind:"不喜歡被打亂", match:"ESTP-O-H"},
  {code:"ESTJ-O-C", name:"破關王", tier:7, tag:"默默一關一關，全部打通", quote:"下一關…應該也沒問題吧。", power:"穩定推進任務", blind:"擔心做得不夠好", match:"INFP-O-C"},
  {code:"ISFP-O-H", name:"隨興派", tier:7, tag:"今天心情決定今天去哪", quote:"都可以呀，你決定就好～", power:"到哪都隨遇而安", blind:"被問意見就卡住", match:"ESTJ-O-H"},
  {code:"ESFJ-O-C", name:"紳士派", tier:7, tag:"禮貌周到，分寸剛剛好", quote:"不好意思，這樣方便嗎？", power:"細節裡的體貼", blind:"客氣到有距離", match:"ESFP-O-C"},
  {code:"ESFJ-A-C", name:"總務長", tier:7, tag:"團購、記帳、訂位一手包", quote:"錢我先墊，明天記得轉我。", power:"瑣事處理神手", blind:"什麼都自己扛", match:"ISTP-O-C"},
  {code:"ESFP-A-C", name:"潮流咖", tier:7, tag:"不多話，穿搭自己會說話", quote:"這件好看，直接帶走。", power:"一眼挑中好物", blind:"衝動購物難收手", match:"ISTP-A-C"},
  {code:"ESFP-O-C", name:"逛街魂", tier:7, tag:"購物車加滿，結帳前猶豫", quote:"這個要買嗎…再逛一圈好了。", power:"比價眼光超準", blind:"猶豫到被搶光", match:"ESFJ-O-C"},
  {code:"ESTP-O-C", name:"臨場派", tier:7, tag:"平常很冷靜，關鍵時刻才出手", quote:"先看看…好，時機到了。", power:"臨場反應冷靜", blind:"觀望太久錯失良機", match:"ENFJ-O-C"},
  {code:"ISFJ-O-H", name:"暖暖包", tier:7, tag:"冬天口袋裡的那份溫度", quote:"你冷不冷？外套借你穿。", power:"小地方超貼心", blind:"怕麻煩別人", match:"ENTP-O-C"},
  {code:"ISTJ-O-H", name:"老實人", tier:7, tag:"答應的事，再累也做到", quote:"我答應了…就算很累也會做。", power:"超級可靠", blind:"太怕讓人失望", match:"ENFJ-O-C"}
];
