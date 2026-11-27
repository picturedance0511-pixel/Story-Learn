
// ========================================
// StoryLearn
// script.js
// アプリのメイン処理
// ========================================

"use strict";


// ========================================
// 1. 基本設定
// ========================================

const STORAGE_KEY = "storylearn_data_v1";

const $ = id => document.getElementById(id);

const $$ = selector =>
    document.querySelectorAll(selector);

function createInitialData() {
    return {
        profile: null,
        progress: {},
        completed: [],
        vocabulary: [],
        stickers: [],
        quizResults: [],
        dictationResults: [],
        mistakes: [],
        history: []
    };
}

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        return saved
            ? { ...createInitialData(), ...JSON.parse(saved) }
            : createInitialData();

    } catch (error) {
        console.error("データ読み込みエラー", error);
        return createInitialData();
    }
}

let appData = loadData();

let currentStory = null;
let currentPage = 0;
let currentLevelFilter = "all";
let selectedWordData = null;

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

let reviewIndex = 0;
let reviewWords = [];

let dictationIndex = 0;
let dictationAnswered = false;

let toastTimer = null;


// ========================================
// 2. データ保存・共通処理
// ========================================

function saveData() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(appData)
        );
    } catch (error) {
        console.error(error);
        showToast("学習データを保存できませんでした");
    }
}

function addHistory(type, text) {
    appData.history.unshift({
        type,
        text,
        date: new Date().toISOString()
    });

    appData.history = appData.history.slice(0, 100);

    saveData();
}

function showToast(message) {
    const toast = $("toast");

    toast.textContent = message;
    toast.hidden = false;

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.hidden = true;
    }, 3000);
}

function escapeHTML(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatDate(date) {
    return new Date(date).toLocaleString("ja-JP", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function average(values) {
    if (!values.length) return null;

    return Math.round(
        values.reduce((sum, value) => sum + value, 0)
        / values.length
    );
}

function speakEnglish(text, rate = 1) {
    if (!("speechSynthesis" in window)) {
        showToast("このブラウザは音声読み上げに対応していません");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "en-US";
    utterance.rate = Number(rate);
    utterance.pitch = 1;

    const voices = speechSynthesis.getVoices();

    const englishVoice =
        voices.find(v => v.lang === "en-US") ||
        voices.find(v => v.lang.startsWith("en"));

    if (englishVoice) {
        utterance.voice = englishVoice;
    }

    utterance.onerror = event => {
        if (
            event.error !== "interrupted" &&
            event.error !== "canceled"
        ) {
            showToast("音声を再生できませんでした");
        }
    };

    speechSynthesis.speak(utterance);
}


// ========================================
// 3. 画面切り替え
// ========================================

function showPage(pageId) {

    if (!appData.profile && pageId !== "onboarding") {
        pageId = "onboarding";
    }

    const target = $(pageId);

    if (!target || !target.classList.contains("page")) {
        return;
    }

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

    $$(".page").forEach(page => {
        page.hidden = true;
    });

    target.hidden = false;

    $$(".nav-item, .bottom-nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    const onboarding = pageId === "onboarding";

    document.body.classList.toggle(
        "onboarding-mode",
        onboarding
    );

    window.scrollTo(0, 0);

    switch (pageId) {
        case "home":
            renderHome();
            break;

        case "library":
            renderLibrary();
            break;

        case "vocabulary":
            renderVocabulary();
            break;

        case "review":
            initializeReview();
            break;

        case "dictation":
            initializeDictation();
            break;

        case "stickers":
            renderStickers();
            break;

        case "ai":
            renderAI();
            break;

        case "profile":
            renderProfile();
            break;

        case "onboarding":
            fillProfileForm();
            break;
    }
}


// ========================================
// 4. 初回ヒアリング
// ========================================

function fillProfileForm() {
    if (!appData.profile) return;

    const profile = appData.profile;

    $("username").value = profile.name;
    $("english-level").value = profile.level;
    $("favorite-genre").value = profile.genre;
    $("learning-goal").value = profile.goal;
    $("study-time").value = profile.studyTime;
}

function handleOnboarding(event) {
    event.preventDefault();

    const name = $("username").value.trim();

    if (!name) {
        showToast("ニックネームを入力してください");
        return;
    }

    const selectedLevel = $("english-level").value;

    const isFirstTime = !appData.profile;

    appData.profile = {
        name,
        level: selectedLevel === "unknown"
            ? "A1"
            : selectedLevel,

        provisionalLevel: selectedLevel === "unknown",
        genre: $("favorite-genre").value,
        goal: $("learning-goal").value,
        studyTime: Number($("study-time").value),
        updatedAt: new Date().toISOString()
    };

    saveData();

    addHistory(
        "profile",
        isFirstTime
            ? "学習プロフィールを作成しました"
            : "学習プロフィールを更新しました"
    );

    updateHeader();

    showPage("home");

    showToast("あなたに合った物語を選びました！");
}

function updateHeader() {
    $("user-level").textContent =
        appData.profile?.level || "未設定";
}


// ========================================
// 5. 個別ストーリー推薦エンジン
// ========================================

// 現段階ではルールベースの推薦。
// 将来的に生成AIのAPIへ接続する。

const genreThemeMap = {
    folktale: [],
    fairytale: ["動物", "家族", "優しさ"],
    fantasy: ["ファンタジー", "時間", "冒険"],
    mystery: ["ミステリー", "すれ違い"],
    daily: ["日常", "家族", "冬"],
    romance: ["別れ", "感謝"],
    adventure: ["冒険", "勇気", "海"]
};

function getRecommendedLevel() {

    const levels = ["A1", "A2", "B1"];

    const baseLevel = appData.profile?.level || "A1";

    let index = levels.indexOf(baseLevel);

    if (index < 0) index = 0;

    // 同じ作品の繰り返し受験による偏りを抑える
    const latestByStory = new Map();

    appData.quizResults.forEach(result => {
        latestByStory.set(result.storyId, result);
    });

    const recentResults = [...latestByStory.values()]
        .filter(result =>
            getStoryById(result.storyId)?.level === baseLevel
        )
        .sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        )
        .slice(0, 3);

    const score = average(
        recentResults.map(result => result.percentage)
    );

    if (recentResults.length >= 2) {
        if (score >= 85 && index < levels.length - 1) {
            index++;
        } else if (score < 50 && index > 0) {
            index--;
        }
    }

    return levels[index];
}

function getWeakestArea() {

    const counts = {};

    appData.mistakes.forEach(mistake => {
        if (!mistake.resolved) {
            counts[mistake.type] =
                (counts[mistake.type] || 0) + 1;
        }
    });

    const sorted = Object.entries(counts)
        .sort((a, b) => b[1] - a[1]);

    return sorted.length ? sorted[0][0] : null;
}

function calculateStoryScore(story) {

    const profile = appData.profile;

    if (!profile) return 0;

    const levels = ["A1", "A2", "B1"];

    const recommendedLevel = getRecommendedLevel();

    const distance = Math.abs(
        levels.indexOf(story.level) -
        levels.indexOf(recommendedLevel)
    );

    let score = 0;

    // 英語レベルとの一致
    score += distance === 0 ? 50
        : distance === 1 ? 10
        : -25;

    // 好きなジャンルとの一致
    if (story.genre === profile.genre) {
        score += 25;
    }

    const preferredThemes =
        genreThemeMap[profile.genre] || [];

    story.themes.forEach(theme => {
        if (preferredThemes.includes(theme)) {
            score += 10;
        }
    });

    // 学習時間
    if (story.readingTime <= profile.studyTime) {
        score += 10;
    }

    // 未読作品を優先
    if (!appData.completed.includes(story.id)) {
        score += 35;
    } else {
        score -= 50;
    }

    // 学習目的
    const goalTypes = {
        reading: "reading",
        vocabulary: "vocabulary",
        phrases: "phrase"
    };

    if (profile.goal === "listening") {
        score += story.dictation.length * 2;
    } else {
        score += story.quiz.filter(q =>
            q.type === goalTypes[profile.goal]
        ).length * 3;
    }

    // 苦手分野
    const weakArea = getWeakestArea();

    if (weakArea) {
        score += story.quiz.filter(q =>
            q.type === weakArea
        ).length * 5;
    }

    return score;
}

function getRecommendedStories(limit = 3) {

    const unread = stories.filter(story =>
        !appData.completed.includes(story.id)
    );

    const candidates = unread.length
        ? unread
        : stories;

    return [...candidates]
        .sort((a, b) =>
            calculateStoryScore(b) -
            calculateStoryScore(a)
        )
        .slice(0, limit);
}

function getRecommendationReason(story) {

    const profile = appData.profile;

    if (!profile) return "";

    const reasons = [];

    if (story.level === getRecommendedLevel()) {
        reasons.push("現在の推奨レベルに合っています");
    }

    if (story.genre === profile.genre) {
        reasons.push("好きなジャンルです");
    } else {
        const themes = genreThemeMap[profile.genre] || [];

        if (story.themes.some(t => themes.includes(t))) {
            reasons.push("興味に近いテーマです");
        }
    }

    if (story.readingTime <= profile.studyTime) {
        reasons.push("目標時間内で読めます");
    }

    const weakArea = getWeakestArea();

    if (
        weakArea &&
        story.quiz.some(q => q.type === weakArea)
    ) {
        reasons.push("苦手分野の復習に役立ちます");
    }

    return reasons.join("・") ||
        "新しいテーマに挑戦できる作品です";
}


// ========================================
// 6. 作品カードの作成
// ========================================

function createBookCard(story, recommended = false) {

    const card = document.createElement("article");

    card.className = "book-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute(
        "aria-label",
        `${story.japaneseTitle}を読む`
    );

    const completed =
        appData.completed.includes(story.id);

    const progress = completed
        ? 100
        : Math.round(
            ((appData.progress[story.id]?.page || 0)
            / story.pages.length) * 100
        );

    card.innerHTML = `
        <div class="book-cover">

            <div class="book-cover-placeholder"
                style="background:${escapeHTML(story.color)}">

                <span>${escapeHTML(story.sticker)}</span>

                <h3>${escapeHTML(story.title)}</h3>

            </div>

            <img
                alt="${escapeHTML(story.japaneseTitle)}の表紙"
                loading="lazy"
                hidden
            >

        </div>

        <div class="book-info">

            <h3>${escapeHTML(story.title)}</h3>

            <p>${escapeHTML(story.japaneseTitle)}</p>

            <div class="book-meta">

                <span class="book-level ${story.level}">
                    ${story.level}
                </span>

                <span>
                    <i class="fa-regular fa-clock"></i>
                    ${story.readingTime}分
                </span>

                ${completed
                    ? '<span class="completed-label">✓ 読了済み</span>'
                    : ''}

            </div>

            ${recommended
                ? `<p class="recommendation-reason">
                    ${escapeHTML(getRecommendationReason(story))}
                   </p>`
                : ''}

            <div class="book-progress">
                <div style="width:${progress}%"></div>
            </div>

        </div>
    `;

    const image = card.querySelector("img");

    const placeholder =
        card.querySelector(".book-cover-placeholder");

    image.addEventListener("load", () => {
        placeholder.hidden = true;
        image.hidden = false;
    });

    image.addEventListener("error", () => {
        image.hidden = true;
        placeholder.hidden = false;
    });

    if (story.cover) {
        image.src = story.cover;
    }

    card.addEventListener("click", () => {
        openStory(story.id);
    });

    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openStory(story.id);
        }
    });

    return card;
}

function renderBookGrid(containerId, books, recommended = false) {

    const container = $(containerId);

    container.replaceChildren();

    if (!books.length) {
        container.innerHTML = `
            <p class="empty-message">
                該当する作品はありません。
            </p>
        `;
        return;
    }

    books.forEach(story => {
        container.appendChild(
            createBookCard(story, recommended)
        );
    });
}


// ========================================
// 7. ホーム画面
// ========================================

function renderHome() {

    const profile = appData.profile;

    $("welcome-message").textContent =
        `${profile.name}さん、今日も英語を楽しもう！`;

    $("completed-count").textContent =
        appData.completed.length;

    $("word-count").textContent =
        appData.vocabulary.length;

    $("sticker-count").textContent =
        `${appData.stickers.length} / ${stories.length}`;

    const recommendedLevel = getRecommendedLevel();

    const genre = genreLabels[profile.genre];

    $("recommendation-message").textContent =
        `推奨レベルは${recommendedLevel}です。` +
        `「${genre}」への興味や学習履歴をもとに作品を選びました。` +
        (profile.provisionalLevel
            ? "レベル未判定のため、A1を初期値としています。"
            : "");

    renderBookGrid(
        "recommended-books",
        getRecommendedStories(),
        true
    );

    const reading = stories.filter(story =>
        appData.progress[story.id] &&
        !appData.completed.includes(story.id)
    );

    renderBookGrid("continue-reading", reading);

    if (!reading.length) {
        $("continue-reading").innerHTML = `
            <p class="empty-message">
                まだ読書中の作品はありません。
            </p>
        `;
    }
}


// ========================================
// 8. 本棚・検索・フィルター
// ========================================

function renderLibrary() {

    const keyword = $("book-search")
        .value.toLowerCase().trim();

    const genre = $("genre-filter").value;

    const filtered = stories.filter(story => {

        const matchesLevel =
            currentLevelFilter === "all" ||
            story.level === currentLevelFilter;

        const matchesGenre =
            genre === "all" ||
            story.genre === genre;

        const matchesKeyword =
            `${story.title} ${story.japaneseTitle} ${story.description}`
                .toLowerCase()
                .includes(keyword);

        return matchesLevel &&
            matchesGenre &&
            matchesKeyword;
    });

    renderBookGrid("library-books", filtered);
}


// ========================================
// 9. 電子書籍・読書機能
// ========================================

function openStory(storyId) {

    currentStory = getStoryById(storyId);

    if (!currentStory) return;

    currentPage = appData.completed.includes(storyId)
        ? 0
        : appData.progress[storyId]?.page || 0;

    currentPage = Math.max(
        0,
        Math.min(currentPage, currentStory.pages.length - 1)
    );

    saveReadingProgress();

    showPage("reader");

    renderReader();
}

function saveReadingProgress() {

    if (!currentStory) return;

    appData.progress[currentStory.id] = {
        page: currentPage,
        updatedAt: new Date().toISOString()
    };

    saveData();
}


// 翻訳表示の初期設定
let translationEnabled = false;

// ========================================
// 新しい読書画面
// ========================================

function renderReader() {

    if (!currentStory) return;

    $("story-title").textContent =
        currentStory.title;

    $("story-japanese-title").textContent =
        currentStory.japaneseTitle;

    $("reader-level").textContent =
        currentStory.level;

    $("story-illustration").hidden = true;

    const content = $("story-content");

    content.replaceChildren();

    // 英文を行ごとに取得
    const sentences = currentStory.pages[currentPage]
        .split(/\n+/)
        .map(text => text.trim())
        .filter(Boolean);

    // 現在のページの日本語訳
    const translations =
        storyTranslations[currentStory.id]?.[currentPage]
        || [];

    sentences.forEach((sentence, index) => {

        // 一文ごとのブロック
        const block = document.createElement("div");

        block.className = "sentence-block";


        // ====================================
        // 音声読み上げボタン
        // ====================================

        const audioButton = document.createElement("button");

        audioButton.className = "sentence-audio-button";

        audioButton.type = "button";

        audioButton.innerHTML =
            '<i class="fa-solid fa-volume-high"></i>';

        audioButton.title = "この英文を読み上げる";

        audioButton.setAttribute(
            "aria-label",
            "この英文を読み上げる"
        );

        audioButton.addEventListener("click", () => {

            speakEnglish(sentence, 0.85);

        });


        // ====================================
        // 英文表示エリア
        // ====================================

        const body = document.createElement("div");

        body.className = "sentence-body";

        const english = document.createElement("p");

        english.className = "english-sentence";


        // 英単語を一つずつ分割する
        const tokens = sentence.split(
            /([A-Za-z]+(?:['’][A-Za-z]+)*)/g
        );

        tokens.forEach(token => {

            const isWord =
                /^[A-Za-z]+(?:['’][A-Za-z]+)*$/.test(token);

            if (isWord) {

                const span = document.createElement("span");

                span.className = "clickable-word";

                span.textContent = token;

                span.tabIndex = 0;

                span.setAttribute("role", "button");

                const normalized = token.toLowerCase()
                    .replace(/’/g, "'");

                // 単語帳に登録済みの単語
                if (appData.vocabulary.some(item =>
                    item.word === normalized
                )) {

                    span.classList.add("saved-word");

                }

                // 単語をタップしたとき
                span.addEventListener("click", () => {

                    openWordModal(token);

                });

                // キーボード操作
                span.addEventListener("keydown", event => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        openWordModal(token);

                    }

                });

                english.appendChild(span);

            } else {

                english.appendChild(
                    document.createTextNode(token)
                );

            }

        });


        // ====================================
        // 日本語翻訳
        // ====================================

        const japanese = document.createElement("p");

        japanese.className = "japanese-translation";

        japanese.textContent =
            translations[index] ||
            "日本語訳は準備中です。";

        japanese.hidden = !translationEnabled;


        // ====================================
        // 画面に追加
        // ====================================

        body.appendChild(english);

        body.appendChild(japanese);

        block.appendChild(audioButton);

        block.appendChild(body);

        content.appendChild(block);

    });


    // ====================================
    // 翻訳ON・OFFの切り替え
    // ====================================

    const toggle = $("translation-toggle");

    toggle.checked = translationEnabled;

    $("translation-status").textContent =
        translationEnabled ? "ON" : "OFF";

    toggle.onchange = () => {

        translationEnabled = toggle.checked;

        $("translation-status").textContent =
            translationEnabled ? "ON" : "OFF";

        $$(".japanese-translation").forEach(element => {

            element.hidden = !translationEnabled;

        });

    };


    // ====================================
    // ページ番号・読書進捗
    // ====================================

    $("page-number").textContent =
        `${currentPage + 1} / ${currentStory.pages.length}`;

    const percentage =
        ((currentPage + 1) / currentStory.pages.length) * 100;

    $("reading-progress-bar").style.width =
        `${percentage}%`;

    $("previous-page").disabled =
        currentPage === 0;

    const isLastPage =
        currentPage === currentStory.pages.length - 1;

    $("next-page").hidden = isLastPage;

    $("finish-reading").hidden = !isLastPage;

    saveReadingProgress();

}


function changeReadingPage(direction) {

    if (!currentStory) return;

    const next = currentPage + direction;

    if (
        next < 0 ||
        next >= currentStory.pages.length
    ) return;

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

    currentPage = next;

    renderReader();

    window.scrollTo(0, 0);
}


// ========================================
// 10. 英単語の意味確認
// ========================================

function openWordModal(rawWord) {

    if (!currentStory) return;

    const normalized = rawWord
        .toLowerCase()
        .replace(/’/g, "'");

    const data = getWordData(
        currentStory.id,
        normalized
    );

    selectedWordData = {
        word: normalized,
        meaning: data.meaning,
        example: data.example,
        missing: Boolean(data.missing),
        storyId: currentStory.id,
        source: currentStory.japaneseTitle
    };

    $("selected-word").textContent = normalized;

    $("word-meaning").textContent = data.meaning;

    $("word-example").textContent =
        data.example || "例文は未登録です。";

    const alreadySaved = appData.vocabulary.some(item =>
        item.word === normalized
    );

    $("save-word").disabled =
        alreadySaved || Boolean(data.missing);

    $("save-word").innerHTML = alreadySaved
        ? '<i class="fa-solid fa-check"></i> 登録済み'
        : data.missing
            ? "辞書未登録"
            : '<i class="fa-solid fa-bookmark"></i> 単語帳に追加';

    $("word-modal").showModal();
}

function saveSelectedWord() {

    if (!selectedWordData || selectedWordData.missing) {
        return;
    }

    if (appData.vocabulary.some(item =>
        item.word === selectedWordData.word
    )) return;

    appData.vocabulary.push({
        ...selectedWordData,
        savedAt: new Date().toISOString(),
        known: false,
        reviewCount: 0
    });

    addHistory(
        "vocabulary",
        `「${selectedWordData.word}」を単語帳に追加`
    );

    $("save-word").disabled = true;

    $("save-word").innerHTML =
        '<i class="fa-solid fa-check"></i> 登録済み';

    renderReader();

    showToast("単語帳に追加しました！");
}


// ========================================
// 11. 単語帳
// ========================================

function renderVocabulary() {

    const keyword = $("vocabulary-search")
        .value.toLowerCase().trim();

    $("vocabulary-count").textContent =
        appData.vocabulary.length;

    const container = $("vocabulary-list");

    container.replaceChildren();

    const filtered = appData.vocabulary.filter(item =>
        `${item.word} ${item.meaning} ${item.source}`
            .toLowerCase()
            .includes(keyword)
    );

    if (!filtered.length) {
        container.innerHTML = `
            <p class="empty-message">
                表示できる単語がありません。
            </p>
        `;
        return;
    }

    [...filtered].reverse().forEach(item => {

        const card = document.createElement("div");

        card.className = "vocabulary-card";

        card.innerHTML = `
            <div>
                <h3>${escapeHTML(item.word)}</h3>

                <p>${escapeHTML(item.meaning)}</p>

                <p>${escapeHTML(item.example)}</p>

                <p class="word-source">
                    出典：${escapeHTML(item.source)}
                </p>

                <p class="word-source">
                    ${item.known ? "✓ 覚えた単語" : "復習対象"}
                </p>
            </div>

            <div class="word-actions">

                <button class="icon-button"
                    aria-label="発音を聞く">
                    <i class="fa-solid fa-volume-high"></i>
                </button>

                <button class="delete-word"
                    aria-label="単語を削除">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>
        `;

        card.querySelector(".icon-button")
            .addEventListener("click", () => {
                speakEnglish(item.word);
            });

        card.querySelector(".delete-word")
            .addEventListener("click", () => {

                if (!confirm(
                    `「${item.word}」を削除しますか？`
                )) return;

                appData.vocabulary =
                    appData.vocabulary.filter(word =>
                        word.word !== item.word
                    );

                saveData();

                renderVocabulary();

                showToast("単語を削除しました");
            });

        container.appendChild(card);
    });
}


// ========================================
// 12. 読了・ステッカー獲得
// ========================================

function finishReading() {

    if (!currentStory) return;

    if (currentPage !== currentStory.pages.length - 1) {
        return;
    }

    const firstCompletion =
        !appData.completed.includes(currentStory.id);

    if (firstCompletion) {

        appData.completed.push(currentStory.id);

        if (!appData.stickers.includes(currentStory.id)) {
            appData.stickers.push(currentStory.id);
        }

        addHistory(
            "reading",
            `「${currentStory.japaneseTitle}」を読了しました`
        );

        $("earned-sticker").textContent =
            currentStory.sticker;

        $("earned-sticker-name").textContent =
            currentStory.stickerName;

        $("sticker-modal").showModal();

    } else {

        showToast("もう一度読み終えました！");

        startQuiz();
    }

    saveData();
}

function renderStickers() {

    const count = appData.stickers.length;

    $("collection-count").textContent =
        `${count} / ${stories.length}`;

    $("collection-progress-bar").style.width =
        `${count / stories.length * 100}%`;

    const container = $("sticker-grid");

    container.replaceChildren();

    stories.forEach(story => {

        const earned =
            appData.stickers.includes(story.id);

        const card = document.createElement("div");

        card.className =
            `sticker-card ${earned ? "earned" : "locked"}`;

        card.innerHTML = `
            <div class="sticker-icon">
                ${earned
                    ? escapeHTML(story.sticker)
                    : '<i class="fa-solid fa-lock"></i>'}
            </div>

            <h3>
                ${earned
                    ? escapeHTML(story.stickerName)
                    : "未獲得"}
            </h3>

            <span class="book-level ${story.level}">
                ${story.level}
            </span>

            <p>${escapeHTML(story.japaneseTitle)}</p>

            <small>
                ${earned ? "獲得済み" : "読了すると獲得"}
            </small>
        `;

        container.appendChild(card);
    });
}


// ========================================
// 13. 理解度チェック・クイズ
// ========================================

function startQuiz() {

    if (!currentStory) return;

    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;

    $("quiz-result").hidden = true;

    document.querySelector(".quiz-card").hidden = false;

    showPage("quiz");

    renderQuizQuestion();
}

function renderQuizQuestion() {

    const question = currentStory.quiz[quizIndex];

    quizAnswered = false;

    $("quiz-progress").textContent =
        `Question ${quizIndex + 1} / ${currentStory.quiz.length}`;

    $("quiz-question").textContent =
        question.question;

    $("quiz-feedback").textContent = "";

    $("next-question").disabled = true;

    $("next-question").textContent =
        quizIndex === currentStory.quiz.length - 1
            ? "結果を見る"
            : "次の問題へ";

    const container = $("quiz-options");

    container.replaceChildren();

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            answerQuiz(index);
        });

        container.appendChild(button);
    });
}

function answerQuiz(selectedIndex) {

    if (quizAnswered) return;

    quizAnswered = true;

    const question = currentStory.quiz[quizIndex];

    const correct =
        selectedIndex === question.answer;

    $$("#quiz-options button").forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("incorrect");
        }
    });

    const mistakeId =
        `${currentStory.id}-${quizIndex}`;

    if (correct) {

        quizScore++;

        const previousMistake =
            appData.mistakes.find(m => m.id === mistakeId);

        if (previousMistake) {
            previousMistake.resolved = true;
        }

    } else {

        const existing =
            appData.mistakes.find(m => m.id === mistakeId);

        if (existing) {

            existing.count++;
            existing.resolved = false;

        } else {

            appData.mistakes.push({
                id: mistakeId,
                storyId: currentStory.id,
                storyTitle: currentStory.japaneseTitle,
                type: question.type,
                question: question.question,
                options: question.options,
                answer: question.answer,
                explanation: question.explanation,
                count: 1,
                resolved: false
            });
        }
    }

    $("quiz-feedback").innerHTML = `
        <strong class="${correct
            ? "feedback-correct"
            : "feedback-incorrect"}">

            ${correct ? "正解！" : "不正解"}

        </strong>

        <p>${escapeHTML(question.explanation)}</p>
    `;

    $("next-question").disabled = false;

    saveData();
}

function nextQuizQuestion() {

    if (!quizAnswered) return;

    quizIndex++;

    if (quizIndex >= currentStory.quiz.length) {
        finishQuiz();
    } else {
        renderQuizQuestion();
    }
}

function finishQuiz() {

    const total = currentStory.quiz.length;

    const percentage =
        Math.round(quizScore / total * 100);

    appData.quizResults.push({
        storyId: currentStory.id,
        score: quizScore,
        total,
        percentage,
        date: new Date().toISOString()
    });

    addHistory(
        "quiz",
        `「${currentStory.japaneseTitle}」のクイズ：${quizScore}/${total}問正解`
    );

    document.querySelector(".quiz-card").hidden = true;

    const result = $("quiz-result");

    result.hidden = false;

    result.innerHTML = `
        <div style="font-size:65px">
            ${percentage >= 80 ? "🎉" : "🌱"}
        </div>

        <h2>
            ${percentage >= 80
                ? "Excellent!"
                : "Keep going!"}
        </h2>

        <p style="font-size:36px;color:#9176c8">
            ${percentage}%
        </p>

        <p>${total}問中 ${quizScore}問正解</p>

        <p>
            ${percentage >= 80
                ? "よく理解できています！"
                : "間違えた問題を復習してみよう。"}
        </p>

        <button id="quiz-retry" class="secondary-button">
            もう一度挑戦
        </button>

        <button id="quiz-review" class="secondary-button">
            間違いを復習
        </button>

        <button id="quiz-listening" class="primary-button">
            リスニング練習へ
        </button>

        <button id="quiz-home" class="secondary-button">
            ホームへ
        </button>
    `;

    $("quiz-retry").onclick = startQuiz;

    $("quiz-review").onclick = () => {
        showPage("review");
    };

    $("quiz-listening").onclick = () => {

        showPage("dictation");

        $("dictation-story").value = currentStory.id;

        dictationIndex = 0;

        renderDictation();
    };

    $("quiz-home").onclick = () => {
        showPage("home");
    };
}


// ========================================
// 14. 復習・フラッシュカード
// ========================================

function initializeReview() {

    reviewWords = [...appData.vocabulary]
        .sort((a, b) => Number(a.known) - Number(b.known));

    reviewIndex = 0;

    renderFlashcard();

    renderMistakes();
}

function renderFlashcard() {

    const empty = reviewWords.length === 0;

    $("review-empty").hidden = !empty;

    $("review-area").hidden = empty;

    if (empty) return;

    const item = reviewWords[reviewIndex];

    $("review-progress").textContent =
        `${reviewIndex + 1} / ${reviewWords.length}`;

    $("flashcard-word").textContent = item.word;

    $("flashcard-meaning").textContent = item.meaning;

    $("flashcard-meaning").hidden = true;

    $("review-known").disabled = true;
}

function reviewAnswer(known) {

    if (!reviewWords.length) return;

    const item = reviewWords[reviewIndex];

    item.known = known;

    item.reviewCount = (item.reviewCount || 0) + 1;

    item.lastReviewed = new Date().toISOString();

    saveData();

    if (!known) {
        showToast("次回も復習しましょう");
    } else {
        showToast("覚えた単語に登録しました！");
    }

    reviewIndex++;

    if (reviewIndex >= reviewWords.length) {

        reviewIndex = 0;

        addHistory("review", "単語の復習を完了しました");

        showToast("今回の復習が完了しました！");
    }

    renderFlashcard();
}

function renderMistakes() {

    const container = $("mistake-list");

    container.replaceChildren();

    const mistakes = appData.mistakes.filter(item =>
        !item.resolved
    );

    if (!mistakes.length) {
        container.innerHTML = `
            <p class="empty-message">
                現在、復習対象の問題はありません。
            </p>
        `;
        return;
    }

    mistakes.forEach(item => {

        const card = document.createElement("div");

        card.className = "mistake-card";

        card.innerHTML = `
            <small>${escapeHTML(item.storyTitle)}</small>

            <h3>${escapeHTML(item.question)}</h3>

            <div class="quiz-options"></div>

            <p class="mistake-feedback"
                aria-live="polite"></p>
        `;

        const options = card.querySelector(".quiz-options");

        item.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.textContent = option;

            button.onclick = () => {

                const correct = index === item.answer;

                card.querySelector(".mistake-feedback")
                    .textContent = correct
                        ? `正解！ ${item.explanation}`
                        : `もう一度考えてみよう。`;

                if (correct) {

                    item.resolved = true;

                    saveData();

                    options.querySelectorAll("button")
                        .forEach(b => b.disabled = true);

                    button.classList.add("correct");

                    showToast("苦手な問題を克服しました！");
                } else {

                    button.classList.add("incorrect");

                    item.count++;

                    saveData();
                }
            };

            options.appendChild(button);
        });

        container.appendChild(card);
    });
}


// ========================================
// 15. ディクテーション
// ========================================

function initializeDictation() {

    const select = $("dictation-story");

    const previous = select.value;

    select.replaceChildren();

    stories.forEach(story => {

        const option = document.createElement("option");

        option.value = story.id;

        option.textContent =
            `${story.level} - ${story.japaneseTitle}`;

        select.appendChild(option);
    });

    if (previous && getStoryById(previous)) {
        select.value = previous;
    } else if (currentStory) {
        select.value = currentStory.id;
    } else {
        select.value =
            getRecommendedStories(1)[0]?.id || stories[0].id;
    }

    dictationIndex = 0;

    renderDictation();
}

function getDictationStory() {
    return getStoryById($("dictation-story").value);
}

function renderDictation() {

    const story = getDictationStory();

    if (!story) return;

    dictationAnswered = false;

    $("dictation-progress").textContent =
        `Question ${dictationIndex + 1} / ${story.dictation.length}`;

    $("dictation-answer").value = "";

    $("dictation-answer").disabled = false;

    $("dictation-feedback").textContent = "";

    $("check-dictation").disabled = false;

    $("next-dictation").hidden = true;
}

function normalizeSentence(text) {

    return text
        .toLowerCase()
        .replace(/’/g, "'")
        .replace(/[^a-z0-9'\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// 単語単位の編集距離を計算
function wordEditDistance(a, b) {

    const rows = a.length + 1;
    const cols = b.length + 1;

    const dp = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    for (let i = 0; i < rows; i++) {
        dp[i][0] = i;
    }

    for (let j = 0; j < cols; j++) {
        dp[0][j] = j;
    }

    for (let i = 1; i < rows; i++) {
        for (let j = 1; j < cols; j++) {

            const cost = a[i - 1] === b[j - 1] ? 0 : 1;

            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + cost
            );
        }
    }

    return dp[a.length][b.length];
}

function checkDictation() {

    if (dictationAnswered) return;

    const story = getDictationStory();

    if (!story) return;

    const correct = story.dictation[dictationIndex];

    const answer = $("dictation-answer").value.trim();

    if (!answer) {
        showToast("聞こえた英文を入力してください");
        return;
    }

    const expectedWords =
        normalizeSentence(correct).split(" ").filter(Boolean);

    const answerWords =
        normalizeSentence(answer).split(" ").filter(Boolean);

    const distance =
        wordEditDistance(expectedWords, answerWords);

    const percentage = Math.max(
        0,
        Math.round(
            (1 - distance / expectedWords.length) * 100
        )
    );

    dictationAnswered = true;

    $("dictation-answer").disabled = true;

    $("check-dictation").disabled = true;

    $("dictation-feedback").innerHTML = `
        <h3 class="${percentage === 100
            ? "feedback-correct"
            : "feedback-incorrect"}">

            ${percentage === 100
                ? "Perfect!"
                : "Good try!"}

        </h3>

        <p style="font-size:28px">
            ${percentage}%
        </p>

        <p><strong>あなたの回答</strong></p>

        <p>${escapeHTML(answer)}</p>

        <hr style="margin:15px 0;border:0;border-top:1px solid #ddd">

        <p><strong>正しい英文</strong></p>

        <p>${escapeHTML(correct)}</p>
    `;

    appData.dictationResults.push({
        storyId: story.id,
        questionIndex: dictationIndex,
        expected: correct,
        answer,
        percentage,
        date: new Date().toISOString()
    });

    addHistory(
        "dictation",
        `「${story.japaneseTitle}」の書き取り：${percentage}%`
    );

    $("next-dictation").hidden = false;

    $("next-dictation").textContent =
        dictationIndex === story.dictation.length - 1
            ? "練習を終了する"
            : "次の問題へ";
}

function nextDictation() {

    if (!dictationAnswered) return;

    const story = getDictationStory();

    dictationIndex++;

    if (dictationIndex >= story.dictation.length) {

        showToast("ディクテーション練習が完了しました！");

        showPage("home");

    } else {

        renderDictation();
    }
}


// ========================================
// 16. 学習分析・AIサポート画面
// ========================================

// 現在はルールベースによる学習分析。
// 将来的にAI APIによる分析に置き換える。

function generateLearningAdvice() {

    const profile = appData.profile;

    const quizAverage = average(
        appData.quizResults.map(r => r.percentage)
    );

    const dictationAverage = average(
        appData.dictationResults.map(r => r.percentage)
    );

    const weakArea = getWeakestArea();

    const weakLabels = {
        phrase: "英語フレーズ",
        vocabulary: "英単語",
        grammar: "英文法",
        reading: "読解問題"
    };

    const advice = [];

    advice.push(
        `${profile.name}さん、こんにちは！`
    );

    if (!appData.completed.length) {

        advice.push(
            "まずはおすすめの物語を1冊読んでみましょう。"
        );

    } else {

        advice.push(
            `これまでに${appData.completed.length}冊の物語を読み終えました。`
        );
    }

    advice.push(
        `現在のおすすめレベルは${getRecommendedLevel()}です。`
    );

    if (quizAverage !== null) {

        advice.push(
            `理解度チェックの平均正答率は${quizAverage}%です。`
        );

        if (quizAverage >= 80) {

            advice.push(
                "物語の内容をよく理解できています。"
            );

        } else {

            advice.push(
                "間違えた問題を復習して理解を深めましょう。"
            );
        }
    }

    if (weakArea) {

        advice.push(
            `間違いの記録では「${weakLabels[weakArea] || weakArea}」が多くなっています。重点的に復習しましょう。`
        );
    }

    const unknownWords = appData.vocabulary.filter(
        item => !item.known
    ).length;

    if (unknownWords > 0) {

        advice.push(
            `単語帳には復習対象の単語が${unknownWords}個あります。`
        );
    }

    if (dictationAverage !== null) {

        advice.push(
            `ディクテーションの平均スコアは${dictationAverage}%です。`
        );

        if (dictationAverage < 70) {

            advice.push(
                "音声をゆっくり再生して、短い英文から練習してみましょう。"
            );
        }
    }

    advice.push(
        `今日も${profile.studyTime}分を目安に、自分のペースで学習しましょう。`
    );

    return advice;
}

function renderAI() {

    const advice = generateLearningAdvice();

    $("ai-learning-analysis").innerHTML = `
        <small style="color:#9176c8">
            学習分析・試作版（ルールベース）
        </small>

        ${advice.map(text =>
            `<p style="margin-top:10px">
                ${escapeHTML(text)}
            </p>`
        ).join("")}
    `;

    renderBookGrid(
        "ai-recommended-books",
        getRecommendedStories(),
        true
    );
}


// ========================================
// 17. プロフィール・学習履歴
// ========================================

function renderProfile() {

    const profile = appData.profile;

    $("profile-name").textContent = profile.name;

    $("profile-level").textContent =
        `英語レベル：${profile.level}` +
        (profile.provisionalLevel ? "（暫定）" : "");

    $("profile-genre").textContent =
        `好きなジャンル：${genreLabels[profile.genre]}`;

    $("profile-goal").textContent =
        `学習目的：${goalLabels[profile.goal]}`;

    const container = $("learning-history");

    container.replaceChildren();

    if (!appData.history.length) {

        container.innerHTML = `
            <p class="empty-message">
                まだ学習履歴はありません。
            </p>
        `;

        return;
    }

    const historyIcons = {
        reading: "fa-book-open",
        vocabulary: "fa-bookmark",
        quiz: "fa-clipboard-check",
        dictation: "fa-headphones",
        review: "fa-rotate-right",
        profile: "fa-user"
    };

    appData.history.forEach(item => {

        const card = document.createElement("div");

        card.className = "history-item";

        card.innerHTML = `
            <p>
                <i class="fa-solid ${historyIcons[item.type] || "fa-star"}"
                    style="color:#9176c8">
                </i>

                ${escapeHTML(item.text)}
            </p>

            <small>${formatDate(item.date)}</small>
        `;

        container.appendChild(card);
    });
}


// ========================================
// 18. イベント登録
// ========================================

function initializeEvents() {

    // 画面移動
    $$("[data-page]").forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            showPage(button.dataset.page);
        });
    });

    document.querySelector(".logo")
        .addEventListener("click", event => {

            event.preventDefault();

            showPage("home");
        });

    // 初回ヒアリング
    $("onboarding-form")
        .addEventListener("submit", handleOnboarding);

    // 本棚
    $("book-search")
        .addEventListener("input", renderLibrary);

    $("genre-filter")
        .addEventListener("change", renderLibrary);

    $$(".filter-button").forEach(button => {

        button.addEventListener("click", () => {

            currentLevelFilter = button.dataset.level;

            $$(".filter-button").forEach(item => {
                item.classList.toggle(
                    "active",
                    item === button
                );
            });

            renderLibrary();
        });
    });

    // 読書
    $("previous-page").onclick = () => {
        changeReadingPage(-1);
    };

    $("next-page").onclick = () => {
        changeReadingPage(1);
    };

    $("finish-reading").onclick = finishReading;

    $("read-aloud").onclick = () => {

        if (currentStory) {
            speakEnglish(currentStory.pages[currentPage]);
        }
    };

    // 単語モーダル
    $("close-word-modal").onclick = () => {
        $("word-modal").close();
    };

    $("pronounce-word").onclick = () => {

        if (selectedWordData) {
            speakEnglish(selectedWordData.word);
        }
    };

    $("save-word").onclick = saveSelectedWord;

    $("vocabulary-search")
        .addEventListener("input", renderVocabulary);

    // ステッカー獲得
    $("start-quiz").onclick = () => {

        $("sticker-modal").close();

        startQuiz();
    };

    $("close-reward").onclick = () => {

        $("sticker-modal").close();

        showPage("home");
    };

    // クイズ
    $("next-question").onclick = nextQuizQuestion;

    // 復習
    $("flashcard").onclick = () => {

        const meaning = $("flashcard-meaning");

        meaning.hidden = !meaning.hidden;

        $("review-known").disabled = meaning.hidden;
    };

    $("review-again").onclick = () => {
        reviewAnswer(false);
    };

    $("review-known").onclick = () => {
        reviewAnswer(true);
    };

    // ディクテーション
    $("dictation-story").onchange = () => {

        dictationIndex = 0;

        renderDictation();
    };

    $("play-audio").onclick = () => {

        const story = getDictationStory();

        if (!story) return;

        speakEnglish(
            story.dictation[dictationIndex],
            $("audio-speed").value
        );
    };

    $("check-dictation").onclick = checkDictation;

    $("next-dictation").onclick = nextDictation;

    // 学習分析
    $("refresh-recommendations").onclick = () => {

        renderAI();

        showToast("学習履歴をもとにおすすめを更新しました");
    };
}


// ========================================
// 19. アプリ起動
// ========================================

function initializeApp() {

    console.log("StoryLearn: アプリ起動");

    initializeEvents();

    updateHeader();

    if (appData.profile) {

        showPage("home");

    } else {

        showPage("onboarding");
    }
}

document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);
