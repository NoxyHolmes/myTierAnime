/* ═══════════════════ CORE UTILITIES: 122 BESPOKE ANIME ART FRAMES & REWATCH ENGINE (v30.0) ═══════════════════ */
window.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
window.tiltPower = 14;

window.ALL_ANIME_GENRES = [
  "Авангард", "Автомобили", "Азартные игры", "Айдолы (Жен.)", "Айдолы (Муж.)", "Актрисы",
  "Альтернативная история", "Альтернативная реальность", "Ангелы", "Андроиды", "Антивойна",
  "Антигерой", "Антиутопия", "Антропоморфизм", "Апокалипсис", "Баскетбол", "Безумие",
  "Бисёнэн", "Боги и мифология", "Божества", "Боевик", "Боевые искусства", "Больница и медицина",
  "Вампиры", "Ведьмы", "Вестерн", "Видеоигры", "Виртуальная реальность", "Военная тематика",
  "Военное", "Война", "Волшебные девушки (Махо-сёдзё)", "Воры", "Выживание", "Гарем",
  "Гарем (для девочек)", "Гендерная интрига", "Гурман и кулинария", "Гэг-юмор", "Демоны",
  "Детектив", "Детское", "Дзёсэй", "Драконы", "Драма", "Дунхуа", "Жестокость и насилие",
  "Забота о детях", "Заговор", "Зомби", "Игры", "Игры разума", "Идолы", "Изобразительное искусство",
  "Инопланетные расы", "Инопланетяне", "Искусственный интеллект", "Искусство", "Исекай (Попаданцы)",
  "Исторический", "Исцеление (Иясикэй)", "Исэкай", "Киберпанк", "Киберспорт", "Киборги",
  "Китайское 3D", "Клубы по интересам", "Кодомо", "Комедия", "Космос", "Косплей", "Криминал",
  "Кроссдрессинг", "Кулинария", "Культивация", "Лоликон", "Любовный треугольник", "Магия",
  "Манга", "Мафия и якудза", "Мафия/Якудза", "Махо-сёдзё", "Машины", "Машины и гонки",
  "Медицина", "Меха", "Мистика", "Мотоциклы", "Моэ", "Музыка", "Мыльная опера", "Мюзикл",
  "Не японское", "Нелинейный сюжет", "Ниндзя", "Ночной вайб", "Обратный гарем", "Отаку-культура",
  "Охотники за головами", "Параллельный мир", "Пародия", "Перестрелки", "Пилотируемые роботы",
  "Пираты", "Повседневность", "Подземелья (Данжи)", "Политика", "Полицейские", "Полиция",
  "Полулюди", "Постапокалипсис", "Постапокалиптика", "Преступный мир", "Призраки", "Приключения",
  "Прокси бои", "Психологическое", "Психология", "Путешествия во времени", "Работа и офис",
  "Реинкарнация", "Ремейк", "Роботы", "Романтика", "Романтическая комедия", "Русалки",
  "Русские в аниме", "Самураи", "Сверхъестественное", "Сёдзё", "Сёдзё-ай", "Сэйнэн", "Сёнэн",
  "Сёнэн-ай", "Силовые костюмы", "Симулятор свиданий", "Сказка", "Скейтбординг", "Слэшер",
  "Смена пола", "Современное фэнтези", "Спорт", "Сражения на мечах", "Стимпанк", "Суккубы",
  "Суперсила", "Суперспособности", "Сурвайвал", "Тайный заговор", "Танцы", "Театр",
  "Темное фэнтези", "Тёмное фэнтези", "Темные эльфы", "Террористы", "Трагедия", "Трансформеры",
  "Триллер", "Убийцы", "Ужасы", "Учебное заведение", "Фантастика", "Феи", "Философия",
  "Фэнтези", "Хоррор", "Хулиганы", "Хулиганы (Янки)", "Целый фэнтези мир", "Цундэрэ",
  "Чёрный юмор", "Школа", "Школьная жизнь", "Шоу-бизнес", "Шпионаж", "Экшен", "Эльфы",
  "Эротика", "Этти", "Юри", "Яой", "Японский фольклор"
];

window.ALL_ANIME_STUDIOS = [
  "A-1 Pictures", "AIC", "Arms", "Artland", "Asread", "Bandai Namco Pictures", "Bibury Animation Studios",
  "Bones", "Brain's Base", "BUG FILMS", "C2C", "CloverWorks", "CoMix Wave Films", "CyberConnect2",
  "David Production", "Diomedéa", "Doga Kobo", "Drive", "Eight Bit (8bit)", "ENGI", "Feel.",
  "Gainax", "Geek Toys", "Geno Studio", "GoHands", "Gonzo", "Graphinica", "Hal Film Maker",
  "J.C.Staff", "Kinema Citrus", "Kyoto Animation", "Lapintrack", "Lerche", "Liber", "Liden Films",
  "Liden Films Kyoto", "Madhouse", "Manglobe", "MAPPA", "Maho Film", "Millepensee", "Nexus",
  "Nippon Animation", "Nut", "OLM", "OLM / TOHO animation", "Orange", "P.A. Works", "Passione",
  "Pierrot (Studio Pierrot)", "Polygon Pictures", "Production I.G", "Project No.9", "Satelight",
  "Science SARU", "Seven Arcs", "Shaft", "Shin-Ei Animation", "Silver Link.", "Studio 3Hz",
  "Studio Bind", "Studio Chizu", "Studio Comet", "Studio Deen", "Studio Ghibli", "Studio Gokumi",
  "Studio Kai", "Studio Mother", "Studio Ponoc", "Studio Voln", "Sunrise", "SynergySP",
  "Tatsunoko Production", "Tezuka Productions", "TMS Entertainment", "TNK", "Toei Animation",
  "Trigger", "Troyca", "Typhoon Graphics", "Ufotable", "White Fox", "Wit Studio", "Xebec",
  "Yostar Pictures", "Zero-G", "Zexcs"
];

const RU_MONTH_MAP = {
  "янв": 0, "фев": 1, "мар": 2, "апр": 3, "май": 4, "мая": 4, "июн": 5,
  "июл": 6, "авг": 7, "сен": 8, "окт": 9, "ноя": 10, "дек": 11
};

function pluralRu(number, one, few, many) {
  const n = Math.abs(number) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return many;
  if (n1 > 1 && n1 < 5) return few;
  if (n1 === 1) return one;
  return many;
}

function formatTitlesCount(n) {
  return `${n} ${pluralRu(n, "тайтл", "тайтла", "тайтлов")}`;
}

function formatEpisodesCount(n) {
  return `${n} ${pluralRu(n, "серия", "серии", "серий")}`;
}

function formatMoviesCount(n) {
  return `${n} ${pluralRu(n, "фильм", "фильма", "фильмов")}`;
}

function esc(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tiltToward(el, e, vars, maxDeg = 14) {
  if (!el || !e) return;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty(vars[0], `${(x * maxDeg * 2).toFixed(2)}deg`);
  el.style.setProperty(vars[1], `${(-y * maxDeg * 2).toFixed(2)}deg`);
}

function parseFlexibleRuDate(str) {
  if (str === null || str === undefined) return null;
  const s = String(str).trim();
  if (!s || s === "0" || s === "—" || s.toLowerCase() === "анонс") return null;

  const fullRu = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (fullRu) {
    const d = +fullRu[1], m = +fullRu[2] - 1, y = +fullRu[3];
    if (m >= 0 && m <= 11 && d >= 1 && d <= 31) {
      return { precision: "day", year: y, month: m, day: d, ms: new Date(y, m, d).getTime(), raw: s };
    }
  }

  const fullIso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (fullIso) {
    const y = +fullIso[1], m = +fullIso[2] - 1, d = +fullIso[3];
    if (m >= 0 && m <= 11 && d >= 1 && d <= 31) {
      return { precision: "day", year: y, month: m, day: d, ms: new Date(y, m, d).getTime(), raw: s };
    }
  }

  const monthYr = s.match(/^(\d{1,2})[./-](\d{4})$/);
  if (monthYr) {
    const m = +monthYr[1] - 1, y = +monthYr[2];
    if (m >= 0 && m <= 11) {
      return { precision: "month", year: y, month: m, day: null, ms: new Date(y, m, 1).getTime(), raw: s };
    }
  }

  const yrMonth = s.match(/^(\d{4})[./-](\d{1,2})$/);
  if (yrMonth) {
    const y = +yrMonth[1], m = +yrMonth[2] - 1;
    if (m >= 0 && m <= 11) {
      return { precision: "month", year: y, month: m, day: null, ms: new Date(y, m, 1).getTime(), raw: s };
    }
  }

  const textMonthMatch = s.toLowerCase().match(/([а-яё]{3,})\s*(\d{4})/);
  if (textMonthMatch) {
    const prefix = textMonthMatch[1].slice(0, 3);
    const y = +textMonthMatch[2];
    if (prefix in RU_MONTH_MAP) {
      const m = RU_MONTH_MAP[prefix];
      return { precision: "month", year: y, month: m, day: null, ms: new Date(y, m, 1).getTime(), raw: s };
    }
  }

  const yearOnly = s.match(/(?:^|\D)(19\d{2}|20\d{2})(?:\D|$)/);
  if (yearOnly) {
    const y = +yearOnly[1];
    return { precision: "year", year: y, month: null, day: null, ms: new Date(y, 11, 31, 23, 59, 59).getTime(), raw: String(y) };
  }

  return null;
}

function parseRuDate(str) {
  const parsed = parseFlexibleRuDate(str);
  return parsed ? parsed.ms : 0;
}

function normWatched(w) {
  if (!w) return [];
  if (Array.isArray(w)) return w;
  if (typeof w === "string") return [{ date: w, note: "" }];
  return [];
}

function normSeasons(item) {
  if (!item) return [];
  const baseYear = item.year !== undefined && item.year !== "" ? Number(item.year) : 2026;
  if (Array.isArray(item.seasons) && item.seasons.length > 0) {
    return item.seasons.map((s, idx) => {
      const parsedEp = parseInt(s.episodes, 10);
      const eps = isNaN(parsedEp) ? 1 : Math.max(0, parsedEp);
      const parsedMin = parseFloat(s.epMinutes);
      const epMin = isNaN(parsedMin) ? (s.type === "Фильм" ? 110 : 24) : Math.max(0, parsedMin);

      let relYr = baseYear;
      if (s.releaseYear !== undefined && s.releaseYear !== null && String(s.releaseYear).trim() !== "") {
        const parsedYr = parseInt(s.releaseYear, 10);
        if (!isNaN(parsedYr)) relYr = Math.max(0, parsedYr);
      } else if (eps === 0) {
        relYr = 0;
      }

      const rawDate = s.date !== undefined && s.date !== null ? String(s.date).trim() : "";
      return {
        title: s.title || `Сезон ${idx + 1}`,
        type: s.type || item.kind || "TV Сериал",
        releaseYear: relYr,
        episodes: eps,
        epMinutes: epMin,
        date: rawDate === "0" ? "" : rawDate,
        note: s.note || ""
      };
    });
  }
  const rawEps = parseInt(String(item.episodes ?? "12").replace(/\D/g, ""), 10);
  const parsedEps = isNaN(rawEps) ? 12 : Math.max(0, rawEps);
  const kind = item.kind || "TV Сериал";
  const defaultMin = kind === "Фильм" ? 110 : 24;
  const w = normWatched(item.watched);
  return [
    {
      title: kind === "Фильм" ? "Полнометражный фильм" : "Сезон 1",
      type: kind,
      releaseYear: baseYear,
      episodes: kind === "Фильм" ? 1 : parsedEps,
      epMinutes: parseFloat(item.epMinutes) || defaultMin,
      date: w[0]?.date || String(baseYear),
      note: w[0]?.note || ""
    }
  ];
}

function calcItemMetrics(item) {
  const rawSeasons = normSeasons(item);
  const seenByTitleMap = new Map();
  const groupedSeasons = [];

  let uniqueEpisodes = 0;
  let uniqueMovies = 0;
  let uniqueMinutes = 0;

  let viewedEpisodes = 0;
  let viewedMovies = 0;
  let viewedMinutes = 0;
  let rewatchCount = 0;

  let latestMs = 0;
  let latestYear = item?.year || "";
  let latestWatchStr = "";

  const seasons = rawSeasons.map(s => {
    const rawEp = parseInt(s.episodes, 10);
    const eps = isNaN(rawEp) ? 0 : Math.max(0, rawEp);
    const rawMin = parseFloat(s.epMinutes);
    const mins = isNaN(rawMin) ? (s.type === "Фильм" ? 110 : 24) : Math.max(0, rawMin);

    const exactTitleKey = `${String(s.type || "TV Сериал").trim().toLowerCase()}::${String(s.title || "").trim().toLowerCase()}`;
    const existingGroup = seenByTitleMap.get(exactTitleKey);
    const isRewatch = eps > 0 && !!existingGroup;
    const rewatchNumber = existingGroup ? (existingGroup.watchCount + 1) : 1;

    if (eps > 0) {
      const partMinutes = eps * mins;
      viewedMinutes += partMinutes;
      if (s.type === "Фильм") viewedMovies += eps;
      else viewedEpisodes += eps;

      if (!existingGroup) {
        uniqueMinutes += partMinutes;
        if (s.type === "Фильм") uniqueMovies += eps;
        else uniqueEpisodes += eps;

        const groupEntry = {
          ...s,
          isRewatch: false,
          watchCount: 1,
          watchHistory: [{ num: 1, date: s.date || "—", note: s.note || "" }]
        };
        seenByTitleMap.set(exactTitleKey, groupEntry);
        groupedSeasons.push(groupEntry);
      } else {
        rewatchCount++;
        existingGroup.watchCount++;
        existingGroup.isRewatch = true;
        existingGroup.watchHistory.push({
          num: existingGroup.watchCount,
          date: s.date || "Повтор",
          note: s.note || ""
        });
        if (s.date && String(s.date).trim()) {
          existingGroup.latestRewatchDate = String(s.date).trim();
        }
      }
    } else {
      groupedSeasons.push({
        ...s,
        isRewatch: false,
        watchCount: 0,
        watchHistory: []
      });
    }

    const parsedDate = parseFlexibleRuDate(s.date);
    if (parsedDate && parsedDate.ms >= latestMs) {
      latestMs = parsedDate.ms;
      latestYear = parsedDate.year;
      latestWatchStr = parsedDate.raw || s.date || "";
    }

    return {
      ...s,
      isRewatch,
      rewatchNumber
    };
  });

  const totalHours = uniqueMinutes / 60;
  const totalDays = totalHours / 24;
  const viewedHours = viewedMinutes / 60;
  const viewedDays = viewedHours / 24;

  return {
    seasons,
    groupedSeasons,
    kind: item?.kind || seasons[0]?.type || "TV Сериал",
    totalEpisodes: uniqueEpisodes,
    totalMovies: uniqueMovies,
    totalMinutes: uniqueMinutes,
    totalHours,
    totalDays,
    viewedEpisodes,
    viewedMovies,
    viewedMinutes,
    viewedHours,
    viewedDays,
    rewatchCount,
    latestMs,
    latestYear,
    latestWatchStr
  };
}

function formatHours(hoursFloat) {
  const h = Number(hoursFloat || 0);
  return h % 1 === 0 ? h.toFixed(0) : h.toFixed(1);
}

function accentHue(tier) {
  if (tier && typeof tier.hue === "number") return tier.hue;
  const map = { S: 45, A: 185, B: 275, C: 148, D: 28, E: 215 };
  return map[tier?.id] || 45;
}

function floralFrame() {
  return `<span class="floral-frame" aria-hidden="true"></span>`;
}

function royalCrown(uid) {
  return `<svg viewBox="0 0 32 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 15L5 5L11 11L16 2L21 11L27 5L30 15H2Z" fill="url(#crown_${esc(uid)})" stroke="#FFF4CE" stroke-width="1.2"/>
    <defs>
      <linearGradient id="crown_${esc(uid)}" x1="0" y1="0" x2="32" y2="18" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFE8A3"/>
        <stop offset="0.5" stop-color="#FFD76A"/>
        <stop offset="1" stop-color="#FF8E53"/>
      </linearGradient>
    </defs>
  </svg>`;
}

function reactionHtml() {
  return "";
}

/* ═══════════════════ ИНДИВИДУАЛЬНЫЙ ДВИЖОК РАМОК ДЛЯ КАЖДОГО ИЗ 122 АНИМЕ (v30.0) ═══════════════════ */
(function injectUniqueArtFrameStyles() {
  if (document.getElementById("mtaUniqueArtFrameStyles")) return;
  const st = document.createElement("style");
  st.id = "mtaUniqueArtFrameStyles";
  st.textContent = `
    .anime-custom-frame {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      border-radius: inherit !important;
      pointer-events: none !important;
      z-index: 3 !important;
      overflow: hidden !important;
    }
    .acf-heavy-svg {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      display: block !important;
      pointer-events: none !important;
      filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.92));
      transition: filter 0.25s ease !important;
    }
    .card:hover .acf-heavy-svg,
    .recent-item-card:hover .acf-heavy-svg {
      filter: drop-shadow(0 2px 8px rgba(0,0,0,0.96)) drop-shadow(0 0 9px var(--fc1, #ffd76a)) !important;
    }
    .card:has(.anime-custom-frame) .rank {
      top: 28px !important;
      left: 7px !important;
      width: 17px !important;
      height: 17px !important;
      font-size: 8.5px !important;
    }
  `;
  if (document.head) document.head.appendChild(st);
  else window.addEventListener("DOMContentLoaded", () => document.head.appendChild(st));
})();

/* ─── Геометрические силуэты выреза под постер (10 неповторяющихся форм) ─── */
const CUTOUTS = {
  parchment: (c1, p) => `
    <path d="M0,0 H200 V300 H0 Z M17,33 C52,21 148,21 183,33 C190,85 190,215 180,268 C144,282 56,282 20,268 C10,215 10,85 17,33 Z" fill="#09070e" fill-rule="evenodd" opacity="0.88"/>
    <path d="M17,33 C52,21 148,21 183,33 C190,85 190,215 180,268 C144,282 56,282 20,268 C10,215 10,85 17,33 Z" fill="none" stroke="${p}" stroke-width="1.8"/>
    <path d="M20,36 C52,25 148,25 180,36 C187,85 187,215 177,265 C144,278 56,278 23,265 C13,215 13,85 20,36 Z" fill="none" stroke="${c1}" stroke-width="1.2" stroke-dasharray="10 4 2 4"/>`,
  cathedral: (c1, p) => `
    <path d="M0,0 H200 V300 H0 Z M18,46 Q100,12 182,46 L184,268 Q100,284 16,268 Z" fill="#08060d" fill-rule="evenodd" opacity="0.9"/>
    <path d="M18,46 Q100,12 182,46 L184,268 Q100,284 16,268 Z" fill="none" stroke="${c1}" stroke-width="1.9"/>
    <path d="M22,49 Q100,18 178,49 L180,264 Q100,279 20,264 Z" fill="none" stroke="${p}" stroke-width="1"/>`,
  shoji: (c1, c2, p) => `
    <path d="M0,0 H200 V300 H0 Z M16,26 H184 V274 H16 Z" fill="#0b0810" fill-rule="evenodd" opacity="0.87"/>
    <path d="M4,12 Q100,2 196,12 L192,22 Q100,14 8,22 Z" fill="${c1}" stroke="${p}" stroke-width="1.1"/>
    <rect x="15" y="25" width="170" height="250" fill="none" stroke="${c2}" stroke-width="1.6"/>
    <line x1="8" y1="25" x2="8" y2="288" stroke="${c1}" stroke-width="3.2"/>
    <line x1="192" y1="25" x2="192" y2="288" stroke="${c1}" stroke-width="3.2"/>`,
  cyber: (c1, c2) => `
    <path d="M0,0 H200 V300 H0 Z M15,28 L27,18 H173 L185,28 V272 L173,282 H27 L15,272 Z" fill="#060812" fill-rule="evenodd" opacity="0.86"/>
    <polyline points="2,44 2,13 13,2 44,2" fill="none" stroke="${c1}" stroke-width="3"/>
    <polyline points="198,44 198,13 187,2 156,2" fill="none" stroke="${c2}" stroke-width="3"/>
    <polyline points="2,256 2,287 13,298 44,298" fill="none" stroke="${c2}" stroke-width="3"/>
    <polyline points="198,256 198,287 187,298 156,298" fill="none" stroke="${c1}" stroke-width="3"/>
    <path d="M15,28 L27,18 H173 L185,28 V272 L173,282 H27 L15,272 Z" fill="none" stroke="${c1}" stroke-width="1.3" stroke-dasharray="14 4 3 4"/>`,
  nouveau: (c1, c2, p) => `
    <path d="M0,0 H200 V300 H0 Z M20,34 C60,18 140,18 180,34 C190,100 190,200 180,266 C140,282 60,282 20,266 C10,200 10,100 20,34 Z" fill="#0d0916" fill-rule="evenodd" opacity="0.84"/>
    <path d="M20,34 C60,18 140,18 180,34 C190,100 190,200 180,266 C140,282 60,282 20,266 C10,200 10,100 20,34 Z" fill="none" stroke="${p}" stroke-width="1.7"/>
    <path d="M12,26 C55,10 145,10 188,26 M12,274 C55,290 145,290 188,274" fill="none" stroke="${c1}" stroke-width="2"/>`,
  jagged: (c1, c2) => `
    <path d="M0,0 H200 V300 H0 Z M16,26 L100,20 L184,26 L188,150 L184,274 L100,280 L16,274 L12,150 Z" fill="#09060c" fill-rule="evenodd" opacity="0.89"/>
    <polygon points="16,26 100,20 184,26 188,150 184,274 100,280 16,274 12,150" fill="none" stroke="${c1}" stroke-width="2"/>
    <polygon points="4,4 28,4 4,28" fill="${c2}"/><polygon points="196,4 172,4 196,28" fill="${c2}"/>
    <polygon points="4,296 28,296 4,272" fill="${c2}"/><polygon points="196,296 172,296 196,272" fill="${c2}"/>`,
  stage: (c1, c2) => `
    <path d="M0,0 H200 V300 H0 Z M18,26 H182 V274 H18 Z" fill="#080610" fill-rule="evenodd" opacity="0.88"/>
    <rect x="18" y="26" width="164" height="248" fill="none" stroke="${c1}" stroke-width="1.7"/>
    ${[34,64,94,124,154,184,214,244].map(y => `<rect x="4" y="${y}" width="8" height="11" rx="1.5" fill="${c2}" opacity="0.8"/><rect x="188" y="${y}" width="8" height="11" rx="1.5" fill="${c2}" opacity="0.8"/>`).join("")}`,
  clockwork: (c1, c2, p) => `
    <path d="M0,0 H200 V300 H0 Z M22,30 L100,20 L178,30 L184,270 L100,280 L16,270 Z" fill="#0c0912" fill-rule="evenodd" opacity="0.88"/>
    <polygon points="22,30 100,20 178,30 184,270 100,280 16,270" fill="none" stroke="${p}" stroke-width="1.8"/>
    <circle cx="14" cy="16" r="10" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="186" cy="16" r="10" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="4 3"/>`,
  polaroid: (c1, c2) => `
    <path d="M0,0 H200 V300 H0 Z M16,26 H184 V268 H16 Z" fill="#100d1c" fill-rule="evenodd" opacity="0.84"/>
    <rect x="16" y="26" width="168" height="242" fill="none" stroke="${c1}" stroke-width="1.6"/>
    <rect x="6" y="10" width="26" height="8" rx="1" transform="rotate(-24 19 14)" fill="${c2}" opacity="0.85"/>
    <rect x="168" y="10" width="26" height="8" rx="1" transform="rotate(24 181 14)" fill="${c1}" opacity="0.85"/>`,
  celestial: (c1, c2) => `
    <path d="M0,0 H200 V300 H0 Z M18,30 Q100,16 182,30 Q188,150 182,270 Q100,284 18,270 Q12,150 18,30 Z" fill="#070a18" fill-rule="evenodd" opacity="0.85"/>
    <path d="M18,30 Q100,16 182,30 Q188,150 182,270 Q100,284 18,270 Q12,150 18,30 Z" fill="none" stroke="${c1}" stroke-width="1.7"/>
    <circle cx="14" cy="28" r="2" fill="${c2}"/><circle cx="186" cy="40" r="2.2" fill="${c1}"/>
    <circle cx="12" cy="250" r="2.2" fill="${c1}"/><circle cx="188" cy="260" r="2" fill="${c2}"/>`
};

/* ─── Варианты верхних табличек под жанр и стиль аниме ─── */
function plaque(text, c1, c2, p, kind = "scroll") {
  const t = esc(text);
  if (kind === "crown") {
    return `<path d="M84,5 L90,0 L96,4 L100,0 L104,4 L110,0 L116,5 Z" fill="${p}"/>
      <path d="M36,5 H164 L156,25 C120,21 80,21 44,25 Z" fill="#09070e" stroke="${p}" stroke-width="1.3"/>
      <text x="100" y="19" text-anchor="middle" fill="${p}" font-family="'Cinzel','Playfair Display',serif" font-weight="900" font-size="10.2" letter-spacing="0.04em">${t}</text>`;
  }
  if (kind === "cyber") {
    return `<polygon points="32,3 168,3 160,24 40,24" fill="#060916" stroke="${c1}" stroke-width="1.4"/>
      <line x1="36" y1="6" x2="54" y2="6" stroke="${c2}" stroke-width="2"/>
      <text x="100" y="18" text-anchor="middle" fill="${c2}" font-family="'Orbitron',monospace" font-weight="800" font-size="9.5" letter-spacing="0.05em">${t}</text>`;
  }
  if (kind === "gothic") {
    return `<path d="M34,4 L100,0 L166,4 L158,25 L100,22 L42,25 Z" fill="#0a0610" stroke="${c1}" stroke-width="1.4"/>
      <text x="100" y="18" text-anchor="middle" fill="${p}" font-family="'Cinzel',serif" font-weight="900" font-size="10" letter-spacing="0.04em">${t}</text>`;
  }
  if (kind === "ribbon") {
    return `<rect x="36" y="4" width="128" height="20" rx="10" fill="#120b1e" stroke="${c1}" stroke-width="1.4"/>
      <circle cx="44" cy="14" r="2.5" fill="${c2}"/><circle cx="156" cy="14" r="2.5" fill="${c2}"/>
      <text x="100" y="17.5" text-anchor="middle" fill="#fff5fa" font-family="'Montserrat',sans-serif" font-weight="800" font-size="9.6">${t}</text>`;
  }
  return `<path d="M36,4 H164 L156,25 C120,21 80,21 44,25 Z" fill="#09070e" stroke="${p}" stroke-width="1.3"/>
    <text x="100" y="18.5" text-anchor="middle" fill="${p}" font-family="'Cinzel','Playfair Display',serif" font-weight="800" font-size="9.8" letter-spacing="0.03em">${t}</text>`;
}

function clover5(cx, cy, r, fill, stroke) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r * 1.08}" fill="rgba(8,6,14,0.88)" stroke="${stroke}" stroke-width="1"/>`;
  for (let i = 0; i < 5; i++) {
    out += `<g transform="translate(${cx},${cy}) rotate(${-90 + i * 72})">
      <path d="M0,0 C-${r * 0.42},-${r * 0.35} -${r * 0.58},-${r * 0.95} -${r * 0.16},-${r * 0.98} C0,-${r * 0.82} 0,-${r * 0.82} ${r * 0.16},-${r * 0.98} C${r * 0.58},-${r * 0.95} ${r * 0.42},-${r * 0.35} 0,0 Z"
            fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    </g>`;
  }
  return out + `<circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="#dc143c"/>`;
}

/* ═══════════════════ ПОЛНЫЙ РЕЕСТР 122 УНИКАЛЬНЫХ РАМОК ПОД КАЖДОЕ АНИМЕ ═══════════════════ */
const UNIQUE_ANIME_FRAMES = {
  "чёрный клевер": {
    c1: "#dc143c", c2: "#ff1744", banner: "Black ♣ Clover",
    render: (c1, c2, p) => CUTOUTS.parchment(c1, p) + plaque("Black ♣ Clover", c1, c2, p, "crown") + `
      <g transform="translate(15,190) rotate(-6)">
        <line x1="0" y1="-88" x2="0" y2="-62" stroke="${p}" stroke-width="3"/><path d="M-12,-62 H12 L8,-56 H-8 Z" fill="${p}"/>
        <polygon points="-6,-56 6,-56 8,66 0,86 -8,66" fill="#17131e" stroke="${p}" stroke-width="1.5"/>
        <line x1="0" y1="-52" x2="0" y2="76" stroke="${c1}" stroke-width="1.6"/>
      </g>
      <g transform="translate(175,30) rotate(20)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#120d16" stroke="${p}" stroke-width="1.5"/>${clover5(0, 0, 6, p, "#090612")}</g>
      <g transform="translate(182,158)"><path d="M-14,-9 C-20,-16 -10,-20 -6,-11 H6 C10,-20 20,-16 14,-9 C10,-3 8,6 4,13 H-4 C-8,6 -10,-3 -14,-9 Z" fill="#0b0812" stroke="${p}" stroke-width="1.5"/><circle cx="0" cy="-2" r="2.5" fill="${c1}"/></g>
      ${clover5(100, 276, 12.5, "#07050a", p)}`
  },

  "наруто": {
    c1: "#ff7b00", c2: "#ffd54f", banner: "Naruto 🍥",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Naruto 🍥", c1, c2, p, "scroll") + `
      <g transform="translate(14,175) rotate(-5)"><circle cx="0" cy="-70" r="5" fill="none" stroke="${p}" stroke-width="2"/><rect x="-2.5" y="-65" width="5" height="18" fill="${c1}"/><polygon points="-9,-47 9,-47 4,-32 10,48 0,74 -10,48 -4,-32" fill="#181522" stroke="${p}" stroke-width="1.5"/></g>
      <g transform="translate(184,135)"><polygon points="0,-14 4,-4 14,0 4,4 0,14 -4,4 -14,0 -4,-4" fill="#161224" stroke="${p}" stroke-width="1.4"/><circle cx="0" cy="0" r="3" fill="${c2}"/></g>
      <circle cx="184" cy="195" r="10" fill="none" stroke="#00e5ff" stroke-width="1.6" stroke-dasharray="6 3"/>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="12" fill="#09070e" stroke="${p}" stroke-width="1.6"/><path d="M0,0 m-1,0 a1.5,1.5 0 1,0 3,0 a3.5,3.5 0 1,0 -7,0 a6,6 0 1,0 12,0" fill="none" stroke="#ff3d00" stroke-width="1.9" stroke-linecap="round"/></g>`
  },

  "боруто: новое поколение": {
    c1: "#ff4081", c2: "#00e5ff", banner: "Boruto ⚡",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("Boruto ⚡", c1, c2, p, "cyber") + `
      <line x1="76" y1="14" x2="124" y2="14" stroke="${c1}" stroke-width="1.8"/>
      <g transform="translate(13,182)"><rect x="-2" y="-82" width="4" height="22" fill="${c1}"/><line x1="-8" y1="-60" x2="8" y2="-60" stroke="${p}" stroke-width="2"/><line x1="0" y1="-60" x2="0" y2="82" stroke="#e0f7fa" stroke-width="2.6"/><polyline points="-5,-30 5,-10 -5,15 5,40" fill="none" stroke="#b388ff" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="#060812" stroke="${c2}" stroke-width="1.6"/><circle cx="0" cy="0" r="4" fill="${c2}"/></g>
      <polygon points="100,264 111,276 100,288 89,276" fill="#090714" stroke="${c1}" stroke-width="1.8"/>`
  },

  "мастера меча онлайн": {
    c1: "#00f5ff", c2: "#2979ff", banner: "Sword Art Online",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("Sword Art Online", c1, c2, p, "cyber") + `
      <g transform="translate(13,182)"><rect x="-2" y="-82" width="4" height="22" fill="#263238"/><path d="M-8,-60 H8 L4,-54 H-4 Z" fill="#90a4ae"/><polygon points="-4,-54 4,-54 5,68 0,84 -5,68" fill="#111622" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(187,182)"><rect x="-2" y="-82" width="4" height="22" fill="${c1}"/><polygon points="-4,-56 4,-56 5,68 0,84 -5,68" fill="#00acc1" stroke="#e0f7fa" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><polygon points="-13,8 0,-13 13,8" fill="#0a1224" stroke="${c1}" stroke-width="1.5"/><line x1="-10" y1="2" x2="10" y2="2" stroke="${c2}" stroke-width="1.2"/></g>`
  },

  "клинок, рассекающий демонов": {
    c1: "#ff3d00", c2: "#00e676", banner: "Demon 🗡 Slayer",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Demon 🗡 Slayer", c1, c2, p, "scroll") + `
      <g transform="translate(13,184)"><rect x="-2" y="-82" width="4" height="24" fill="${c2}"/><circle cx="0" cy="-58" r="6" fill="#120d16" stroke="${c1}" stroke-width="1.5"/><path d="M-2,-52 L2,-52 Q4,20 0,82 Q-3,20 -2,-52 Z" fill="#181820" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(186,130)"><circle cx="0" cy="-8" r="4.5" fill="#ce93d8"/><circle cx="-5" cy="0" r="4.5" fill="#ba68c8"/><circle cx="5" cy="0" r="4.5" fill="#e1bee7"/><circle cx="0" cy="8" r="4.5" fill="#ab47bc"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-5" width="24" height="10" rx="3" fill="${c2}" stroke="${p}" stroke-width="1.4"/><line x1="-16" y1="0" x2="16" y2="0" stroke="${p}" stroke-width="1.5"/></g>`
  },

  "атака титанов": {
    c1: "#b71c1c", c2: "#2979ff", banner: "Attack on Titan",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Attack on Titan", c1, c2, p, "gothic") + `
      <g transform="translate(13,182)"><rect x="-3" y="-76" width="6" height="24" fill="#455a64"/><polygon points="-3,-52 3,-52 3,74 -3,82" fill="#cfd8dc" stroke="#546e7a" stroke-width="1.1"/><line x1="-3" y1="-20" x2="3" y2="-16" stroke="#37474f" stroke-width="1"/><line x1="-3" y1="15" x2="3" y2="19" stroke="#37474f" stroke-width="1"/></g>
      <g transform="translate(185,150)"><circle cx="0" cy="-12" r="5" fill="none" stroke="${p}" stroke-width="1.6"/><line x1="0" y1="-7" x2="0" y2="14" stroke="${p}" stroke-width="2"/><line x1="0" y1="6" x2="6" y2="6" stroke="${p}" stroke-width="2"/><line x1="0" y1="12" x2="6" y2="12" stroke="${p}" stroke-width="2"/></g>
      <g transform="translate(100,275)"><path d="M-14,-8 C-6,-14 -2,-4 0,6 C2,-4 6,-14 14,-8 C11,4 6,10 0,13 C-6,10 -11,4 -14,-8 Z" fill="${c2}" stroke="#ffffff" stroke-width="1.2"/></g>`
  },

  "киберпанк: бегущие по краю": {
    c1: "#ffea00", c2: "#00f5ff", banner: "EDGERUNNERS",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("EDGERUNNERS", c1, c2, p, "cyber") + `
      <g transform="translate(12,175)">${[-60,-38,-16,6,28,50].map((y, idx) => `<rect x="-4" y="${y}" width="8" height="14" rx="2" fill="${idx % 2 ? c1 : c2}" stroke="#060812" stroke-width="1"/>`).join("")}</g>
      <g transform="translate(186,155)"><rect x="-6" y="-45" width="12" height="90" fill="#101828" stroke="${c2}" stroke-width="1.2"/><line x1="-2" y1="-35" x2="-2" y2="35" stroke="${c1}" stroke-width="1.5" stroke-dasharray="6 4"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="-2" r="9" fill="#09070e" stroke="${c1}" stroke-width="1.6"/><circle cx="-3" cy="-3" r="1.8" fill="${c2}"/><circle cx="3" cy="-3" r="1.8" fill="${c2}"/><rect x="-4" y="4" width="8" height="4" fill="${c1}"/></g>`
  },

  "звёздное дитя": {
    c1: "#ff1493", c2: "#00f5ff", banner: "Oshi ★ no Ko",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Oshi ★ no Ko", c1, c2, p, "ribbon") + `
      <g transform="translate(12,175)"><rect x="-3" y="-50" width="6" height="45" rx="2" fill="${c1}"/><rect x="-3" y="15" width="6" height="45" rx="2" fill="${c2}"/></g>
      <g transform="translate(186,155)"><circle cx="0" cy="-12" r="7" fill="#263238" stroke="${p}" stroke-width="1.4"/><rect x="-2" y="-5" width="4" height="22" fill="${p}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="12" fill="#0b0714" stroke="${p}" stroke-width="1.4"/><polygon points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill="${c1}"/><circle cx="0" cy="0" r="2.5" fill="${c2}"/></g>`
  },

  "человек-бензопила": {
    c1: "#ff3d00", c2: "#ffea00", banner: "Chainsaw Man",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("Chainsaw Man", c1, c2, p, "gothic") + `
      <g transform="translate(12,180)"><line x1="-2" y1="-78" x2="-2" y2="78" stroke="${c1}" stroke-width="3"/><polyline points="-2,-74 7,-64 -2,-54 7,-44 -2,-34 7,-24 -2,-14 7,-4 -2,6 7,16 -2,26 7,36 -2,46 7,56 -2,66" fill="none" stroke="${p}" stroke-width="1.8"/></g>
      <g transform="translate(185,155)"><ellipse cx="0" cy="0" rx="10" ry="8" fill="${c1}" stroke="${p}" stroke-width="1.3"/><line x1="0" y1="-8" x2="0" y2="-18" stroke="${p}" stroke-width="2.2"/></g>
      <g transform="translate(100,276)"><polygon points="-10,-6 10,-6 7,6 -7,6" fill="#09060c" stroke="${c2}" stroke-width="1.7"/></g>`
  },

  "тетрадь смерти": {
    c1: "#d50000", c2: "#b0bec5", banner: "Death 🍎 Note",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Death 🍎 Note", c1, c2, p, "gothic") + `
      <g transform="translate(13,182) rotate(-8)"><path d="M0,-78 Q10,-30 0,72 Q-7,10 0,-78 Z" fill="#eceff1" stroke="${c2}" stroke-width="1.1"/><line x1="0" y1="-70" x2="0" y2="82" stroke="${c1}" stroke-width="1.5"/></g>
      <g transform="translate(185,155)"><circle cx="0" cy="2" r="10" fill="${c1}" stroke="${p}" stroke-width="1.2"/><path d="M0,-8 Q4,-15 8,-12" fill="none" stroke="#69f0ae" stroke-width="1.6"/></g>
      <g transform="translate(100,275)"><text x="0" y="5" text-anchor="middle" fill="#ffffff" font-family="serif" font-weight="900" font-size="18">L</text></g>`
  },

  "провожающая в последний путь фрирен": {
    c1: "#ffe57f", c2: "#80d8ff", banner: "Frieren 🪄",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Frieren 🪄", c1, c2, p, "crown") + `
      <g transform="translate(14,184)"><path d="M-6,-82 A9,9 0 1,0 6,-68 A7,7 0 1,1 -6,-82 Z" fill="${p}"/><circle cx="0" cy="-75" r="3.5" fill="#ff1744"/><line x1="0" y1="-66" x2="0" y2="82" stroke="${p}" stroke-width="2.6"/></g>
      <g transform="translate(185,155)"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#3e2723" stroke="${p}" stroke-width="1.4"/><line x1="-10" y1="-1" x2="10" y2="-1" stroke="${c1}" stroke-width="1.4"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#0b0816" stroke="${c2}" stroke-width="1.5"/><polygon points="0,-7 5,0 0,7 -5,0" fill="${c1}"/></g>`
  },

  "поднятие уровня в одиночку": {
    c1: "#304ffe", c2: "#00e5ff", banner: "SOLO LEVELING",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("SOLO LEVELING", c1, c2, p, "cyber") + `
      <g transform="translate(13,182)"><rect x="-2" y="-76" width="4" height="20" fill="#aa00ff"/><polygon points="-6,-56 6,-56 4,50 0,80 -4,50" fill="#120c24" stroke="${c2}" stroke-width="1.5"/></g>
      <g transform="translate(186,152)"><path d="M-8,-14 L0,-22 L8,-14 L10,12 H-10 Z" fill="#1a0d2e" stroke="#aa00ff" stroke-width="1.4"/><line x1="-5" y1="-2" x2="5" y2="-2" stroke="#ff1744" stroke-width="2"/></g>
      <g transform="translate(100,276)"><path d="M-12,6 L-8,-8 L0,-2 L8,-8 L12,6 Z" fill="#aa00ff" stroke="${c2}" stroke-width="1.3"/></g>`
  },

  "безумный азарт": {
    c1: "#d50000", c2: "#ffd600", banner: "Kakegurui 🎲",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Kakegurui 🎲", c1, c2, p, "crown") + `
      <g transform="translate(14,175)"><rect x="-8" y="-22" width="16" height="24" rx="2" transform="rotate(-10)" fill="#ffffff" stroke="${c1}" stroke-width="1.4"/><rect x="-6" y="4" width="16" height="24" rx="2" transform="rotate(8)" fill="${c1}" stroke="${p}" stroke-width="1.4"/></g>
      <g transform="translate(185,155)"><circle cx="0" cy="0" r="11" fill="#0d0710" stroke="${c2}" stroke-width="1.8" stroke-dasharray="4 3"/><circle cx="0" cy="0" r="4" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-11" y="-8" width="12" height="12" rx="2" fill="#ffffff" stroke="${c1}" stroke-width="1.3"/><circle cx="-5" cy="-2" r="2.2" fill="${c1}"/><rect x="1" y="-4" width="12" height="12" rx="2" fill="${c1}" stroke="${p}" stroke-width="1.3"/></g>`
  },

  "одинокий рокер!": {
    c1: "#ff4081", c2: "#ffea00", banner: "Bocchi 🎸 Rock!",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Bocchi 🎸 Rock!", c1, c2, p, "ribbon") + `
      <g transform="translate(14,185) rotate(-5)"><line x1="0" y1="-74" x2="0" y2="12" stroke="${p}" stroke-width="2.6"/><path d="M-9,12 C-14,26 -10,48 0,52 C10,48 14,26 9,12 Z" fill="#121218" stroke="${c2}" stroke-width="1.5"/></g>
      <g transform="translate(186,150)"><rect x="-6" y="-12" width="10" height="10" rx="2" fill="#00e5ff"/><rect x="-6" y="2" width="10" height="10" rx="2" fill="${c2}"/></g>
      <g transform="translate(100,276)"><polygon points="0,-11 11,9 -11,9" fill="${c1}" stroke="${c2}" stroke-width="1.4"/></g>`
  },

  "вайолет эвергарден": {
    c1: "#00bfa5", c2: "#ffd54f", banner: "Violet Evergarden",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Violet Evergarden", c1, c2, p, "crown") + `
      <g transform="translate(13,182)"><path d="M0,-76 Q8,-30 0,76 Q-6,20 0,-76 Z" fill="#e0f2f1" stroke="${p}" stroke-width="1.2"/></g>
      <g transform="translate(184,155)"><rect x="-11" y="-8" width="22" height="16" rx="1.5" fill="#fff8e1" stroke="${p}" stroke-width="1.2"/><polyline points="-11,-8 0,1 11,-8" fill="none" stroke="${p}" stroke-width="1.1"/><circle cx="0" cy="1" r="3" fill="#d50000"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="9" ry="12" fill="${c1}" stroke="${p}" stroke-width="2"/></g>`
  },

  "песнь ночных сов": {
    c1: "#d500f9", c2: "#00e5ff", banner: "Call 🌙 of Night",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Call 🌙 of Night", c1, c2, p, "ribbon") + `
      <g transform="translate(13,178)"><rect x="-6" y="-16" width="12" height="24" rx="2" fill="${c2}" stroke="${p}" stroke-width="1.2"/><line x1="-6" y1="-8" x2="6" y2="-8" stroke="#070a18" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><path d="M-4,-12 A11,11 0 1,0 8,8 A8,8 0 1,1 -4,-12 Z" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#090716" stroke="${c1}" stroke-width="1.6"/><polyline points="0,-7 0,0 5,3" fill="none" stroke="${c2}" stroke-width="1.6"/></g>`
  },

  "унесенные призраками": {
    c1: "#ff5252", c2: "#ffd740", banner: "Spirited 🏮 Away",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Spirited 🏮 Away", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><path d="M0,-78 Q12,-40 -4,0 T4,78" fill="none" stroke="#e0f7fa" stroke-width="3.5" stroke-linecap="round"/><circle cx="0" cy="-78" r="4" fill="${c2}"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="9" ry="13" fill="#eceff1" stroke="#263238" stroke-width="1.3"/><ellipse cx="-3" cy="-2" rx="1.6" ry="2.6" fill="#111"/><ellipse cx="3" cy="-2" rx="1.6" ry="2.6" fill="#111"/></g>
      <g transform="translate(100,276)"><rect x="-11" y="-8" width="22" height="16" rx="2" fill="#8d6e63" stroke="${c2}" stroke-width="1.4"/><text x="0" y="3.5" text-anchor="middle" fill="${c2}" font-size="10" font-weight="900">油</text></g>`
  },

  "re:zero. жизнь с нуля в альтернативном мире": {
    c1: "#b57cff", c2: "#00e5ff", banner: "Re:Zero ❄",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Re:Zero ❄", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><polygon points="0,-65 7,-20 0,65 -7,-20" fill="${c2}" opacity="0.85" stroke="#ffffff" stroke-width="1"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#4fc3f7" stroke="#ffffff" stroke-width="1.3"/><line x1="0" y1="-14" x2="0" y2="14" stroke="#ffffff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><path d="M0,10 C-14,-2 -10,-12 0,-4 C10,-12 14,-2 0,10 Z" fill="${c1}" stroke="#ffffff" stroke-width="1.2"/></g>`
  },

  "магическая битва": {
    c1: "#7c4dff", c2: "#ff1744", banner: "Jujutsu Kaisen",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("Jujutsu Kaisen", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><rect x="-4" y="-30" width="8" height="60" rx="4" fill="#8d6e63" stroke="${c2}" stroke-width="1.4"/><line x1="-4" y1="-10" x2="4" y2="-6" stroke="#ffea00" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="none" stroke="${p}" stroke-width="1.6"/>${[0,45,90,135,180,225,270,315].map(a => `<line x1="0" y1="0" x2="${Math.cos(a*Math.PI/180)*13}" y2="${Math.sin(a*Math.PI/180)*13}" stroke="${p}" stroke-width="1.3"/>`).join("")}</g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="${c1}" stroke="#00e5ff" stroke-width="1.6"/></g>`
  },

  "ходячий замок": {
    c1: "#ff6d00", c2: "#ffd740", banner: "Howl's Castle",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("Howl's Castle", c1, c2, p, "crown") + `
      <g transform="translate(13,182)"><path d="M-4,-60 C10,-30 10,30 -4,65 C-8,20 -8,-20 -4,-60 Z" fill="#263238" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><rect x="-9" y="-12" width="18" height="20" fill="#4e342e" stroke="${p}" stroke-width="1.3"/><line x1="-6" y1="8" x2="-9" y2="20" stroke="${p}" stroke-width="1.5"/><line x1="6" y1="8" x2="9" y2="20" stroke="${p}" stroke-width="1.5"/></g>
      <g transform="translate(100,276)"><path d="M0,-12 C8,-3 10,8 0,12 C-10,8 -8,-3 0,-12 Z" fill="${c1}" stroke="${c2}" stroke-width="1.3"/><circle cx="-3" cy="2" r="1.5" fill="#fff"/><circle cx="3" cy="2" r="1.5" fill="#fff"/></g>`
  },

  "мой сосед тоторо": {
    c1: "#00e676", c2: "#ffd54f", banner: "My Neighbor Totoro",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Totoro 🌿", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><ellipse cx="0" cy="10" rx="8" ry="18" fill="#78909c" stroke="#eceff1" stroke-width="1.1"/><polygon points="-5,-8 -3,-18 -1,-8" fill="#78909c"/><polygon points="1,-8 3,-18 5,-8" fill="#78909c"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#111" stroke="${c1}" stroke-width="1.3"/><circle cx="-2.5" cy="-1" r="1.8" fill="#fff"/><circle cx="2.5" cy="-1" r="1.8" fill="#fff"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="2" rx="7" ry="9" fill="#8d6e63" stroke="${c2}" stroke-width="1.4"/><path d="M-8,-4 Q0,-10 8,-4" fill="none" stroke="${c1}" stroke-width="2.5"/></g>`
  },

  "небесный замок лапута": {
    c1: "#00e5ff", c2: "#ffd740", banner: "Castle in the Sky",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("Laputa 💎", c1, c2, p, "crown") + `
      <g transform="translate(13,182)"><rect x="-6" y="-25" width="12" height="45" rx="3" fill="#546e7a" stroke="${p}" stroke-width="1.2"/><circle cx="-2" cy="-16" r="2" fill="#ff5252"/><circle cx="3" cy="-14" r="1.5" fill="#ff5252"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="12" ry="4" fill="none" stroke="${c2}" stroke-width="1.5"/><circle cx="0" cy="0" r="3" fill="${p}"/></g>
      <g transform="translate(100,276)"><polygon points="0,-13 9,0 0,13 -9,0" fill="${c1}" stroke="#ffffff" stroke-width="1.4"/></g>`
  },

  "рыбка поньо на утесе": {
    c1: "#ff5252", c2: "#00e5ff", banner: "Ponyo 🌊",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Ponyo 🌊", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><path d="M-6,6 H6 L4,14 H-4 Z" fill="${c1}" stroke="#ffea00" stroke-width="1.2"/><line x1="0" y1="6" x2="0" y2="-4" stroke="#fff" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><path d="M-8,0 A8,8 0 0,1 8,0 Z" fill="${c2}" opacity="0.8"/><line x1="-4" y1="0" x2="-4" y2="12" stroke="${c2}" stroke-width="1.2"/><line x1="4" y1="0" x2="4" y2="12" stroke="${c2}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="10" ry="7" fill="${c1}" stroke="#ffea00" stroke-width="1.3"/><polygon points="9,0 15,-5 15,5" fill="${c1}"/></g>`
  },

  "ведьмина служба доставки": {
    c1: "#ff1744", c2: "#ffd54f", banner: "Kiki's Delivery",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Kiki's Delivery", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180) rotate(-8)"><line x1="0" y1="-70" x2="0" y2="55" stroke="#8d6e63" stroke-width="2.5"/><polygon points="-7,55 7,55 10,80 -10,80" fill="${c2}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="4" r="7" fill="#111" stroke="${c1}" stroke-width="1.2"/><polygon points="-6,-1 -4,-11 -1,-2" fill="#111"/><polygon points="1,-2 4,-11 6,-1" fill="#111"/><circle cx="-2.5" cy="3" r="1.3" fill="#ffea00"/><circle cx="2.5" cy="3" r="1.3" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><polygon points="0,0 -13,-8 -13,8" fill="${c1}"/><polygon points="0,0 13,-8 13,8" fill="${c1}"/><circle cx="0" cy="0" r="3.5" fill="${c1}" stroke="#fff" stroke-width="1"/></g>`
  },

  "твоё имя": {
    c1: "#ff4081", c2: "#40c4ff", banner: "Your ☄ Name",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Your ☄ Name", c1, c2, p, "ribbon") + `
      <g transform="translate(13,178)"><path d="M-3,-75 Q5,-25 -3,25 T3,75" fill="none" stroke="#ff5252" stroke-width="3" stroke-dasharray="6 3"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="9" fill="#0d47a1" stroke="${c2}" stroke-width="1.5"/></g>
      <g transform="translate(100,276)"><path d="M-14,-4 Q0,8 14,-4 M-14,4 Q0,-8 14,4" fill="none" stroke="${c1}" stroke-width="2.2"/></g>`
  },

  "дитя погоды": {
    c1: "#00b0ff", c2: "#ffea00", banner: "Weathering With You",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Weathering With You", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-12" r="6" fill="#fff" stroke="${c1}" stroke-width="1.3"/><polygon points="-7,-5 7,-5 10,12 -10,12" fill="#fff" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-14" x2="0" y2="12" stroke="${c1}" stroke-width="2" stroke-linecap="round"/><line x1="-6" y1="-6" x2="-6" y2="14" stroke="${c1}" stroke-width="1.6" stroke-linecap="round"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="9" fill="${c2}" stroke="#fff" stroke-width="1.5"/></g>`
  },

  "судзумэ, закрывающая двери": {
    c1: "#ff5252", c2: "#80d8ff", banner: "Suzume 🚪",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Suzume 🚪", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><rect x="-6" y="-12" width="12" height="14" fill="${c2}" stroke="#fff" stroke-width="1.1"/><line x1="-5" y1="2" x2="-5" y2="16" stroke="${c2}" stroke-width="2"/><line x1="5" y1="2" x2="5" y2="16" stroke="${c2}" stroke-width="2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="2" r="7" fill="#fff" stroke="${c1}" stroke-width="1.2"/><polygon points="-6,-3 -4,-11 -1,-4" fill="#fff"/><polygon points="1,-4 4,-11 6,-3" fill="#fff"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="-3" r="5" fill="#09070e" stroke="${p}" stroke-width="1.6"/><polygon points="-3,1 3,1 5,11 -5,11" fill="#09070e" stroke="${p}" stroke-width="1.4"/></g>`
  },

  "форма голоса": {
    c1: "#40c4ff", c2: "#f48fb1", banner: "A Silent Voice",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("A Silent Voice", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-7" y="-14" width="14" height="20" rx="1.5" fill="#fff" stroke="${c1}" stroke-width="1.3"/><line x1="-4" y1="-8" x2="4" y2="-8" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="5" ry="11" fill="#ff7043" stroke="#fff" stroke-width="1"/></g>
      <g transform="translate(100,276)"><line x1="-9" y1="-9" x2="9" y2="9" stroke="${c1}" stroke-width="3" stroke-linecap="round"/><line x1="9" y1="-9" x2="-9" y2="9" stroke="${c1}" stroke-width="3" stroke-linecap="round"/></g>`
  },

  "твоя апрельская ложь": {
    c1: "#f48fb1", c2: "#ffd54f", banner: "Your Lie in April",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Your Lie in April", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180) rotate(-6)"><line x1="0" y1="-65" x2="0" y2="10" stroke="${p}" stroke-width="2"/><ellipse cx="0" cy="24" rx="8" ry="14" fill="#d84315" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-14" width="16" height="28" fill="#111" stroke="#fff" stroke-width="1.2"/><line x1="-8" y1="-5" x2="8" y2="-5" stroke="#fff" stroke-width="1"/><line x1="-8" y1="5" x2="8" y2="5" stroke="#fff" stroke-width="1"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "укрась прощальное утро цветами обещания": {
    c1: "#ffd54f", c2: "#80d8ff", banner: "Maquia 🌼",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Maquia 🌼", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><path d="M-3,-75 Q6,-25 -3,25 T3,75" fill="none" stroke="${c1}" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><path d="M-10,-8 Q0,-16 10,-8 L6,8 H-6 Z" fill="${c2}" stroke="#fff" stroke-width="1.1"/></g>
      <g transform="translate(100,276)">${clover5(0, 0, 11, c1, "#fff")}</g>`
  },

  "хоримия": {
    c1: "#ff80ab", c2: "#40c4ff", banner: "Horimiya ♥",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Horimiya ♥", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-7" y="-9" width="14" height="8" rx="2" fill="none" stroke="${c2}" stroke-width="1.5"/><circle cx="0" cy="10" r="4" fill="none" stroke="#cfd8dc" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><path d="M0,9 C-13,-2 -9,-11 0,-3 C9,-11 13,-2 0,9 Z" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "эта фарфоровая кукла влюбилась": {
    c1: "#ff4081", c2: "#b388ff", banner: "Dress-Up Darling",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Dress-Up Darling", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="-3" cy="-12" r="4" fill="none" stroke="${p}" stroke-width="1.5"/><circle cx="3" cy="-12" r="4" fill="none" stroke="${p}" stroke-width="1.5"/><line x1="-2" y1="-8" x2="3" y2="14" stroke="${p}" stroke-width="1.6"/><line x1="2" y1="-8" x2="-3" y2="14" stroke="${p}" stroke-width="1.6"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-12" width="16" height="24" rx="2" fill="#1a1026" stroke="${c2}" stroke-width="1.3"/><circle cx="0" cy="0" r="5" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-13" y="-6" width="26" height="12" rx="2" fill="#263238" stroke="${c1}" stroke-width="1.4"/><circle cx="0" cy="0" r="4" fill="#00e5ff"/></g>`
  },

  "добро пожаловать в класс превосходства": {
    c1: "#ff1744", c2: "#ffd740", banner: "CLASSROOM OF ELITE",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("CLASSROOM OF ELITE", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><polygon points="-6,16 6,16 4,-4 7,-12 -7,-12 -4,-4" fill="#eceff1" stroke="${c2}" stroke-width="1.2"/><line x1="0" y1="-18" x2="0" y2="-12" stroke="${c2}" stroke-width="2"/><line x1="-4" y1="-15" x2="4" y2="-15" stroke="${c2}" stroke-width="2"/></g>
      <g transform="translate(185,152)"><rect x="-7" y="-12" width="14" height="24" rx="2" fill="${c1}" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 12,0 0,12 -12,0" fill="#09070e" stroke="${c2}" stroke-width="1.7"/><text x="0" y="4" text-anchor="middle" fill="${c1}" font-size="10" font-weight="900">D</text></g>`
  },

  "монолог фармацевта": {
    c1: "#00e676", c2: "#ffd54f", banner: "Apothecary Diaries",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Apothecary Diaries", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><path d="M-8,2 H8 L6,12 H-6 Z" fill="${p}"/><line x1="-3" y1="-10" x2="4" y2="2" stroke="${c1}" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-18" x2="0" y2="18" stroke="#e0f7fa" stroke-width="2"/><circle cx="0" cy="-14" r="4" fill="${c1}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#08140e" stroke="${c2}" stroke-width="1.6"/><circle cx="0" cy="-4" r="3" fill="${c1}"/><circle cx="-4" cy="3" r="3" fill="${c1}"/><circle cx="4" cy="3" r="3" fill="${c1}"/></g>`
  },

  "восемьдесят шесть": {
    c1: "#ff1744", c2: "#90a4ae", banner: "86 // SPEARHEAD",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("86 // SPEARHEAD", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><polyline points="-5,-20 5,-5 -3,10 6,25" fill="none" stroke="${c2}" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="-4" r="6" fill="#eceff1"/><line x1="-8" y1="12" x2="8" y2="-12" stroke="${c1}" stroke-width="1.8"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="#10060a" stroke="${c1}" stroke-width="1.6"/>${[0,60,120,180,240,300].map(a => `<line x1="0" y1="0" x2="${Math.cos(a*Math.PI/180)*9}" y2="${Math.sin(a*Math.PI/180)*9}" stroke="${c1}" stroke-width="1.4"/>`).join("")}</g>`
  },

  "ликорис рикоил": {
    c1: "#ff1744", c2: "#00e5ff", banner: "Lycoris Recoil",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Lycoris Recoil", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-4" y="-12" width="12" height="6" fill="#cfd8dc"/><rect x="-4" y="-6" width="5" height="12" fill="#4e342e"/></g>
      <g transform="translate(185,152)"><rect x="-7" y="-10" width="14" height="20" rx="3" fill="#1a237e" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="#fff" stroke-width="1.4"/></g>`
  },

  "100 девушек, которые очень-очень-очень-очень-очень сильно тебя любят": {
    c1: "#ff4081", c2: "#ffea00", banner: "100 ♥ Girlfriends",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("100 ♥ Girlfriends", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><line x1="-6" y1="14" x2="6" y2="-14" stroke="${c2}" stroke-width="2"/><polygon points="6,-14 0,-12 4,-8" fill="${c1}"/></g>
      <g transform="translate(185,152)"><polyline points="-4,-14 4,-2 -3,2 5,14" fill="none" stroke="${c2}" stroke-width="2.4"/></g>
      <g transform="translate(100,276)"><path d="M0,10 C-14,-2 -10,-12 0,-4 C10,-12 14,-2 0,10 Z" fill="${c1}" stroke="${c2}" stroke-width="1.4"/></g>`
  },

  "аватар короля": {
    c1: "#ff3d00", c2: "#00e5ff", banner: "The King's Avatar",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("The King's Avatar", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><polygon points="0,-24 -10,-6 10,-6" fill="${c1}" stroke="${p}" stroke-width="1.3"/><line x1="0" y1="-6" x2="0" y2="28" stroke="${p}" stroke-width="2"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-12" width="16" height="24" rx="2" fill="#0d1b2a" stroke="${c2}" stroke-width="1.4"/></g>
      <g transform="translate(100,276)"><path d="M-10,-8 H10 L6,4 H-6 Z" fill="${p}"/><line x1="0" y1="4" x2="0" y2="11" stroke="${p}" stroke-width="2.5"/></g>`
  },

  "аватар: легенда о корре": {
    c1: "#00b0ff", c2: "#ffd54f", banner: "Legend of Korra",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("Legend of Korra", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><path d="M-3,-50 Q6,0 -3,50" fill="none" stroke="#90a4ae" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="7" ry="13" fill="#e0f7fa" stroke="${c1}" stroke-width="1.4"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#081220" stroke="${c1}" stroke-width="1.6"/><circle cx="0" cy="0" r="5" fill="${c2}"/></g>`
  },

  "аватар: легенда об аанге": {
    c1: "#40c4ff", c2: "#ff6d00", banner: "Avatar: Aang",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Avatar: Aang", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><line x1="0" y1="-70" x2="0" y2="70" stroke="#8d6e63" stroke-width="2.5"/><polygon points="0,-55 -10,-35 10,-35" fill="${c2}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="9" fill="none" stroke="${c1}" stroke-width="1.6"/><path d="M-4,0 Q0,-6 4,0" fill="none" stroke="${c1}" stroke-width="1.5"/></g>
      <g transform="translate(100,276)"><polygon points="0,11 -8,-3 -3,-3 -3,-11 3,-11 3,-3 8,-3" fill="${c1}" stroke="#fff" stroke-width="1.1"/></g>`
  },

  "агенты четырёх сезонов: весенний танец": {
    c1: "#ff80ab", c2: "#80d8ff", banner: "Four Seasons",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Four Seasons", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><path d="M-8,12 L0,-16 L8,12 Z" fill="${c1}" stroke="${p}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-12" x2="0" y2="12" stroke="${c2}" stroke-width="1.6"/><line x1="-12" y1="0" x2="12" y2="0" stroke="${c2}" stroke-width="1.6"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#0d0816" stroke="${p}" stroke-width="1.5"/><circle cx="-4" cy="-4" r="2.5" fill="${c1}"/><circle cx="4" cy="-4" r="2.5" fill="#ffea00"/><circle cx="-4" cy="4" r="2.5" fill="#ff6d00"/><circle cx="4" cy="4" r="2.5" fill="${c2}"/></g>`
  },

  "аля иногда кокетничает со мной по-русски": {
    c1: "#80d8ff", c2: "#f48fb1", banner: "Alya ♥ Roshidere",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Alya ♥ Roshidere", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><line x1="0" y1="-12" x2="0" y2="12" stroke="${c1}" stroke-width="1.6"/><line x1="-10" y1="-6" x2="10" y2="6" stroke="${c1}" stroke-width="1.6"/><line x1="-10" y1="6" x2="10" y2="-6" stroke="${c1}" stroke-width="1.6"/></g>
      <g transform="translate(185,152)"><rect x="-10" y="-8" width="20" height="14" rx="4" fill="#fff" stroke="${c2}" stroke-width="1.3"/><text x="0" y="2" text-anchor="middle" fill="${c2}" font-size="8" font-weight="900">RU</text></g>
      <g transform="translate(100,276)"><polygon points="-11,6 -6,-7 0,0 6,-7 11,6" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "ангел кровопролития": {
    c1: "#d50000", c2: "#b0bec5", banner: "Angels of Death",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Angels of Death", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><line x1="0" y1="-70" x2="0" y2="75" stroke="#8d6e63" stroke-width="2.5"/><path d="M0,-70 Q18,-65 22,-45 Q8,-55 0,-55 Z" fill="#eceff1" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><rect x="-9" y="-11" width="18" height="22" fill="#111" stroke="${c1}" stroke-width="1.3"/><text x="0" y="3" text-anchor="middle" fill="${c1}" font-size="9" font-weight="900">B1</text></g>
      <g transform="translate(100,276)"><line x1="0" y1="-11" x2="0" y2="11" stroke="#fff" stroke-width="2.5"/><line x1="-7" y1="-3" x2="7" y2="-3" stroke="#fff" stroke-width="2.5"/></g>`
  },

  "ангел по соседству": {
    c1: "#ffe57f", c2: "#80d8ff", banner: "Angel Next Door",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Angel Next Door", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><path d="M-4,-30 C10,-15 10,15 -4,30" fill="none" stroke="#fff" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="-6" r="5" fill="none" stroke="${c1}" stroke-width="1.8"/><line x1="0" y1="-1" x2="0" y2="12" stroke="${c1}" stroke-width="2"/></g>
      <g transform="translate(100,276)"><path d="M-11,4 Q0,-12 11,4 Z" fill="${c2}" stroke="#fff" stroke-width="1.2"/><line x1="0" y1="4" x2="0" y2="11" stroke="#fff" stroke-width="1.5"/></g>`
  },

  "ангельские ритмы!": {
    c1: "#00e5ff", c2: "#ff4081", banner: "Angel Beats!",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Angel Beats!", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><polygon points="-3,-45 3,-45 5,35 0,55 -5,35" fill="#e0f7fa" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="5" ry="12" fill="#fff" stroke="${c1}" stroke-width="1"/></g>
      <g transform="translate(100,276)"><rect x="-13" y="-7" width="26" height="14" rx="2" fill="#090714" stroke="${c1}" stroke-width="1.4"/><text x="0" y="3" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="900">SSS</text></g>`
  },

  "арифурэта: сильнейший ремесленник в мире": {
    c1: "#ff1744", c2: "#ffd54f", banner: "Arifureta 🔫",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("Arifureta 🔫", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><rect x="-4" y="-14" width="14" height="6" fill="#cfd8dc"/><rect x="-4" y="-8" width="5" height="13" fill="#212121"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="none" stroke="${c1}" stroke-width="1.5"/><polygon points="0,-9 8,5 -8,5" fill="none" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="10" ry="7" fill="#111" stroke="${c1}" stroke-width="1.5"/></g>`
  },

  "ателье колдовских колпаков": {
    c1: "#ffd54f", c2: "#80d8ff", banner: "Witch Hat Atelier",
    render: (c1, c2, p) => CUTOUTS.parchment(c1, p) + plaque("Witch Hat Atelier", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><path d="M0,-60 Q6,-15 0,60" fill="none" stroke="#fff" stroke-width="2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="11" fill="none" stroke="${c1}" stroke-width="1.5"/><circle cx="0" cy="0" r="5" fill="none" stroke="${c2}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><polygon points="0,-13 -12,7 12,7" fill="#1a1228" stroke="${c1}" stroke-width="1.4"/><ellipse cx="0" cy="7" rx="15" ry="3" fill="#1a1228" stroke="${c1}" stroke-width="1.2"/></g>`
  },

  "безэмоциональная касивада и эмоциональный ота": {
    c1: "#80d8ff", c2: "#ff5252", banner: "Kashiwada & Oota",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Kashiwada & Oota", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="8" fill="#e1f5fe" stroke="${c1}" stroke-width="1.4"/><line x1="-4" y1="-1" x2="-1" y2="-1" stroke="#111" stroke-width="1.5"/><line x1="1" y1="-1" x2="4" y2="-1" stroke="#111" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#ffebee" stroke="${c2}" stroke-width="1.4"/><polyline points="-5,-5 -2,-2 -5,1" fill="none" stroke="${c2}" stroke-width="1.4"/></g>
      <g transform="translate(100,276)"><rect x="-11" y="-6" width="11" height="12" fill="${c1}"/><rect x="0" y="-6" width="11" height="12" fill="${c2}"/></g>`
  },

  "ведьма и чудовище": {
    c1: "#aa00ff", c2: "#cfd8dc", banner: "Witch & the Beast",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Witch & the Beast", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><polygon points="-6,-24 6,-24 8,24 -8,24" fill="#263238" stroke="${p}" stroke-width="1.4"/><line x1="0" y1="-16" x2="0" y2="16" stroke="${c1}" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><path d="M-8,-6 L-3,6 L0,-2 L3,6 L8,-6" fill="none" stroke="#fff" stroke-width="1.6"/></g>
      <g transform="translate(100,276)"><rect x="-9" y="-6" width="18" height="14" rx="2" fill="#120b1e" stroke="${c1}" stroke-width="1.5"/><circle cx="0" cy="1" r="2.5" fill="${c2}"/></g>`
  },

  "военная хроника маленькой девочки": {
    c1: "#ffd740", c2: "#ff3d00", banner: "Youjo Senki 🎖",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("Youjo Senki 🎖", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><line x1="0" y1="-70" x2="0" y2="70" stroke="#90a4ae" stroke-width="2.5"/><polygon points="-3,-70 3,-70 0,-84" fill="#eceff1"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="9" fill="${c1}" stroke="#fff" stroke-width="1.5"/><circle cx="0" cy="0" r="4" fill="${c2}"/></g>
      <g transform="translate(100,276)"><polygon points="-4,-11 4,-11 4,-4 11,-4 11,4 4,4 4,11 -4,11 -4,4 -11,4 -11,-4 -4,-4" fill="#111" stroke="${c1}" stroke-width="1.4"/></g>`
  },

  "волшебник ледяного клинка правит миром": {
    c1: "#00e5ff", c2: "#b388ff", banner: "Iceblade Sorcerer",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("Iceblade Sorcerer", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><polygon points="-3,-65 3,-65 4,60 0,80 -4,60" fill="#e0f7fa" stroke="${c1}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-12" x2="0" y2="12" stroke="${c1}" stroke-width="1.6"/><line x1="-10" y1="-6" x2="10" y2="6" stroke="${c1}" stroke-width="1.6"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 10,0 0,12 -10,0" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "восхождение в тени": {
    c1: "#aa00ff", c2: "#ff1744", banner: "Eminence in Shadow",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Eminence in Shadow", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><line x1="0" y1="-70" x2="0" y2="75" stroke="#111" stroke-width="3.5"/><line x1="0" y1="-70" x2="0" y2="75" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="11" fill="none" stroke="${c1}" stroke-width="1.7"/><circle cx="0" cy="0" r="5" fill="none" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><path d="M-12,-4 Q0,8 12,-4 Q6,9 -6,9 Z" fill="#fff" stroke="${c1}" stroke-width="1.3"/></g>`
  },

  "голубая шкатулка": {
    c1: "#40c4ff", c2: "#ffab40", banner: "Blue Box 🏸",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Blue Box 🏸", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="9" fill="${c2}" stroke="#111" stroke-width="1.2"/><path d="M-9,0 H9 M0,-9 V9" stroke="#111" stroke-width="1"/></g>
      <g transform="translate(185,152)"><polygon points="-8,-10 8,-10 4,4 -4,4" fill="#fff" stroke="${c1}" stroke-width="1.2"/><circle cx="0" cy="7" r="3.5" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-11" y="-8" width="22" height="16" rx="2" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "город, в котором меня нет": {
    c1: "#2979ff", c2: "#ff1744", banner: "ERASED 🦋",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("ERASED 🦋", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><path d="M0,0 C-10,-12 -12,2 0,4 C12,2 10,-12 0,0 Z" fill="${c1}" stroke="#fff" stroke-width="1"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-16" x2="0" y2="16" stroke="#90a4ae" stroke-width="2"/><circle cx="0" cy="-16" r="4" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-5" width="24" height="10" rx="2" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "забота об одарённой девушке: в престижной школе, полной высококлассных учеников, я буду тайно заботиться о самой красивой девушке (не имеющей никаких жизненных навыков)": {
    c1: "#ffd54f", c2: "#ff80ab", banner: "Gifted Girl ♥",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Gifted Girl ♥", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-8" y="-8" width="16" height="16" rx="2" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#fff" stroke="${c1}" stroke-width="1.4"/><circle cx="-2.5" cy="-2" r="1.2" fill="${c1}"/><circle cx="2.5" cy="2" r="1.2" fill="${c1}"/></g>
      <g transform="translate(100,276)"><polygon points="-10,6 -5,-7 0,0 5,-7 10,6" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "задержи этот звук!": {
    c1: "#ff80ab", c2: "#ffd54f", banner: "Kono Oto Tomare!",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Kono Oto Tomare!", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><rect x="-5" y="-55" width="10" height="110" rx="2" fill="#8d6e63" stroke="${c2}" stroke-width="1.2"/><line x1="-2" y1="-50" x2="-2" y2="50" stroke="#fff" stroke-width="0.9"/><line x1="2" y1="-50" x2="2" y2="50" stroke="#fff" stroke-width="0.9"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="${c1}"/></g>
      <g transform="translate(100,276)"><polygon points="-8,8 0,-10 8,8" fill="#fff" stroke="${c2}" stroke-width="1.3"/></g>`
  },

  "звучи, эуфониум": {
    c1: "#ffd740", c2: "#40c4ff", banner: "Sound! Euphonium",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Sound! Euphonium", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><ellipse cx="0" cy="-14" rx="8" ry="5" fill="${c1}"/><path d="M-5,-14 V16 Q0,24 5,16 V-14" fill="none" stroke="${c1}" stroke-width="3"/></g>
      <g transform="translate(185,152)"><line x1="-8" y1="12" x2="8" y2="-12" stroke="#fff" stroke-width="2"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="#fff" stroke-width="1.4"/></g>`
  },

  "зомбиапокалипсис и список из 100 дел, что я выполню перед смертью": {
    c1: "#00e676", c2: "#ff1744", banner: "ZOM 100 🌈",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("ZOM 100 🌈", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><rect x="-7" y="-12" width="14" height="24" rx="2" fill="#fff" stroke="${c2}" stroke-width="1.4"/><text x="0" y="3" text-anchor="middle" fill="${c2}" font-size="8" font-weight="900">100</text></g>
      <g transform="translate(185,152)"><circle cx="-3" cy="-5" r="5" fill="${c1}"/><circle cx="4" cy="4" r="6" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><polygon points="-10,8 0,-12 10,8" fill="#00b0ff" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "из мечтателя в реалиста": {
    c1: "#80d8ff", c2: "#ffab40", banner: "Dreaming Boy",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Dreaming Boy", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-5" y="-10" width="10" height="20" rx="2" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="8" ry="5" fill="${c2}"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-5" width="24" height="10" rx="2" fill="#1a237e" stroke="${c1}" stroke-width="1.3"/></g>`
  },

  "извращенка со вторым размером": {
    c1: "#ff4081", c2: "#ffd54f", banner: "B Gata H Kei ♥",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("B Gata H Kei ♥", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><path d="M-6,-14 Q6,0 -6,14" fill="none" stroke="${c1}" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-9" y="-5" width="18" height="13" rx="2" fill="${c2}" stroke="${c1}" stroke-width="1.4"/></g>`
  },

  "иллюзия рая": {
    c1: "#00e5ff", c2: "#ff6d00", banner: "Heavenly Delusion",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("Heavenly Delusion", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><rect x="-4" y="-12" width="14" height="7" rx="2" fill="#eceff1" stroke="${c1}" stroke-width="1.3"/><rect x="-4" y="-5" width="5" height="11" fill="#455a64"/></g>
      <g transform="translate(185,152)"><line x1="-6" y1="-10" x2="-2" y2="10" stroke="${c2}" stroke-width="2"/><line x1="0" y1="-10" x2="4" y2="10" stroke="${c2}" stroke-width="2"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="#081220" stroke="${c1}" stroke-width="1.5"/><polygon points="0,-6 6,5 -6,5" fill="${c2}"/></g>`
  },

  "иная": {
    c1: "#d50000", c2: "#90a4ae", banner: "Another 👁",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Another 👁", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><path d="M-9,0 Q0,-12 9,0 Z" fill="${c1}"/><line x1="0" y1="0" x2="0" y2="14" stroke="#fff" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#eceff1" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="11" ry="8" fill="#fff" stroke="#111" stroke-width="1.6"/></g>`
  },

  "история знакомства опытной тебя и неопытного меня": {
    c1: "#ff80ab", c2: "#80d8ff", banner: "Kimizero ♥",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Kimizero ♥", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="${c1}"/></g>
      <g transform="translate(185,152)"><rect x="-7" y="-10" width="14" height="20" rx="2" fill="#fff" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><circle cx="-5" cy="0" r="6" fill="none" stroke="${c1}" stroke-width="2"/><circle cx="5" cy="0" r="6" fill="none" stroke="${c2}" stroke-width="2"/></g>`
  },

  "история электричества в двадцатом веке": {
    c1: "#ffea00", c2: "#ff5252", banner: "20th Century Electric",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("20th Century Electric", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-6" r="7" fill="${c1}" stroke="#fff" stroke-width="1.2"/><rect x="-3" y="1" width="6" height="6" fill="#78909c"/></g>
      <g transform="translate(185,152)"><path d="M-10,-8 H10 M-7,-8 V10 M7,-8 V10" stroke="${c2}" stroke-width="2.2"/></g>
      <g transform="translate(100,276)"><rect x="-11" y="-8" width="22" height="16" rx="2" fill="#1a1208" stroke="${c1}" stroke-width="1.5"/><polyline points="-3,-4 2,0 -2,0 3,5" fill="none" stroke="${c1}" stroke-width="1.5"/></g>`
  },

  "кабанэри железной крепости": {
    c1: "#ff3d00", c2: "#ffd54f", banner: "Kabaneri 🚂",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("Kabaneri 🚂", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><rect x="-7" y="-12" width="14" height="24" rx="2" fill="#37474f" stroke="${c2}" stroke-width="1.4"/><circle cx="0" cy="0" r="5" fill="${c1}"/></g>
      <g transform="translate(185,152)"><rect x="-5" y="-12" width="10" height="24" fill="#546e7a" stroke="${p}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="${c2}" stroke-width="1.8"/><line x1="-8" y1="-6" x2="8" y2="6" stroke="#263238" stroke-width="2"/></g>`
  },

  "как и ожидал, моя школьная романтическая жизнь не удалась": {
    c1: "#40c4ff", c2: "#cfd8dc", banner: "OreGairu ☕",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("OreGairu ☕", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-5" y="-10" width="10" height="20" rx="2" fill="#d50000" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="-3" cy="-2" r="2" fill="#111"/><circle cx="3" cy="-2" r="2" fill="#111"/></g>
      <g transform="translate(100,276)"><path d="M-9,-4 H9 L6,7 H-6 Z" fill="#fff" stroke="${c1}" stroke-width="1.4"/></g>`
  },

  "карманы лета": {
    c1: "#00e5ff", c2: "#ffea00", banner: "Summer Pockets",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Summer Pockets", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><polygon points="-4,14 4,14 2,-14 -2,-14" fill="#fff" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><path d="M0,0 C-10,-12 -12,2 0,4 C12,2 10,-12 0,0 Z" fill="#fff" stroke="${c1}" stroke-width="1"/></g>
      <g transform="translate(100,276)"><polygon points="-11,2 11,-6 2,8" fill="#fff" stroke="${c1}" stroke-width="1.3"/></g>`
  },

  "корзинка фруктов": {
    c1: "#ff80ab", c2: "#ffd54f", banner: "Fruits Basket 🍙",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Fruits Basket 🍙", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="8" fill="#fff" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><polygon points="0,-11 -11,9 11,9" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="-4" y="3" width="8" height="6" fill="#111"/></g>`
  },

  "королева со скальпелем": {
    c1: "#ff4081", c2: "#ffd54f", banner: "Doctor Elise 👑",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Doctor Elise 👑", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><line x1="0" y1="-20" x2="0" y2="14" stroke="#eceff1" stroke-width="2.2"/><polygon points="-2,-20 2,-20 0,-30" fill="#fff"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-12" x2="0" y2="12" stroke="${c1}" stroke-width="2"/><line x1="-10" y1="0" x2="10" y2="0" stroke="${c1}" stroke-width="2"/></g>
      <g transform="translate(100,276)"><polygon points="-11,6 -6,-7 0,0 6,-7 11,6" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "корона грешника": {
    c1: "#ff1744", c2: "#00e5ff", banner: "Guilty Crown ⚔",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Guilty Crown ⚔", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><polygon points="-3,-65 3,-65 4,65 0,82 -4,65" fill="#e0f7fa" stroke="${c1}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><path d="M-6,-14 Q6,-5 -6,4 T-6,16" fill="none" stroke="${c2}" stroke-width="1.8"/><path d="M6,-14 Q-6,-5 6,4 T6,16" fill="none" stroke="${c1}" stroke-width="1.8"/></g>
      <g transform="translate(100,276)"><polygon points="-12,6 -6,-8 0,0 6,-8 12,6" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "кошечка из сакурасо": {
    c1: "#ff80ab", c2: "#ffd54f", banner: "Sakurasou 🐾",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Sakurasou 🐾", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><line x1="-4" y1="14" x2="4" y2="-14" stroke="${c2}" stroke-width="2.4"/><circle cx="4" cy="-14" r="3.5" fill="${c1}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="2" r="5" fill="${c1}"/><circle cx="-5" cy="-4" r="2.2" fill="${c1}"/><circle cx="0" cy="-6" r="2.2" fill="${c1}"/><circle cx="5" cy="-4" r="2.2" fill="${c1}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c2}" stroke="#fff" stroke-width="1.4"/><circle cx="0" cy="0" r="4" fill="#fff"/></g>`
  },

  "мастера на все руки выгнали из отряда героев": {
    c1: "#ffd54f", c2: "#80d8ff", banner: "Handyman Saitou",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("Handyman Saitou", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><line x1="0" y1="-20" x2="0" y2="20" stroke="#cfd8dc" stroke-width="3"/><circle cx="0" cy="-20" r="5" fill="none" stroke="#cfd8dc" stroke-width="2"/></g>
      <g transform="translate(185,152)"><rect x="-9" y="-7" width="18" height="14" rx="2" fill="#5d4037" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><path d="M-8,8 L4,-6 L10,-2" fill="none" stroke="${c1}" stroke-width="2.2"/></g>`
  },

  "младшая сестра моего друга досаждает": {
    c1: "#ff4081", c2: "#00e5ff", banner: "ImoUza 💬",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("ImoUza 💬", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-7" y="-13" width="14" height="26" rx="2" fill="#111" stroke="${c2}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><polygon points="-7,6 -5,-6 -1,4" fill="${c1}"/><polygon points="1,4 5,-6 7,6" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-7" width="24" height="14" rx="5" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "может ли существовать дружба между мужчиной и женщиной? (нет, это не так!)": {
    c1: "#80d8ff", c2: "#f48fb1", banner: "Boy-Girl Friendship?",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Boy-Girl Friendship?", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="8" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><circle cx="-5" cy="0" r="6" fill="none" stroke="${c1}" stroke-width="2"/><circle cx="5" cy="0" r="6" fill="none" stroke="${c2}" stroke-width="2"/></g>`
  },

  "молчаливая ведьма: тайна молчаливой колдуньи": {
    c1: "#b388ff", c2: "#ffd54f", banner: "Silent Witch ✦",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Silent Witch ✦", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><polygon points="0,-16 14,10 -14,10" fill="none" stroke="${c1}" stroke-width="1.4"/><polygon points="0,16 14,-10 -14,-10" fill="none" stroke="${c2}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="3" r="6" fill="#111" stroke="${c1}" stroke-width="1.2"/><polygon points="-5,-2 -3,-9 -1,-2" fill="#111"/><polygon points="1,-2 3,-9 5,-2" fill="#111"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 3,-3 12,0 3,3 0,12 -3,3 -12,0 -3,-3" fill="${c2}" stroke="#fff" stroke-width="1.1"/></g>`
  },

  "моя возлюбленная забыла свои очки": {
    c1: "#80d8ff", c2: "#ffd54f", banner: "Forgot Her Glasses",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Forgot Her Glasses", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="7" fill="${c2}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="7" fill="${c1}"/></g>
      <g transform="translate(100,276)"><circle cx="-8" cy="0" r="6.5" fill="#111" stroke="${p}" stroke-width="1.8"/><circle cx="8" cy="0" r="6.5" fill="#111" stroke="${p}" stroke-width="1.8"/><line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="${p}" stroke-width="1.8"/></g>`
  },

  "не скрывая крик": {
    c1: "#ff1744", c2: "#00e5ff", banner: "GIRLS BAND CRY",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("GIRLS BAND CRY", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-10" r="6" fill="#eceff1" stroke="${c1}" stroke-width="1.3"/><line x1="0" y1="-4" x2="0" y2="18" stroke="#eceff1" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><polygon points="-8,-12 6,-4 -4,4 8,14" fill="none" stroke="${c2}" stroke-width="2"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 12,10 -12,10" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "непринуждённая жизнь в другом мире экс-кандидата в герои, оказавшегося читером со второго уровня": {
    c1: "#b388ff", c2: "#ffd54f", banner: "Lv2 Cheat Powers ∞",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Lv2 Cheat Powers ∞", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><polygon points="-6,8 -4,-10 0,2 4,-10 6,8" fill="#eceff1" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><path d="M-4,-10 A10,10 0 1,0 8,6 A7,7 0 1,1 -4,-10 Z" fill="${c2}"/></g>
      <g transform="translate(100,276)"><text x="0" y="5" text-anchor="middle" fill="${c2}" font-size="18" font-weight="900">∞</text></g>`
  },

  "один танец": {
    c1: "#00e5ff", c2: "#ff4081", banner: "Wandance 🎧",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Wandance 🎧", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><rect x="-4" y="-12" width="3" height="24" fill="${c1}"/><rect x="2" y="-18" width="3" height="36" fill="${c2}"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-8" width="16" height="16" rx="2" fill="#111" stroke="${c1}" stroke-width="1.3"/><circle cx="-4" cy="0" r="3" fill="${c2}"/><circle cx="4" cy="0" r="3" fill="${c2}"/></g>
      <g transform="translate(100,276)"><path d="M-10,4 A10,10 0 0,1 10,4" fill="none" stroke="${c1}" stroke-width="2.5"/><rect x="-12" y="1" width="4" height="8" rx="1.5" fill="${c2}"/><rect x="8" y="1" width="4" height="8" rx="1.5" fill="${c2}"/></g>`
  },

  "он — сильнейший учитель!": {
    c1: "#00e5ff", c2: "#ffea00", banner: "Ultimate Otaku Teacher",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("Otaku Teacher", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><rect x="-7" y="-12" width="14" height="24" rx="2" fill="#263238" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><ellipse cx="0" cy="0" rx="11" ry="4" transform="rotate(30)" fill="none" stroke="${c2}" stroke-width="1.2"/><ellipse cx="0" cy="0" rx="11" ry="4" transform="rotate(-30)" fill="none" stroke="${c2}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><text x="0" y="4" text-anchor="middle" fill="${c2}" font-size="11" font-weight="900">YD</text></g>`
  },

  "освободите эту ведьму": {
    c1: "#ff6d00", c2: "#b388ff", banner: "Release That Witch",
    render: (c1, c2, p) => CUTOUTS.clockwork(c1, c2, p) + plaque("Release That Witch", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><line x1="0" y1="-55" x2="0" y2="55" stroke="#cfd8dc" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="9" fill="${c2}" stroke="#fff" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="none" stroke="${c1}" stroke-width="2.5" stroke-dasharray="4 3"/></g>`
  },

  "отчаянные бойцы бакуган": {
    c1: "#ff1744", c2: "#ffd600", banner: "BAKUGAN 🔥",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("BAKUGAN 🔥", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><rect x="-7" y="-12" width="14" height="24" rx="2" fill="#1a1a2e" stroke="${c2}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><path d="M0,-12 C7,-4 9,6 0,12 C-9,6 -7,-4 0,-12 Z" fill="${c1}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="${c1}" stroke="${c2}" stroke-width="1.6"/><line x1="-11" y1="0" x2="11" y2="0" stroke="#111" stroke-width="2"/></g>`
  },

  "очень приятно, бог": {
    c1: "#ff5252", c2: "#ffd54f", banner: "Kamisama Kiss ⛩",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Kamisama Kiss ⛩", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><polygon points="-6,8 -4,-10 0,2 4,-10 6,8" fill="#eceff1" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="8" fill="#00e5ff" opacity="0.8"/></g>
      <g transform="translate(100,276)"><path d="M-12,-6 H12 M-8,-6 V10 M8,-6 V10 M-10,0 H10" stroke="${c1}" stroke-width="2.2"/></g>`
  },

  "парад смерти": {
    c1: "#00e5ff", c2: "#ff1744", banner: "Death Parade 🍸",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Death Parade 🍸", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><polygon points="-5,-14 5,-14 7,14 -7,14" fill="#cfd8dc" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="#111" stroke="${c2}" stroke-width="1.6"/><line x1="-10" y1="0" x2="10" y2="0" stroke="#fff" stroke-width="1"/></g>
      <g transform="translate(100,276)"><circle cx="-5" cy="0" r="6" fill="#fff"/><circle cx="5" cy="0" r="6" fill="#111" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "пластиковые воспоминания": {
    c1: "#ff80ab", c2: "#80d8ff", banner: "Plastic Memories",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Plastic Memories", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><polygon points="-7,-12 7,-12 0,0 7,12 -7,12 0,0" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="none" stroke="${c1}" stroke-width="1.6"/></g>
      <g transform="translate(100,276)"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="#fff" stroke="${c1}" stroke-width="1.3"/></g>`
  },

  "плачущий призрак на пенсии": {
    c1: "#ffd740", c2: "#b388ff", banner: "Grieving Soul 💍",
    render: (c1, c2, p) => CUTOUTS.parchment(c1, p) + plaque("Grieving Soul 💍", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-12" r="5" fill="none" stroke="${c1}" stroke-width="2"/><circle cx="0" cy="0" r="5" fill="none" stroke="${c2}" stroke-width="2"/><circle cx="0" cy="12" r="5" fill="none" stroke="${c1}" stroke-width="2"/></g>
      <g transform="translate(185,152)"><rect x="-9" y="-7" width="18" height="14" rx="2" fill="#4e342e" stroke="${c1}" stroke-width="1.4"/></g>
      <g transform="translate(100,276)"><polygon points="-8,-8 10,-4 -8,2" fill="#fff"/><line x1="-8" y1="-10" x2="-8" y2="11" stroke="${p}" stroke-width="2"/></g>`
  },

  "по велению адской сестры": {
    c1: "#ff1744", c2: "#aa00ff", banner: "Testament Sister",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Testament Sister", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><polygon points="-3,-65 3,-65 4,65 0,80 -4,65" fill="#1a0814" stroke="${c1}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><path d="M-12,-4 Q-4,-14 0,0 Q4,-14 12,-4 Q6,8 0,4 Q-6,8 -12,-4 Z" fill="${c2}"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 10,0 0,12 -10,0" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "повар-боец сома": {
    c1: "#ff3d00", c2: "#ffd740", banner: "Food Wars! 🍳",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Food Wars! 🍳", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><polygon points="-3,-50 4,-50 4,35 -3,50" fill="#eceff1" stroke="#37474f" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><path d="M0,-12 C8,-4 9,6 0,12 C-9,6 -8,-4 0,-12 Z" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-13" y="-4" width="26" height="8" rx="2" fill="#fff" stroke="${c1}" stroke-width="1.5"/></g>`
  },

  "повелитель тайн: клоун": {
    c1: "#ffd740", c2: "#ff1744", banner: "0 · THE FOOL",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("0 · THE FOOL", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><rect x="-4" y="-12" width="13" height="6" fill="#cfd8dc"/><rect x="-4" y="-6" width="5" height="12" fill="#4e342e"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="9" fill="${c2}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><rect x="-11" y="-4" width="22" height="5" fill="#111" stroke="${c1}" stroke-width="1.2"/><rect x="-7" y="-12" width="14" height="8" fill="#111" stroke="${c1}" stroke-width="1.2"/></g>`
  },

  "покемон": {
    c1: "#ff1744", c2: "#ffea00", banner: "POKÉMON ⚡",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("POKÉMON ⚡", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><polyline points="-5,-16 4,-4 -3,0 6,16" fill="none" stroke="${c2}" stroke-width="3"/></g>
      <g transform="translate(185,152)"><polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="${c2}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M-11,0 A11,11 0 0,1 11,0 Z" fill="${c1}"/><line x1="-11" y1="0" x2="11" y2="0" stroke="#111" stroke-width="2"/><circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#111" stroke-width="1.5"/></g>`
  },

  "полуночный мотив сердца": {
    c1: "#ff4081", c2: "#80d8ff", banner: "Midnight Heart Tune",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Midnight Heart", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><polygon points="-6,16 0,-18 6,16" fill="none" stroke="${c2}" stroke-width="1.5"/><circle cx="0" cy="-18" r="3" fill="${c1}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="-6" r="5" fill="#eceff1"/><rect x="-2" y="-1" width="4" height="14" fill="#eceff1"/></g>
      <g transform="translate(100,276)"><polyline points="-13,0 -7,0 -4,-8 0,8 4,-6 7,0 13,0" fill="none" stroke="${c1}" stroke-width="2"/></g>`
  },

  "поцелуй сестёр": {
    c1: "#ff4081", c2: "#f48fb1", banner: "Kiss x Sis ♥",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Kiss x Sis ♥", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-4" y="-6" width="8" height="16" fill="#111"/><polygon points="-3,-6 3,-6 2,-13 -2,-11" fill="${c1}"/></g>
      <g transform="translate(185,152)"><polygon points="0,0 -10,-6 -10,6" fill="${c2}"/><polygon points="0,0 10,-6 10,6" fill="${c2}"/></g>
      <g transform="translate(100,276)"><path d="M0,9 C-13,-2 -9,-11 0,-3 C9,-11 13,-2 0,9 Z" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "пощади меня, великий господин": {
    c1: "#ff6d00", c2: "#00e5ff", banner: "Spare Me, Great Lord!",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Spare Me, Lord!", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><polygon points="-3,-60 3,-60 4,60 0,76 -4,60" fill="#e0f7fa" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-10" width="16" height="20" rx="2" fill="#111" stroke="${c1}" stroke-width="1.3"/><text x="0" y="3" text-anchor="middle" fill="${c1}" font-size="8" font-weight="900">+999</text></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "призматическое рондо": {
    c1: "#80d8ff", c2: "#ff80ab", banner: "Prism Rondo 🎨",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Prism Rondo 🎨", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><ellipse cx="0" cy="0" rx="8" ry="12" fill="#d7ccc8" stroke="${p}" stroke-width="1.3"/><circle cx="-2" cy="-4" r="2" fill="#ff5252"/><circle cx="3" cy="2" r="2" fill="#40c4ff"/></g>
      <g transform="translate(185,152)"><rect x="-5" y="-16" width="10" height="32" fill="#37474f" stroke="${p}" stroke-width="1.2"/><circle cx="0" cy="-6" r="3.5" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 11,9 -11,9" fill="#e0f7fa" stroke="#fff" stroke-width="1.4"/></g>`
  },

  "приключения пингвинёнка лоло": {
    c1: "#40c4ff", c2: "#ffffff", banner: "Пингвинёнок Лоло",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Пингвинёнок Лоло", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><polygon points="-8,12 0,-12 8,12" fill="#e0f7fa" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-10" x2="0" y2="10" stroke="#fff" stroke-width="1.5"/><line x1="-10" y1="0" x2="10" y2="0" stroke="#fff" stroke-width="1.5"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="8" ry="10" fill="#263238" stroke="#fff" stroke-width="1.3"/><ellipse cx="0" cy="2" rx="5" ry="7" fill="#fff"/></g>`
  },

  "проект «мир»: сломанный мир и непоющая мику": {
    c1: "#00e5ff", c2: "#ff4081", banner: "PROJECT SEKAI 01",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("PROJECT SEKAI 01", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><path d="M-2,-45 C-8,-15 -8,25 -2,55" fill="none" stroke="${c1}" stroke-width="3.5" stroke-linecap="round"/></g>
      <g transform="translate(185,152)"><polygon points="0,-12 10,8 -10,8" fill="none" stroke="${c2}" stroke-width="1.5"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-7" width="24" height="14" rx="2" fill="#081420" stroke="${c1}" stroke-width="1.4"/><text x="0" y="3.5" text-anchor="middle" fill="${c1}" font-size="9.5" font-weight="900">01</text></g>`
  },

  "просто так!": {
    c1: "#80d8ff", c2: "#ffd54f", banner: "Just Because! ⚾",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Just Because! ⚾", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="8" fill="#fff" stroke="#d50000" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-7" width="16" height="14" rx="2" fill="#263238" stroke="#fff" stroke-width="1.2"/><circle cx="0" cy="0" r="4" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-7" width="24" height="14" rx="1.5" fill="#fff" stroke="${c2}" stroke-width="1.4"/><polyline points="-12,-7 0,1 12,-7" fill="none" stroke="${c2}" stroke-width="1.2"/></g>`
  },

  "путешествие элейны": {
    c1: "#b388ff", c2: "#40c4ff", banner: "Wandering Witch ★",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Wandering Witch ★", c1, c2, p, "crown") + `
      <g transform="translate(13,180) rotate(-6)"><line x1="0" y1="-65" x2="0" y2="55" stroke="#8d6e63" stroke-width="2.4"/><polygon points="-6,55 6,55 9,76 -9,76" fill="${p}"/></g>
      <g transform="translate(185,152)"><rect x="-7" y="-10" width="14" height="20" rx="2" fill="#5d4037" stroke="${p}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><polygon points="0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3" fill="${c2}" stroke="#fff" stroke-width="1.1"/></g>`
  },

  "пять сантиметров в секунду": {
    c1: "#f48fb1", c2: "#80d8ff", banner: "5 cm per Second",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("5 cm per Second", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-12" r="4.5" fill="${c1}"/><circle cx="-3" cy="6" r="4" fill="#ffc1e3"/></g>
      <g transform="translate(185,152)"><line x1="-10" y1="-10" x2="10" y2="10" stroke="#ffea00" stroke-width="2.5"/><line x1="10" y1="-10" x2="-10" y2="10" stroke="#ffea00" stroke-width="2.5"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-7" width="24" height="14" rx="2" fill="#263238" stroke="${c2}" stroke-width="1.4"/></g>`
  },

  "реинкарнация безработного: история о приключениях в другом мире": {
    c1: "#ff6d00", c2: "#40c4ff", banner: "Mushoku Tensei",
    render: (c1, c2, p) => CUTOUTS.parchment(c1, p) + plaque("Mushoku Tensei", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><line x1="0" y1="-65" x2="0" y2="75" stroke="#8d6e63" stroke-width="2.8"/><circle cx="0" cy="-68" r="7" fill="${c2}" stroke="${p}" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><polygon points="0,-12 10,8 -10,8" fill="#1b5e20" stroke="${p}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="11" fill="#09070e" stroke="${c1}" stroke-width="1.6"/><circle cx="0" cy="0" r="4.5" fill="#00e676"/></g>`
  },

  "рок — женская скромность": {
    c1: "#ff4081", c2: "#ffd54f", banner: "Rock Lady's Modesty",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Rock Lady's Modesty", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><polygon points="-8,24 0,-30 8,24" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><line x1="-8" y1="-12" x2="8" y2="12" stroke="${p}" stroke-width="2"/><line x1="8" y1="-12" x2="-8" y2="12" stroke="${p}" stroke-width="2"/></g>
      <g transform="translate(100,276)"><path d="M-9,-4 H9 L6,7 H-6 Z" fill="#fff" stroke="${c2}" stroke-width="1.4"/></g>`
  },

  "с нынешними детективами ничего не поделаешь": {
    c1: "#ffd54f", c2: "#40c4ff", banner: "Crazy Detectives 🔍",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Crazy Detectives 🔍", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-6" r="8" fill="#102027" stroke="${c1}" stroke-width="2"/><line x1="0" y1="2" x2="0" y2="16" stroke="#8d6e63" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><rect x="-6" y="-12" width="12" height="24" rx="2" fill="#263238" stroke="${c2}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><polygon points="0,-11 10,0 0,11 -10,0" fill="${c1}" stroke="#111" stroke-width="1.4"/></g>`
  },

  "связь сердец": {
    c1: "#ff4081", c2: "#b388ff", banner: "Kokoro Connect",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Kokoro Connect", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="7" fill="${c2}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="7" fill="${c1}"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 9,0 0,12 -9,0" fill="${c1}" stroke="#fff" stroke-width="1.4"/></g>`
  },

  "сказание об аканэ": {
    c1: "#ff5252", c2: "#ffd54f", banner: "Akane-banashi 🪭",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Akane-banashi 🪭", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><path d="M-10,8 L0,-14 L10,8 Z" fill="${c2}" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><rect x="-7" y="-10" width="14" height="20" rx="1.5" fill="#fff" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><rect x="-13" y="-6" width="26" height="12" rx="2" fill="#6a1b9a" stroke="${c2}" stroke-width="1.5"/></g>`
  },

  "суперпринцесса кагуя!": {
    c1: "#ffea00", c2: "#ff4081", banner: "Super Princess Kaguya!",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Super Kaguya! 🌕", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><rect x="-3" y="-55" width="6" height="110" fill="#00e676" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><path d="M-10,4 A10,10 0 0,1 10,4" fill="none" stroke="${c2}" stroke-width="2.5"/></g>`
  },

  "тацуки фудзимото: с семнадцати до двадцати шести": {
    c1: "#ff3d00", c2: "#cfd8dc", banner: "Fujimoto 17–26",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Fujimoto 17–26", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><line x1="0" y1="-30" x2="0" y2="30" stroke="#fff" stroke-width="2.5"/><polygon points="-3,30 3,30 0,38" fill="${c1}"/></g>
      <g transform="translate(185,152)"><rect x="-8" y="-12" width="16" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><rect x="-14" y="-7" width="28" height="14" rx="2" fill="#111" stroke="${c1}" stroke-width="1.4"/><text x="0" y="3" text-anchor="middle" fill="#fff" font-size="8" font-weight="900">17-26</text></g>`
  },

  "тоннель в лето, выход прощаний": {
    c1: "#ff6d00", c2: "#40c4ff", banner: "Tunnel to Summer",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Tunnel to Summer", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="9" fill="#111" stroke="${p}" stroke-width="1.8"/><polyline points="0,-5 0,0 4,2" fill="none" stroke="${p}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><path d="M-9,0 Q0,-12 9,0 Z" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><polygon points="0,-11 4,-3 11,0 4,3 0,11 -4,3 -11,0 -4,-3" fill="${c1}" stroke="#fff" stroke-width="1.1"/></g>`
  },

  "торадора!": {
    c1: "#ff6d00", c2: "#40c4ff", banner: "Toradora! 🐯🐉",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Toradora! 🐯🐉", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><line x1="0" y1="-55" x2="0" y2="55" stroke="#8d6e63" stroke-width="2.8"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="2" r="5" fill="${c1}"/><circle cx="-5" cy="-4" r="2.2" fill="${c1}"/><circle cx="5" cy="-4" r="2.2" fill="${c1}"/></g>
      <g transform="translate(100,276)"><rect x="-12" y="-5" width="24" height="10" rx="2" fill="#d50000" stroke="#fff" stroke-width="1.2"/></g>`
  },

  "троецарствие японии": {
    c1: "#ff3d00", c2: "#ffd54f", banner: "Nippon Sangoku",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Nippon Sangoku", c1, c2, p, "scroll") + `
      <g transform="translate(13,180)"><rect x="-6" y="-14" width="12" height="28" rx="2" fill="${c2}" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-16" x2="0" y2="16" stroke="#fff" stroke-width="2"/></g>
      <g transform="translate(100,276)"><circle cx="-6" cy="2" r="4.5" fill="${c1}"/><circle cx="6" cy="2" r="4.5" fill="#2979ff"/><circle cx="0" cy="-5" r="4.5" fill="#00e676"/></g>`
  },

  "тусовщик кунмин": {
    c1: "#00e5ff", c2: "#ffea00", banner: "Ya Boy Kongming!",
    render: (c1, c2, p) => CUTOUTS.stage(c1, c2) + plaque("Ya Boy Kongming!", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><ellipse cx="0" cy="-6" rx="7" ry="14" fill="#fff" stroke="${c1}" stroke-width="1.2"/><line x1="0" y1="8" x2="0" y2="22" stroke="${p}" stroke-width="2"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="#111" stroke="${c1}" stroke-width="1.6"/><circle cx="0" cy="0" r="3" fill="${c2}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="#eceff1" stroke="${c1}" stroke-width="1.5"/></g>`
  },

  "убийца акамэ!": {
    c1: "#d50000", c2: "#cfd8dc", banner: "Akame ga Kill!",
    render: (c1, c2, p) => CUTOUTS.jagged(c1, c2) + plaque("Akame ga Kill!", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><rect x="-2" y="-76" width="4" height="22" fill="${c1}"/><path d="M-2,-54 L2,-54 Q4,20 0,80 Q-3,20 -2,-54 Z" fill="#263238" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="9" fill="#111" stroke="${c1}" stroke-width="1.5"/><line x1="-6" y1="-6" x2="6" y2="6" stroke="${c1}" stroke-width="1.6"/></g>
      <g transform="translate(100,276)"><polygon points="0,-12 10,0 0,12 -10,0" fill="${c1}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "убийца гоблинов": {
    c1: "#ff3d00", c2: "#90a4ae", banner: "Goblin Slayer",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Goblin Slayer", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><polygon points="-3,-45 3,-45 4,45 0,60 -4,45" fill="#cfd8dc" stroke="#37474f" stroke-width="1.2"/></g>
      <g transform="translate(185,152)"><rect x="-6" y="-10" width="12" height="20" rx="2" fill="#eceff1" stroke="#37474f" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><path d="M-9,-8 H9 L8,8 L0,12 L-8,8 Z" fill="#455a64" stroke="#cfd8dc" stroke-width="1.4"/><line x1="-6" y1="-1" x2="6" y2="-1" stroke="${c1}" stroke-width="2.2"/></g>`
  },

  "фармацевт из параллельного мира": {
    c1: "#00b0ff", c2: "#ffd54f", banner: "Parallel Pharmacy",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Parallel Pharmacy", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><line x1="0" y1="-65" x2="0" y2="65" stroke="${p}" stroke-width="2.5"/><path d="M-10,-55 Q0,-65 10,-55" fill="none" stroke="#fff" stroke-width="1.6"/></g>
      <g transform="translate(185,152)"><rect x="-6" y="-8" width="12" height="16" rx="2" fill="${c1}" stroke="#fff" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><line x1="0" y1="-10" x2="0" y2="10" stroke="${c1}" stroke-width="3"/><line x1="-10" y1="0" x2="10" y2="0" stroke="${c1}" stroke-width="3"/></g>`
  },

  "хоть я и бездарная злодейка: сказка о том, как бабочка и крыса поменялись местами в девичьем дворе": {
    c1: "#b388ff", c2: "#ffd54f", banner: "Inept Villainess 🦋",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("Inept Villainess 🦋", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><path d="M0,0 C-10,-12 -12,2 0,4 C12,2 10,-12 0,0 Z" fill="${c1}"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="2" r="6" fill="#fff" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><path d="M-12,7 L0,-11 L12,7 Z" fill="${c2}" stroke="#fff" stroke-width="1.3"/></g>`
  },

  "чёрный факел": {
    c1: "#ff6d00", c2: "#ffea00", banner: "BLACK TORCH 🐈‍⬛",
    render: (c1, c2, p) => CUTOUTS.shoji(c1, c2, p) + plaque("BLACK TORCH 🐈‍⬛", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><path d="M-2,-52 L2,-52 Q4,20 0,78 Q-3,20 -2,-52 Z" fill="#181820" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><path d="M0,-12 C8,-4 9,6 0,12 C-9,6 -8,-4 0,-12 Z" fill="${c1}"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="2" r="8" fill="#111" stroke="${c1}" stroke-width="1.4"/><polygon points="-7,-3 -5,-11 -1,-4" fill="#111"/><polygon points="1,-4 5,-11 7,-3" fill="#111"/><circle cx="-3" cy="1" r="1.5" fill="${c2}"/><circle cx="3" cy="1" r="1.5" fill="${c2}"/></g>`
  },

  "чудачества любви не помеха": {
    c1: "#7c4dff", c2: "#ffea00", banner: "Chuunibyo 👁",
    render: (c1, c2, p) => CUTOUTS.cathedral(c1, p) + plaque("Chuunibyo 👁", c1, c2, p, "gothic") + `
      <g transform="translate(13,180)"><line x1="0" y1="-65" x2="0" y2="65" stroke="${c1}" stroke-width="2.5"/></g>
      <g transform="translate(185,152)"><circle cx="0" cy="0" r="10" fill="none" stroke="${c1}" stroke-width="1.5"/><polygon points="0,-9 8,5 -8,5" fill="none" stroke="${c2}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="11" ry="8" fill="#fff" stroke="${c1}" stroke-width="1.6"/></g>`
  },

  "шарлотта": {
    c1: "#00e5ff", c2: "#ff5252", banner: "Charlotte ☄",
    render: (c1, c2, p) => CUTOUTS.celestial(c1, c2) + plaque("Charlotte ☄", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-12" r="5" fill="${c1}"/><line x1="0" y1="-7" x2="0" y2="25" stroke="${c1}" stroke-width="2"/></g>
      <g transform="translate(185,152)"><rect x="-7" y="-11" width="14" height="22" rx="2" fill="#263238" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(100,276)"><ellipse cx="0" cy="0" rx="12" ry="7" fill="#ffea00" stroke="#fff" stroke-width="1.2"/><path d="M-4,0 Q0,-4 4,0" fill="none" stroke="${c2}" stroke-width="1.6"/></g>`
  },

  "этот замечательный мир!": {
    c1: "#ff3d00", c2: "#00b0ff", banner: "KONOSUBA! 💥",
    render: (c1, c2, p) => CUTOUTS.parchment(c1, p) + plaque("KONOSUBA! 💥", c1, c2, p, "crown") + `
      <g transform="translate(13,180)"><line x1="0" y1="-65" x2="0" y2="70" stroke="#6d4c41" stroke-width="2.8"/><circle cx="0" cy="-68" r="7" fill="${c1}" stroke="#ffea00" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><line x1="0" y1="-16" x2="0" y2="16" stroke="${c2}" stroke-width="2.2"/><circle cx="0" cy="-16" r="5" fill="none" stroke="${c2}" stroke-width="1.6"/></g>
      <g transform="translate(100,276)"><polygon points="0,-13 -12,7 12,7" fill="#4a148c" stroke="#ffea00" stroke-width="1.4"/><ellipse cx="0" cy="7" rx="15" ry="3" fill="#4a148c" stroke="#ffea00" stroke-width="1.2"/></g>`
  },

  "эхо террора": {
    c1: "#00e5ff", c2: "#ff1744", banner: "Terror in Resonance",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("Terror in Resonance", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><circle cx="0" cy="0" r="10" fill="none" stroke="${c1}" stroke-width="1.5"/></g>
      <g transform="translate(185,152)"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#111" stroke="${c2}" stroke-width="1.3"/><text x="0" y="3" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="900">VON</text></g>
      <g transform="translate(100,276)"><polygon points="-10,-6 10,-6 7,7 -7,7" fill="#fff" stroke="${c2}" stroke-width="1.4"/></g>`
  },

  "я подружился со второй самой симпатичной девушкой в классе": {
    c1: "#ff80ab", c2: "#ffd54f", banner: "Second Cutest Girl",
    render: (c1, c2, p) => CUTOUTS.polaroid(c1, c2) + plaque("Second Cutest Girl", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><rect x="-8" y="-6" width="16" height="12" rx="3" fill="#263238" stroke="${c1}" stroke-width="1.3"/></g>
      <g transform="translate(185,152)"><polygon points="-8,8 8,8 0,-10" fill="${c2}" stroke="${c1}" stroke-width="1.2"/></g>
      <g transform="translate(100,276)"><circle cx="0" cy="0" r="10" fill="${c1}" stroke="#fff" stroke-width="1.4"/><text x="0" y="3.5" text-anchor="middle" fill="#fff" font-size="9" font-weight="900">№2</text></g>`
  },

  "я хочу съесть твою поджелудочную": {
    c1: "#f48fb1", c2: "#80d8ff", banner: "Living with Dying",
    render: (c1, c2, p) => CUTOUTS.nouveau(c1, c2, p) + plaque("Living with Dying", c1, c2, p, "ribbon") + `
      <g transform="translate(13,180)"><circle cx="0" cy="-10" r="4.5" fill="${c1}"/><circle cx="0" cy="10" r="4.5" fill="#ffc1e3"/></g>
      <g transform="translate(185,152)"><polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="#ffea00"/></g>
      <g transform="translate(100,276)"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#fff" stroke="${c1}" stroke-width="1.5"/></g>`
  },

  "id: вторжение": {
    c1: "#00e5ff", c2: "#ff1744", banner: "ID: INVADED",
    render: (c1, c2, p) => CUTOUTS.cyber(c1, c2) + plaque("ID: INVADED", c1, c2, p, "cyber") + `
      <g transform="translate(13,180)"><rect x="-6" y="-18" width="12" height="12" fill="none" stroke="${c1}" stroke-width="1.4"/><rect x="-4" y="6" width="10" height="10" fill="none" stroke="${c2}" stroke-width="1.4"/></g>
      <g transform="translate(185,152)"><polygon points="0,-12 10,0 0,12 -10,0" fill="none" stroke="${c1}" stroke-width="1.5"/></g>
      <g transform="translate(100,276)"><polygon points="-10,-6 10,-6 0,9" fill="#ffd54f" stroke="#fff" stroke-width="1.2"/><line x1="0" y1="-10" x2="0" y2="12" stroke="#fff" stroke-width="1.6"/></g>`
  }
};

/* ─── Умный генератор для любых новых (123-го и далее) тайтлов ─── */
function buildDynamicUniqueFrame(cleanTitle) {
  const key = cleanTitle.toLowerCase();
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  const palettes = [
    ["#ff4081", "#ffd740"], ["#00e5ff", "#7c4dff"], ["#ff6d00", "#ffea00"],
    ["#00e676", "#00b0ff"], ["#ff1744", "#b57cff"], ["#ffd740", "#00bfa5"]
  ];
  const [c1, c2] = palettes[h % palettes.length];
  const banner = cleanTitle.length > 18 ? cleanTitle.slice(0, 17).trim() + "…" : cleanTitle;
  const cutoutKeys = Object.keys(CUTOUTS);
  const chosenCutout = CUTOUTS[cutoutKeys[h % cutoutKeys.length]];

  return {
    exactTitle: cleanTitle,
    c1,
    c2,
    banner,
    render: (col1, col2, p) => chosenCutout(col1, col2, p) + plaque(banner, col1, col2, p, "ribbon") + `
      <circle cx="13" cy="180" r="6" fill="${col1}" stroke="${p}" stroke-width="1.2"/>
      <polygon points="185,144 192,152 185,160 178,152" fill="${col2}" stroke="${p}" stroke-width="1.2"/>
      <circle cx="100" cy="276" r="10" fill="#09070e" stroke="${p}" stroke-width="1.5"/>
      <polygon points="100,269 106,276 100,283 94,276" fill="${col1}"/>`
  };
}

function getTitleCustomFrame(title) {
  if (!title) return null;
  const clean = String(title).trim();
  const key = clean.toLowerCase();
  if (UNIQUE_ANIME_FRAMES[key]) {
    return { ...UNIQUE_ANIME_FRAMES[key], exactTitle: clean };
  }
  return buildDynamicUniqueFrame(clean);
}
window.getTitleCustomFrame = getTitleCustomFrame;

function renderTitleCustomFrameHtml(title) {
  const f = getTitleCustomFrame(title);
  if (!f) return "";
  const p = "#e2ceb0";
  const innerSvg = typeof f.render === "function" ? f.render(f.c1, f.c2, p) : "";

  return `
    <span class="anime-custom-frame" style="--fc1:${f.c1};--fc2:${f.c2};" aria-hidden="true">
      <svg class="acf-heavy-svg" viewBox="0 0 200 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        ${innerSvg}
      </svg>
    </span>
  `;
}
window.renderTitleCustomFrameHtml = renderTitleCustomFrameHtml;

function showToast(msg, borderCol = "#ffd76a") {
  const host = document.getElementById("toastContainer");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.style.borderLeftColor = borderCol;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 3200);
}
