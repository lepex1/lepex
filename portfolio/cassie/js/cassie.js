let globalCassieData = [];
let cassieTags = { categories: {}, modules: {} };
let searchFilter = "";
let sectionFilter = "";

const THEME_BACKGROUND_COLORS = {
    ursa: "#141218",
    brew: "#14110f",
    fura: "#121511",
    storm: "#13171a",
    invoker: "#0e0e0e",
    meepo: "#191113",
    bh: "#15130f",
    axe: "#1a1110"
};

function updateThemeColorMeta(themeName) {
    const meta = document.getElementById("theme-color-meta");
    if (meta && THEME_BACKGROUND_COLORS[themeName]) {
        meta.setAttribute("content", THEME_BACKGROUND_COLORS[themeName]);
    }
}

function initCassie() {
    const contentArea = document.getElementById("content-area");

    const savedSection = localStorage.getItem("sectionFilter");
    if (savedSection) sectionFilter = savedSection;

    const savedIndex = parseInt(localStorage.getItem('gifIndex') || '0', 10);
    const themeName = GIF_CONFIG.themes[savedIndex] || "ursa";
    updateThemeColorMeta(themeName);

    document.addEventListener('gifThemeChanged', (e) => {
        updateThemeColorMeta(e.detail.theme);
    });

    fetchAndRender();
}

function fetchAndRender() {
    const contentArea = document.getElementById("content-area");

    const sources = ['data/cassie_standard.md', 'data/cassie_reglament.md'];
    fetch('data/cassie_tags.json').then(r => r.ok ? r.json() : null).then(j => { if (j) cassieTags = j; }).catch(() => {});
    Promise.all(sources.map(url => fetch(url).then(r => {
        if (!r.ok) throw new Error((currentLanguage === 'en' ? 'Failed to load ' : 'Ошибка загрузки ') + url + ' (' + (currentLanguage === 'en' ? 'Status' : 'Статус') + ': ' + r.status + ')');
        return r.text();
    })))
    .then(results => {
        globalCassieData = results.flatMap(text => parseMarkdown(text));
        buildSectionTabs();
        render();
        setupCassieListeners();
    })
    .catch(error => {
        contentArea.innerHTML =
            '<div style="color:var(--md-sys-color-error);text-align:center;padding:64px 0;font-size:0.938rem;">' + error.message + '</div>';
    });
}

function parseMarkdown(content) {
    const lines = content.split('\n');
    const items = [];

    let lastSection = "";
    let lastModule = "";
    let lastCategory = "";
    let currentCalloutType = "note";
    let lastDescription = "";

    for (let line of lines) {
        let trimmed = line.replace(/^>\s*/, "").trim();

        if (trimmed.startsWith("```dataviewjs")) {
            break;
        }

        if (trimmed.startsWith("## ") && !trimmed.startsWith("###")) {
            lastSection = trimmed.replace(/^##\s+/, "");
            continue;
        }

        if (trimmed.startsWith("####")) {
            lastCategory = trimmed.replace(/^#+\s+/, "");
        } else if (trimmed.startsWith("###")) {
            lastModule = trimmed.replace(/^#+\s+/, "");
            lastCategory = "";
        }

        const calloutMatch = trimmed.match(/^\[!([a-zA-Z0-9_-]+)\]/i);
        if (calloutMatch) {
            currentCalloutType = calloutMatch[1];
        }

        if (trimmed.startsWith("**") && !trimmed.includes("cassieadvanced")) {
            lastDescription = trimmed.replace(/\*\*/g, "").trim();
        }

        if (trimmed.includes("cassieadvanced")) {
            let cleanCommand = trimmed.replace(/```/g, "").trim();
            let isStrict = cleanCommand.includes("<split>") && cleanCommand.includes("<size=25>");

            items.push({
                section: lastSection,
                module: lastModule || "",
                category: lastCategory || lastModule || "Общее",
                callout: currentCalloutType,
                title: lastDescription || "Команда CASSIE",
                command: cleanCommand,
                strict: isStrict
            });

            lastDescription = "";
        }
    }
    return items;
}

function parseUnityRichText(command, strict) {
    const cmdMatch = command.match(/.*?cassieadvanced\s+custom\s+(?:true|false)\s+(\d+)\s+(.*)/i);
    let cleanText = "";

    if (cmdMatch) {
        const wordCount = parseInt(cmdMatch[1], 10);
        const payload = cmdMatch[2];
        const words = payload.split(/\s+/);
        cleanText = words.slice(0, wordCount).join(" ");
        cleanText = cleanText.replace(/<size=0>$/i, "");
        cleanText = cleanText.replace(/<size=0>.*?<\/size>/gi, "");
        cleanText = cleanText.replace(/(?:<br>\s*)+<br>/gi, "<br>");
        cleanText = cleanText.trim();
    } else {
        cleanText = command.replace(/.*?cassieadvanced\s+custom\s+(?:true|false)\s+\d+\s+/, "");
        const audioStart = cleanText.match(/(?:(?:\s+pitch_)|(?:\s+jam_)|(?:\s+\$)|(?:\s+[a-z]{2,}\s+)|(?:\.\w\d)|(?:<size=0>))/);
        if (audioStart) {
            cleanText = cleanText.substring(0, audioStart.index);
        }
    }

    if (strict) {
        let blocks = cleanText.split(/<split>/gi).map(b => b.trim()).filter(b => b);
        blocks = blocks.filter(b => !/^<size=0>/i.test(b));
        let htmlPreview = blocks.map((block, i) => {
            let html = block
                .replace(/<color=(#[a-fA-F0-9]+|orange|red|yellow|green|white|grey|blue|purple)>/gi, '<span style="color:$1;">')
                .replace(/<\/color>/gi, '</span>')
                .replace(/<size=(\d+)>/gi, (m, p1) => '<span style="font-size:' + Math.min(parseInt(p1), 18) + 'px;line-height:1.4;">')
                .replace(/<\/size>/gi, '</span>')
                .replace(/<B>/gi, '<b>').replace(/<\/B>/gi, '</b>')
                .replace(/<I>/gi, '<i>').replace(/<\/I>/gi, '</i>')
                .replace(/<br>/gi, '<br>')
                .trim();
            if (!html) return "";
            return '<div class="md3-card__strict-block">' + html + '</div>';
        }).join("");
        return htmlPreview;
    }

    // The word-count prefix can include a leading <split>; it must not render as a stray <hr> above the first block.
    cleanText = cleanText
        .replace(/^(?:\s*<split>\s*)+/i, "")
        .replace(/(?:\s*<split>\s*)+$/i, "");

    let htmlPreview = cleanText
        .replace(/<align=center>/gi, '<div style="text-align:center;">')
        .replace(/<\/align>/gi, '</div>')
        .replace(/<color=(#[a-fA-F0-9]+|orange|red|yellow|green|white|grey|blue|purple)>/gi, '<span style="color:$1;">')
        .replace(/<\/color>/gi, '</span>')
        .replace(/<size=(\d+)>/gi, (m, p1) => '<span style="font-size:' + Math.min(parseInt(p1), 18) + 'px;line-height:1.4;">')
        .replace(/<\/size>/gi, '</span>')
        .replace(/<B>/gi, '<b>').replace(/<\/B>/gi, '</b>')
        .replace(/<I>/gi, '<i>').replace(/<\/I>/gi, '</i>')
        .replace(/<br>/gi, '<br>')
        .replace(/<split>/gi, '<hr>');

    return htmlPreview;
}

function normalize(text) {
    return text.toLowerCase().replace(/ё/g, 'е');
}

// Light Russian suffix stripping gives prefix matching without a full stemmer
// (e.g. "отказ" matches "отказано", "тревога" matches "тревогу").
function stemSearchToken(token) {
    const stemmed = token.replace(/(?:иями|ями|ами|иях|ях|ах|ыми|ими|ого|его|ому|ему|ую|юю|ая|яя|ое|ее|ые|ие|ой|ей|ый|ий|ых|их|ом|ем|ам|ям|ов|ев|ию|ия|ии|ать|ять|ить|еть|уть|ться|ется|ются|ился|илась|ились|ание|ания|аний|ение|ения|ений|ость|ости|а|я|о|е|ы|и|у|ю|ь)$/, "");
    return stemmed.length >= 2 ? stemmed : token;
}

function searchTokens(text, stem = true) {
    const words = normalize(text).match(/[a-zа-я0-9]+/g) || [];
    return stem ? words.map(stemSearchToken) : words;
}

function containsAllTokens(haystackTokens, queryTokens) {
    return queryTokens.every(q => haystackTokens.some(word => word.includes(q)));
}

function filterBySearch(items, query) {
    const stemQuery = searchTokens(query);
    const rawQuery = searchTokens(query, false);
    if (!stemQuery.length) return items;

    const textHits = items.filter(item =>
        containsAllTokens(searchTokens((item.title || "") + " " + (item.command || "")), stemQuery)
    );
    // Exact metadata words keep "dmm"/"pas" working without letting stems like "принят" hit "принятия решений".
    const metaHits = items.filter(item => {
        const meta = new Set(searchTokens([item.module || "", item.category || "", item.section || ""].join(" "), false));
        return rawQuery.every(q => meta.has(q));
    });
    const primary = new Set([...textHits, ...metaHits]);
    if (primary.size) return items.filter(item => primary.has(item));

    // Category keywords are broad; use them only when the query matches no message text.
    return items.filter(item => {
        const tags = ((cassieTags.categories && cassieTags.categories[item.category]) || [])
            .concat((cassieTags.modules && cassieTags.modules[item.module]) || []);
        return containsAllTokens(searchTokens(tags.join(" ")), stemQuery);
    });
}

async function copyText(text, onSuccess) {
    try {
        await navigator.clipboard.writeText(text);
        onSuccess();
    } catch (err) {
        console.error('Copy failed:', err);
    }
}

function tSection(name) {
    const map = {
        'Стандартные': 'Standard',
        'Другие': 'Other',
    };
    if (currentLanguage === 'en') {
        for (const [ru, en] of Object.entries(map)) {
            if (name.includes(ru)) return name.replace(ru, en);
        }
    } else {
        for (const [ru, en] of Object.entries(map)) {
            if (name.includes(en)) return name.replace(en, ru);
        }
    }
    return name;
}

function tCategory(name) {
    const map = {
        '📥 Обработка и статус запросов': '📥 Request processing & status',
        '👥 Управление персоналом': '👥 Personnel management',
        '🛡️ Запросы поддержки (Отказы)': '🛡️ Support requests (Denials)',
        '🚨 Критические ситуации': '🚨 Critical situations',
        '🕓 Распорядок Комплекса': '🕓 Facility schedule',
        '🔬 Научная деятельность': '🔬 Scientific activity',
        '👮 Прибытие': '👮 Arrivals',
        '⚙️ Комитет Дельта': '⚙️ Delta Committee',
        'Общее': 'General',
    };
    if (currentLanguage === 'en') {
        for (const [ru, en] of Object.entries(map)) {
            if (name.includes(ru)) return name.replace(ru, en);
        }
    } else {
        for (const [ru, en] of Object.entries(map)) {
            if (name.includes(en)) return name.replace(en, ru);
        }
    }
    return name;
}

function buildSectionTabs() {
    const container = document.getElementById("sectionTabs");
    container.innerHTML = "";

    const sections = [...new Set(globalCassieData.map(i => i.section).filter(Boolean))];

    let activeFound = false;

    sections.forEach((section, i) => {
        const btn = document.createElement("button");
        btn.className = "section-tab";
        if (!sectionFilter && i === 0) sectionFilter = section;
        if (section === sectionFilter) {
            btn.classList.add("active");
            activeFound = true;
        }
        const label = section.replace(/^[^\s]+\s/, "");
        btn.textContent = tSection(label);
        btn.addEventListener("click", () => {
            sectionFilter = section;
            localStorage.setItem("sectionFilter", section);
            document.querySelectorAll(".section-tab").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            render();
        });
        container.appendChild(btn);
    });

    if (!activeFound && sections.length > 0) {
        sectionFilter = sections[0];
        localStorage.setItem("sectionFilter", sections[0]);
        container.firstChild.classList.add("active");
    }
}

function render() {
    const contentArea = document.getElementById("content-area");
    contentArea.innerHTML = "";

    const grouped = {};
    const sectionItems = globalCassieData.filter(item => !sectionFilter || item.section === sectionFilter);
    const matchedItems = searchFilter.trim() ? filterBySearch(sectionItems, searchFilter) : sectionItems;

    matchedItems.forEach(item => {
        const key = item.section || "Стандартные";
        if (!grouped[key]) {
            grouped[key] = [];
        }
        grouped[key].push(item);
    });

    if (Object.keys(grouped).length === 0) {
        contentArea.innerHTML = '<div class="not-found">' + (currentLanguage === 'en' ? 'Nothing found' : 'Ничего не найдено') + '</div>';
        return;
    }

    for (const [section, items] of Object.entries(grouped)) {
        const sectionEl = document.createElement("div");
        sectionEl.className = "md3-section";

        const sectionHeader = document.createElement("h2");
        sectionHeader.className = "md3-section-header";
        sectionHeader.textContent = tSection(section);
        sectionEl.appendChild(sectionHeader);

        const innerGroup = {};

        items.forEach(item => {
            const ck = item.category || "Общее";
            if (!innerGroup[ck]) innerGroup[ck] = [];
            innerGroup[ck].push(item);
        });

        for (const [category, catItems] of Object.entries(innerGroup)) {
            const catHeader = document.createElement("div");
            catHeader.className = "category-header";

            const catText = document.createElement("span");
            catText.className = "category-text";
            catText.textContent = tCategory(category);
            catHeader.appendChild(catText);

            sectionEl.appendChild(catHeader);

            catItems.forEach(item => {
                const card = document.createElement("div");
                card.className = "md3-card";
                if (item.strict) {
                    card.classList.add("card--strict");
                }
                card.setAttribute("data-callout", item.callout);

                const title = document.createElement("h3");
                title.className = "md3-card__title";
                title.textContent = item.title;
                card.appendChild(title);

                const preview = document.createElement("div");
                preview.className = "md3-card__preview";
                preview.innerHTML = parseUnityRichText(item.command, item.strict);
                card.appendChild(preview);

                const cmdSection = document.createElement("div");
                cmdSection.className = "md3-card__command";

                const cmdCode = document.createElement("code");
                cmdCode.className = "md3-card__command-code";
                cmdCode.textContent = item.command;
                cmdSection.appendChild(cmdCode);

                const copyBtn = document.createElement("button");
                copyBtn.className = "md3-btn--copy";

                const copyIconSpan = document.createElement("span");
                copyIconSpan.className = "material-symbols-outlined";
                copyIconSpan.textContent = "content_copy";

                const copyLabel = document.createTextNode(currentLanguage === 'en' ? 'Copy' : 'Копировать');
                copyBtn.appendChild(copyIconSpan);
                copyBtn.appendChild(copyLabel);

                copyBtn.addEventListener("click", () => {
                    copyText(item.command, () => {
                        copyBtn.classList.add("copied");
                        copyIconSpan.textContent = "done";
                        copyBtn.lastChild.textContent = currentLanguage === 'en' ? 'Copied' : 'Скопировано';
                        setTimeout(() => {
                            copyBtn.classList.remove("copied");
                            copyIconSpan.textContent = "content_copy";
                            copyBtn.lastChild.textContent = currentLanguage === 'en' ? 'Copy' : 'Копировать';
                        }, 2000);
                    });
                });

                cmdSection.appendChild(copyBtn);
                card.appendChild(cmdSection);

                const tagList = ((cassieTags.categories && cassieTags.categories[item.category]) || []).concat((cassieTags.modules && cassieTags.modules[item.module]) || []).filter((v, i, a) => a.indexOf(v) === i).slice(0, 6);
                if (tagList.length) {
                    const tagsRow = document.createElement("div");
                    tagsRow.className = "md3-card__tags";
                    tagList.forEach(tag => {
                        const chip = document.createElement("button");
                        chip.type = "button";
                        chip.className = "md3-card__tag";
                        chip.textContent = "#" + tag;
                        chip.addEventListener("click", () => {
                            const si = document.getElementById("searchInput");
                            if (si) {
                                si.value = tag;
                                searchFilter = tag;
                                render();
                                si.focus();
                            }
                        });
                        tagsRow.appendChild(chip);
                    });
                    const tagsLabel = document.createElement("span");
                    tagsLabel.className = "md3-card__tags-label";
                    tagsLabel.textContent = currentLanguage === 'en' ? "Tags:" : "Теги:";
                    tagsRow.prepend(tagsLabel);
                    card.appendChild(tagsRow);
                }
                sectionEl.appendChild(card);
            });
        }

        contentArea.appendChild(sectionEl);
    }
}

function updateCassieLanguage() {
    document.querySelectorAll('.section-tab').forEach(btn => {
        const textNode = btn.childNodes[0];
        if (textNode) {
            textNode.textContent = tSection(textNode.textContent.trim());
        }
    });
    document.querySelectorAll('.md3-section-header').forEach(header => {
        const span = header.querySelector('span');
        if (span) {
            span.textContent = tSection(span.textContent);
        } else {
            header.textContent = tSection(header.textContent);
        }
    });
    document.querySelectorAll('.category-text').forEach(el => {
        el.textContent = tCategory(el.textContent);
    });
    document.querySelectorAll('.md3-btn--copy').forEach(btn => {
        const isCopied = btn.classList.contains('copied');
        btn.lastChild.textContent = currentLanguage === 'en'
            ? (isCopied ? 'Copied' : 'Copy')
            : (isCopied ? 'Скопировано' : 'Копировать');
    });
    const notFound = document.querySelector('.not-found');
    if (notFound) {
        notFound.textContent = currentLanguage === 'en' ? 'Nothing found' : 'Ничего не найдено';
    }
}

function debounce(fn, delay) {
    let timer;
    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

function setupCassieListeners() {
    const debouncedRender = debounce(() => render(), 300);

    document.getElementById("searchInput").addEventListener("input", (e) => {
        searchFilter = e.target.value;
        debouncedRender();
    });

    const gifElement = document.getElementById('clickable-gif');
    if (gifElement) {
        gifElement.addEventListener('click', () => {
            setTimeout(() => {
                const idx = parseInt(localStorage.getItem('gifIndex') || '0', 10);
                const themeName = GIF_CONFIG.themes[idx] || "ursa";
                updateThemeColorMeta(themeName);

                const event = new CustomEvent('gifThemeChanged', { detail: { theme: themeName } });
                document.dispatchEvent(event);
            }, 200);
        });
    }
}
