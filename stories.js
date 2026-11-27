
// ========================================
// StoryLearn
// stories.js
// ストーリー・英単語・学習問題データ
// ========================================

// 単語データ作成用
function word(meaning, example) {
    return { meaning, example };
}

// クイズデータ作成用
// answerは正解の番号（0から開始）
function question(type, text, options, answer, explanation) {
    return {
        type,
        question: text,
        options,
        answer,
        explanation
    };
}

// ========================================
// ストーリーデータ
// ========================================

const stories = [

    // ====================================
    // A1 - 01 桃太郎
    // ====================================

    {
        id: "momotaro",
        title: "Momotaro",
        japaneseTitle: "桃太郎",
        level: "A1",
        genre: "folktale",
        description: "桃から生まれた男の子と仲間たちの冒険。",
        cover: "images/momotaro.jpg",
        sticker: "🍑",
        stickerName: "Peach Hero",
        color: "#F5D3D8",
        readingTime: 3,
        source: "日本の伝承昔話・独自再話",
        themes: ["友情", "冒険", "協力"],
        grammar: ["基本動詞", "過去形", "can"],

        pages: [
            `Once upon a time, there was an old man and an old woman.

They lived in a small house.

One day, the old woman went to the river.

She saw a big peach in the water.

She took it home.`,

            `The old man and the old woman opened the peach.

There was a little boy inside!

They were very happy.

They called him Momotaro.

Momotaro grew up to be a strong boy.`,

            `One day, Momotaro said, "I want to help our village."

He took some rice cakes and left home.

On the way, he met a dog, a monkey, and a bird.

"Can you help me?" he asked.

"Of course!" they said.`,

            `They went to an island.

Some bad ogres lived there.

Momotaro and his friends worked together.

The ogres said, "We are sorry."

Momotaro took the treasure back to the village.

Everyone was happy.`
        ],

        vocabulary: {
            peach: word("桃", "I like peaches."),
            river: word("川", "The river is long."),
            village: word("村", "I live in a small village."),
            strong: word("強い", "He is very strong."),
            inside: word("中に", "The cat is inside the box."),
            together: word("一緒に", "Let's study together."),
            island: word("島", "They live on an island."),
            treasure: word("宝物", "We found a treasure."),
            help: word("助ける", "Can you help me?"),
            happy: word("幸せな・うれしい", "I am happy today."),
            ogres: word("鬼たち", "The ogres live on an island."),
            left: word("出発した・去った", "She left home early.")
        },

        quiz: [
            question(
                "phrase",
                '"Can you help me?" の意味は？',
                ["私を手伝ってくれますか？",
                 "どこに行きますか？",
                 "何を食べますか？"],
                0,
                "Can you ～? は相手にお願いするときに使います。"
            ),
            question(
                "phrase",
                '"Of course!" の意味は？',
                ["たぶん", "もちろん", "ごめんなさい"],
                1,
                "Of course! は快く承諾するときに使います。"
            ),
            question(
                "vocabulary",
                "together の意味は？",
                ["一人で", "すぐに", "一緒に"],
                2,
                "work together は協力するという意味です。"
            ),
            question(
                "reading",
                "Where did Momotaro find the ogres?",
                ["In a river", "On an island", "In his house"],
                1,
                "鬼たちは島に住んでいました。"
            )
        ],

        dictation: [
            "She saw a big peach in the water.",
            "Can you help me?",
            "Momotaro and his friends worked together."
        ]
    },


    // ====================================
    // A1 - 02 おむすびころりん
    // ====================================

    {
        id: "rolling-rice-ball",
        title: "The Rolling Rice Ball",
        japaneseTitle: "おむすびころりん",
        level: "A1",
        genre: "folktale",
        description: "おむすびがつないだ、おじいさんとネズミの物語。",
        cover: "images/rolling-rice-ball.jpg",
        sticker: "🍙",
        stickerName: "Happy Rice Ball",
        color: "#F5E7C8",
        readingTime: 3,
        source: "日本の伝承昔話・独自再話",
        themes: ["優しさ", "動物", "日常"],
        grammar: ["基本動詞", "過去形", "命令文"],

        pages: [
            `An old man went to the mountains.

He worked there every day.

At lunchtime, he sat under a tree.

He took out a rice ball.

"Oh, no!" he said.

The rice ball rolled down the hill.`,

            `The rice ball fell into a small hole.

The old man heard a song.

He looked into the hole.

There were many little mice.

They were singing and dancing.

"Come in!" said a mouse.`,

            `The mice gave him some food.

They danced with the old man.

He had a wonderful time.

"Thank you very much," he said.

The mice gave him a small box.`,

            `The old man went home.

He opened the box with his wife.

There was gold inside.

They were very happy.

The old man never forgot his little friends.`
        ],

        vocabulary: {
            mountain: word("山", "That mountain is high."),
            mountains: word("山々", "We walked in the mountains."),
            lunchtime: word("昼食の時間", "It is lunchtime."),
            rolled: word("転がった", "The ball rolled away."),
            hill: word("丘", "We walked up the hill."),
            hole: word("穴", "There is a hole in the ground."),
            mice: word("ネズミたち", "The mice are small."),
            mouse: word("ネズミ", "I saw a mouse."),
            wonderful: word("すばらしい", "Have a wonderful day."),
            gold: word("金", "The box is full of gold."),
            forgot: word("忘れた", "I forgot my bag."),
            heard: word("聞こえた", "I heard a song.")
        },

        quiz: [
            question(
                "phrase",
                '"Come in!" の意味は？',
                ["出ていって", "中に入って", "座って"],
                1,
                "Come in! は人を中へ招くときの表現です。"
            ),
            question(
                "phrase",
                '"Thank you very much." の意味は？',
                ["本当にありがとう",
                 "はじめまして",
                 "また明日"],
                0,
                "感謝の気持ちを丁寧に伝える表現です。"
            ),
            question(
                "vocabulary",
                "hole の意味は？",
                ["山", "箱", "穴"],
                2,
                "a small hole は小さな穴という意味です。"
            ),
            question(
                "reading",
                "What did the mice give the old man?",
                ["A small box", "A big tree", "A new house"],
                0,
                "ネズミたちは小さな箱を渡しました。"
            )
        ],

        dictation: [
            "He took out a rice ball.",
            "Thank you very much.",
            "The old man went home."
        ]
    },


    // ====================================
    // A1 - 03 かさじぞう
    // ====================================

    {
        id: "kasa-jizo",
        title: "The Kind Old Man",
        japaneseTitle: "かさじぞう",
        level: "A1",
        genre: "folktale",
        description: "雪の日に起きた、優しさが生んだ小さな奇跡。",
        cover: "images/kasa-jizo.jpg",
        sticker: "⛄",
        stickerName: "Winter Kindness",
        color: "#DCEAF3",
        readingTime: 3,
        source: "日本の伝承昔話・独自再話",
        themes: ["優しさ", "冬", "家族"],
        grammar: ["形容詞", "過去形", "基本会話"],

        pages: [
            `An old man and his wife lived in a small house.

They were poor.

It was a cold winter day.

The old man made some hats.

He went to town to sell them.`,

            `No one bought his hats.

He was sad.

On his way home, he saw six stone statues.

They were covered with snow.

"You must be cold," he said.`,

            `He put his hats on the statues.

But he had only five hats.

He put his own cloth on the last statue.

Then he went home.

His wife said, "You did a good thing."`,

            `That night, they heard a sound.

They opened the door.

There was a lot of food outside.

The stone statues had brought it.

The old man and his wife smiled.

"Thank you," they said.`
        ],

        vocabulary: {
            poor: word("貧しい", "The family was poor."),
            winter: word("冬", "I like winter."),
            cold: word("寒い・冷たい", "It is cold today."),
            hats: word("帽子", "These hats are nice."),
            sell: word("売る", "They sell flowers."),
            bought: word("買った", "I bought a book."),
            stone: word("石", "This stone is small."),
            statues: word("像", "There are six statues."),
            covered: word("覆われた", "The ground is covered with snow."),
            cloth: word("布", "This cloth is soft."),
            outside: word("外に", "The dog is outside."),
            brought: word("持ってきた", "She brought some food.")
        },

        quiz: [
            question(
                "phrase",
                '"On his way home" の意味は？',
                ["家に帰る途中で",
                 "家の中で",
                 "家を建てるとき"],
                0,
                "on one's way home は帰宅途中という意味です。"
            ),
            question(
                "phrase",
                '"You did a good thing." の意味は？',
                ["よく眠りましたね",
                 "良いことをしましたね",
                 "気をつけてください"],
                1,
                "相手の行動を褒める表現です。"
            ),
            question(
                "vocabulary",
                "sell の意味は？",
                ["作る", "買う", "売る"],
                2,
                "sell は売る、buy は買うという意味です。"
            ),
            question(
                "reading",
                "How many stone statues did he see?",
                ["Three", "Six", "Ten"],
                1,
                "おじいさんは6体のお地蔵さんを見ました。"
            )
        ],

        dictation: [
            "It was a cold winter day.",
            "You must be cold.",
            "You did a good thing."
        ]
    },


    // ====================================
    // A2 - 01 浦島太郎
    // ====================================

    {
        id: "urashima-taro",
        title: "Urashima Taro",
        japaneseTitle: "浦島太郎",
        level: "A2",
        genre: "folktale",
        description: "海の底にある不思議な宮殿と、時を越える冒険。",
        cover: "images/urashima-taro.jpg",
        sticker: "🐢",
        stickerName: "Ocean Explorer",
        color: "#C9E5EB",
        readingTime: 5,
        source: "日本の伝承昔話・独自再話",
        themes: ["海", "冒険", "時間"],
        grammar: ["過去形", "接続詞", "助動詞"],

        pages: [
            `Urashima Taro was a young fisherman who lived near the sea.

One morning, he saw some children playing with a turtle on the beach.

The turtle looked frightened.

"Please leave it alone," Taro said.

He carried the turtle back to the water and watched it swim away.`,

            `A few days later, a large turtle appeared beside his boat.

"Thank you for saving me," it said.

"I would like to take you to a beautiful palace under the sea."

Taro was surprised, but he decided to go with the turtle.

Soon, they arrived at a wonderful palace.`,

            `A princess welcomed Taro.

She gave him delicious food, and they watched colorful fish swimming around the palace.

Taro enjoyed every moment.

However, after a few days, he began to miss his family.

"I think it is time for me to go home," he said.`,

            `Before Taro left, the princess gave him a beautiful box.

"You can take this with you, but you must never open it," she explained.

Taro promised to follow her advice.

The turtle carried him back to the beach.

But everything looked different.`,

            `Taro could not find his house or his family.

An old villager told him that many years had passed.

Taro felt lonely and confused.

He forgot his promise and opened the box.

White smoke came out, and Taro suddenly became an old man.

He finally understood that time had moved differently under the sea.`
        ],

        vocabulary: {
            fisherman: word("漁師", "My grandfather was a fisherman."),
            turtle: word("カメ", "The turtle swims slowly."),
            frightened: word("おびえた", "The child looked frightened."),
            appeared: word("現れた", "A rainbow appeared."),
            palace: word("宮殿", "They visited a beautiful palace."),
            surprised: word("驚いた", "I was surprised by the news."),
            delicious: word("おいしい", "The food was delicious."),
            however: word("しかしながら", "However, I have a question."),
            miss: word("恋しく思う", "I miss my family."),
            promised: word("約束した", "She promised to help me."),
            advice: word("助言", "Thank you for your advice."),
            confused: word("困惑した", "I felt confused."),
            suddenly: word("突然", "It suddenly started to rain."),
            differently: word("異なるように", "People think differently.")
        },

        quiz: [
            question(
                "phrase",
                '"I would like to ～" はどのような表現？',
                ["～してはいけない",
                 "～したいです",
                 "～したことがある"],
                1,
                "I would like to は希望を丁寧に伝える表現です。"
            ),
            question(
                "phrase",
                '"It is time for me to go home." の意味は？',
                ["家に帰る時間です",
                 "家にいる時間がありません",
                 "家に帰りたくありません"],
                0,
                "It is time to ～ は～する時間だという意味です。"
            ),
            question(
                "vocabulary",
                "confused の意味は？",
                ["興奮した", "安心した", "困惑した"],
                2,
                "理解できず戸惑っている状態を表します。"
            ),
            question(
                "reading",
                "What did the princess tell Taro?",
                ["Never open the box.",
                 "Stay at the palace forever.",
                 "Find another turtle."],
                0,
                "姫は箱を決して開けないように伝えました。"
            )
        ],

        dictation: [
            "Thank you for saving me.",
            "I think it is time for me to go home.",
            "But everything looked different."
        ]
    },


    // ====================================
    // A2 - 02 鶴の恩返し
    // ====================================

    {
        id: "grateful-crane",
        title: "The Grateful Crane",
        japaneseTitle: "鶴の恩返し",
        level: "A2",
        genre: "folktale",
        description: "助けた鶴と不思議な女性が教えてくれる約束の大切さ。",
        cover: "images/grateful-crane.jpg",
        sticker: "🕊️",
        stickerName: "Wings of Gratitude",
        color: "#E7DDF3",
        readingTime: 5,
        source: "日本の伝承昔話・独自再話",
        themes: ["感謝", "約束", "優しさ"],
        grammar: ["過去形", "must", "because"],

        pages: [
            `One snowy evening, a young man was walking home through the forest.

He found a crane caught in a trap.

The bird could not move its wings.

"Don't worry. I will help you," he said.

He carefully freed the crane, and it flew into the sky.`,

            `That night, someone knocked on his door.

A young woman was standing outside in the snow.

"May I stay here tonight?" she asked.

The man welcomed her into his warm house.

As time passed, they became close and decided to live together.`,

            `One day, the woman said that she could make beautiful cloth.

She asked the man to prepare a small room for her.

"But you must promise not to look inside while I am working."

The man agreed.

After several days, she came out with wonderful cloth.`,

            `The man sold the cloth and earned enough money to buy food.

However, he became curious about how she made it.

One evening, he quietly opened the door.

To his surprise, a crane was sitting inside the room.

It was using its own feathers to make the cloth.`,

            `The woman explained that she was the crane he had saved.

"I wanted to thank you for your kindness," she said.

"But now you know my secret, so I must leave."

The man was deeply sorry.

He watched the crane fly away and remembered the importance of keeping a promise.`
        ],

        vocabulary: {
            crane: word("鶴", "A crane flew over the river."),
            trap: word("わな", "The bird was caught in a trap."),
            carefully: word("注意深く", "Please listen carefully."),
            freed: word("解放した", "They freed the bird."),
            knocked: word("ノックした", "Someone knocked on the door."),
            prepare: word("準備する", "I need to prepare dinner."),
            promise: word("約束・約束する", "I promise to help you."),
            agreed: word("同意した", "She agreed with me."),
            earned: word("稼いだ", "He earned some money."),
            enough: word("十分な", "We have enough time."),
            curious: word("好奇心がある", "I am curious about the story."),
            feathers: word("羽毛", "The bird has white feathers."),
            kindness: word("親切", "Thank you for your kindness."),
            secret: word("秘密", "Can you keep a secret?")
        },

        quiz: [
            question(
                "phrase",
                '"Don\'t worry." の意味は？',
                ["心配しないで",
                 "急いでください",
                 "忘れないで"],
                0,
                "相手を安心させるときによく使う表現です。"
            ),
            question(
                "phrase",
                '"May I stay here tonight?" の意味は？',
                ["今夜は出かけますか？",
                 "今夜ここに泊まってもいいですか？",
                 "今夜は寒いですか？"],
                1,
                "May I ～? は丁寧に許可を求める表現です。"
            ),
            question(
                "vocabulary",
                "curious の意味は？",
                ["疲れた", "怒った", "好奇心がある"],
                2,
                "be curious about ～ で～に興味があるという意味です。"
            ),
            question(
                "reading",
                "What did the crane use to make the cloth?",
                ["Leaves", "Its own feathers", "Paper"],
                1,
                "鶴は自分の羽を使って布を織っていました。"
            )
        ],

        dictation: [
            "Don't worry. I will help you.",
            "May I stay here tonight?",
            "I wanted to thank you for your kindness."
        ]
    },


    // ====================================
    // A2 - 03 手袋を買いに
    // ====================================

    {
        id: "buying-mittens",
        title: "Buying Mittens",
        japaneseTitle: "手袋を買いに",
        level: "A2",
        genre: "fairytale",
        description: "雪の夜、小さな子ぎつねが人間の町へ出かける。",
        cover: "images/buying-mittens.jpg",
        sticker: "🦊",
        stickerName: "Little Winter Fox",
        color: "#F2DDC5",
        readingTime: 5,
        source: "新美南吉『手袋を買いに』・独自再話",
        themes: ["家族", "冬", "勇気"],
        grammar: ["過去形", "間接疑問", "依頼表現"],

        pages: [
            `One winter morning, a little fox woke up and saw snow everywhere.

He ran outside and played happily.

After a while, his paws became very cold.

His mother looked at them and said, "You need some warm mittens."

She decided to take him to a town where humans lived.`,

            `When they reached the town, the mother fox became afraid.

She remembered an unpleasant experience with humans.

She changed one of her child's paws into a human hand.

"Show this hand to the shopkeeper," she said.

"Be careful not to show your fox paw."`,

            `The little fox walked through the quiet streets.

He found a shop with a warm light in its window.

He knocked on the door.

"Could I have a pair of mittens, please?" he asked.

But he accidentally showed his real fox paw.`,

            `The shopkeeper noticed that the customer was a fox.

However, he did not hurt him.

He checked the money and gave the little fox a pair of warm mittens.

The fox was surprised and happy.

He thanked the shopkeeper and left.`,

            `On his way home, the little fox heard a human mother singing to her child.

Her voice sounded gentle, just like his own mother's voice.

When he returned, he told his mother everything.

The mother fox wondered whether humans were really as frightening as she had believed.

They walked home together under the winter stars.`
        ],

        vocabulary: {
            mittens: word("ミトン型の手袋", "I wear mittens in winter."),
            paws: word("動物の足先", "The cat has soft paws."),
            reached: word("到着した", "We reached the station."),
            afraid: word("怖がっている", "Don't be afraid."),
            unpleasant: word("不快な", "It was an unpleasant experience."),
            experience: word("経験", "It was a good experience."),
            shopkeeper: word("店主", "The shopkeeper was kind."),
            accidentally: word("うっかり", "I accidentally dropped my phone."),
            customer: word("客", "The customer bought a book."),
            noticed: word("気づいた", "She noticed a small bird."),
            gentle: word("優しい・穏やかな", "He has a gentle voice."),
            wondered: word("～だろうかと思った", "I wondered where she was."),
            frightening: word("恐ろしい", "It was a frightening sound."),
            believed: word("信じていた", "She believed his story.")
        },

        quiz: [
            question(
                "phrase",
                '"Could I have ～, please?" はどんな場面で使う？',
                ["自己紹介するとき",
                 "買い物や注文をするとき",
                 "道に迷ったときだけ"],
                1,
                "買い物や飲食店で丁寧に注文する表現です。"
            ),
            question(
                "phrase",
                '"Be careful not to ～" の意味は？',
                ["～しないように気をつけて",
                 "～することが好き",
                 "～する必要がない"],
                0,
                "相手に注意を促す表現です。"
            ),
            question(
                "vocabulary",
                "accidentally の意味は？",
                ["静かに", "いつも", "うっかり"],
                2,
                "意図せず何かをしてしまったときに使います。"
            ),
            question(
                "reading",
                "How did the shopkeeper treat the little fox?",
                ["He chased him away.",
                 "He sold him some mittens.",
                 "He closed the shop."],
                1,
                "店主は子ぎつねに手袋を売ってくれました。"
            )
        ],

        dictation: [
            "You need some warm mittens.",
            "Could I have a pair of mittens, please?",
            "Her voice sounded gentle."
        ]
    },


    // ====================================
    // B1 - 01 かぐや姫
    // ====================================

    {
        id: "princess-kaguya",
        title: "The Tale of Princess Kaguya",
        japaneseTitle: "かぐや姫",
        level: "B1",
        genre: "folktale",
        description: "竹の中から現れた少女と、月へ帰るまでの物語。",
        cover: "images/princess-kaguya.jpg",
        sticker: "🌙",
        stickerName: "Moon Princess",
        color: "#E1DAF4",
        readingTime: 7,
        source: "『竹取物語』・独自再話",
        themes: ["家族", "別れ", "ファンタジー"],
        grammar: ["関係代名詞", "接続詞", "受動態"],

        pages: [
            `Long ago, an elderly bamboo cutter lived with his wife in a quiet village.

Although they had no children, they enjoyed a peaceful life together.

One afternoon, while cutting bamboo in the forest, the old man noticed a mysterious light coming from a bamboo stalk.

When he carefully opened it, he discovered a tiny girl who was shining like a star.

Believing that she was a gift from heaven, he brought her home.`,

            `The couple raised the girl as their own daughter and named her Kaguya.

To their astonishment, she grew into a beautiful young woman within a few months.

As news of her beauty spread throughout the country, many wealthy and powerful men came to visit her.

However, Kaguya was not interested in marrying any of them.

She valued the peaceful life she shared with her parents.`,

            `In order to discourage her visitors, Kaguya gave each man an extremely difficult task.

They were asked to find rare treasures from distant places.

Some tried to deceive her by bringing false treasures, while others returned without completing their tasks.

Kaguya refused every proposal.

Meanwhile, she began to spend more time looking at the moon, and her parents noticed that she seemed increasingly sad.`,

            `One evening, Kaguya finally revealed the truth.

She explained that she had originally come from the moon and that its people would soon return to collect her.

Although she loved her parents deeply, she was unable to change her fate.

Her father refused to accept the situation and asked for help.

Even the emperor sent guards to protect her, but Kaguya knew that their efforts would be useless.`,

            `On the night of the full moon, a brilliant light filled the sky.

A group of heavenly visitors descended to Earth.

Kaguya said goodbye to the people who had raised her and thanked them for their love.

Her parents could do nothing but watch as she slowly disappeared into the sky.

Although their time together had been short, the memories they shared would remain in their hearts forever.`
        ],

        vocabulary: {
            elderly: word("年配の", "An elderly woman helped me."),
            peaceful: word("穏やかな", "We spent a peaceful afternoon."),
            mysterious: word("不思議な", "There was a mysterious light."),
            stalk: word("植物の茎", "The flower has a long stalk."),
            discovered: word("発見した", "They discovered a new place."),
            astonishment: word("驚き", "To my astonishment, she won."),
            throughout: word("～の至るところに", "It rained throughout the country."),
            wealthy: word("裕福な", "He came from a wealthy family."),
            discourage: word("思いとどまらせる", "Don't let failure discourage you."),
            deceive: word("だます", "He tried to deceive them."),
            proposal: word("提案・求婚", "She refused his marriage proposal."),
            increasingly: word("ますます", "It became increasingly difficult."),
            revealed: word("明らかにした", "She revealed the truth."),
            fate: word("運命", "He accepted his fate."),
            descended: word("降りてきた", "The bird descended slowly."),
            remain: word("残る", "These memories will remain.")
        },

        quiz: [
            question(
                "phrase",
                '"In order to ～" の意味は？',
                ["～にもかかわらず",
                 "～するために",
                 "～した後で"],
                1,
                "目的を説明するときに使う表現です。"
            ),
            question(
                "phrase",
                '"be unable to ～" の意味は？',
                ["～することができない",
                 "～する予定である",
                 "～することに慣れている"],
                0,
                "何らかの理由で行動できないことを表します。"
            ),
            question(
                "vocabulary",
                "increasingly の意味は？",
                ["偶然に", "めったに", "ますます"],
                2,
                "物事の程度が次第に強くなることを表します。"
            ),
            question(
                "grammar",
                '"Although she loved her parents" の Although は？',
                ["理由を表す", "逆接を表す", "目的を表す"],
                1,
                "Although は～だけれども、という逆接を表します。"
            ),
            question(
                "reading",
                "Why did Kaguya have to leave?",
                ["She wanted to travel.",
                 "She disliked her village.",
                 "She had originally come from the moon."],
                2,
                "かぐや姫はもともと月から来た存在でした。"
            )
        ],

        dictation: [
            "She valued the peaceful life she shared with her parents.",
            "She was unable to change her fate.",
            "The memories they shared would remain in their hearts forever."
        ]
    },


    // ====================================
    // B1 - 02 ごんぎつね
    // ====================================

    {
        id: "gon-the-fox",
        title: "Gon the Little Fox",
        japaneseTitle: "ごんぎつね",
        level: "B1",
        genre: "fairytale",
        description: "いたずら好きなきつねが、償いを通して知る思いやり。",
        cover: "images/gon-the-fox.jpg",
        sticker: "🍂",
        stickerName: "Autumn Fox",
        color: "#F1D6B7",
        readingTime: 7,
        source: "新美南吉『ごん狐』・独自再話",
        themes: ["思いやり", "後悔", "すれ違い"],
        grammar: ["過去完了", "関係代名詞", "間接話法"],

        pages: [
            `Gon was a young fox who lived alone in the forest near a small village.

He often visited the village because he enjoyed playing tricks on people.

One day, after several days of heavy rain, Gon noticed a man named Hyoju catching fish in a river.

While Hyoju was looking away, Gon took an eel from his basket.

He thought it was simply another amusing trick and quickly disappeared into the forest.`,

            `Several days later, Gon discovered that Hyoju's mother had passed away.

He watched the villagers gather for her funeral.

Gon began to wonder whether Hyoju had caught the eel for his sick mother.

The thought made him feel terrible.

He realized that his careless behavior might have caused someone unnecessary suffering.

For the first time, he genuinely regretted one of his tricks.`,

            `Gon decided to make up for what he had done.

Every day, he collected chestnuts and mushrooms from the forest and secretly left them near Hyoju's house.

He hoped that these small gifts would make Hyoju's lonely life a little easier.

Hyoju was grateful for the mysterious gifts, but he had no idea who was bringing them.`,

            `One afternoon, Gon approached the house carrying another gift.

Unfortunately, Hyoju noticed the fox entering his home.

Remembering the trouble Gon had caused before, he assumed that the fox was planning another trick.

Without realizing Gon's true intentions, Hyoju shot him.

Gon fell to the ground, and the chestnuts scattered across the floor.`,

            `When Hyoju saw the chestnuts, he suddenly understood everything.

It had been Gon who had brought him gifts all along.

He looked at the little fox with sadness and asked whether he had been responsible for the gifts.

Gon gave a small nod.

Hyoju lowered his gun.

He finally understood Gon's kindness, but his understanding had come too late.`
        ],

        vocabulary: {
            tricks: word("いたずら", "The children played tricks."),
            eel: word("ウナギ", "He caught an eel."),
            amusing: word("面白い", "It was an amusing story."),
            funeral: word("葬儀", "They attended the funeral."),
            careless: word("不注意な", "It was a careless mistake."),
            unnecessary: word("不必要な", "Avoid unnecessary problems."),
            suffering: word("苦しみ", "They wanted to reduce suffering."),
            genuinely: word("心から", "I am genuinely sorry."),
            regretted: word("後悔した", "He regretted his decision."),
            chestnuts: word("栗", "We collected chestnuts."),
            mushrooms: word("キノコ", "She cooked some mushrooms."),
            secretly: word("ひそかに", "He secretly prepared a gift."),
            grateful: word("感謝している", "I am grateful for your help."),
            assumed: word("～だと思い込んだ", "I assumed he was busy."),
            intentions: word("意図", "She had good intentions."),
            scattered: word("散らばった", "The papers scattered everywhere."),
            responsible: word("責任がある", "Who is responsible for this?")
        },

        quiz: [
            question(
                "phrase",
                '"make up for ～" の意味は？',
                ["～を想像する",
                 "～を探す",
                 "～を埋め合わせる"],
                2,
                "失敗や不足を補うときに使う表現です。"
            ),
            question(
                "phrase",
                '"have no idea" の意味は？',
                ["まったく分からない",
                 "良い考えがある",
                 "忘れないようにする"],
                0,
                "何かについて全く知らないときに使います。"
            ),
            question(
                "vocabulary",
                "grateful の意味は？",
                ["心配している",
                 "感謝している",
                 "退屈している"],
                1,
                "be grateful for ～ で～に感謝しているという意味です。"
            ),
            question(
                "grammar",
                '"what he had done" の had done は？',
                ["現在進行形", "未来形", "過去完了形"],
                2,
                "過去のある時点より前の出来事を表します。"
            ),
            question(
                "reading",
                "Why did Gon bring gifts to Hyoju?",
                ["He wanted to make up for his mistake.",
                 "He wanted to sell them.",
                 "He wanted to play another trick."],
                0,
                "ごんは自分のいたずらを償おうとしていました。"
            )
        ],

        dictation: [
            "Gon decided to make up for what he had done.",
            "He had no idea who was bringing them.",
            "He finally understood Gon's kindness."
        ]
    },


    // ====================================
    // B1 - 03 注文の多い料理店
    // ====================================

    {
        id: "restaurant-many-orders",
        title: "The Restaurant of Many Orders",
        japaneseTitle: "注文の多い料理店",
        level: "B1",
        genre: "fairytale",
        description: "山奥の不思議なレストランで起こる奇妙な出来事。",
        cover: "images/restaurant-many-orders.jpg",
        sticker: "🐈",
        stickerName: "Mystery Restaurant",
        color: "#D8E5D8",
        readingTime: 7,
        source: "宮沢賢治『注文の多い料理店』・独自再話",
        themes: ["ミステリー", "冒険", "教訓"],
        grammar: ["受動態", "過去完了", "推量表現"],

        pages: [
            `Two wealthy young men went hunting in a remote mountain forest.

They had expected to enjoy an exciting adventure, but things did not go according to plan.

After wandering through the forest for hours, they became hungry and exhausted.

They could no longer find their way back.

Just as they were beginning to lose hope, they discovered a building with a sign that advertised a restaurant.`,

            `The men were delighted to find such a place in the middle of the forest.

They entered the building and found a series of doors, each carrying a written instruction.

The first message asked visitors to brush their hair and clean their shoes.

They thought the restaurant must have very high standards.

Without questioning the instructions, they continued into the building.`,

            `The next door instructed them to remove their coats and leave their belongings behind.

Another message told them to put cream on their faces and hands.

Although the instructions seemed unusual, the men assumed that these were special customs of an expensive restaurant.

They followed every order, imagining the delicious meal that would soon be served to them.`,

            `Eventually, they reached a door with a message asking them to cover themselves with salt.

At that moment, they began to understand the terrible truth.

The orders were not intended to prepare them for dinner.

Instead, the restaurant was preparing them to become dinner.

Behind the final door, they could hear strange voices discussing how they would cook the two visitors.`,

            `The men were terrified and tried desperately to escape, but they could not open the doors behind them.

Suddenly, their hunting dogs rushed into the building and frightened away the mysterious creatures.

The restaurant disappeared, leaving the men standing in the forest.

They eventually found their way home.

The experience had changed them completely, and they would never forget how their confidence and selfishness had led them into danger.`
        ],

        vocabulary: {
            wealthy: word("裕福な", "They were wealthy businessmen."),
            remote: word("人里離れた", "They visited a remote village."),
            wandering: word("歩き回ること", "We spent hours wandering around."),
            exhausted: word("疲れ切った", "I was exhausted after work."),
            advertised: word("宣伝した", "They advertised the new shop."),
            delighted: word("大喜びした", "She was delighted to see him."),
            series: word("一連のもの", "We watched a series of videos."),
            instruction: word("指示", "Read the instruction carefully."),
            instructions: word("指示・説明", "Follow the instructions."),
            standards: word("基準", "The school has high standards."),
            belongings: word("持ち物", "Please take your belongings."),
            unusual: word("珍しい・普通でない", "That is an unusual idea."),
            customs: word("習慣", "Every country has different customs."),
            eventually: word("最終的に", "We eventually found the station."),
            intended: word("意図された", "This message was intended for you."),
            terrified: word("ひどく怖がった", "The child was terrified."),
            desperately: word("必死に", "He desperately needed help."),
            confidence: word("自信", "Practice builds confidence."),
            selfishness: word("身勝手さ", "His selfishness caused problems.")
        },

        quiz: [
            question(
                "phrase",
                '"according to plan" の意味は？',
                ["計画どおりに",
                 "突然に",
                 "誰にも知らせずに"],
                0,
                "物事が予定どおりに進むことを表します。"
            ),
            question(
                "phrase",
                '"find their way back" の意味は？',
                ["新しい道を作る",
                 "帰り道を見つける",
                 "道を教える"],
                1,
                "find one's way back は元の場所に戻る道を見つけることです。"
            ),
            question(
                "vocabulary",
                "exhausted の意味は？",
                ["興味がある", "満足した", "疲れ切った"],
                2,
                "very tired より強い疲労を表します。"
            ),
            question(
                "grammar",
                '"The orders were not intended..." の文法は？',
                ["受動態", "現在完了形", "命令文"],
                0,
                "be動詞＋過去分詞による受動態です。"
            ),
            question(
                "reading",
                "What was the restaurant actually planning?",
                ["To serve a special meal.",
                 "To cook the two visitors.",
                 "To teach them how to hunt."],
                1,
                "料理店は2人の客自身を料理しようとしていました。"
            )
        ],

        dictation: [
            "Things did not go according to plan.",
            "They could no longer find their way back.",
            "The experience had changed them completely."
        ]
    }

];


// ========================================
// 共通英単語辞書
// ========================================

// 各物語の単語辞書にない基本単語を補う

const commonVocabulary = {
    a: word("一つの・ある", "I have a book."),
    an: word("一つの・ある", "I ate an apple."),
    the: word("その", "The book is on the desk."),
    i: word("私は", "I like English."),
    you: word("あなたは・あなたを", "You are kind."),
    he: word("彼は", "He likes music."),
    she: word("彼女は", "She reads books."),
    they: word("彼らは", "They are friends."),
    we: word("私たちは", "We study English."),
    it: word("それ", "It is beautiful."),
    his: word("彼の", "This is his book."),
    her: word("彼女の・彼女を", "This is her bag."),
    their: word("彼らの", "Their house is small."),
    my: word("私の", "This is my room."),
    your: word("あなたの", "Is this your pen?"),
    was: word("～だった", "I was happy."),
    were: word("～だった", "They were busy."),
    is: word("～である", "She is kind."),
    are: word("～である", "They are students."),
    had: word("持っていた・あった", "I had a dog."),
    have: word("持つ", "I have a book."),
    went: word("行った", "I went to school."),
    go: word("行く", "Let's go home."),
    saw: word("見た", "I saw a bird."),
    see: word("見る", "I can see the moon."),
    said: word("言った", "She said hello."),
    say: word("言う", "What did you say?"),
    took: word("取った・持っていった", "He took my bag."),
    take: word("取る・持っていく", "Take this book."),
    came: word("来た", "She came home."),
    come: word("来る", "Come here, please."),
    gave: word("与えた", "He gave me a present."),
    give: word("与える", "Give me a minute."),
    made: word("作った", "She made dinner."),
    make: word("作る", "Let's make a cake."),
    found: word("見つけた", "I found my key."),
    find: word("見つける", "Can you find it?"),
    looked: word("見た・～に見えた", "He looked happy."),
    look: word("見る", "Look at the sky."),
    opened: word("開けた", "She opened the door."),
    open: word("開ける", "Open your book."),
    lived: word("住んでいた", "He lived in Tokyo."),
    live: word("住む・生きる", "I live in Japan."),
    wanted: word("欲しかった・～したかった", "I wanted to help."),
    want: word("欲しい・～したい", "I want to learn English."),
    can: word("～できる", "I can swim."),
    could: word("～できた・～できるだろう", "She could read English."),
    must: word("～しなければならない", "You must be careful."),
    will: word("～するつもりだ", "I will help you."),
    would: word("～だろう・～したい", "I would like some tea."),
    old: word("年老いた・古い", "This is an old house."),
    young: word("若い", "He is young."),
    little: word("小さな・少しの", "A little bird is singing."),
    small: word("小さい", "This room is small."),
    big: word("大きい", "That dog is big."),
    beautiful: word("美しい", "It is a beautiful day."),
    happy: word("幸せな", "I am happy."),
    sad: word("悲しい", "She felt sad."),
    kind: word("親切な", "He is very kind."),
    good: word("良い", "Have a good day."),
    bad: word("悪い", "It was a bad day."),
    home: word("家・自宅", "I went home."),
    house: word("家", "This is my house."),
    family: word("家族", "I love my family."),
    friend: word("友達", "She is my friend."),
    friends: word("友達たち", "We are friends."),
    water: word("水", "Please drink some water."),
    food: word("食べ物", "The food is good."),
    day: word("日", "Have a nice day."),
    night: word("夜", "Good night."),
    time: word("時間", "What time is it?"),
    morning: word("朝", "Good morning."),
    evening: word("夕方・晩", "Good evening."),
    forest: word("森", "They walked in the forest."),
    tree: word("木", "The tree is tall."),
    sea: word("海", "I like the sea."),
    sky: word("空", "The sky is blue."),
    snow: word("雪", "Look at the snow."),
    door: word("ドア", "Close the door."),
    box: word("箱", "Open the box."),
    money: word("お金", "I need some money."),
    because: word("なぜなら", "I stayed home because it rained."),
    but: word("しかし", "I am tired, but I am happy."),
    and: word("そして・～と", "I like cats and dogs."),
    when: word("～するとき", "Call me when you arrive."),
    while: word("～している間", "I listened while she spoke."),
    before: word("～の前に", "Wash your hands before dinner."),
    after: word("～の後に", "See you after school."),
    with: word("～と一緒に", "I went with my friend."),
    without: word("～なしで", "He left without his bag."),
    never: word("決して～ない", "Never give up."),
    always: word("いつも", "I always study English."),
    again: word("もう一度", "Please say it again."),
    soon: word("すぐに", "See you soon."),
    finally: word("ついに", "We finally arrived."),
    very: word("とても", "It is very cold."),
    some: word("いくつかの", "I need some water."),
    many: word("多くの", "There are many books."),
    every: word("毎～・すべての", "I study every day."),
    only: word("～だけ", "I have only one book."),
    all: word("すべて", "We are all happy."),
    no: word("ない・いいえ", "There is no problem."),
    not: word("～ではない", "I am not tired."),
    in: word("～の中に", "The pen is in the bag."),
    on: word("～の上に", "The book is on the table."),
    at: word("～で・～に", "I am at school."),
    to: word("～へ・～するために", "I go to school."),
    from: word("～から", "I am from Japan."),
    of: word("～の", "A cup of tea."),
    for: word("～のために", "This is for you."),
    into: word("～の中へ", "She walked into the room."),
    out: word("外へ", "Let's go out."),
    up: word("上へ", "Stand up."),
    down: word("下へ", "Sit down."),
    back: word("戻って", "Come back soon."),
    away: word("離れて", "The bird flew away.")
};


// ========================================
// ジャンル名
// ========================================

const genreLabels = {
    folktale: "日本の昔話",
    fairytale: "童話",
    fantasy: "ファンタジー",
    mystery: "ミステリー",
    daily: "日常",
    romance: "恋愛",
    adventure: "冒険"
};


// ========================================
// 英語レベル情報
// ========================================

const levelInfo = {
    A1: {
        name: "入門",
        color: "#82AD96",
        description: "基本的な単語と短い英文"
    },
    A2: {
        name: "初級",
        color: "#EAC779",
        description: "日常会話と少し長い英文"
    },
    B1: {
        name: "中級",
        color: "#9176C8",
        description: "豊富な語彙と複雑な英文"
    }
};


// ========================================
// 学習目的
// ========================================

const goalLabels = {
    reading: "読解力",
    vocabulary: "語彙力",
    listening: "リスニング力",
    phrases: "英語の表現力"
};


// ========================================
// ストーリー検索用関数
// ========================================

function getStoryById(id) {
    return stories.find(story => story.id === id);
}

function getStoriesByLevel(level) {
    return stories.filter(story => story.level === level);
}

function getStoriesByGenre(genre) {
    return stories.filter(story => story.genre === genre);
}


// ========================================
// 英単語検索用関数
// ========================================

function getWordData(storyId, selectedWord) {

    const normalizedWord = selectedWord
        .toLowerCase()
        .replace(/[.,!?;:"“”‘’]/g, "")
        .trim();

    const story = getStoryById(storyId);

    // 作品専用の辞書を優先
    if (
        story &&
        Object.hasOwn(story.vocabulary, normalizedWord)
    ) {
        return story.vocabulary[normalizedWord];
    }

    // 共通辞書を検索
    if (Object.hasOwn(commonVocabulary, normalizedWord)) {
        return commonVocabulary[normalizedWord];
    }

    // 未登録の単語
    return {
        meaning: "この単語はまだ辞書に登録されていません。",
        example: "",
        missing: true
    };
}


// ========================================
// ストーリーの総語数
// ========================================

function getStoryWordCount(story) {
    return story.pages
        .join(" ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;
}


// ========================================
// データ読み込み確認
// ========================================

console.log("StoryLearn: ストーリーデータ読み込み完了");
console.log("収録作品数:", stories.length);
console.log("A1:", getStoriesByLevel("A1").length);
console.log("A2:", getStoriesByLevel("A2").length);
console.log("B1:", getStoriesByLevel("B1").length);

// ========================================
// 日本語翻訳データ
// ========================================

const storyTranslations = {

    "momotaro": [

        // 1ページ目
        [
            "昔々、おじいさんとおばあさんがいました。",
            "二人は小さな家に住んでいました。",
            "ある日、おばあさんは川へ行きました。",
            "水の中に大きな桃を見つけました。",
            "おばあさんはそれを家に持ち帰りました。"
        ],

        // 2ページ目
        [
            "おじいさんとおばあさんは桃を開きました。",
            "中には小さな男の子がいました！",
            "二人はとても喜びました。",
            "二人はその子を桃太郎と名付けました。",
            "桃太郎はたくましい男の子に成長しました。"
        ],

        // 3ページ目
        [
            "ある日、桃太郎は「村のみんなを助けたい」と言いました。",
            "彼はきび団子を持って家を出ました。",
            "途中で、犬、猿、鳥に出会いました。",
            "「僕を手伝ってくれますか？」と尋ねました。",
            "「もちろん！」と仲間たちは答えました。"
        ],

        // 4ページ目
        [
            "彼らは島へ行きました。",
            "そこには悪い鬼たちが住んでいました。",
            "桃太郎と仲間たちは協力しました。",
            "鬼たちは「ごめんなさい」と言いました。",
            "桃太郎は宝物を村へ持ち帰りました。",
            "みんな幸せになりました。"
        ]

    ]

};


// ========================================
// 追加単語辞書
// ========================================

Object.assign(commonVocabulary, {

    once: word(
        "かつて・一度",
        "I met him once."
    ),

    upon: word(
        "～の上に・～の時に",
        "Once upon a time, there was a king."
    ),

    there: word(
        "そこに・～がある",
        "There is a book on the desk."
    ),

    man: word(
        "男性",
        "He is a kind man."
    ),

    woman: word(
        "女性",
        "The woman is reading a book."
    ),

    boy: word(
        "男の子",
        "The boy likes soccer."
    ),

    called: word(
        "呼んだ・名付けた",
        "They called the dog Pochi."
    ),

    grew: word(
        "成長した",
        "The boy grew quickly."
    ),

    be: word(
        "～である・～になる",
        "I want to be a teacher."
    ),

    our: word(
        "私たちの",
        "This is our school."
    ),

    rice: word(
        "米・ご飯",
        "I eat rice every day."
    ),

    cakes: word(
        "ケーキ・餅など",
        "She made some rice cakes."
    ),

    way: word(
        "道・方法",
        "I met her on my way home."
    ),

    met: word(
        "会った・出会った",
        "I met my friend yesterday."
    ),

    dog: word(
        "犬",
        "I have a dog."
    ),

    monkey: word(
        "猿",
        "The monkey is in the tree."
    ),

    bird: word(
        "鳥",
        "A bird is singing."
    ),

    asked: word(
        "尋ねた・お願いした",
        "She asked me a question."
    ),

    course: word(
        "進路・課程（of courseで「もちろん」）",
        "Of course I can help you."
    ),

    worked: word(
        "働いた・取り組んだ",
        "We worked together."
    ),

    sorry: word(
        "申し訳ない",
        "I am sorry."
    ),

    everyone: word(
        "みんな・全員",
        "Everyone was happy."
    ),

    me: word(
        "私を・私に",
        "Please help me."
    ),

    him: word(
        "彼を・彼に",
        "I know him."
    )

});
