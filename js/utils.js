/* ═══════════════════ CORE UTILITIES & INDIVIDUAL ANIME FRAME ENGINE (v40.0) ═══════════════════ */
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

/* ═══════════════════════════════════════════════════════════════════════
   INDIVIDUAL ANIME FRAME ENGINE — v40.0
   Each title receives its own deterministic frame blueprint:
   silhouette + linework + corner art + side ornaments + plaque + emblem.
   ═══════════════════════════════════════════════════════════════════════ */
(function injectIndividualFrameStyles() {
  if (document.getElementById("mtaIndividualFrameStyles")) return;

  const style = document.createElement("style");
  style.id = "mtaIndividualFrameStyles";
  style.textContent = `
    .anime-custom-frame {
      position: absolute !important;
      inset: 0 !important;
      display: block !important;
      width: 100% !important;
      height: 100% !important;
      border-radius: inherit !important;
      overflow: hidden !important;
      pointer-events: none !important;
      z-index: 3 !important;
      isolation: isolate !important;
    }

    .acf-heavy-svg {
      position: absolute !important;
      inset: 0 !important;
      display: block !important;
      width: 100% !important;
      height: 100% !important;
      overflow: visible !important;
      pointer-events: none !important;
      filter: drop-shadow(0 2px 5px rgba(0,0,0,.82));
      transition: filter .28s ease, opacity .28s ease !important;
    }

    .card:hover .acf-heavy-svg,
    .recent-item-card:hover .acf-heavy-svg {
      filter:
        drop-shadow(0 2px 7px rgba(0,0,0,.94))
        drop-shadow(0 0 5px var(--fc1, #ffd76a))
        drop-shadow(0 0 10px var(--fc2, #80d8ff)) !important;
    }

    .anime-custom-frame .acf-glint {
      opacity: .46;
      transition: opacity .25s ease;
    }

    .card:hover .anime-custom-frame .acf-glint,
    .recent-item-card:hover .anime-custom-frame .acf-glint {
      opacity: .9;
    }

    .card:has(.anime-custom-frame) .rank {
      top: 29px !important;
      left: 7px !important;
      width: 17px !important;
      height: 17px !important;
      font-size: 8.5px !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .acf-heavy-svg,
      .anime-custom-frame .acf-glint {
        transition: none !important;
      }
    }
  `;

  if (document.head) document.head.appendChild(style);
  else window.addEventListener("DOMContentLoaded", () => document.head.appendChild(style), { once: true });
})();

/* Все 122 исходных тайтла сохранены: их индивидуальные палитры и подписи не потеряны. */
const ANIME_FRAME_THEMES = Object.freeze({
  "чёрный клевер": { id: 1, c1: "#dc143c", c2: "#ff1744", label: "Black ♣ Clover" },
  "наруто": { id: 2, c1: "#ff7b00", c2: "#ffd54f", label: "Naruto 🍥" },
  "боруто: новое поколение": { id: 3, c1: "#ff4081", c2: "#00e5ff", label: "Boruto ⚡" },
  "мастера меча онлайн": { id: 4, c1: "#00f5ff", c2: "#2979ff", label: "Sword Art Online" },
  "клинок, рассекающий демонов": { id: 5, c1: "#ff3d00", c2: "#00e676", label: "Demon 🗡 Slayer" },
  "атака титанов": { id: 6, c1: "#b71c1c", c2: "#2979ff", label: "Attack on Titan" },
  "киберпанк: бегущие по краю": { id: 7, c1: "#ffea00", c2: "#00f5ff", label: "EDGERUNNERS" },
  "звёздное дитя": { id: 8, c1: "#ff1493", c2: "#00f5ff", label: "Oshi ★ no Ko" },
  "человек-бензопила": { id: 9, c1: "#ff3d00", c2: "#ffea00", label: "Chainsaw Man" },
  "тетрадь смерти": { id: 10, c1: "#d50000", c2: "#b0bec5", label: "Death 🍎 Note" },
  "провожающая в последний путь фрирен": { id: 11, c1: "#ffe57f", c2: "#80d8ff", label: "Frieren 🪄" },
  "поднятие уровня в одиночку": { id: 12, c1: "#304ffe", c2: "#00e5ff", label: "SOLO LEVELING" },
  "безумный азарт": { id: 13, c1: "#d50000", c2: "#ffd600", label: "Kakegurui 🎲" },
  "одинокий рокер!": { id: 14, c1: "#ff4081", c2: "#ffea00", label: "Bocchi 🎸 Rock!" },
  "вайолет эвергарден": { id: 15, c1: "#00bfa5", c2: "#ffd54f", label: "Violet Evergarden" },
  "песнь ночных сов": { id: 16, c1: "#d500f9", c2: "#00e5ff", label: "Call 🌙 of Night" },
  "унесенные призраками": { id: 17, c1: "#ff5252", c2: "#ffd740", label: "Spirited 🏮 Away" },
  "re:zero. жизнь с нуля в альтернативном мире": { id: 18, c1: "#b57cff", c2: "#00e5ff", label: "Re:Zero ❄" },
  "магическая битва": { id: 19, c1: "#7c4dff", c2: "#ff1744", label: "Jujutsu Kaisen" },
  "ходячий замок": { id: 20, c1: "#ff6d00", c2: "#ffd740", label: "Howl's Castle" },
  "мой сосед тоторо": { id: 21, c1: "#00e676", c2: "#ffd54f", label: "My Neighbor Totoro" },
  "небесный замок лапута": { id: 22, c1: "#00e5ff", c2: "#ffd740", label: "Castle in the Sky" },
  "рыбка поньо на утесе": { id: 23, c1: "#ff5252", c2: "#00e5ff", label: "Ponyo 🌊" },
  "ведьмина служба доставки": { id: 24, c1: "#ff1744", c2: "#ffd54f", label: "Kiki's Delivery" },
  "твоё имя": { id: 25, c1: "#ff4081", c2: "#40c4ff", label: "Your ☄ Name" },
  "дитя погоды": { id: 26, c1: "#00b0ff", c2: "#ffea00", label: "Weathering With You" },
  "судзумэ, закрывающая двери": { id: 27, c1: "#ff5252", c2: "#80d8ff", label: "Suzume 🚪" },
  "форма голоса": { id: 28, c1: "#40c4ff", c2: "#f48fb1", label: "A Silent Voice" },
  "твоя апрельская ложь": { id: 29, c1: "#f48fb1", c2: "#ffd54f", label: "Your Lie in April" },
  "укрась прощальное утро цветами обещания": { id: 30, c1: "#ffd54f", c2: "#80d8ff", label: "Maquia 🌼" },
  "хоримия": { id: 31, c1: "#ff80ab", c2: "#40c4ff", label: "Horimiya ♥" },
  "эта фарфоровая кукла влюбилась": { id: 32, c1: "#ff4081", c2: "#b388ff", label: "Dress-Up Darling" },
  "добро пожаловать в класс превосходства": { id: 33, c1: "#ff1744", c2: "#ffd740", label: "CLASSROOM OF ELITE" },
  "монолог фармацевта": { id: 34, c1: "#00e676", c2: "#ffd54f", label: "Apothecary Diaries" },
  "восемьдесят шесть": { id: 35, c1: "#ff1744", c2: "#90a4ae", label: "86 // SPEARHEAD" },
  "ликорис рикоил": { id: 36, c1: "#ff1744", c2: "#00e5ff", label: "Lycoris Recoil" },
  "100 девушек, которые очень-очень-очень-очень-очень сильно тебя любят": { id: 37, c1: "#ff4081", c2: "#ffea00", label: "100 ♥ Girlfriends" },
  "аватар короля": { id: 38, c1: "#ff3d00", c2: "#00e5ff", label: "The King's Avatar" },
  "аватар: легенда о корре": { id: 39, c1: "#00b0ff", c2: "#ffd54f", label: "Legend of Korra" },
  "аватар: легенда об аанге": { id: 40, c1: "#40c4ff", c2: "#ff6d00", label: "Avatar: Aang" },
  "агенты четырёх сезонов: весенний танец": { id: 41, c1: "#ff80ab", c2: "#80d8ff", label: "Four Seasons" },
  "аля иногда кокетничает со мной по-русски": { id: 42, c1: "#80d8ff", c2: "#f48fb1", label: "Alya ♥ Roshidere" },
  "ангел кровопролития": { id: 43, c1: "#d50000", c2: "#b0bec5", label: "Angels of Death" },
  "ангел по соседству": { id: 44, c1: "#ffe57f", c2: "#80d8ff", label: "Angel Next Door" },
  "ангельские ритмы!": { id: 45, c1: "#00e5ff", c2: "#ff4081", label: "Angel Beats!" },
  "арифурэта: сильнейший ремесленник в мире": { id: 46, c1: "#ff1744", c2: "#ffd54f", label: "Arifureta 🔫" },
  "ателье колдовских колпаков": { id: 47, c1: "#ffd54f", c2: "#80d8ff", label: "Witch Hat Atelier" },
  "безэмоциональная касивада и эмоциональный ота": { id: 48, c1: "#80d8ff", c2: "#ff5252", label: "Kashiwada & Oota" },
  "ведьма и чудовище": { id: 49, c1: "#aa00ff", c2: "#cfd8dc", label: "Witch & the Beast" },
  "военная хроника маленькой девочки": { id: 50, c1: "#ffd740", c2: "#ff3d00", label: "Youjo Senki 🎖" },
  "волшебник ледяного клинка правит миром": { id: 51, c1: "#00e5ff", c2: "#b388ff", label: "Iceblade Sorcerer" },
  "восхождение в тени": { id: 52, c1: "#aa00ff", c2: "#ff1744", label: "Eminence in Shadow" },
  "голубая шкатулка": { id: 53, c1: "#40c4ff", c2: "#ffab40", label: "Blue Box 🏸" },
  "город, в котором меня нет": { id: 54, c1: "#2979ff", c2: "#ff1744", label: "ERASED 🦋" },
  "забота об одарённой девушке: в престижной школе, полной высококлассных учеников, я буду тайно заботиться о самой красивой девушке (не имеющей никаких жизненных навыков)": { id: 55, c1: "#ffd54f", c2: "#ff80ab", label: "Gifted Girl ♥" },
  "задержи этот звук!": { id: 56, c1: "#ff80ab", c2: "#ffd54f", label: "Kono Oto Tomare!" },
  "звучи, эуфониум": { id: 57, c1: "#ffd740", c2: "#40c4ff", label: "Sound! Euphonium" },
  "зомбиапокалипсис и список из 100 дел, что я выполню перед смертью": { id: 58, c1: "#00e676", c2: "#ff1744", label: "ZOM 100 🌈" },
  "из мечтателя в реалиста": { id: 59, c1: "#80d8ff", c2: "#ffab40", label: "Dreaming Boy" },
  "извращенка со вторым размером": { id: 60, c1: "#ff4081", c2: "#ffd54f", label: "B Gata H Kei ♥" },
  "иллюзия рая": { id: 61, c1: "#00e5ff", c2: "#ff6d00", label: "Heavenly Delusion" },
  "иная": { id: 62, c1: "#d50000", c2: "#90a4ae", label: "Another 👁" },
  "история знакомства опытной тебя и неопытного меня": { id: 63, c1: "#ff80ab", c2: "#80d8ff", label: "Kimizero ♥" },
  "история электричества в двадцатом веке": { id: 64, c1: "#ffea00", c2: "#ff5252", label: "20th Century Electric" },
  "кабанэри железной крепости": { id: 65, c1: "#ff3d00", c2: "#ffd54f", label: "Kabaneri 🚂" },
  "как и ожидал, моя школьная романтическая жизнь не удалась": { id: 66, c1: "#40c4ff", c2: "#cfd8dc", label: "OreGairu ☕" },
  "карманы лета": { id: 67, c1: "#00e5ff", c2: "#ffea00", label: "Summer Pockets" },
  "корзинка фруктов": { id: 68, c1: "#ff80ab", c2: "#ffd54f", label: "Fruits Basket 🍙" },
  "королева со скальпелем": { id: 69, c1: "#ff4081", c2: "#ffd54f", label: "Doctor Elise 👑" },
  "корона грешника": { id: 70, c1: "#ff1744", c2: "#00e5ff", label: "Guilty Crown ⚔" },
  "кошечка из сакурасо": { id: 71, c1: "#ff80ab", c2: "#ffd54f", label: "Sakurasou 🐾" },
  "мастера на все руки выгнали из отряда героев": { id: 72, c1: "#ffd54f", c2: "#80d8ff", label: "Handyman Saitou" },
  "младшая сестра моего друга досаждает": { id: 73, c1: "#ff4081", c2: "#00e5ff", label: "ImoUza 💬" },
  "может ли существовать дружба между мужчиной и женщиной? (нет, это не так!)": { id: 74, c1: "#80d8ff", c2: "#f48fb1", label: "Boy-Girl Friendship?" },
  "молчаливая ведьма: тайна молчаливой колдуньи": { id: 75, c1: "#b388ff", c2: "#ffd54f", label: "Silent Witch ✦" },
  "моя возлюбленная забыла свои очки": { id: 76, c1: "#80d8ff", c2: "#ffd54f", label: "Forgot Her Glasses" },
  "не скрывая крик": { id: 77, c1: "#ff1744", c2: "#00e5ff", label: "GIRLS BAND CRY" },
  "непринуждённая жизнь в другом мире экс-кандидата в герои, оказавшегося читером со второго уровня": { id: 78, c1: "#b388ff", c2: "#ffd54f", label: "Lv2 Cheat Powers ∞" },
  "один танец": { id: 79, c1: "#00e5ff", c2: "#ff4081", label: "Wandance 🎧" },
  "он — сильнейший учитель!": { id: 80, c1: "#00e5ff", c2: "#ffea00", label: "Ultimate Otaku Teacher" },
  "освободите эту ведьму": { id: 81, c1: "#ff6d00", c2: "#b388ff", label: "Release That Witch" },
  "отчаянные бойцы бакуган": { id: 82, c1: "#ff1744", c2: "#ffd600", label: "BAKUGAN 🔥" },
  "очень приятно, бог": { id: 83, c1: "#ff5252", c2: "#ffd54f", label: "Kamisama Kiss ⛩" },
  "парад смерти": { id: 84, c1: "#00e5ff", c2: "#ff1744", label: "Death Parade 🍸" },
  "пластиковые воспоминания": { id: 85, c1: "#ff80ab", c2: "#80d8ff", label: "Plastic Memories" },
  "плачущий призрак на пенсии": { id: 86, c1: "#ffd740", c2: "#b388ff", label: "Grieving Soul 💍" },
  "по велению адской сестры": { id: 87, c1: "#ff1744", c2: "#aa00ff", label: "Testament Sister" },
  "повар-боец сома": { id: 88, c1: "#ff3d00", c2: "#ffd740", label: "Food Wars! 🍳" },
  "повелитель тайн: клоун": { id: 89, c1: "#ffd740", c2: "#ff1744", label: "0 · THE FOOL" },
  "покемон": { id: 90, c1: "#ff1744", c2: "#ffea00", label: "POKÉMON ⚡" },
  "полуночный мотив сердца": { id: 91, c1: "#ff4081", c2: "#80d8ff", label: "Midnight Heart Tune" },
  "поцелуй сестёр": { id: 92, c1: "#ff4081", c2: "#f48fb1", label: "Kiss x Sis ♥" },
  "пощади меня, великий господин": { id: 93, c1: "#ff6d00", c2: "#00e5ff", label: "Spare Me, Great Lord!" },
  "призматическое рондо": { id: 94, c1: "#80d8ff", c2: "#ff80ab", label: "Prism Rondo 🎨" },
  "приключения пингвинёнка лоло": { id: 95, c1: "#40c4ff", c2: "#ffffff", label: "Пингвинёнок Лоло" },
  "проект «мир»: сломанный мир и непоющая мику": { id: 96, c1: "#00e5ff", c2: "#ff4081", label: "PROJECT SEKAI 01" },
  "просто так!": { id: 97, c1: "#80d8ff", c2: "#ffd54f", label: "Just Because! ⚾" },
  "путешествие элейны": { id: 98, c1: "#b388ff", c2: "#40c4ff", label: "Wandering Witch ★" },
  "пять сантиметров в секунду": { id: 99, c1: "#f48fb1", c2: "#80d8ff", label: "5 cm per Second" },
  "реинкарнация безработного: история о приключениях в другом мире": { id: 100, c1: "#ff6d00", c2: "#40c4ff", label: "Mushoku Tensei" },
  "рок — женская скромность": { id: 101, c1: "#ff4081", c2: "#ffd54f", label: "Rock Lady's Modesty" },
  "с нынешними детективами ничего не поделаешь": { id: 102, c1: "#ffd54f", c2: "#40c4ff", label: "Crazy Detectives 🔍" },
  "связь сердец": { id: 103, c1: "#ff4081", c2: "#b388ff", label: "Kokoro Connect" },
  "сказание об аканэ": { id: 104, c1: "#ff5252", c2: "#ffd54f", label: "Akane-banashi 🪭" },
  "суперпринцесса кагуя!": { id: 105, c1: "#ffea00", c2: "#ff4081", label: "Super Princess Kaguya!" },
  "тацуки фудзимото: с семнадцати до двадцати шести": { id: 106, c1: "#ff3d00", c2: "#cfd8dc", label: "Fujimoto 17–26" },
  "тоннель в лето, выход прощаний": { id: 107, c1: "#ff6d00", c2: "#40c4ff", label: "Tunnel to Summer" },
  "торадора!": { id: 108, c1: "#ff6d00", c2: "#40c4ff", label: "Toradora! 🐯🐉" },
  "троецарствие японии": { id: 109, c1: "#ff3d00", c2: "#ffd54f", label: "Nippon Sangoku" },
  "тусовщик кунмин": { id: 110, c1: "#00e5ff", c2: "#ffea00", label: "Ya Boy Kongming!" },
  "убийца акамэ!": { id: 111, c1: "#d50000", c2: "#cfd8dc", label: "Akame ga Kill!" },
  "убийца гоблинов": { id: 112, c1: "#ff3d00", c2: "#90a4ae", label: "Goblin Slayer" },
  "фармацевт из параллельного мира": { id: 113, c1: "#00b0ff", c2: "#ffd54f", label: "Parallel Pharmacy" },
  "хоть я и бездарная злодейка: сказка о том, как бабочка и крыса поменялись местами в девичьем дворе": { id: 114, c1: "#b388ff", c2: "#ffd54f", label: "Inept Villainess 🦋" },
  "чёрный факел": { id: 115, c1: "#ff6d00", c2: "#ffea00", label: "BLACK TORCH 🐈‍⬛" },
  "чудачества любви не помеха": { id: 116, c1: "#7c4dff", c2: "#ffea00", label: "Chuunibyo 👁" },
  "шарлотта": { id: 117, c1: "#00e5ff", c2: "#ff5252", label: "Charlotte ☄" },
  "этот замечательный мир!": { id: 118, c1: "#ff3d00", c2: "#00b0ff", label: "KONOSUBA! 💥" },
  "эхо террора": { id: 119, c1: "#00e5ff", c2: "#ff1744", label: "Terror in Resonance" },
  "я подружился со второй самой симпатичной девушкой в классе": { id: 120, c1: "#ff80ab", c2: "#ffd54f", label: "Second Cutest Girl" },
  "я хочу съесть твою поджелудочную": { id: 121, c1: "#f48fb1", c2: "#80d8ff", label: "Living with Dying" },
  "id: вторжение": { id: 122, c1: "#00e5ff", c2: "#ff1744", label: "ID: INVADED" }
});

/* Для старого кода оставляем прежнее имя реестра. */
const UNIQUE_ANIME_FRAMES = ANIME_FRAME_THEMES;
window.UNIQUE_ANIME_FRAMES = UNIQUE_ANIME_FRAMES;

const ACF_PALETTES = [
  ["#ff4081", "#ffd740"], ["#00e5ff", "#7c4dff"], ["#ff6d00", "#ffea00"],
  ["#00e676", "#00b0ff"], ["#ff1744", "#b57cff"], ["#ffd740", "#00bfa5"],
  ["#f48fb1", "#40c4ff"], ["#aa00ff", "#cfd8dc"], ["#2979ff", "#ff5252"]
];

const ACF_METALS = [
  "#f4e4c1", "#d8e8f3", "#e4d7ff", "#d6f1e7", "#f6d2d2", "#e7d8ba", "#c9d2ed"
];

const ACF_SHAPES = [
  {
    name: "soft-arch",
    outer: "M8 40 Q8 9 39 9 H161 Q192 9 192 40 V281 Q192 292 181 292 H19 Q8 292 8 281 Z",
    inner: "M21 48 Q21 25 45 25 H155 Q179 25 179 48 V264 Q179 276 167 276 H33 Q21 276 21 264 Z",
    accent: "M15 42 Q15 15 42 15 H158 Q185 15 185 42"
  },
  {
    name: "cathedral",
    outer: "M8 66 Q100 -13 192 66 V282 Q100 302 8 282 Z",
    inner: "M21 70 Q100 15 179 70 V265 Q100 284 21 265 Z",
    accent: "M13 68 Q100 0 187 68"
  },
  {
    name: "octagonal",
    outer: "M28 5 H172 L195 28 V272 L172 295 H28 L5 272 V28 Z",
    inner: "M34 25 H166 L179 38 V262 L166 275 H34 L21 262 V38 Z",
    accent: "M28 12 H172 L188 28 M12 272 L28 288 H172 L188 272"
  },
  {
    name: "oval-relic",
    outer: "M100 4 C154 4 193 35 193 91 V209 C193 265 154 296 100 296 C46 296 7 265 7 209 V91 C7 35 46 4 100 4 Z",
    inner: "M100 27 C146 27 178 54 178 96 V204 C178 246 146 273 100 273 C54 273 22 246 22 204 V96 C22 54 54 27 100 27 Z",
    accent: "M100 12 C150 12 185 42 185 91"
  },
  {
    name: "war-shield",
    outer: "M9 10 H191 V231 Q178 267 100 296 Q22 267 9 231 Z",
    inner: "M22 27 H178 V226 Q165 252 100 279 Q35 252 22 226 Z",
    accent: "M15 17 H185 V230"
  },
  {
    name: "slanted-frame",
    outer: "M24 5 H197 L176 295 H3 Z",
    inner: "M34 26 H181 L165 274 H19 Z",
    accent: "M30 13 H188 L171 287"
  },
  {
    name: "scalloped",
    outer: "M100 4 C115 14 130 7 143 12 C157 17 163 31 178 36 C193 42 190 58 194 74 V226 C190 242 193 258 178 264 C163 269 157 283 143 288 C130 293 115 286 100 296 C85 286 70 293 57 288 C43 283 37 269 22 264 C7 258 10 242 6 226 V74 C10 58 7 42 22 36 C37 31 43 17 57 12 C70 7 85 14 100 4 Z",
    inner: "M100 27 C113 35 126 30 137 34 C149 39 153 50 166 55 C178 60 176 72 180 84 V216 C176 228 178 240 166 245 C153 250 149 261 137 266 C126 270 113 265 100 273 C87 265 74 270 63 266 C51 261 47 250 34 245 C22 240 24 228 20 216 V84 C24 72 22 60 34 55 C47 50 51 39 63 34 C74 30 87 35 100 27 Z",
    accent: "M100 12 C114 22 130 15 145 22 M55 22 Q30 30 19 54"
  },
  {
    name: "stepped-mecha",
    outer: "M7 13 H70 V4 H130 V13 H193 V287 H130 V296 H70 V287 H7 Z",
    inner: "M21 29 H81 V21 H119 V29 H179 V271 H119 V279 H81 V271 H21 Z",
    accent: "M12 18 H65 V9 H135 V18 H188"
  },
  {
    name: "diamond-crest",
    outer: "M100 3 L196 43 V257 L100 297 L4 257 V43 Z",
    inner: "M100 25 L179 58 V243 L100 276 L21 243 V58 Z",
    accent: "M100 10 L188 47 M12 253 L100 290 L188 253"
  },
  {
    name: "asymmetric-ink",
    outer: "M8 18 L174 4 L193 33 L187 265 L169 296 L7 279 Z",
    inner: "M22 37 L164 25 L179 47 L174 257 L160 276 L21 263 Z",
    accent: "M14 25 L178 12 L186 29"
  },
  {
    name: "open-corners",
    outer: "M10 42 V10 H57 M143 10 H190 V42 M190 258 V290 H143 M57 290 H10 V258 M10 91 V209 M190 91 V209",
    inner: "M20 48 V20 H64 M136 20 H180 V48 M180 252 V280 H136 M64 280 H20 V252 M20 96 V204 M180 96 V204",
    accent: "M10 42 V10 H57 M143 10 H190 V42"
  },
  {
    name: "wave-scroll",
    outer: "M13 6 C31 20 21 39 13 53 C5 68 20 84 13 99 C6 114 20 132 13 147 C6 162 20 180 13 195 C6 210 20 228 13 243 C6 258 21 278 13 294 H187 C179 278 194 258 187 243 C180 228 194 210 187 195 C180 180 194 162 187 147 C180 132 194 114 187 99 C180 84 195 68 187 53 C179 39 169 20 187 6 Z",
    inner: "M26 27 C38 39 32 52 26 65 C20 78 33 91 26 104 C20 117 33 132 26 145 C20 158 33 173 26 186 C20 199 33 214 26 227 C20 240 34 257 26 273 H174 C166 257 180 240 174 227 C167 214 180 199 174 186 C167 173 180 158 174 145 C167 132 180 117 174 104 C167 91 180 78 174 65 C168 52 162 39 174 27 Z",
    accent: "M13 6 C31 20 21 39 13 53 M187 6 C169 20 179 39 187 53"
  },
  {
    name: "hex-reliquary",
    outer: "M45 5 H155 L194 44 V256 L155 295 H45 L6 256 V44 Z",
    inner: "M51 25 H149 L177 53 V247 L149 275 H51 L23 247 V53 Z",
    accent: "M45 12 H155 L187 44 M13 256 L45 288 H155 L187 256"
  },
  {
    name: "crescent-portal",
    outer: "M18 6 Q100 -4 182 6 Q198 150 182 294 Q100 304 18 294 Q2 150 18 6 Z",
    inner: "M29 27 Q100 19 171 27 Q184 150 171 273 Q100 281 29 273 Q16 150 29 27 Z",
    accent: "M18 6 Q100 -4 182 6"
  },
  {
    name: "torn-manuscript",
    outer: "M8 10 L37 7 L52 12 L82 5 L106 11 L132 5 L157 12 L192 8 V292 L162 287 L139 295 L109 288 L83 295 L55 288 L31 294 L8 289 Z",
    inner: "M21 29 L43 26 L58 31 L83 24 L106 30 L131 24 L155 31 L179 27 V270 L158 265 L137 273 L110 266 L84 273 L58 266 L39 272 L21 267 Z",
    accent: "M8 10 L37 7 L52 12 L82 5 L106 11 L132 5 L157 12 L192 8"
  },
  {
    name: "double-fan",
    outer: "M100 5 C123 17 149 17 190 34 V266 C149 283 123 283 100 295 C77 283 51 283 10 266 V34 C51 17 77 17 100 5 Z",
    inner: "M100 27 C122 38 146 38 175 51 V249 C146 262 122 262 100 275 C78 262 54 262 25 249 V51 C54 38 78 38 100 27 Z",
    accent: "M100 12 C124 25 153 24 184 40 M16 260 C51 274 78 275 100 288"
  }
];

const ACF_CORNER_ART = [
  (a, b, m) => `<path d="M0 18 V2 H18 M4 14 L14 4" fill="none" stroke="${a}" stroke-width="2"/><circle cx="3" cy="3" r="2.2" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 0 L6 -9 L12 0 L6 9 Z" fill="#090b14" stroke="${a}" stroke-width="1.5"/><circle cx="6" cy="0" r="2" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 0 C-9 -12 3 -16 6 -6 C9 -16 21 -12 12 0 C8 7 4 11 6 14 C8 11 4 7 0 0 Z" fill="none" stroke="${a}" stroke-width="1.6"/><circle cx="6" cy="-2" r="2" fill="${b}"/>`,
  (a, b, m) => `<circle cx="6" cy="0" r="8" fill="none" stroke="${a}" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="6" cy="0" r="2.5" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 0 L6 -12 L12 0 L6 12 Z M6 -6 V6 M0 0 H12" fill="none" stroke="${a}" stroke-width="1.4"/><circle cx="6" cy="0" r="2" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 12 Q6 -2 12 12 M2 5 Q6 -5 10 5" fill="none" stroke="${a}" stroke-width="1.5"/><circle cx="6" cy="1" r="2" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 0 H12 V12 H0 Z M3 3 H9 V9 H3 Z" fill="none" stroke="${a}" stroke-width="1.3"/><circle cx="6" cy="6" r="1.5" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 12 L6 0 L12 12 M3 8 H9" fill="none" stroke="${a}" stroke-width="1.7" stroke-linecap="round"/><circle cx="6" cy="5" r="1.8" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 0 C4 -7 8 -7 12 0 C8 7 4 7 0 0 Z" fill="none" stroke="${a}" stroke-width="1.5"/><path d="M6 -5 V5" stroke="${b}" stroke-width="1.4"/>`,
  (a, b, m) => `<path d="M0 0 L12 0 L12 12 M3 3 L9 3 L9 9" fill="none" stroke="${a}" stroke-width="1.5"/><path d="M0 12 L12 0" stroke="${b}" stroke-width="1.2"/>`
];

const ACF_SIGILS = [
  (a, b, m) => `<path d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" fill="${a}" stroke="${m}" stroke-width="1.1"/><circle r="2.2" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 9 C-15 -1 -9 -12 0 -4 C9 -12 15 -1 0 9 Z" fill="${a}" stroke="${m}" stroke-width="1.1"/><path d="M0 -4 V9" stroke="${b}" stroke-width="1.2"/>`,
  (a, b, m) => `<path d="M-8 7 L0 -10 L8 7 L0 4 Z" fill="${a}" stroke="${m}" stroke-width="1.1"/><path d="M0 -8 V8" stroke="${b}" stroke-width="1.2"/>`,
  (a, b, m) => `<path d="M0 -10 A10 10 0 1 0 9 6 A7 7 0 1 1 0 -10 Z" fill="${a}" stroke="${m}" stroke-width=".8"/><circle cx="4" cy="-2" r="1.5" fill="${b}"/>`,
  (a, b, m) => `<path d="M-10 0 Q0 -10 10 0 Q0 10 -10 0 Z" fill="none" stroke="${a}" stroke-width="1.8"/><circle r="4" fill="${b}" stroke="${m}" stroke-width=".8"/>`,
  (a, b, m) => `<path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="${a}" stroke-width="3" stroke-linecap="round"/><circle r="3" fill="${b}" stroke="${m}" stroke-width="1"/>`,
  (a, b, m) => `<path d="M-9 5 Q-16 -7 -5 -8 Q0 -14 5 -8 Q16 -7 9 5 Q0 12 -9 5 Z" fill="${a}" stroke="${m}" stroke-width="1"/><path d="M0 -8 V7" stroke="${b}" stroke-width="1.2"/>`,
  (a, b, m) => `<circle r="9" fill="none" stroke="${a}" stroke-width="2"/><circle r="4" fill="${b}"/><path d="M0 -13 V-8 M13 0 H8 M0 13 V8 M-13 0 H-8" stroke="${m}" stroke-width="1.5"/>`,
  (a, b, m) => `<path d="M-7 -8 Q0 -14 7 -8 L6 5 Q0 13 -6 5 Z" fill="${a}" stroke="${m}" stroke-width="1"/><path d="M-3 -2 Q0 -5 3 -2 L2 2 H-2 Z" fill="${b}"/>`,
  (a, b, m) => `<path d="M-10 -2 Q-10 -11 0 -8 Q10 -11 10 -2 Q8 8 0 10 Q-8 8 -10 -2 Z" fill="${a}" stroke="${m}" stroke-width="1"/><circle cx="-3" cy="-1" r="1.6" fill="${b}"/><circle cx="3" cy="-1" r="1.6" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 -11 L9 -3 L6 9 L-6 9 L-9 -3 Z" fill="none" stroke="${a}" stroke-width="1.7"/><path d="M0 -6 L5 0 L0 6 L-5 0 Z" fill="${b}"/>`,
  (a, b, m) => `<path d="M0 -10 C10 -2 8 5 0 10 C-8 5 -10 -2 0 -10 Z" fill="${a}" stroke="${m}" stroke-width="1"/><path d="M0 5 Q-2 -1 3 -5" fill="none" stroke="${b}" stroke-width="1.5"/>`,
  (a, b, m) => `<path d="M-10 8 L0 -10 L10 8 Z" fill="${a}" stroke="${m}" stroke-width="1"/><path d="M-5 4 H5 M0 -5 V4" stroke="${b}" stroke-width="1.3"/>`,
  (a, b, m) => `<path d="M-9 -7 Q0 -13 9 -7 L7 7 Q0 13 -7 7 Z" fill="none" stroke="${a}" stroke-width="1.6"/><path d="M-4 -1 L0 -5 L4 -1 L0 4 Z" fill="${b}"/>`,
  (a, b, m) => `<path d="M-10 0 Q-4 -10 2 0 T14 0" fill="none" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/><circle cx="-8" cy="-5" r="2" fill="${b}"/>`,
  (a, b, m) => `<path d="M-9 -8 H9 V8 H-9 Z" fill="${a}" stroke="${m}" stroke-width="1"/><circle cx="-4" cy="-3" r="1.4" fill="${b}"/><circle cx="4" cy="3" r="1.4" fill="${b}"/><circle r="1.4" fill="${b}"/>`
];

function acfHash(value) {
  const text = String(value || "");
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

function acfRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function acfPick(list, random) {
  return list[Math.floor(random() * list.length) % list.length];
}

function acfHslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let rgb;
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return "#" + rgb.map(v => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
}

function acfNormalizeTitle(title) {
  return String(title || "")
    .trim()
    .toLocaleLowerCase("ru")
    .replace(/ё/g, "е")
    .replace(/[«»„“”]/g, "")
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ");
}

const ACF_THEME_LOOKUP = new Map(
  Object.entries(ANIME_FRAME_THEMES).map(([title, theme]) => [acfNormalizeTitle(title), { ...theme, originalTitle: title }])
);

function acfMakePlaque(label, style, c1, c2, metal, random) {
  const shortLabel = label.length > 23 ? label.slice(0, 21).trim() + "…" : label;
  const text = esc(shortLabel);
  const font = acfPick(["Cinzel, Georgia, serif", "Georgia, serif", "Trebuchet MS, sans-serif", "Verdana, sans-serif", "serif"], random);
  const fontSize = shortLabel.length > 18 ? 7.1 : shortLabel.length > 13 ? 8.0 : 9.0;
  const commonText = `<text x="100" y="19" text-anchor="middle" fill="${metal}" font-family="${font}" font-size="${fontSize}" font-weight="900" letter-spacing=".45" textLength="120" lengthAdjust="spacingAndGlyphs">${text}</text>`;

  const plates = [
    `<path d="M34 5 H166 L158 27 H42 Z" fill="#080a13" stroke="${c1}" stroke-width="1.5"/><path d="M43 9 H157" stroke="${metal}" stroke-width=".65" opacity=".8"/>${commonText}`,
    `<path d="M24 15 L38 4 H162 L176 15 L162 27 H38 Z" fill="#0a0b14" stroke="${metal}" stroke-width="1.2"/><circle cx="34" cy="15" r="2.5" fill="${c2}"/><circle cx="166" cy="15" r="2.5" fill="${c2}"/>${commonText}`,
    `<path d="M42 4 H158 L169 15 L158 27 H42 L31 15 Z" fill="#090b16" stroke="${c2}" stroke-width="1.45"/><path d="M48 8 H152" stroke="${c1}" stroke-width="1"/>${commonText}`,
    `<path d="M31 7 Q100 -3 169 7 L161 27 Q100 22 39 27 Z" fill="#090a14" stroke="${c1}" stroke-width="1.5"/><path d="M42 10 Q100 3 158 10" fill="none" stroke="${metal}" stroke-width=".7"/>${commonText}`,
    `<path d="M27 8 H173 L160 14 L173 22 H27 L40 14 Z" fill="#0a0b14" stroke="${c2}" stroke-width="1.3"/><path d="M43 6 L35 14 L43 24 M157 6 L165 14 L157 24" fill="none" stroke="${metal}" stroke-width="1"/>${commonText}`,
    `<path d="M48 3 H152 L164 15 L152 27 H48 L36 15 Z" fill="#090a14" stroke="${metal}" stroke-width="1.2"/><path d="M55 8 H145 M55 23 H145" stroke="${c1}" stroke-width="1"/>${commonText}`,
    `<rect x="34" y="5" width="132" height="22" rx="3" fill="#090b14" stroke="${c1}" stroke-width="1.4"/><path d="M40 9 H160 M40 23 H160" stroke="${c2}" stroke-width=".8"/><circle cx="43" cy="16" r="2" fill="${metal}"/><circle cx="157" cy="16" r="2" fill="${metal}"/>${commonText}`,
    `<path d="M100 2 L110 8 H159 L169 17 L159 26 H41 L31 17 L41 8 H90 Z" fill="#080a13" stroke="${c1}" stroke-width="1.35"/><path d="M100 2 V7 M100 26 V29" stroke="${metal}" stroke-width="1.1"/>${commonText}`
  ];
  return plates[style % plates.length];
}

function acfCorner(x, y, angle, type, c1, c2, metal) {
  const art = ACF_CORNER_ART[type % ACF_CORNER_ART.length](c1, c2, metal);
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${art}</g>`;
}

function acfSideRail(x, side, type, c1, c2, metal, seed) {
  const flip = side === "right" ? -1 : 1;
  const marks = [];
  const ys = [66, 108, 150, 192, 234];

  ys.forEach((y, index) => {
    const offset = ((seed >>> (index * 3)) & 3) - 1.5;
    const yy = y + offset * 2;
    const color = index % 2 ? c2 : c1;
    if (type === 0) {
      marks.push(`<path d="M${x} ${yy - 8} l${flip * 6} 8 l${-flip * 6} 8" fill="none" stroke="${color}" stroke-width="1.4"/><circle cx="${x + flip * 1.5}" cy="${yy}" r="1.5" fill="${metal}"/>`);
    } else if (type === 1) {
      marks.push(`<path d="M${x} ${yy - 5} L${x + flip * 5} ${yy} L${x} ${yy + 5} L${x - flip * 5} ${yy} Z" fill="#090b14" stroke="${color}" stroke-width="1.2"/><circle cx="${x}" cy="${yy}" r="1.4" fill="${metal}"/>`);
    } else if (type === 2) {
      marks.push(`<path d="M${x - flip * 3} ${yy - 6} H${x + flip * 7} M${x - flip * 1} ${yy} H${x + flip * 5} M${x - flip * 3} ${yy + 6} H${x + flip * 7}" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`);
    } else if (type === 3) {
      marks.push(`<circle cx="${x}" cy="${yy}" r="3.2" fill="none" stroke="${color}" stroke-width="1.2"/><circle cx="${x}" cy="${yy}" r="1.1" fill="${metal}"/>`);
    } else if (type === 4) {
      marks.push(`<path d="M${x} ${yy - 8} Q${x + flip * 9} ${yy - 3} ${x} ${yy} Q${x - flip * 9} ${yy + 4} ${x} ${yy + 8}" fill="none" stroke="${color}" stroke-width="1.3"/><circle cx="${x}" cy="${yy - 8}" r="1.3" fill="${c2}"/>`);
    } else if (type === 5) {
      marks.push(`<rect x="${x - 3}" y="${yy - 7}" width="6" height="14" rx="1" fill="#0a0b14" stroke="${color}" stroke-width="1.1"/><path d="M${x - 1.5} ${yy - 3} H${x + 1.5} M${x - 1.5} ${yy + 3} H${x + 1.5}" stroke="${metal}" stroke-width=".9"/>`);
    } else if (type === 6) {
      marks.push(`<path d="M${x - flip * 2} ${yy + 5} Q${x + flip * 8} ${yy} ${x - flip * 2} ${yy - 5}" fill="none" stroke="${color}" stroke-width="1.6"/><circle cx="${x + flip * 2}" cy="${yy}" r="1.5" fill="${metal}"/>`);
    } else {
      marks.push(`<path d="M${x - flip * 4} ${yy - 4} L${x + flip * 4} ${yy + 4} M${x + flip * 4} ${yy - 4} L${x - flip * 4} ${yy + 4}" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/><circle cx="${x}" cy="${yy}" r="1.2" fill="${metal}"/>`);
    }
  });

  const railX = x + flip * 5;
  return `<g class="acf-rail"><path d="M${railX} 57 V243" fill="none" stroke="${c1}" stroke-width=".65" stroke-dasharray="${type % 2 ? "2 5" : "8 5"}" opacity=".65"/>${marks.join("")}</g>`;
}

function acfBuildSigil(type, c1, c2, metal, scale) {
  const art = ACF_SIGILS[type % ACF_SIGILS.length](c1, c2, metal);
  return `<g transform="translate(100 280) scale(${scale})"><circle r="13" fill="#080a13" stroke="${metal}" stroke-width="1.1"/><circle r="10.4" fill="none" stroke="${c1}" stroke-width=".8" stroke-dasharray="${type % 2 ? "2 2" : "8 2 1 2"}"/>${art}</g>`;
}

function acfBuildFrameArt(frame) {
  const { seed, id, c1, c2, c3, metal, label } = frame;
  const random = acfRandom(seed);
  const shapeIndex = (seed + id * 3) % ACF_SHAPES.length;
  const shape = ACF_SHAPES[shapeIndex];
  const plaqueType = (Math.floor(seed / 11) + id) % 8;
  const cornerTypes = [0, 1, 2, 3].map(i => (Math.floor(seed / (i + 2)) + id * (i + 1)) % ACF_CORNER_ART.length);
  const railLeft = (Math.floor(seed / 17) + id) % 8;
  const railRight = (Math.floor(seed / 29) + id * 3) % 8;
  const sigil = (Math.floor(seed / 37) + id * 5) % ACF_SIGILS.length;
  const dashA = 5 + (seed % 7);
  const dashB = 2 + (Math.floor(seed / 7) % 5);
  const borderWidth = (1.25 + (id % 5) * 0.13).toFixed(2);
  const plaque = acfMakePlaque(label, plaqueType, c1, c2, metal, random);
  const cornerArt = [
    acfCorner(13, 14, 0, cornerTypes[0], c1, c2, metal),
    acfCorner(187, 14, 90, cornerTypes[1], c2, c3, metal),
    acfCorner(13, 286, -90, cornerTypes[2], c3, c1, metal),
    acfCorner(187, 286, 180, cornerTypes[3], c2, c1, metal)
  ].join("");

  const railArt = acfSideRail(10, "left", railLeft, c1, c2, metal, seed) +
                  acfSideRail(190, "right", railRight, c2, c3, metal, seed >>> 3);

  const texture = [];
  for (let i = 0; i < 7; i++) {
    const x = 33 + ((seed >>> (i * 4)) % 134);
    const y = 39 + i * 34 + ((seed >>> (i + 8)) % 7);
    const r = 0.8 + ((seed >>> (i + 2)) % 4) * 0.35;
    texture.push(`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${i % 2 ? c2 : c3}" opacity=".6"/>`);
  }

  const engraving = `
    <g opacity=".74">
      <path d="M27 286 H72 M128 286 H173" stroke="${metal}" stroke-width=".65"/>
      <path d="M31 282 H60 M140 282 H169" stroke="${c1}" stroke-width=".7" stroke-dasharray="${dashA} ${dashB}"/>
      <text x="29" y="291" fill="${metal}" font-family="monospace" font-size="4.7" letter-spacing=".55">ARCHIVE / ${String(id).padStart(3, "0")}</text>
      <text x="171" y="291" text-anchor="end" fill="${c2}" font-family="monospace" font-size="4.7">${String(seed % 997).padStart(3, "0")}</text>
    </g>`;

  const highlights = `
    <path d="${shape.accent}" fill="none" stroke="${c3}" stroke-width=".9" stroke-linecap="round" class="acf-glint"/>
    <path d="${shape.inner}" fill="none" stroke="${metal}" stroke-width=".55" stroke-dasharray="${dashA} ${dashB}" opacity=".58"/>
    <path d="M25 42 V258 M175 42 V258" fill="none" stroke="${c2}" stroke-width=".45" opacity=".3"/>`;

  const backdrop = `<path d="${shape.outer} ${shape.inner}" fill="#080a13" fill-rule="evenodd" opacity=".79"/>`;
  const outlines = `
    <path d="${shape.outer}" fill="none" stroke="${c1}" stroke-width="${borderWidth}" stroke-linejoin="round"/>
    <path d="${shape.inner}" fill="none" stroke="${c2}" stroke-width="1.05" stroke-linejoin="round"/>
    <path d="${shape.inner}" fill="none" stroke="${metal}" stroke-width=".55" opacity=".8" transform="translate(0 2)"/>`;

  const smallMark = `<g transform="translate(${37 + (seed % 17)} ${42 + (seed % 11)})" opacity=".86"><path d="M0 -4 L1.5 -1.5 L4 0 L1.5 1.5 L0 4 L-1.5 1.5 L-4 0 L-1.5 -1.5 Z" fill="${c3}"/></g>`;

  return `${backdrop}${outlines}${highlights}${texture.join("")}${railArt}${cornerArt}${plaque}${smallMark}${acfBuildSigil(sigil, c1, c2, metal, (0.78 + (id % 4) * 0.08).toFixed(2))}${engraving}`;
}

function buildDynamicUniqueFrame(cleanTitle, knownTheme = null) {
  const title = String(cleanTitle || "").trim();
  if (!title) return null;

  const key = acfNormalizeTitle(title);
  const theme = knownTheme || ACF_THEME_LOOKUP.get(key) || null;
  const id = theme?.id || (1000 + (acfHash(key) % 8000));
  const seed = acfHash(`${key}::individual-frame::${id}`);
  const random = acfRandom(seed);
  const palette = theme ? [theme.c1, theme.c2] : ACF_PALETTES[seed % ACF_PALETTES.length];
  const c1 = palette[0];
  const c2 = palette[1];
  const c3 = acfHslToHex((seed % 360), 68 + (seed % 20), 48 + ((seed >>> 6) % 15));
  const metal = ACF_METALS[(seed >>> 5) % ACF_METALS.length];
  const label = theme?.label || title;

  const frame = {
    id,
    exactTitle: title,
    key,
    label,
    banner: label,
    c1,
    c2,
    c3,
    metal,
    seed,
    shape: (seed + id * 3) % ACF_SHAPES.length,
    plaque: (Math.floor(seed / 11) + id) % 8,
    railLeft: (Math.floor(seed / 17) + id) % 8,
    railRight: (Math.floor(seed / 29) + id * 3) % 8,
    sigil: (Math.floor(seed / 37) + id * 5) % ACF_SIGILS.length,
    render: (col1 = c1, col2 = c2, p = metal) => acfBuildFrameArt({ ...frame, c1: col1, c2: col2, metal: p })
  };

  return frame;
}

function getTitleCustomFrame(title) {
  if (title === null || title === undefined || String(title).trim() === "") return null;
  const cleanTitle = String(title).trim();
  const key = acfNormalizeTitle(cleanTitle);
  const theme = ACF_THEME_LOOKUP.get(key) || null;
  return buildDynamicUniqueFrame(cleanTitle, theme);
}
window.getTitleCustomFrame = getTitleCustomFrame;

function renderTitleCustomFrameHtml(title) {
  const frame = getTitleCustomFrame(title);
  if (!frame) return "";

  const innerSvg = frame.render();
  return `
    <span class="anime-custom-frame"
      data-anime-frame="${esc(frame.key)}"
      data-frame-id="${frame.id}"
      style="--fc1:${frame.c1};--fc2:${frame.c2};--fc3:${frame.c3};"
      aria-hidden="true">
      <svg class="acf-heavy-svg" viewBox="0 0 200 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        ${innerSvg}
      </svg>
    </span>
  `;
}
window.renderTitleCustomFrameHtml = renderTitleCustomFrameHtml;

/* Совместимость с прежним названием функции, если оно вызывается в других частях приложения. */
window.buildDynamicUniqueFrame = buildDynamicUniqueFrame;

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
