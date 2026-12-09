// 每週課程資料。新增一週＝在 LESSONS 陣列最前面加一個物件。
// 單字格式：[英文, 中文, 例句英文, 例句中文, 備註(可省略)]
window.LESSONS = [
{
  id: "2026-12-08",
  date: "2026-12-08",
  title: "Daily Routine",
  titleZh: "日常作息（A1-W5）",
  icon: "⏰",

  vocabSets: [
    { name: "生活補充", words: [
      ["kindergarten", "幼稚園", "My son goes to kindergarten.", "我兒子讀幼稚園。", "[ˈkɪndərˌɡɑrtn]"],
      ["drop off", "送（小孩）去", "I drop off my son at kindergarten at 8.", "我八點送兒子去幼稚園。"],
      ["pick up", "接（小孩）", "I pick up my son at 4 p.m.", "我下午四點接兒子。", "接送小孩：drop off and pick up my son"]
    ]},
    { name: "娛樂・影音", words: [
      ["binge-watch", "追劇（一次看很多集）", "I like to binge-watch TV series on weekends.", "我週末喜歡追劇。", "binge (v./n.) 一次做很多"],
      ["TV series", "影集", "I'm watching a Korean TV series now.", "我現在在看一部韓國影集。"],
      ["reality show", "實境秀", "Do you like to watch reality shows?", "你喜歡看實境秀嗎？", "[rɪˈæləti]"],
      ["variety show", "綜藝節目", "Variety shows make me laugh.", "綜藝節目讓我很開心。", "[vəˈraɪəti]"],
      ["action movie", "動作片", "My son loves action movies.", "我兒子很愛動作片。"],
      ["horror movie", "恐怖片", "I don't watch horror movies at night.", "我晚上不看恐怖片。"],
      ["romantic movie", "愛情片", "Romantic movies are good for a rainy day.", "下雨天很適合看愛情片。"],
      ["soap opera", "八點檔（連續劇）", "My mom watches soap operas every night.", "我媽每天晚上看八點檔。"],
      ["Taiwanese drama", "台劇", "This Taiwanese drama is very popular.", "這部台劇很紅。"],
      ["unboxing video", "開箱影片", "I watch unboxing videos before I buy something.", "我買東西前會看開箱影片。"],
      ["tutorial", "教學影片", "I learned this recipe from a YouTube tutorial.", "我從 YouTube 教學影片學會這道菜。"],
      ["mukbang", "吃播", "Mukbang videos make me hungry.", "吃播影片讓我肚子餓。", "源自韓文"],
      ["prequel", "前傳", "The prequel is better than the first movie.", "前傳比第一集好看。"],
      ["sequel", "續集", "When is the sequel coming out?", "續集什麼時候上映？"],
      ["entertainment", "娛樂", "What's your favorite entertainment?", "你最喜歡的娛樂是什麼？"],
      ["subscribe", "訂閱", "I don't subscribe to any apps.", "我沒有訂閱任何 App。"],
      ["premium", "付費進階版", "Is the premium version worth it?", "付費進階版值得嗎？"]
    ]},
    { name: "手機・網路", words: [
      ["scroll my phone", "滑手機", "I scroll my phone before bed.", "我睡前會滑手機。", "scroll (v.) 捲動"],
      ["browse social media", "瀏覽社群媒體", "I browse social media on the MRT.", "我在捷運上瀏覽社群媒體。", "browse (v.) 隨意瀏覽"],
      ["social media", "社群媒體", "I post my illustrations on social media.", "我把插畫發在社群媒體上。"]
    ]},
    { name: "作息・睡眠", words: [
      ["get up", "起床", "I usually get up at 8 on weekdays.", "我平日通常八點起床。"],
      ["go to bed", "上床睡覺", "I go to bed at midnight.", "我半夜十二點睡覺。"],
      ["stay up late", "熬夜", "I usually stay up late to finish my work.", "我常常熬夜把工作做完。"],
      ["toss and turn", "翻來覆去睡不著", "I tossed and turned all night.", "我整晚翻來覆去睡不著。"],
      ["early bird", "早起的人", "I'm not an early bird.", "我不是早起的人。"],
      ["night owl", "夜貓子", "I'm a night owl. I work best at night.", "我是夜貓子，晚上效率最好。"],
      ["snooze", "（鬧鐘）貪睡、再睡一下", "I always hit snooze three times.", "我總是按三次貪睡。", "snooze mode 貪睡模式"],
      ["white noise", "白噪音", "White noise helps me fall asleep.", "白噪音幫助我入睡。"]
    ]},
    { name: "飲食", words: [
      ["eat out", "外食、出去吃", "We eat out on Fridays.", "我們星期五出去吃。"],
      ["congee", "粥", "I usually eat congee for breakfast.", "我早餐通常吃粥。", "稀飯、廣式粥都可以"],
      ["porridge", "燕麥粥", "Porridge is warm and healthy.", "燕麥粥溫暖又健康。"],
      ["skip breakfast", "不吃早餐", "I usually skip breakfast when I'm busy.", "忙的時候我常常不吃早餐。", "skip (v.) 跳過"],
      ["food delivery", "外送", "I use food delivery when I'm tired.", "累的時候我叫外送。"],
      ["prepare meals", "準備三餐", "I prepare meals for my son every day.", "我每天幫兒子準備三餐。"]
    ]},
    { name: "休閒・活動", words: [
      ["hang out", "出去玩、一起混", "Let's hang out this weekend.", "這週末一起出去玩吧。"],
      ["chill out", "放鬆、耍廢", "I just want to chill out at home.", "我只想在家耍廢。"],
      ["space out", "放空", "I sometimes space out on the bus.", "我有時候在公車上放空。"],
      ["outdoor activities", "戶外活動", "I like outdoor activities like hiking.", "我喜歡健行這類戶外活動。"],
      ["indoor activities", "室內活動", "On rainy days, we do indoor activities.", "下雨天我們做室內活動。"],
      ["go hiking", "去健行", "I go hiking once a month.", "我一個月去健行一次。"],
      ["go camping", "去露營", "We went camping last summer.", "我們去年夏天去露營。"],
      ["do yoga", "做瑜伽", "I do yoga twice a week.", "我一週做兩次瑜伽。"],
      ["do meditation", "打坐、冥想", "I do meditation before bed.", "我睡前會冥想。"],
      ["traveling solo", "一個人旅行", "Have you ever tried traveling solo?", "你試過一個人旅行嗎？"],
      ["heritage", "（文化）遺產", "I love visiting historical heritage sites.", "我很喜歡參觀歷史古蹟。", "historical (adj.) 歷史的"]
    ]},
    { name: "其他補充", words: [
      ["downtown", "市中心", "There's a new restaurant downtown.", "市中心開了一家新餐廳。"],
      ["immune system", "免疫系統", "Sleep is good for your immune system.", "睡眠對免疫系統很好。"],
      ["immunity", "免疫力", "Kids need good immunity in winter.", "小孩冬天需要好的免疫力。"],
      ["feel touched", "覺得感動", "I felt touched by the movie.", "這部電影讓我很感動。", "也說 feel moved"],
      ["textbook", "教科書", "This is a textbook example.", "這是教科書等級的例子。"]
    ]}
  ],

  // 主練 8 個：講義上紅筆圈的字裡，最常用在日常會話的 8 個
  core: ["binge-watch", "scroll my phone", "reality show", "hang out", "chill out", "toss and turn", "eat out", "traveling solo", "kindergarten", "drop off", "pick up"],
  // 其他圈起來的字：加碼時最先出現
  bonusFirst: ["browse social media", "TV series", "action movie", "horror movie", "outdoor activities", "congee", "unboxing video", "premium", "heritage"],

  meanings: {
    "pick up": "(v.) 撿起、學會、接電話 → I picked up some English on the trip. 我旅行時學會一些英文。",
    "drop off": "(v.) 打瞌睡、減少 → I dropped off on the sofa. 我在沙發上睡著了。",
    "binge-watch": "binge (n./v.) 一次做太多 → binge eating 暴飲暴食",
    "TV series": "series (n.) 一系列 → a series of events 一連串的事件",
    "reality show": "reality (n.) 現實 → in reality 實際上",
    "variety show": "variety (n.) 多樣性 → a variety of food 各式各樣的食物",
    "action movie": "action (n.) 行動 → Take action! 採取行動！",
    "horror movie": "horror (n.) 恐懼、驚駭 → to my horror 讓我嚇壞的是",
    "soap opera": "soap (n.) 肥皂；opera (n.) 歌劇",
    "tutorial": "(n.) 個別指導課（大學）",
    "sequel": "(n.) 後續、結果 → the sequel to the story 故事的後續",
    "entertainment": "entertain (v.) 招待、娛樂 → entertain guests 招待客人",
    "subscribe": "subscribe to an idea 贊同某個想法",
    "premium": "(n.) 保險費；(adj.) 高級的 → premium coffee 高級咖啡",
    "scroll my phone": "scroll (n.) 卷軸 → an ancient scroll 古代卷軸",
    "browse social media": "browse (v.) 隨意翻看、逛逛 → I'm just browsing. 我只是看看。",
    "social media": "media (n.) 媒體（medium 的複數）",
    "get up": "get up to … 做（壞事）→ What are you getting up to? 你在搞什麼？",
    "stay up late": "stay (v.) 停留、住宿 → stay at a hotel 住飯店",
    "early bird": "The early bird catches the worm. 早起的鳥兒有蟲吃。",
    "night owl": "owl (n.) 貓頭鷹",
    "snooze": "(v.) 打盹 → snooze on the sofa 在沙發上打盹",
    "eat out": "eat out of one's hand 對某人言聽計從",
    "skip breakfast": "skip (v.) 蹦跳、翹（課） → skip class 翹課",
    "food delivery": "delivery (n.) 送貨、分娩 → delivery room 產房",
    "prepare meals": "prepare (v.) 準備 → prepare for a test 準備考試",
    "hang out": "hang (v.) 掛 → hang up the phone 掛電話",
    "chill out": "chill (n.) 寒意；(v.) 冷藏 → chill the wine 把酒冰起來",
    "space out": "space (n.) 空間、太空 → outer space 外太空",
    "go camping": "camp (n.) 營地、陣營",
    "traveling solo": "solo (n.) 獨唱、獨奏 → a guitar solo 吉他獨奏",
    "heritage": "(n.) 傳統、傳承 → cultural heritage 文化傳承",
    "Count me in.": "count (v.) 數數、算數、重要 → Every vote counts. 每一票都重要。",
    "I'll pass.": "pass (v.) 經過、通過、傳遞 → pass the salt 把鹽遞過來",
    "What a pity!": "pity (n.) 同情 → I feel pity for him. 我同情他。",
    "What a bummer!": "bummer (n.) 掃興的事（口語）",
    "downtown": "(adv.) 往市中心 → go downtown 去市區",
    "feel touched": "touch (v.) 觸摸、聯絡 → keep in touch 保持聯絡",
    "textbook": "(adj.) 典型的、標準的 → a textbook case 典型案例"
  },

  // 句型（替換練習）：每組一個問句＋一個答句，fills 是可以點的替換詞
  // fill 格式：[英文, 中文, 自訂答句英文(可省), 自訂答句中文(可省)]；句子裡的 ___ / ＿ 會換成替換詞
  patterns: [
    { name: "喜好", q: "What is your favorite entertainment?", qzh: "你最喜歡的娛樂是什麼？", a: "I like to ___.", azh: "我喜歡＿。",
      fills: [["binge-watch TV series", "追劇"], ["watch variety shows", "看綜藝節目"], ["watch reality shows", "看實境秀"], ["watch Taiwanese dramas", "看台劇"], ["watch YouTube videos", "看 YouTube 影片"], ["watch unboxing videos", "看開箱影片"], ["listen to K-pop music", "聽韓國流行歌"], ["scroll my phone", "滑手機"]] },
    { name: "喜歡看哪種", q: "Do you like to watch ___?", qzh: "你喜歡看＿嗎？", a: "Yes, I love ___!", azh: "喜歡，我超愛＿！",
      fills: [["action movies", "動作片"], ["romantic movies", "愛情片"], ["horror movies", "恐怖片", "No way! They're too scary.", "才不要！太可怕了。"], ["soap operas", "八點檔", "Not really. My mom does.", "不太喜歡，我媽喜歡。"], ["mukbang videos", "吃播影片"], ["music shows", "音樂節目"]] },
    { name: "幾點", q: "What time do you usually ___?", qzh: "你通常幾點＿？", a: "",
      fills: [["get up on weekdays", "平日起床", "I usually get up at 8 a.m.", "我通常早上八點起床。"], ["get up on weekends", "週末起床", "I usually get up at 10 a.m.", "我通常早上十點起床。"], ["go to bed", "睡覺", "I usually go to bed at midnight.", "我通常半夜十二點睡。"], ["eat breakfast", "吃早餐", "I usually eat breakfast at 8:30.", "我通常八點半吃早餐。"], ["drop off your son", "送兒子", "I drop him off at kindergarten at 9.", "我九點送他去幼稚園。"], ["pick up your son", "接兒子", "I pick him up at 4 p.m.", "我下午四點接他。"], ["drink coffee", "喝咖啡", "I usually drink coffee at 10.", "我通常十點喝咖啡。"]] },
    { name: "多常", q: "How often do you ___?", qzh: "你多久＿一次？", a: "",
      fills: [["get up early", "早起", "Seldom. I'm a night owl.", "很少，我是夜貓子。"], ["drink coffee", "喝咖啡", "Every day.", "每天。"], ["exercise", "運動", "Twice a week.", "一週兩次。"], ["watch movies", "看電影", "Once a month.", "一個月一次。"], ["eat out", "外食", "Three times a week.", "一週三次。"], ["go hiking", "去健行", "Once every two months.", "兩個月一次。"], ["do yoga", "做瑜伽", "It depends on my mood.", "看我心情。"], ["binge-watch TV series", "追劇", "Almost every weekend.", "幾乎每個週末。"]] },
    { name: "一週幾次", q: "How many times a week do you ___?", qzh: "你一週＿幾次？", a: "",
      fills: [["exercise", "運動", "Twice a week.", "一週兩次。"], ["cook", "煮飯", "Almost every day.", "幾乎每天。"], ["drink coffee", "喝咖啡", "Five times a week.", "一週五次。"], ["eat breakfast", "吃早餐", "Three or four times a week.", "一週三、四次。"], ["do some reading", "閱讀", "Once a week.", "一週一次。"], ["space out", "放空", "Every day!", "每天！"], ["eat out", "外食", "It depends on my time.", "看我的時間。"]] },
    { name: "平常做什麼", q: "What do you usually ___?", qzh: "你通常＿做什麼？", a: "",
      fills: [["do on weekends", "週末", "I usually hang out with friends.", "我通常跟朋友出去。"], ["do after work", "下班後", "I usually chill out at home.", "我通常在家耍廢。"], ["do before bed", "睡前", "I usually scroll my phone.", "我通常滑手機。"], ["eat for breakfast", "早餐吃", "I usually eat congee.", "我通常吃粥。"], ["do on rainy days", "下雨天", "I usually do indoor activities.", "我通常做室內活動。"], ["do on the MRT", "搭捷運時", "I usually browse social media.", "我通常瀏覽社群媒體。"]] },
    { name: "邀請", q: "Would you like to ___ with me?", qzh: "你想跟我一起＿嗎？", a: "",
      fills: [["watch a movie", "看電影", "Sure, count me in!", "好啊，算我一份！"], ["practice English", "練英文", "I'm in!", "我加入！"], ["go hiking this weekend", "這週末去健行", "Thank you, but I'll pass.", "謝謝，不過我就不了。"], ["have a drink after class", "下課後喝一杯", "No problem, I'm in.", "沒問題，我去。"], ["eat dinner tomorrow night", "明晚吃晚餐", "I guess I can make it.", "我應該可以。"], ["go jogging tomorrow morning", "明天早上去慢跑", "Thank you, but I can't. Maybe next time.", "謝謝，不過我不行，下次吧。"], ["hang out this weekend", "這週末出去玩", "Sounds fun! Count me in.", "聽起來很好玩！算我一份。"]] },
    { name: "經驗", q: "Have you ever tried ___?", qzh: "你試過＿嗎？", a: "",
      fills: [["traveling solo", "一個人旅行", "Not yet, but I want to.", "還沒，但我想試試。"], ["meditation", "冥想", "Yes, I have. It helps me sleep.", "試過，它幫助我睡覺。"], ["camping", "露營", "Yes, once. It was fun.", "試過一次，很好玩。"], ["white noise", "白噪音", "No, I haven't. Does it help?", "沒有，有用嗎？"], ["congee for breakfast", "早餐吃粥", "Yes, I eat it every weekend.", "有，我每個週末都吃。"]] }
  ],

  // 字根字首字尾：拆解這課的單字。parts 的類型：pre＝字首、root＝字根、suf＝字尾、word＝完整單字
  // for＝這個拆解對應到哪個課程單字（單字卡上會顯示）；more＝同一個字首／字根／字尾的其他常見字
  roots: [
    { word: "unboxing", for: ["unboxing video"], parts: [["un-", "pre", "相反、打開"], ["box", "word", "盒子"], ["-ing", "suf", "動作（名詞）"]], meaning: "把盒子打開 → 開箱", more: [["untie", "解開"], ["unlock", "解鎖"], ["unhappy", "不開心"]] },
    { word: "entertainment", for: ["entertainment"], parts: [["enter-", "pre", "在…之間（inter）"], ["tain", "root", "握住、抓住"], ["-ment", "suf", "名詞：…的事物"]], meaning: "抓住大家注意力的事 → 娛樂", more: [["maintain", "維持"], ["contain", "包含"], ["movement", "動作"]] },
    { word: "reality", for: ["reality show"], parts: [["real", "word", "真實的"], ["-ity", "suf", "名詞：…的性質"]], meaning: "真實的狀態 → 現實", more: [["activity", "活動"], ["ability", "能力"], ["immunity", "免疫力"]] },
    { word: "variety", for: ["variety show"], parts: [["vari", "root", "變化"], ["-ety", "suf", "名詞"]], meaning: "很多變化 → 多樣、綜藝", more: [["various", "各式各樣的"], ["vary", "變化"]] },
    { word: "prequel / sequel", for: ["prequel", "sequel"], parts: [["pre-", "pre", "之前"], ["sequ", "root", "跟隨"], ["-el", "suf", "名詞"]], meaning: "跟在前面的 → 前傳；跟在後面的 → 續集", more: [["preview", "預告、預覽"], ["prepare", "準備"], ["sequence", "順序"]] },
    { word: "subscribe", for: ["subscribe"], parts: [["sub-", "pre", "在下面"], ["scribe", "root", "寫"]], meaning: "在下面簽名 → 訂閱", more: [["subway", "地鐵"], ["describe", "描述"], ["prescription", "處方籤"]] },
    { word: "immunity", for: ["immunity", "immune system"], parts: [["im-", "pre", "不、免除"], ["mun", "root", "責任、負擔"], ["-ity", "suf", "名詞"]], meaning: "免除負擔 → 免疫（力）", more: [["impossible", "不可能的"], ["immature", "不成熟的"]] },
    { word: "delivery", for: ["food delivery"], parts: [["de-", "pre", "離開、往下"], ["liver", "root", "釋放、交出"], ["-y", "suf", "名詞"]], meaning: "交出去 → 送貨、外送", more: [["deliver", "遞送"], ["depart", "出發、離開"]] },
    { word: "meditation", for: ["do meditation"], parts: [["medit", "root", "思考、沉思"], ["-ation", "suf", "名詞：…的動作"]], meaning: "沉思這件事 → 冥想", more: [["invitation", "邀請"], ["education", "教育"]] },
    { word: "heritage", for: ["heritage"], parts: [["herit", "root", "繼承"], ["-age", "suf", "名詞：…的東西"]], meaning: "繼承下來的東西 → 遺產", more: [["inherit", "繼承"], ["package", "包裹"]] },
    { word: "historical", for: ["heritage"], parts: [["history", "word", "歷史"], ["-ical", "suf", "形容詞：…的"]], meaning: "跟歷史有關的", more: [["musical", "音樂的"], ["medical", "醫療的"]] },
    { word: "outdoor / indoor", for: ["outdoor activities", "indoor activities"], parts: [["out-", "pre", "外面"], ["in-", "pre", "裡面"], ["door", "word", "門"]], meaning: "門外 → 戶外；門內 → 室內", more: [["outside", "外面"], ["outlet", "暢貨中心、插座"], ["income", "收入"]] },
    { word: "kindergarten", for: ["kindergarten"], parts: [["kinder", "root", "孩子（德文）"], ["garten", "root", "花園（德文）"]], meaning: "孩子的花園 → 幼稚園", more: [["garden", "花園"]] },
    { word: "solo", for: ["traveling solo"], parts: [["sol", "root", "單獨、唯一"]], meaning: "一個人的", more: [["sole", "唯一的"], ["solitude", "獨處"]] },
    { word: "romantic", for: ["romantic movie"], parts: [["romance", "word", "浪漫、愛情故事"], ["-tic", "suf", "形容詞：…的"]], meaning: "浪漫的、愛情的", more: [["fantastic", "很棒的"], ["dramatic", "戲劇性的"]] }
  ],

  // 片語：老師教的好用片語（片語頁、片語卡）
  phrases: [
    ["Count me in.", "算我一份。", "A movie tonight? Count me in!", "今晚看電影？算我一份！"],
    ["I'm in.", "我加入。", "Hiking on Sunday? I'm in.", "星期天健行？我參加。"],
    ["I'll pass.", "我就不了。", "Thank you, but I'll pass.", "謝謝，不過我就不去了。"],
    ["What a pity!", "真可惜！", "You can't come? What a pity!", "你不能來？真可惜！"],
    ["What a bummer!", "真掃興！", "It's raining again. What a bummer!", "又下雨了，真掃興！"],
    ["It depends on my mood.", "看我心情。", "Do I cook every day? It depends on my mood.", "我每天煮嗎？看我心情。"],
    ["Sounds fun!", "聽起來很好玩！", "A picnic? Sounds fun!", "野餐？聽起來很好玩！"],
    ["Maybe next time.", "下次吧。", "I'm busy today. Maybe next time.", "我今天很忙，下次吧。"],
    ["Not really.", "不太是／不太喜歡。", "Do you like horror movies? Not really.", "你喜歡恐怖片嗎？不太喜歡。"],
    ["No way!", "才不要！／不會吧！", "Watch a horror movie at night? No way!", "晚上看恐怖片？才不要！"]
  ],

  // 會話情境：用這週主題的問答組成，每天練一段（不是講義上的對話文章）
  dialogues: [
    { title: "情境 1：聊作息", lines: [
      ["A", "What time do you usually get up on weekdays?", "你平日通常幾點起床？"],
      ["B", "I usually get up at 8 a.m. What about you?", "我通常早上八點起床。你呢？"],
      ["A", "I get up at 6. I'm an early bird.", "我六點起床，我是早起的人。"],
      ["B", "Wow. I'm a night owl. I usually stay up late.", "哇，我是夜貓子，我常常熬夜。"],
      ["A", "What time do you go to bed?", "你幾點睡覺？"],
      ["B", "Around one. Sometimes I toss and turn all night.", "大概一點。有時候我整晚翻來覆去睡不著。"],
      ["A", "Have you tried white noise? It helps me fall asleep.", "你試過白噪音嗎？它幫助我入睡。"],
      ["B", "Not yet. I'll try it tonight.", "還沒，我今晚試試看。"]
    ]},
    { title: "情境 2：早餐吃什麼", lines: [
      ["A", "What do you usually eat for breakfast?", "你早餐通常吃什麼？"],
      ["B", "I usually eat eggs and drink milk.", "我通常吃蛋、喝牛奶。"],
      ["A", "Do you ever skip breakfast?", "你會不吃早餐嗎？"],
      ["B", "Sometimes, when I'm busy. But on weekends I eat congee.", "忙的時候會。不過週末我會吃粥。"],
      ["A", "Do you cook, or do you eat out?", "你自己煮，還是外食？"],
      ["B", "I prepare meals for my son, but I eat out on Fridays.", "我會幫兒子準備三餐，但星期五我們出去吃。"],
      ["A", "Do you use food delivery?", "你會叫外送嗎？"],
      ["B", "Only when I'm really tired.", "只有很累的時候。"]
    ]},
    { title: "情境 3：聊娛樂喜好", lines: [
      ["A", "What is your favorite entertainment?", "你最喜歡的娛樂是什麼？"],
      ["B", "I like to binge-watch TV series.", "我喜歡追劇。"],
      ["A", "Are you into reality shows?", "你喜歡實境秀嗎？"],
      ["B", "Not really. I'm more into Korean dramas.", "不太喜歡，我比較喜歡韓劇。"],
      ["A", "Do you like horror movies?", "你喜歡恐怖片嗎？"],
      ["B", "No way! I like action movies.", "才不要！我喜歡動作片。"],
      ["A", "What do you do before bed?", "你睡前都做什麼？"],
      ["B", "I scroll my phone and watch unboxing videos.", "我會滑手機、看開箱影片。"]
    ]},
    { title: "情境 4：多久一次", lines: [
      ["A", "How often do you exercise?", "你多久運動一次？"],
      ["B", "I do yoga twice a week.", "我一週做兩次瑜伽。"],
      ["A", "How often do you go hiking?", "你多久去健行一次？"],
      ["B", "Once a month. It depends on my mood.", "一個月一次，看我心情。"],
      ["A", "What do you usually do on weekends?", "你週末通常做什麼？"],
      ["B", "I hang out with friends or just chill out at home.", "我會跟朋友出去，或在家耍廢。"],
      ["A", "Have you ever tried traveling solo?", "你試過一個人旅行嗎？"],
      ["B", "Yes, once. I visited some historical heritage sites.", "有，一次。我去參觀了一些歷史古蹟。"]
    ]},
    { title: "情境 5：邀請朋友", lines: [
      ["A", "Would you like to watch a movie with me this weekend?", "這週末想跟我一起看電影嗎？"],
      ["B", "Sure, count me in! What movie?", "好啊，算我一份！看什麼片？"],
      ["A", "The new action movie. It's a sequel.", "新的動作片，是續集。"],
      ["B", "Sounds fun. Would you like to eat dinner first?", "聽起來很好玩。要不要先吃晚餐？"],
      ["A", "Good idea. There's a new restaurant downtown.", "好主意，市中心有一家新餐廳。"],
      ["B", "Great. Would you like to go hiking on Sunday, too?", "太好了。星期天也想去健行嗎？"],
      ["A", "Thank you, but I'll pass. I need to rest.", "謝謝，不過我就不了，我需要休息。"],
      ["B", "What a pity! Maybe next time.", "真可惜！下次吧。"]
    ]}
  ],

  // 延伸閱讀：講義上的對話文章（有空再看，不列入每天練習）
  readings: [
    { title: "Daily Conversation：Pam 的星期五", lines: [
      ["Fabian", "Hey, Pam. So, it's Friday morning, last day before the weekend. What are you doing today?", "嘿，Pam。今天星期五早上，週末前的最後一天。你今天要做什麼？"],
      ["Pam", "Well, I'm hungry, so I'm going to my favorite cafe to eat breakfast, then I'm going to work.", "嗯，我餓了，所以要去我最喜歡的咖啡店吃早餐，然後去上班。"],
      ["Fabian", "How long are you working today?", "你今天要工作多久？"],
      ["Pam", "For 5 hours - from ten in the morning until three this afternoon.", "五個小時，從早上十點到下午三點。"],
      ["Fabian", "That's not bad. What are you doing for the rest of the day?", "還不錯。那你今天剩下的時間要做什麼？"],
      ["Pam", "After work, I'm going shopping, then I'm making dinner with my friend Kurt. After dinner, we're going to watch a movie.", "下班後我要去逛街，然後跟朋友 Kurt 一起做晚餐。晚餐後我們要去看電影。"],
      ["Fabian", "That sounds like fun. I am working all day today, but for tonight I'm going to the new club that's opening downtown. Do you want to come after the movie?", "聽起來很好玩。我今天整天都要工作，不過今晚我要去市中心新開的那家店。看完電影要不要一起來？"],
      ["Pam", "Sure, that sounds like fun.", "好啊，聽起來很好玩。"]
    ]}
  ],

  // 講義填空（Part 5 對話＋頻率）
  cloze: [
    ["It's Friday morning, last day before the ___.", ["weekend", "weekday"], 0],
    ["I'm going to my ___ cafe to eat breakfast.", ["favorite", "famous"], 0],
    ["How long are you ___ today?", ["working", "walking"], 0],
    ["For 5 hours, from ten in the morning ___ three.", ["until", "since"], 0],
    ["What are you doing for the ___ of the day?", ["rest", "best"], 0],
    ["After dinner, we're going to watch a ___.", ["movie", "moving"], 0],
    ["Sure, that sounds like ___.", ["fun", "funny"], 0],
    ["I do it ___ on my mood.", ["depending", "deciding"], 0],
    ["I go hiking ___ a week.", ["once", "one"], 0],
    ["Thank you, but I'll ___.", ["pass", "past"], 0]
  ],

  // 今天的口說練習：一天一句（週一到週日）
  kidLines: [
    ["I usually get up at 8 on weekdays.", "我平日通常八點起床。"],
    ["I'm a night owl, so I often stay up late.", "我是夜貓子，所以常常熬夜。"],
    ["I usually eat congee for breakfast.", "我早餐通常吃粥。"],
    ["I like to binge-watch TV series on weekends.", "我週末喜歡追劇。"],
    ["I go hiking once a month. It depends on my mood.", "我一個月健行一次，看我心情。"],
    ["Would you like to hang out this weekend?", "這週末想一起出去玩嗎？"],
    ["I just want to chill out at home today.", "我今天只想在家耍廢。"]
  ]
},

{
  id: "2026-12-01",
  date: "2026-12-01",
  title: "Let's Go Shopping",
  titleZh: "服裝購物（A1-W4）",
  icon: "👗",

  vocabSets: [
    { name: "購物・生活補充", words: [
      ["try on", "試穿", "Can I try this one on?", "我可以試穿這件嗎？"],
      ["fitting room", "試衣間", "The fitting room is right over there.", "試衣間就在那邊。"],
      ["return", "退貨", "I want to return this shirt. It's too small.", "我想退這件襯衫，太小了。"],
      ["It depends on…", "要看…／看情況", "It depends on the condition.", "要看狀況。", "回答 Do you mind…? 很好用"],
      ["second-hand goods", "二手商品", "I don't mind second-hand goods.", "我不介意二手商品。"],
      ["new arrivals", "新品", "We have some new arrivals on the left.", "左邊有一些新品。"],
      ["physical store", "實體店", "I like to try clothes on in physical stores.", "我喜歡在實體店試穿衣服。", "[ˈfɪzɪkəl]"],
      ["online shop", "網路商店", "Online shops are convenient, but returns are a hassle.", "網購很方便，但退貨很麻煩。"],
      ["shopping mall", "購物中心", "We went to the shopping mall on Sunday.", "我們星期天去了購物中心。"],
      ["outlet", "暢貨中心（Outlet）", "Things are cheaper at outlets.", "Outlet 的東西比較便宜。"],
      ["department store", "百貨公司", "The department store has a big sale.", "百貨公司在大特價。"],
      ["perfume", "香水", "I don't wear perfume every day.", "我不是每天擦香水。"],
      ["fabric refresher", "衣物芳香噴霧", "I spray fabric refresher on my coat.", "我在大衣上噴衣物芳香噴霧。"],
      ["gathering", "聚會", "I'm going to a family gathering this weekend.", "這週末我要去家庭聚會。", "飲料聚、聚餐、寵物聚都可以用"],
      ["relieved and relaxed", "放心又放鬆", "After the project, I felt relieved and relaxed.", "專案結束後我覺得放心又放鬆。"],
      ["keep it simple", "保持簡單", "When I get dressed, I keep it simple.", "穿衣服我都保持簡單。"],
      ["classic", "經典的", "It's a classic. It's never out of style.", "這是經典款，永遠不退流行。", "classical 是「古典的」（如古典音樂）"],
      ["expensive", "貴的", "Wow, that's expensive.", "哇，好貴。"],
      ["cheap", "便宜的", "These shoes are cheap but nice.", "這雙鞋便宜又好看。"]
    ]},
    { name: "上衣・外套", words: [
      ["crew neck T-shirt", "圓領短袖", "I wear a white crew neck T-shirt almost every day.", "我幾乎每天都穿白色圓領短袖。"],
      ["knit top", "針織衫", "This knit top is soft and warm.", "這件針織衫又軟又暖。", "也說 knitted sweater"],
      ["jersey", "球衣", "My son wants a basketball jersey with the number 18.", "我兒子想要一件 18 號的籃球衣。", "也說 sports jersey"],
      ["oversized T-shirt", "寬版 T 恤", "Oversized T-shirts are comfortable for working at home.", "在家工作穿寬版 T 很舒服。"],
      ["wool sweater", "毛線衣", "I need a wool sweater for this winter.", "我這個冬天需要一件毛線衣。", "也說 knitted pullover"],
      ["chiffon blouse", "雪紡紗上衣", "A chiffon blouse is light and cool in summer.", "雪紡紗上衣在夏天很輕又涼。"],
      ["silk blouse", "絲質上衣", "I wear a silk blouse to formal meetings.", "正式會議時我會穿絲質上衣。"],
      ["tracksuit", "運動服（成套）", "He wears a tracksuit to the gym.", "他穿運動服去健身房。", "也說 sportswear / workout outfit"],
      ["tank top", "無袖背心", "It's too hot today, so I'm wearing a tank top.", "今天太熱了，所以我穿無袖背心。", "也說 sleeveless top"],
      ["shirt", "襯衫", "He wears a shirt and tie to work.", "他穿襯衫打領帶去上班。", "男性常用 shirt，女性可用 blouse"],
      ["hoodie", "帽 T", "I love wearing a hoodie on weekends.", "我週末很愛穿帽 T。"],
      ["sweatshirt", "圓領長袖（大學 T）", "This gray sweatshirt goes with everything.", "這件灰色大學 T 很百搭。"],
      ["hooded jacket", "連帽外套", "Take your hooded jacket. It might rain.", "帶你的連帽外套，可能會下雨。", "hooded + 名詞 = 有帽子的…"],
      ["jacket", "夾克", "I'm looking for a new jacket for the fall season.", "我在找一件秋天穿的新夾克。"],
      ["coat", "大衣", "Don't forget your coat. It's cold outside.", "別忘了大衣，外面很冷。"],
      ["down jacket", "羽絨衣", "A down jacket keeps me warm in Japan.", "在日本羽絨衣讓我很保暖。"],
      ["trench coat", "風衣", "A beige trench coat never goes out of style.", "米色風衣永遠不退流行。"],
      ["thermal clothing", "發熱衣", "I wear thermal clothing under my shirt in winter.", "冬天我會在襯衫裡面穿發熱衣。"],
      ["suit", "西裝", "He wore a suit to the wedding.", "他穿西裝去參加婚禮。", "suit [sut] 西裝；suite [swit] 套房，拼法像但音不同"],
      ["sweater / jumper", "毛衣", "This sweater is only $39.99.", "這件毛衣只要 39.99 元。", "jumper 是英式說法"]
    ]},
    { name: "褲子・襪子・配件", words: [
      ["shorts", "短褲", "Let's wear shorts to the beach.", "我們穿短褲去海邊吧。"],
      ["sweatpants", "運動褲（棉質）", "I wear sweatpants at home.", "我在家穿運動褲。", "也說 joggers / track pants"],
      ["cotton pants", "棉褲", "Cotton pants are good for hot weather.", "棉褲適合熱天穿。", "也說 cotton trousers"],
      ["jeans", "牛仔褲", "These jeans fit me well.", "這件牛仔褲很合身。", "也說 denim pants"],
      ["chinos", "休閒褲（卡其褲）", "Chinos look nice with a shirt.", "卡其褲配襯衫很好看。", "也說 casual pants"],
      ["cargo pants", "工作褲（多口袋）", "Cargo pants have a lot of pockets.", "工作褲有很多口袋。", "也說 work pants"],
      ["overalls", "吊帶褲", "My son looks so cute in overalls.", "我兒子穿吊帶褲好可愛。", "也說 dungarees（老師：比較少人講）"],
      ["leggings", "緊身褲", "I wear leggings to yoga class.", "我穿緊身褲去上瑜伽課。", "也說 skinny pants / tights"],
      ["ankle socks", "短襪", "I like ankle socks with sneakers.", "我喜歡短襪配球鞋。", "也說 low-cut socks"],
      ["knee-high socks", "長襪（及膝）", "Knee-high socks keep my legs warm.", "及膝長襪讓我的腿很暖。", "也說 long socks"],
      ["stockings", "長襪／絲襪", "She's wearing black stockings with a skirt.", "她穿黑絲襪配裙子。"],
      ["briefs", "三角內褲", "Briefs are on sale this week.", "三角內褲這週特價。"],
      ["boxers", "四角內褲", "He prefers boxers to briefs.", "他比較喜歡四角褲。", "也說 boxer shorts"],
      ["pajamas", "睡衣", "It's bedtime. Put on your pajamas.", "睡覺時間到了，穿上睡衣。", "pajamas 美式／pyjamas 英式"],
      ["bathrobe", "浴袍", "The hotel gives you a bathrobe.", "飯店會提供浴袍。", "也說 robe"],
      ["skirt", "裙子", "This skirt comes in black and red.", "這件裙子有黑色和紅色。"],
      ["scarf", "圍巾", "I always bring a scarf in winter.", "冬天我一定帶圍巾。"],
      ["cap / hat", "帽子", "Wear a hat. The sun is strong.", "戴帽子，太陽很大。", "cap 是有帽簷的棒球帽"]
    ]},
    { name: "鞋子", words: [
      ["sneakers", "球鞋", "I like to wear sneakers when I travel.", "旅行時我喜歡穿球鞋。"],
      ["sporty shoes", "運動鞋", "I like to wear sporty shoes when I go out.", "出門時我喜歡穿運動鞋。"],
      ["flats", "平底鞋", "Flats are easy to walk in.", "平底鞋好走。", "也說 flat shoes"],
      ["slippers", "拖鞋", "Please wear slippers in the house.", "在家裡請穿拖鞋。"],
      ["flip flops", "夾腳拖", "I wear flip flops in summer.", "夏天我穿夾腳拖。"],
      ["high heels", "高跟鞋", "High heels look nice, but my feet hurt.", "高跟鞋很好看，但我腳很痛。"],
      ["short heels", "低跟鞋", "Short heels are more comfortable for work.", "上班穿低跟鞋比較舒服。"],
      ["boots", "靴子", "I like to wear boots in winter.", "冬天我喜歡穿靴子。"],
      ["canvas shoes", "帆布鞋", "Canvas shoes go well with jeans.", "帆布鞋很配牛仔褲。"],
      ["leather shoes", "皮鞋", "He wears leather shoes with his suit.", "他穿西裝配皮鞋。"],
      ["shoelaces", "鞋帶", "Your shoelaces are untied.", "你的鞋帶鬆了。", "They are untied. 鞋帶鬆了"]
    ]},
    { name: "材質・圖案", words: [
      ["fabric", "布料／衣料", "What kind of fabric is this?", "這是什麼布料？"],
      ["material", "材質", "I care about the material more than the brand.", "比起品牌，我更在意材質。"],
      ["cotton", "棉", "This shirt is 100% cotton.", "這件襯衫是百分之百純棉。"],
      ["silk / silky", "絲質（的）", "This scarf feels silky.", "這條圍巾摸起來滑滑的像絲。"],
      ["denim", "丹寧", "I have a denim jacket.", "我有一件丹寧外套。"],
      ["genuine leather", "真皮", "Is this bag genuine leather?", "這個包是真皮的嗎？", "也說 real leather"],
      ["linen", "亞麻", "Linen is cool in summer.", "亞麻在夏天很涼爽。"],
      ["faux leather", "合成皮", "Faux leather is cheaper and easy to clean.", "合成皮比較便宜又好清理。", "也說 synthetic leather；faux [fo]"],
      ["striped", "條紋的", "I like striped shirts.", "我喜歡條紋襯衫。"],
      ["plaid", "格紋的", "This plaid scarf looks classic.", "這條格紋圍巾很經典。", "也說 checkered"],
      ["plain", "素色的", "I prefer plain T-shirts.", "我比較喜歡素色 T 恤。", "也說 solid color"],
      ["polka-dotted", "點點的", "She has a polka-dotted dress.", "她有一件點點洋裝。", "也說 dotted"],
      ["text print T-shirt", "有文字的 T 恤", "My son likes text print T-shirts.", "我兒子喜歡有字的 T 恤。"],
      ["printed T-shirt", "有圖案的 T 恤", "This printed T-shirt has a cat on it.", "這件圖案 T 恤上面有一隻貓。"]
    ]},
    { name: "版型・風格・顏色", words: [
      ["oversized", "（尺寸）寬大的", "This jacket is a little oversized.", "這件夾克有點寬大。", "形容詞 adj."],
      ["fit", "剪裁／版型", "I like the fit. I'll take this one.", "我喜歡這個版型，我要這件。", "名詞 n."],
      ["slim fit", "修身版", "Slim fit shirts look neat.", "修身襯衫看起來很俐落。"],
      ["regular fit", "標準版", "I usually choose regular fit.", "我通常選標準版。"],
      ["loose fit", "寬鬆版", "Loose fit pants are comfortable.", "寬鬆版褲子很舒服。"],
      ["brand", "品牌", "What's your favorite brand?", "你最喜歡的品牌是什麼？", "名詞 n."],
      ["luxury goods", "精品", "I don't buy many luxury goods.", "我不太買精品。"],
      ["casual style", "休閒風", "I like casual style.", "我喜歡休閒風。"],
      ["formal style", "正式風", "I dress in formal style for meetings.", "開會時我穿正式一點。"],
      ["retro style", "復古風", "Retro style is popular again.", "復古風又流行回來了。"],
      ["old-school style", "懷舊風", "My dad still has an old-school style.", "我爸還是一身懷舊風。"],
      ["trendy style", "潮流風（很潮）", "Young people love trendy style.", "年輕人很愛潮流風。"],
      ["sporty style", "運動風", "Sporty style is easy to wear.", "運動風很好穿搭。"],
      ["colorful style", "多色系", "Colorful style makes me feel happy.", "多色系讓我心情很好。"],
      ["Dopamine style", "多巴胺穿搭", "Dopamine style uses bright and happy colors.", "多巴胺穿搭用明亮開心的顏色。"],
      ["Western style", "歐美風", "She likes Western style clothes.", "她喜歡歐美風的衣服。"],
      ["diva style", "天后風（華麗搶眼）", "Her diva style is very eye-catching.", "她的天后風很吸睛。"],
      ["strong vibe", "風格很強烈", "This outfit has a strong vibe.", "這套穿搭風格很強烈。"],
      ["low-key", "低調的", "I prefer a low-key style.", "我比較喜歡低調的風格。", "也說 low-profile"],
      ["vibrant colors", "鮮豔多彩的顏色", "Kids' clothes often have vibrant colors.", "小孩的衣服常常顏色很鮮豔。"],
      ["beige", "米色", "A beige coat goes with everything.", "米色大衣很百搭。"],
      ["neon color", "螢光色", "Neon colors are too bright for me.", "螢光色對我來說太亮了。"]
    ]},
    { name: "延伸：親子穿衣英文", extra: true, words: [
      ["put on", "穿上", "Put on your jacket. It's cold.", "穿上外套，好冷。"],
      ["take off", "脫掉", "Take off your shoes, please.", "請把鞋子脫掉。"],
      ["get dressed", "穿好衣服", "Let's get dressed. We're going out.", "我們來穿衣服，要出門囉。"],
      ["zip up", "拉上拉鍊", "Zip up your coat.", "把外套拉鍊拉起來。"],
      ["tie your shoelaces", "綁鞋帶", "Your shoelaces are untied. Let's tie them.", "你的鞋帶鬆了，我們來綁。"],
      ["inside out", "穿反了（裡外）", "Your shirt is inside out.", "你的衣服穿反了。"],
      ["Which one do you want?", "你要哪一件？", "Which one do you want, the red one or the blue one?", "你要哪一件？紅色還是藍色？"]
    ]}
  ],

  // 其他字義：這堂課以外的常見意思（英文在前、中文在後）
  meanings: {
    "try on": "try (v.) 嘗試、試吃；(n.) 一次嘗試 → Give it a try! 試試看！",
    "coat": "(v.) 塗上一層；(n.) 塗層、動物的毛皮 → a coat of paint 一層油漆",
    "down jacket": "down (adv.) 往下；(adj.) 心情低落的 → I feel down today. 我今天心情低落。",
    "physical store": "physical (adj.) 身體的、物理的 → physical exercise 身體運動",
    "gathering": "gather (v.) 收集、聚集 → Let's gather around. 大家靠過來。",
    "It depends on…": "depend on 依賴、信任 → You can depend on me. 你可以信任我。",
    "casual style": "casual (adj.) 隨意的、臨時的 → a casual job 臨時工作",
    "formal style": "formal (adj.) 正式的、正規的 → formal education 正規教育",
    "return": "(v.) 回來、歸還；(n.) 回程、報酬 → return a book 還書／return ticket 來回票",
    "fitting room": "fit (adj.) 健康的；(v.) 合身、放得進 → keep fit 保持健康",
    "second-hand goods": "second-hand (adj.) 間接的 → second-hand smoke 二手菸",
    "new arrivals": "arrival (n.) 抵達、到來 → arrival time 抵達時間",
    "outlet": "(n.) 插座、出口、發洩管道 → Is there an outlet here? 這裡有插座嗎？",
    "classic": "(n.) 經典作品 → This movie is a classic. 這部電影是經典。",
    "cheap": "(adj.) 小氣的（口語） → Don't be so cheap! 別那麼小氣！",
    "relieved and relaxed": "relief (n.) 鬆一口氣 → What a relief! 真是鬆了一口氣！",
    "jersey": "(n.) 針織布料 → jersey fabric 針織布",
    "tank top": "tank (n.) 坦克、水箱 → a fish tank 魚缸",
    "jacket": "(n.) 書的封套 → a book jacket 書封",
    "suit": "(v.) 適合 → That color suits you. 那個顏色很適合你。",
    "shirt": "keep your shirt on（口語）冷靜點",
    "shorts": "short (adj.) 短的、缺少的 → I'm short of money. 我錢不夠。",
    "overalls": "overall (adj.) 整體的 → overall, it was good 整體來說很好",
    "leggings": "leg (n.) 腿；一段行程 → the first leg of the trip 旅程的第一段",
    "ankle socks": "ankle (n.) 腳踝 → I hurt my ankle. 我扭傷腳踝了。",
    "briefs": "brief (adj.) 簡短的；(v.) 簡報 → a brief meeting 簡短的會議",
    "boxers": "boxer (n.) 拳擊手",
    "bathrobe": "robe (n.) 長袍、法袍",
    "skirt": "(v.) 繞過、迴避 → skirt the question 迴避問題",
    "scarf": "(v.) 狼吞虎嚥（英式口語） → scarf down lunch 狼吞虎嚥吃午餐",
    "cap / hat": "cap (n.) 瓶蓋、上限；(v.) 設上限 → a bottle cap 瓶蓋",
    "sneakers": "sneak (v.) 偷偷溜 → sneak out 偷溜出去",
    "flats": "flat (adj.) 平的；(n.) 公寓（英式） → a flat tire 爆胎",
    "slippers": "slip (v.) 滑倒 → Don't slip! 別滑倒！",
    "high heels": "heel (n.) 腳跟",
    "boots": "boot (v.) 開機；(n.) 後車廂（英式） → boot up the computer 開機",
    "shoelaces": "lace (n.) 蕾絲 → a lace dress 蕾絲洋裝",
    "fabric": "(n.) 結構、組織 → the fabric of society 社會結構",
    "material": "(n.) 資料、素材 → teaching materials 教材",
    "genuine leather": "genuine (adj.) 真誠的 → a genuine smile 真誠的微笑",
    "linen": "(n.) 床單、桌巾類 → bed linen 床單被套",
    "plain": "(adj.) 簡單的、明白的；(n.) 平原 → in plain English 用淺白的英文",
    "striped": "stripe (n.) 條紋",
    "fit": "(adj.) 健康的；(v.) 合身、適合 → This dress fits me. 這件洋裝很合身。",
    "slim fit": "slim (adj.) 苗條的、微小的 → a slim chance 機會渺茫",
    "loose fit": "loose (adj.) 鬆的、散開的 → a loose tooth 鬆動的牙齒",
    "brand": "(v.) 烙印、貼上標籤 → brand new 全新的",
    "luxury goods": "luxury (n.) 奢侈、享受 → a luxury hotel 豪華飯店",
    "sporty style": "sporty (adj.) 愛運動的",
    "low-key": "(adj.) 低調輕鬆的 → a low-key party 小型輕鬆的聚會",
    "vibrant colors": "vibrant (adj.) 有活力的 → a vibrant city 充滿活力的城市",
    "neon color": "neon (n.) 霓虹燈 → neon lights 霓虹燈",
    "put on": "put on weight 變胖",
    "take off": "(飛機) 起飛 → The plane takes off at 9. 飛機九點起飛。",
    "inside out": "know … inside out 非常熟悉 → She knows this city inside out. 她對這城市瞭若指掌。"
  },

  // 這週主練的 10 個單字：講義上紅筆圈的＋不足 10 個時補選（picked）。進度好再按「加碼」
  core: ["try on", "coat", "down jacket", "physical store", "gathering", "It depends on…", "casual style", "formal style", "return", "fitting room"],
  // 圈的不到 10 個時，幫她補選的（和圈的字、會話、主題題目有關）
  picked: ["return", "fitting room"],

  // 句型（替換練習）
  patterns: [
    { name: "喜歡穿", q: "Do you like to wear ___?", qzh: "你喜歡穿＿嗎？", a: "Yes, I like to wear ___.", azh: "喜歡，我喜歡穿＿。",
      fills: [["T-shirts", "T 恤"], ["hoodies", "帽 T"], ["jeans", "牛仔褲"], ["sneakers", "球鞋"], ["a coat in winter", "冬天穿大衣"], ["black and white clothes", "黑白色的衣服"], ["high heels", "高跟鞋", "Not really. They hurt my feet.", "不太喜歡，穿了腳痛。"]] },
    { name: "出門穿", q: "What do you like to wear when you go out?", qzh: "你出門喜歡穿什麼？", a: "I like to wear ___.", azh: "我喜歡穿＿。",
      fills: [["a suit jacket and pants", "西裝外套配褲子"], ["a hoodie and jeans", "帽 T 配牛仔褲"], ["a dress", "洋裝"], ["sporty shoes", "運動鞋"], ["a down jacket", "羽絨衣"], ["a trench coat", "風衣"]] },
    { name: "試穿", q: "Can I try ___ on?", qzh: "我可以試穿＿嗎？", a: "Sure! The fitting room is right over there.", azh: "當然！試衣間就在那邊。",
      fills: [["this one", "這件"], ["these jeans", "這件牛仔褲"], ["this coat", "這件大衣"], ["this skirt", "這件裙子"], ["these shoes", "這雙鞋", "Sure! Here you go.", "當然，給你。"]] },
    { name: "比較喜歡", q: "Do you prefer ___?", qzh: "你比較喜歡＿？", a: "",
      fills: [["something casual or more formal", "休閒還是正式", "Something casual.", "休閒一點的。"], ["physical stores or online shops", "實體店還是網購", "Physical stores. I can try things on.", "實體店，可以試穿。"], ["cotton or linen", "棉還是亞麻", "Cotton, please.", "棉的，謝謝。"], ["plain or striped", "素色還是條紋", "Plain. I keep it simple.", "素色，我喜歡簡單。"], ["sneakers or boots", "球鞋還是靴子", "Sneakers. They're comfortable.", "球鞋，比較舒服。"]] },
    { name: "多少錢", q: "How much is ___?", qzh: "＿多少錢？", a: "",
      fills: [["this jacket", "這件夾克", "It's $30.99.", "30.99 元。"], ["this hoodie", "這件帽 T", "It's $40.25.", "40.25 元。"], ["this scarf", "這條圍巾", "It's $25.55.", "25.55 元。"], ["this down jacket", "這件羽絨衣", "It's $140. Wow, that's expensive!", "140 元。哇，好貴！"], ["this skirt", "這件裙子", "It's $30.50.", "30.50 元。"]] },
    { name: "有沒有", q: "Do you have this in ___?", qzh: "這件有＿嗎？", a: "Let me check. Yes, here you go.", azh: "我看一下。有，給你。",
      fills: [["a smaller size", "小一號"], ["a bigger size", "大一號"], ["medium", "M 號"], ["black", "黑色"], ["another color", "別的顏色", "Sorry, it only comes in one color.", "抱歉，只有一個顏色。"]] },
    { name: "經驗", q: "Have you ever ___?", qzh: "你曾經＿嗎？", a: "",
      fills: [["returned anything", "退過貨", "Yes, I have. It was too small.", "有，太小了。"], ["bought clothes online", "網購衣服", "Yes, many times.", "有，很多次。"], ["bought second-hand goods", "買二手貨", "It depends on the condition.", "要看狀況。"], ["worn high heels all day", "整天穿高跟鞋", "Yes. My feet hurt so much!", "有，腳超痛！"]] },
    { name: "去哪買", q: "Where do you usually go shopping?", qzh: "你通常去哪裡買東西？", a: "I usually go shopping ___.", azh: "我通常＿買東西。",
      fills: [["at Uniqlo", "在 Uniqlo"], ["at outlets", "在 Outlet"], ["at department stores", "在百貨公司"], ["online", "在網路上"], ["at shopping malls", "在購物中心"]] },
    { name: "風格", q: "What kind of style do you like?", qzh: "你喜歡什麼風格？", a: "I like ___.", azh: "我喜歡＿。",
      fills: [["casual style", "休閒風"], ["formal style", "正式風"], ["sporty style", "運動風"], ["retro style", "復古風"], ["Dopamine style", "多巴胺穿搭"], ["a low-key style", "低調的風格"]] }
  ],

  // 字根字首字尾
  roots: [
    { word: "oversized", for: ["oversized", "oversized T-shirt"], parts: [["over-", "pre", "超過"], ["size", "word", "尺寸"], ["-d", "suf", "形容詞"]], meaning: "超過尺寸 → 寬大的", more: [["overtime", "加班"], ["overweight", "過重"], ["overseas", "海外"]] },
    { word: "sleeveless", for: ["tank top"], parts: [["sleeve", "word", "袖子"], ["-less", "suf", "沒有…的"]], meaning: "沒有袖子的 → 無袖", more: [["careless", "粗心的"], ["endless", "無止盡的"], ["homeless", "無家可歸的"]] },
    { word: "untied", for: ["shoelaces"], parts: [["un-", "pre", "相反、解開"], ["tie", "word", "綁"], ["-d", "suf", "形容詞（被…的）"]], meaning: "綁的相反 → 鬆開的", more: [["unzip", "拉開拉鍊"], ["unlock", "解鎖"], ["unhappy", "不開心"]] },
    { word: "expensive", for: ["expensive"], parts: [["ex-", "pre", "出去"], ["pens", "root", "付錢、秤重"], ["-ive", "suf", "形容詞"]], meaning: "要付出很多錢的 → 貴的", more: [["expense", "開銷"], ["pension", "退休金"]] },
    { word: "physical", for: ["physical store"], parts: [["physic", "root", "自然、身體"], ["-al", "suf", "形容詞：…的"]], meaning: "實體的、身體的", more: [["natural", "自然的"], ["personal", "個人的"]] },
    { word: "formal / informal", for: ["formal style"], parts: [["in-", "pre", "不"], ["form", "word", "形式"], ["-al", "suf", "形容詞"]], meaning: "照形式的 → 正式；不照形式 → 非正式", more: [["normal", "正常的"], ["uniform", "制服（uni- 一個＋form）"]] },
    { word: "casual", for: ["casual style"], parts: [["cas", "root", "落下、碰巧發生"], ["-ual", "suf", "形容詞"]], meaning: "碰巧的 → 隨意的、休閒的", more: [["case", "情況"], ["usual", "平常的"]] },
    { word: "arrival", for: ["new arrivals"], parts: [["arrive", "word", "到達"], ["-al", "suf", "名詞"]], meaning: "到達這件事 → 新到的貨", more: [["survival", "生存"], ["approval", "同意"]] },
    { word: "department", for: ["department store"], parts: [["de-", "pre", "分開"], ["part", "root", "部分"], ["-ment", "suf", "名詞"]], meaning: "分成一部分一部分 → 部門、百貨公司", more: [["apartment", "公寓"], ["partner", "夥伴"]] },
    { word: "synthetic", for: ["faux leather"], parts: [["syn-", "pre", "一起"], ["thet", "root", "放"], ["-ic", "suf", "形容詞"]], meaning: "放在一起做成的 → 合成的", more: [["sympathy", "同情（sym- 一起＋感覺）"], ["system", "系統"]] },
    { word: "relieved", for: ["relieved and relaxed"], parts: [["re-", "pre", "再、回"], ["liev", "root", "輕"], ["-ed", "suf", "形容詞（感到…的）"]], meaning: "又變輕了 → 鬆一口氣的", more: [["relax", "放鬆（re-＋lax 鬆）"], ["return", "回來"]] },
    { word: "classic / classical", for: ["classic"], parts: [["class", "word", "等級"], ["-ic / -ical", "suf", "形容詞"]], meaning: "最高等級的 → 經典的；classical 是古典的", more: [["basic", "基本的"], ["musical", "音樂的"]] },
    { word: "comfortable", for: [], parts: [["com-", "pre", "一起"], ["fort", "root", "力量、強"], ["-able", "suf", "能夠…的"]], meaning: "能給你力量的 → 舒服的", more: [["washable", "可水洗的"], ["enjoyable", "令人愉快的"]] }
  ],

  // 片語：老師教的好用片語
  phrases: [
    ["I'm just looking around.", "我先隨便看看。", "Thanks, I'm just looking around for now.", "謝謝，我先隨便看看。"],
    ["Take your time.", "慢慢來、不急。", "No problem, take your time.", "沒問題，慢慢看。"],
    ["I really appreciate that.", "真的很感謝。", "Thanks, I really appreciate that.", "謝謝，真的很感謝。"],
    ["Sure thing.", "沒問題、當然。", "Can you help me? Sure thing.", "可以幫我嗎？當然。"],
    ["I'll take this one.", "我要這個（買這個）。", "I like the fit. I'll take this one.", "我喜歡這個版型，我要這件。"],
    ["It's never out of style.", "永遠不退流行。", "A white shirt is never out of style.", "白襯衫永遠不退流行。"],
    ["I'll let you know.", "我再跟你說。", "I'll let you know if I find something I like.", "看到喜歡的我再跟你說。"],
    ["Enjoy your shopping!", "購物愉快！", "Sure thing. Enjoy your shopping!", "沒問題，購物愉快！"]
  ],

  dialogues: [
    { title: "Conversation 1：先隨便看看", lines: [
      ["A", "Hi there! Welcome to our store. Can I help you find anything today?", "嗨！歡迎光臨。今天有什麼需要幫忙找的嗎？"],
      ["B", "Oh, thank you. I'm just looking around for now.", "喔，謝謝。我先隨便看看。"],
      ["A", "No problem! We have some new arrivals on the left if you're interested.", "沒問題！有興趣的話，左邊有一些新品。"],
      ["B", "That's nice, thank you, but I'd like to browse on my own for a bit.", "很好，謝謝，不過我想先自己逛一下。"],
      ["A", "Of course, take your time. I'll be right here if you need any help.", "當然，慢慢看。需要幫忙的話我就在這裡。"],
      ["B", "Thanks, I really appreciate that. I just want to look quietly for now.", "謝謝，很感謝。我現在只想安靜看看。"],
      ["A", "Sure thing. Enjoy your shopping!", "沒問題，祝你購物愉快！"],
      ["B", "Thank you, I'll let you know if I find something I like.", "謝謝，看到喜歡的我再跟你說。"]
    ]},
    { title: "Conversation 2：買秋天的夾克", lines: [
      ["A", "Hi there! Welcome to our store. Are you looking for anything in particular today?", "嗨！歡迎光臨。今天有特別在找什麼嗎？"],
      ["B", "Hi! Yes, I'm looking for a new jacket for the fall season.", "嗨！有，我在找一件秋天穿的新夾克。"],
      ["A", "Sure! Do you prefer something casual or more formal?", "好的！你喜歡休閒一點還是正式一點的？"],
      ["B", "Something casual, maybe a denim or bomber jacket.", "休閒一點的，也許丹寧或飛行外套。"],
      ["A", "Great choice. We have both styles over here. What size do you usually wear?", "好選擇。這兩種這邊都有。你通常穿幾號？"],
      ["B", "Medium, I think. Can I try this one on?", "我想是 M。我可以試穿這件嗎？"],
      ["A", "Of course! The fitting room is right over there.", "當然！試衣間就在那邊。"],
      ["B", "Thanks! Oh, I like the fit. I'll take this one.", "謝謝！喔，我喜歡這個版型，我要這件。"]
    ]},
    { title: "Conversation 3：Paul 買衣服", lines: [
      ["Paul", "Hello, I need to buy some clothes.", "你好，我需要買些衣服。"],
      ["Tanya", "Okay, I can help you. What do you need?", "好的，我可以幫你。你需要什麼？"],
      ["Paul", "I need something to wear for work.", "我需要上班穿的衣服。"],
      ["Tanya", "How about this suit?", "這套西裝怎麼樣？"],
      ["Paul", "No, I don't like it. It's too plain. Can I look at that shirt over there?", "不，我不喜歡，太素了。我可以看那邊那件襯衫嗎？"],
      ["Tanya", "Of course. That's a classic. It is never out of style.", "當然。那是經典款，永遠不退流行。"],
      ["Paul", "Yes, I like this shirt better. I'll buy it. What does it cost?", "對，我比較喜歡這件襯衫。我要買，多少錢？"],
      ["Tanya", "The price is NT$600.", "價格是新台幣 600 元。"],
      ["Paul", "Thank you. Now can you show me some pants?", "謝謝。那可以給我看一些褲子嗎？"],
      ["Tanya", "These pants are new and modern.", "這些褲子是新款，很時尚。"],
      ["Paul", "They're nice. What do they cost?", "很好看。多少錢？"],
      ["Tanya", "They're NT$1,200.", "新台幣 1,200 元。"],
      ["Paul", "Wow, that's expensive. Do you have anything for less than that?", "哇，好貴。有便宜一點的嗎？"],
      ["Tanya", "What about these? They are only NT$800. You can try them on for size if you like.", "這些呢？只要 800 元。你喜歡的話可以試穿看看尺寸。"],
      ["Paul", "Thank you.", "謝謝。"]
    ]}
  ],

  // 會話 3 的選字填空（講義原題）
  cloze: [
    ["Hello, I need to buy some ___.", ["clothes", "clothing"], 0],
    ["I need something to wear for ___.", ["school", "work"], 1],
    ["That's a ___. It is never out of style.", ["classic", "classical"], 0],
    ["I'll buy it. What does it ___?", ["cause", "cost"], 1],
    ["These pants are new and ___.", ["trendy", "modern"], 1],
    ["Wow, that's ___.", ["cheap", "expensive"], 1],
    ["You can try them on for ___ if you like.", ["site", "size"], 1],
    ["I like to wear ___. （我喜歡穿球鞋）", ["slippers", "sneakers"], 1],
    ["I like to wear ___. （我喜歡穿長襪）", ["socks", "stockings"], 1],
    ["I like to wear ___. （我喜歡穿夾腳拖）", ["flip flops", "sneakers"], 0]
  ],

  // 今天對孩子說：一天一句（週一到週日），配合這週主題
  kidLines: [
    ["Put on your coat. It's cold outside.", "穿上大衣，外面很冷。"],
    ["Which one do you want to wear today?", "你今天想穿哪一件？"],
    ["Let's try it on.", "我們來試穿看看。"],
    ["Your shoelaces are untied. Let me tie them.", "你的鞋帶鬆了，我幫你綁。"],
    ["Take off your shoes, please.", "請把鞋子脫掉。"],
    ["Let's go shopping together!", "我們一起去逛街吧！"],
    ["Time to put on your pajamas.", "該換睡衣囉。"]
  ]
}
];
