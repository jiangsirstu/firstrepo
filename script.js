// 預設單字數據
const defaultWords = [
    {
        word: "apple",
        translation: "蘋果",
        partOfSpeech: "名詞 (n.)",
        example: "I eat an apple every day.",
        rootAnalysis: "來自古英語 æppel，源自原始日耳曼語 *aplaz。"
    },
    {
        word: "book",
        translation: "書",
        partOfSpeech: "名詞 (n.)",
        example: "She reads a book before bed.",
        rootAnalysis: "來自古英語 bōc，源自原始日耳曼語 *bōkō。"
    },
    {
        word: "run",
        translation: "跑",
        partOfSpeech: "動詞 (v.)",
        example: "He likes to run in the park.",
        rootAnalysis: "來自古英語 rinnan，源自原始日耳曼語 *rinnaną。"
    },
    {
        word: "happy",
        translation: "快樂的",
        partOfSpeech: "形容詞 (adj.)",
        example: "She is happy today.",
        rootAnalysis: "來自古英語 hēpig，源自原始日耳曼語 *hapīgaz。"
    },
    {
        word: "school",
        translation: "學校",
        partOfSpeech: "名詞 (n.)",
        example: "Students go to school every day.",
        rootAnalysis: "來自古英語 scōl，源自拉丁語 schola。"
    },
    {
        word: "friend",
        translation: "朋友",
        partOfSpeech: "名詞 (n.)",
        example: "My best friend is Tom.",
        rootAnalysis: "來自古英語 frēond，源自原始日耳曼語 *frījąndz。"
    },
    {
        word: "water",
        translation: "水",
        partOfSpeech: "名詞 (n.)",
        example: "Drink plenty of water.",
        rootAnalysis: "來自古英語 wæter，源自原始日耳曼語 *watōr。"
    },
    {
        word: "play",
        translation: "玩",
        partOfSpeech: "動詞 (v.)",
        example: "Children play in the garden.",
        rootAnalysis: "來自古英語 plegian，源自原始日耳曼語 *plegōną。"
    },
    {
        word: "big",
        translation: "大的",
        partOfSpeech: "形容詞 (adj.)",
        example: "The elephant is big.",
        rootAnalysis: "來自古英語 bīg，源自原始日耳曼語 *bugjaz。"
    },
    {
        word: "house",
        translation: "房子",
        partOfSpeech: "名詞 (n.)",
        example: "They live in a big house.",
        rootAnalysis: "來自古英語 hūs，源自原始日耳曼語 *hūsą。"
    }
];

// 從 localStorage 加載添加的單字，並合併預設
let addedWords = JSON.parse(localStorage.getItem('addedWords')) || [];
let words = defaultWords.concat(addedWords);

// 渲染卡片
function renderCards() {
    const container = document.querySelector('.cards-container');
    container.innerHTML = '';
    words.forEach((wordData, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <h2>${wordData.word}</h2>
                </div>
                <div class="card-back">
                    <h3>${wordData.translation}</h3>
                    <p><strong>詞性：</strong>${wordData.partOfSpeech}</p>
                    <p><strong>例句：</strong>${wordData.example}</p>
                    <p><strong>字根分析：</strong>${wordData.rootAnalysis}</p>
                </div>
            </div>
        `;
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
        container.appendChild(card);
    });
}

// 初始化
renderCards();