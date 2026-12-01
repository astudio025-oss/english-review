// 每週課程資料。新增一週＝在 LESSONS 陣列最前面加一個物件。
// 單字格式：[英文, 中文, 例句英文, 例句中文, 備註(可省略)]
window.LESSONS = [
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

  // 這週主練的 10 個單字：講義上紅筆圈的＋不足 10 個時補選（picked）。進度好再按「加碼」
  core: ["try on", "coat", "down jacket", "physical store", "gathering", "It depends on…", "casual style", "formal style", "return", "fitting room"],
  // 圈的不到 10 個時，幫她補選的（和圈的字、會話、主題題目有關）
  picked: ["return", "fitting room"],

  // 句型：每課 3 組
  patterns: [
    { en: "Can I try this one on?", zh: "我可以試穿這件嗎？",
      ex: [["Can I try this one on?", "我可以試穿這件嗎？"], ["Sure! The fitting room is right over there.", "當然！試衣間就在那邊。"]] },
    { en: "Do you prefer A or B?", zh: "你比較喜歡 A 還是 B？",
      ex: [["Do you prefer something casual or more formal?", "你喜歡休閒一點還是正式一點的？"], ["Something casual. I like casual style.", "休閒一點的，我喜歡休閒風。"]] },
    { en: "It depends on…", zh: "要看…（看情況）",
      ex: [["Do you mind second-hand goods?", "你介意二手商品嗎？"], ["It depends on the condition.", "要看狀況。"]] }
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
  ],

  // 主題練習：每課 3 題
  topics: [
    { q: "Where do you go shopping? Physical stores or online shops?", zh: "你都去哪裡買東西？實體店還是網購？",
      sample: ["I usually shop online. But for coats, I go to physical stores, so I can try them on.", "我通常網購。但買大衣我會去實體店，才能試穿。"],
      words: ["physical stores", "online shops", "try on", "coat"] },
    { q: "Do you mind second-hand goods?", zh: "你介意二手商品嗎？",
      sample: ["It depends on the condition. I don't mind second-hand books, but I prefer new clothes.", "要看狀況。我不介意二手書，但衣服我比較喜歡新的。"],
      words: ["It depends on…", "condition"] },
    { q: "Do you have any favorite dressing styles?", zh: "你有喜歡的穿搭風格嗎？",
      sample: ["I like casual style. But for a gathering or a meeting, I wear formal style.", "我喜歡休閒風。但聚會或開會時，我會穿正式一點。"],
      words: ["casual style", "formal style", "gathering"] }
  ]
}
];
