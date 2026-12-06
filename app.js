const BASE_API = "https://cbu.uz/uz/arkhiv-kursov-valyut/json/";

// Valyuta kodlari uchun bayroqlar xaritasi
const FLAGS = {
  UZS: "🇺🇿", USD: "🇺🇸", EUR: "🇪🇺", RUB: "🇷🇺", GBP: "🇬🇧",
  KZT: "🇰🇿", CNY: "🇨🇳", JPY: "🇯🇵", KRW: "🇰🇷", TRY: "🇹🇷",
  AED: "🇦🇪", CHF: "🇨🇭", CAD: "🇨🇦", AUD: "🇦🇺", KGS: "🇰🇬",
  TJS: "🇹🇯", TMT: "🇹🇲", AZN: "🇦🇿", BYN: "🇧🇾", UAH: "🇺🇦"
};
const WATCHLIST_CURRENCIES = ["USD", "EUR", "RUB", "KZT", "TRY"];
const BANKNOTES = [200000, 100000, 50000, 20000, 10000, 5000, 2000, 1000];
const TRANSLATIONS = {
  uz: {
    amount: "Miqdor",
    convertedAmount: "Konvertatsiya natijasi",
    banknotes: "Kupyuralar",
    commission: "Komissiya",
    copy: "📋 Nusxalash",
    share: "📤 Ulashish",
    watchlist: "Jonli valyuta ekvivalentlari",
    watchlistSelect: "{code} valyutasini natija valyutasi sifatida tanlash",
    appTitle: "UZS Pro — Jonli Valyuta Konverteri",
    historyTitle: "Oxirgi hisob-kitoblar",
    clear: "Tozalash",
    historyEmpty: "Hozircha hisob-kitob yoʻq",
    historySaveError: "Tarixni saqlab boʻlmadi",
    loading: "Kurslar yuklanmoqda...",
    official: "MB rasmiy kursi ({date})",
    cached: "Oxirgi mavjud kurs (kesh)",
    connectionError: "Internet ulanishini tekshiring!",
    chartTitle: "{ccy} / UZS — Oxirgi {days} kunlik dinamika",
    chartUnavailable: "Tanlangan davr uchun maʼlumot topilmadi",
    chartMin: "Eng past (Min)",
    chartMax: "Eng yuqori (Max)",
    chartUnit: "Oxirgi {days} kun",
    copied: "Nusxalandi",
    copyDenied: "Nusxalash uchun ruxsat berilmadi",
    shareDone: "Natija ulashildi",
    shareFallback: "Ulashish qoʻllanmaydi — matn nusxalandi",
    shareFailed: "Ulashish yoki nusxalash amalga oshmadi",
    currencyUnavailable: "{code} kursi hozircha mavjud emas",
    enterValidAmount: "Avval toʻgʻri summani kiriting",
    banknoteTitle: "Kupyuralar taqsimoti",
    banknoteTotal: "Jami: {amount} UZS",
    banknoteRemainder: "Kupyuraga toʻgʻri kelmagan qoldiq",
    selectCurrency: "Valyutani tanlang",
    searchCurrency: "Valyuta kodi yoki nomini yozing (masalan: EUR, Yevro)...",
    close: "Yopish",
    themeDark: "Tungi rejim",
    themeLight: "Kunduzgi rejim",
    dateTitle: "Arxiv kurs sanasi",
    rateDateLoading: "Kurslar yuklanmoqda...",
    rateUnavailable: "Kurs maʼlumoti mavjud emas",
    shortcutSwap: "⌨️ Alt + S: Almashtirish",
    shortcutCopy: "Alt + C: Nusxalash",
    language: "Til",
    chartPeriod: "Grafik davri"
  },
  ru: {
    amount: "Сумма",
    convertedAmount: "Результат конвертации",
    banknotes: "Купюры",
    commission: "Комиссия",
    copy: "📋 Копировать",
    share: "📤 Поделиться",
    watchlist: "Эквиваленты валют в реальном времени",
    watchlistSelect: "Выбрать {code} как целевую валюту",
    appTitle: "UZS Pro — Конвертер валют",
    historyTitle: "Последние расчёты",
    clear: "Очистить",
    historyEmpty: "Расчётов пока нет",
    historySaveError: "Не удалось сохранить историю",
    loading: "Загрузка курсов...",
    official: "Официальный курс ЦБ ({date})",
    cached: "Последний доступный курс (кэш)",
    connectionError: "Проверьте подключение к интернету!",
    chartTitle: "{ccy} / UZS — динамика за последние {days} дн.",
    chartUnavailable: "За выбранный период данные не найдены",
    chartMin: "Минимум",
    chartMax: "Максимум",
    chartUnit: "Последние {days} дней",
    copied: "Скопировано",
    copyDenied: "Нет разрешения на копирование",
    shareDone: "Результат отправлен",
    shareFallback: "Поделиться нельзя — текст скопирован",
    shareFailed: "Не удалось поделиться или скопировать",
    currencyUnavailable: "Курс {code} пока недоступен",
    enterValidAmount: "Сначала введите корректную сумму",
    banknoteTitle: "Распределение по купюрам",
    banknoteTotal: "Итого: {amount} UZS",
    banknoteRemainder: "Остаток без подходящей купюры",
    selectCurrency: "Выберите валюту",
    searchCurrency: "Введите код или название валюты (например: EUR, Евро)...",
    close: "Закрыть",
    themeDark: "Тёмная тема",
    themeLight: "Светлая тема",
    dateTitle: "Дата архивного курса",
    rateDateLoading: "Загрузка курсов...",
    rateUnavailable: "Курс недоступен",
    shortcutSwap: "⌨️ Alt + S: Обменять",
    shortcutCopy: "Alt + C: Копировать",
    language: "Язык",
    chartPeriod: "Период графика"
  }
};

let currencies = [];
let ratesMap = {};
let fromCcy = localStorage.getItem("fromCcy") || "USD";
let toCcy = localStorage.getItem("toCcy") || "UZS";
let spreadRate = 0;
let language = localStorage.getItem("language") === "ru" ? "ru" : "uz";
let activeSide = "from";
let chartInstance = null;
let chartDays = 7;
let chartRequestId = 0;
let chartValues = [];
let currentRatesDate = "";
let ratesStatus = "loading";
let historyTimer = null;
const historyItems = readHistory();

// DOM elementlar
const amountFromEl = document.getElementById("amount-from");
const amountToEl = document.getElementById("amount-to");
const datePicker = document.getElementById("date-picker");
const rateDateEl = document.getElementById("rate-date");
const unitRateEl = document.getElementById("unit-rate");
const rateDiffEl = document.getElementById("rate-diff");
const modal = document.getElementById("currency-modal");
const searchInput = document.getElementById("currency-search");
const currencyListEl = document.getElementById("currency-list");
const watchlistEl = document.getElementById("watchlist");
const historyListEl = document.getElementById("history-list");
const chartStatsEl = document.getElementById("chart-stats");
const banknoteModal = document.getElementById("banknote-modal");
const banknoteBtn = document.getElementById("banknote-btn");

// Bugungi sanani datePicker ga o'rnatish
const today = new Date();
const todayStr = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");
datePicker.max = todayStr;
datePicker.value = todayStr;

// 1. Markaziy bank API dan kurslarni olish
async function fetchRates(date = "") {
  const url = date && date !== todayStr ? `${BASE_API}all/${date}/` : BASE_API;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API xatosi");
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Bu sana uchun kurs topilmadi");
    }
    localStorage.setItem("cachedRates", JSON.stringify(data));
    processRates(data);
  } catch (err) {
    const cached = localStorage.getItem("cachedRates");
    if (cached) {
      processRates(JSON.parse(cached));
      ratesStatus = "cached";
    } else {
      ratesStatus = "error";
    }
    renderRateDate();
    console.warn(err);
  }
}

function processRates(data) {
  if (!Array.isArray(data) || data.length === 0) return;
  currentRatesDate = data[0].Date;
  ratesStatus = "official";

  ratesMap = {
    UZS: {
      code: "UZS",
      nameUz: "Oʻzbekiston soʻmi",
      nameRu: "Узбекский сум",
      name: "",
      rate: 1,
      diff: 0
    }
  };

  currencies = [ratesMap.UZS];

  data.forEach((item) => {
    const unitRate = parseFloat(item.Rate) / (parseFloat(item.Nominal) || 1);
    const obj = {
      code: item.Ccy,
      nameUz: item.CcyNm_UZ,
      nameRu: item.CcyNm_RU || item.CcyNm_UZ,
      name: "",
      rate: unitRate,
      diff: parseFloat(item.Diff) || 0
    };
    ratesMap[item.Ccy] = obj;
    currencies.push(obj);
  });

  updateCurrencyNames();
  if (!ratesMap[fromCcy]) fromCcy = "USD";
  if (!ratesMap[toCcy]) toCcy = "UZS";

  renderRateDate();
  updateSelectorsUI();
  calculate("from");
  load7DayChart();
  renderHistory();
}

// 2. Ikki tomonlama hisoblash
function calculate(direction = "from") {
  const fromObj = ratesMap[fromCcy];
  const toObj = ratesMap[toCcy];
  if (!fromObj || !toObj) return;

  const crossRate = fromObj.rate / toObj.rate;
  const effectiveRate = crossRate * (1 - spreadRate);
  const sourceEl = direction === "from" ? amountFromEl : amountToEl;
  const targetEl = direction === "from" ? amountToEl : amountFromEl;

  const val = evaluateAmount(sourceEl.value);
  targetEl.value = !Number.isFinite(val) || val < 0
    ? ""
    : (direction === "from" ? val * effectiveRate : val / effectiveRate).toFixed(2);

  unitRateEl.textContent = `1 ${fromCcy} = ${formatRate(crossRate)} ${toCcy}`;
  banknoteBtn.classList.toggle("hidden", toCcy !== "UZS");
  renderWatchlist();

  // Kunlik o'zgarish (Diff)
  const targetDiff = fromCcy !== "UZS" ? fromObj.diff : -toObj.diff;
  if (targetDiff > 0) {
    rateDiffEl.textContent = `▲ +${targetDiff}`;
    rateDiffEl.className = "diff-badge diff-up";
  } else if (targetDiff < 0) {
    rateDiffEl.textContent = `▼ ${targetDiff}`;
    rateDiffEl.className = "diff-badge diff-down";
  } else {
    rateDiffEl.textContent = "0.00";
    rateDiffEl.className = "diff-badge";
  }
}

function updateCurrencyNames() {
  currencies.forEach((currency) => {
    currency.name = language === "ru" ? currency.nameRu : currency.nameUz;
  });
}

function renderRateDate() {
  if (ratesStatus === "official") {
    rateDateEl.textContent = t("official", { date: currentRatesDate });
  } else if (ratesStatus === "cached") {
    rateDateEl.textContent = t("cached");
  } else if (ratesStatus === "error") {
    rateDateEl.textContent = t("connectionError");
  } else {
    rateDateEl.textContent = t("loading");
  }
}

function updateSelectorsUI() {
  document.getElementById("flag-from").textContent = FLAGS[fromCcy] || "🏳️";
  document.getElementById("code-from").textContent = fromCcy;
  document.getElementById("name-from").textContent = ratesMap[fromCcy]?.name || "";

  document.getElementById("flag-to").textContent = FLAGS[toCcy] || "🏳️";
  document.getElementById("code-to").textContent = toCcy;
  document.getElementById("name-to").textContent = ratesMap[toCcy]?.name || "";

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.ccy === fromCcy);
  });

  localStorage.setItem("fromCcy", fromCcy);
  localStorage.setItem("toCcy", toCcy);
  updateAmountPills();
}

function updateAmountPills() {
  const increments = fromCcy === "UZS" ? [100000, 500000, 1000000] : [100, 500, 1000];
  const labels = fromCcy === "UZS" ? ["+100k", "+500k", "+1M"] : ["+100", "+500", "+1,000"];
  document.querySelectorAll(".amount-pill").forEach((button, index) => {
    button.dataset.amount = String(increments[index]);
    button.textContent = labels[index];
  });
}

function renderWatchlist() {
  const amount = evaluateAmount(amountFromEl.value);
  watchlistEl.replaceChildren();

  WATCHLIST_CURRENCIES.forEach((code) => {
    const currency = ratesMap[code];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "watchlist-item";
    button.setAttribute("aria-label", t("watchlistSelect", { code }));

    const value = currency && Number.isFinite(amount) && amount >= 0 && ratesMap[fromCcy]
      ? formatNum(amount * (ratesMap[fromCcy].rate / currency.rate) * (1 - spreadRate))
      : "—";

    button.innerHTML = `<span class="watchlist-currency">${FLAGS[code] || "🏳️"} ${code}</span><span class="watchlist-value">${value} ${code}</span>`;
    button.addEventListener("click", () => {
      if (!ratesMap[code]) {
        showToast(t("currencyUnavailable", { code }));
        return;
      }
      toCcy = code;
      updateSelectorsUI();
      calculateAndRecord("from");
    });
    watchlistEl.appendChild(button);
  });
}

// 3. Tarixiy kurs grafigi (Chart.js)
async function load7DayChart() {
  const requestId = ++chartRequestId;
  const targetCcy = fromCcy !== "UZS" ? fromCcy : toCcy;
  document.getElementById("chart-title").textContent = t("chartTitle", {
    ccy: targetCcy,
    days: chartDays
  });
  document.querySelectorAll(".period-option").forEach((button) => {
    const selected = Number(button.dataset.days) === chartDays;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  if (targetCcy === "UZS") {
    chartValues = [];
    renderChartStats();
    renderChart([], [], targetCcy);
    return;
  }

  const dates = [];
  for (let i = chartDays - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push([
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-"));
  }

  const responses = [];
  let failedRequests = 0;
  for (let i = 0; i < dates.length; i += 5) {
    const batch = await Promise.all(dates.slice(i, i + 5).map(async (date) => {
      try {
        const response = await fetch(`${BASE_API}${targetCcy}/${date}/`);
        if (!response.ok) {
          failedRequests += 1;
          return null;
        }
        return await response.json();
      } catch (error) {
        failedRequests += 1;
        return null;
      }
    }));
    responses.push(...batch);
  }

  if (requestId !== chartRequestId) return;
  if (failedRequests > 0) {
    console.warn(`${failedRequests} ta tarixiy kurs soʻrovi muvaffaqiyatsiz tugadi`);
  }

  const points = responses.flatMap((response, index) => {
    const item = Array.isArray(response) ? response[0] : null;
    if (!item) return [];
    const rate = Number.parseFloat(item.Rate) / (Number.parseFloat(item.Nominal) || 1);
    return Number.isFinite(rate) ? [{ date: dates[index], rate }] : [];
  });
  const labels = points.map(({ date }) => date.slice(5));
  const values = points.map(({ rate }) => rate);

  chartValues = values;
  renderChartStats();
  renderChart(labels, values, targetCcy);
}

function renderChart(labels, values, label) {
  if (typeof Chart === "undefined") return;
  const ctx = document.getElementById("rateChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: `${label} (UZS)`,
        data: values,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.12)",
        borderWidth: 2.5,
        fill: true,
        tension: 0.35,
        pointRadius: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { ticks: { font: { size: 11 } } }
      }
    }
  });
}

// 4. Qidiruvli modal ro'yxati
function openModal(side) {
  activeSide = side;
  searchInput.value = "";
  renderCurrencyList("");
  modal.classList.remove("hidden");
  searchInput.focus();
}

function renderCurrencyList(query) {
  const q = query.toLowerCase();
  currencyListEl.innerHTML = "";

  currencies
    .filter((c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
    .forEach((c) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${FLAGS[c.code] || "🏳️"} <b>${c.code}</b> — ${c.name}</span>
        <small>${formatNum(c.rate)} UZS</small>
      `;
      li.onclick = () => {
        if (activeSide === "from") fromCcy = c.code;
        else toCcy = c.code;
        modal.classList.add("hidden");
        updateSelectorsUI();
        calculateAndRecord("from");
        load7DayChart();
      };
      currencyListEl.appendChild(li);
    });
}

function evaluateAmount(input) {
  const expression = String(input).replace(/,/g, ".").replace(/\s/g, "");
  if (!expression || expression.length > 128) return Number.NaN;

  const tokens = [];
  let remaining = expression;
  while (remaining.length) {
    const number = remaining.match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
    if (number) {
      tokens.push(Number(number[0]));
      remaining = remaining.slice(number[0].length);
    } else if (/^[()+\-*/]/.test(remaining)) {
      tokens.push(remaining[0]);
      remaining = remaining.slice(1);
    } else {
      return Number.NaN;
    }
    if (tokens.length > 128) return Number.NaN;
  }

  let position = 0;
  function parsePrimary() {
    const token = tokens[position];
    if (typeof token === "number") {
      position += 1;
      return token;
    }
    if (token === "(") {
      position += 1;
      const value = parseExpression();
      if (tokens[position] !== ")") throw new Error("Unclosed group");
      position += 1;
      return value;
    }
    throw new Error("Expected a number");
  }

  function parseUnary() {
    if (tokens[position] === "+") {
      position += 1;
      return parseUnary();
    }
    if (tokens[position] === "-") {
      position += 1;
      return -parseUnary();
    }
    return parsePrimary();
  }

  function parseTerm() {
    let value = parseUnary();
    while (tokens[position] === "*" || tokens[position] === "/") {
      const operator = tokens[position++];
      const right = parseUnary();
      value = operator === "*" ? value * right : value / right;
    }
    return value;
  }

  function parseExpression() {
    let value = parseTerm();
    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position++];
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }

  try {
    const result = parseExpression();
    return position === tokens.length && Number.isFinite(result) ? result : Number.NaN;
  } catch (error) {
    return Number.NaN;
  }
}

function readHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem("conversionHistory") || "[]");
    if (!Array.isArray(saved)) throw new Error("Invalid conversion history");
    return saved.filter((item) =>
      Number.isFinite(item.amount) &&
      Number.isFinite(item.result) &&
      typeof item.from === "string" &&
      typeof item.to === "string"
    ).slice(0, 6);
  } catch (error) {
    console.warn("Hisob-kitoblar tarixini o‘qib bo‘lmadi:", error);
    return [];
  }
}

function renderHistory() {
  historyListEl.replaceChildren();
  if (historyItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "history-empty";
    empty.textContent = t("historyEmpty");
    historyListEl.appendChild(empty);
    return;
  }

  historyItems.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-item";
    button.textContent = `${formatNum(item.amount)} ${item.from} → ${formatNum(item.result)} ${item.to}`;
    button.addEventListener("click", () => {
      fromCcy = item.from;
      toCcy = item.to;
      amountFromEl.value = String(item.amount);
      updateSelectorsUI();
      calculate("from");
      load7DayChart();
    });
    historyListEl.appendChild(button);
  });
}

function scheduleHistorySave() {
  clearTimeout(historyTimer);
  historyTimer = setTimeout(() => {
    const amount = evaluateAmount(amountFromEl.value);
    const result = evaluateAmount(amountToEl.value);
    if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(result) || !ratesMap[fromCcy] || !ratesMap[toCcy]) return;

    const latest = historyItems[0];
    if (latest && latest.amount === amount && latest.result === result && latest.from === fromCcy && latest.to === toCcy) return;

    historyItems.unshift({ amount, from: fromCcy, result, to: toCcy, timestamp: Date.now() });
    historyItems.splice(6);
    try {
      localStorage.setItem("conversionHistory", JSON.stringify(historyItems));
      renderHistory();
    } catch (error) {
      console.error("Hisob-kitoblar tarixini saqlab bo‘lmadi:", error);
      showToast(t("historySaveError"));
    }
  }, 1500);
}

function calculateAndRecord(direction = "from") {
  calculate(direction);
  scheduleHistorySave();
}

function t(key, values = {}) {
  let value = TRANSLATIONS[language][key] || TRANSLATIONS.uz[key] || key;
  Object.entries(values).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, replacement);
  });
  return value;
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.title = t("appTitle");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  document.getElementById("currency-modal").querySelector("h3").textContent = t("selectCurrency");
  searchInput.placeholder = t("searchCurrency");
  document.getElementById("close-modal").setAttribute("aria-label", t("close"));
  document.getElementById("close-banknote-modal").setAttribute("aria-label", t("close"));
  document.getElementById("clear-history").title = t("clear");
  datePicker.title = t("dateTitle");
  document.querySelector(".language-toggle").setAttribute("aria-label", t("language"));
  document.querySelector(".chart-periods").setAttribute("aria-label", t("chartPeriod"));
  document.querySelector(".spread-control").setAttribute("aria-label", t("commission"));
  document.getElementById("swap-btn").title = language === "ru" ? "Обменять валюты (Alt+S)" : "Almashtirish (Alt+S)";
  document.getElementById("copy-btn").title = t("copy").replace(/^📋\s*/, "");
  document.getElementById("share-btn").title = t("share").replace(/^📤\s*/, "");
  document.getElementById("amount-pills").setAttribute("aria-label", language === "ru" ? "Быстро добавить сумму" : "Tezkor summa qoʻshish");
  themeBtn.title = document.body.classList.contains("dark") ? t("themeLight") : t("themeDark");
  themeBtn.setAttribute("aria-label", themeBtn.title);
  renderRateDate();
  renderHistory();
  renderChartTitle();
  renderChartStats();
  if (!modal.classList.contains("hidden")) renderCurrencyList(searchInput.value);
}

function renderChartTitle() {
  const targetCcy = fromCcy !== "UZS" ? fromCcy : toCcy;
  document.getElementById("chart-title").textContent = t("chartTitle", {
    ccy: targetCcy,
    days: chartDays
  });
}

function renderChartStats() {
  if (!chartValues.length) {
    chartStatsEl.textContent = t("chartUnavailable");
    return;
  }
  chartStatsEl.textContent = `${t("chartMin")}: ${formatNum(Math.min(...chartValues))} UZS · ${t("chartMax")}: ${formatNum(Math.max(...chartValues))} UZS`;
}

function renderBanknotes() {
  const total = evaluateAmount(amountToEl.value);
  const list = document.getElementById("banknote-list");
  list.replaceChildren();
  if (!Number.isFinite(total) || total < 0) {
    document.getElementById("banknote-total").textContent = t("rateUnavailable");
    document.getElementById("banknote-remainder").textContent = "";
    return;
  }

  document.getElementById("banknote-total").textContent = t("banknoteTotal", { amount: formatNum(total) });
  let remaining = Math.floor(total);
  BANKNOTES.forEach((denomination) => {
    const count = Math.floor(remaining / denomination);
    remaining %= denomination;
    const item = document.createElement("li");
    const note = document.createElement("span");
    const quantity = document.createElement("span");
    note.textContent = `${formatNum(denomination)} UZS`;
    quantity.className = "banknote-count";
    quantity.textContent = `× ${count}`;
    item.append(note, quantity);
    list.appendChild(item);
  });
  const remainder = total - Math.floor(total) + remaining;
  document.getElementById("banknote-remainder").textContent = `${t("banknoteRemainder")}: ${formatNum(remainder)} UZS`;
}

function formatNum(n) {
  return new Intl.NumberFormat(language === "ru" ? "ru-RU" : "uz-UZ", { maximumFractionDigits: 2 }).format(n);
}

function formatRate(rate) {
  return new Intl.NumberFormat(language === "ru" ? "ru-RU" : "uz-UZ", { maximumFractionDigits: 6 }).format(rate);
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

// Hodisalar (Events)
amountFromEl.addEventListener("input", () => {
  amountFromEl.value = amountFromEl.value.replace(/,/g, ".");
  calculateAndRecord("from");
});
amountToEl.addEventListener("input", () => {
  amountToEl.value = amountToEl.value.replace(/,/g, ".");
  calculateAndRecord("to");
});

document.querySelectorAll(".amount-pill").forEach((button) => {
  button.addEventListener("click", () => {
    const currentAmount = evaluateAmount(amountFromEl.value);
    const increment = Number.parseFloat(button.dataset.amount);
    amountFromEl.value = String((Number.isFinite(currentAmount) ? currentAmount : 0) + increment);
    calculateAndRecord("from");
  });
});

document.querySelectorAll(".spread-option").forEach((button) => {
  button.addEventListener("click", () => {
    spreadRate = Number.parseFloat(button.dataset.spread);
    document.querySelectorAll(".spread-option").forEach((option) => {
      const selected = option === button;
      option.classList.toggle("active", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    calculateAndRecord("from");
  });
});

document.getElementById("btn-from").addEventListener("click", () => openModal("from"));
document.getElementById("btn-to").addEventListener("click", () => openModal("to"));
document.getElementById("close-modal").addEventListener("click", () => modal.classList.add("hidden"));
document.getElementById("close-banknote-modal").addEventListener("click", () => banknoteModal.classList.add("hidden"));
searchInput.addEventListener("input", (e) => renderCurrencyList(e.target.value));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});
banknoteModal.addEventListener("click", (e) => {
  if (e.target === banknoteModal) banknoteModal.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    modal.classList.add("hidden");
  }
  if (e.key === "Escape" && !banknoteModal.classList.contains("hidden")) {
    banknoteModal.classList.add("hidden");
  }
});

document.getElementById("swap-btn").addEventListener("click", () => {
  [fromCcy, toCcy] = [toCcy, fromCcy];
  updateSelectorsUI();
  calculateAndRecord("from");
  load7DayChart();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    fromCcy = chip.dataset.ccy;
    if (toCcy === fromCcy) toCcy = "UZS";
    updateSelectorsUI();
    calculateAndRecord("from");
    load7DayChart();
  });
});

datePicker.addEventListener("change", (e) => fetchRates(e.target.value));

document.querySelectorAll(".period-option").forEach((button) => {
  button.addEventListener("click", () => {
    chartDays = Number(button.dataset.days);
    load7DayChart();
  });
});

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    localStorage.setItem("language", language);
    updateCurrencyNames();
    applyTranslations();
    updateSelectorsUI();
    calculate("from");
  });
});

document.getElementById("clear-history").addEventListener("click", () => {
  clearTimeout(historyTimer);
  historyItems.length = 0;
  localStorage.setItem("conversionHistory", "[]");
  renderHistory();
});

banknoteBtn.addEventListener("click", () => {
  if (toCcy !== "UZS") return;
  renderBanknotes();
  banknoteModal.classList.remove("hidden");
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  const text = `${amountToEl.value} ${toCcy}`;
  try {
    await copyText(text);
    showToast(`${t("copied")}: ${text}`);
  } catch (error) {
    showToast(t("copyDenied"));
  }
});

document.getElementById("share-btn").addEventListener("click", async () => {
  const fromObj = ratesMap[fromCcy];
  const toObj = ratesMap[toCcy];
  const rate = fromObj && toObj ? formatRate(fromObj.rate / toObj.rate) : "—";
  const amountFrom = evaluateAmount(amountFromEl.value);
  const amountTo = evaluateAmount(amountToEl.value);
  if (!Number.isFinite(amountFrom) || !Number.isFinite(amountTo)) {
    showToast(t("enterValidAmount"));
    return;
  }
  const text = `💱 UZS Pro Konverter: ${formatNum(amountFrom)} ${fromCcy} = ${formatNum(amountTo)} ${toCcy} (Kurs: 1 ${fromCcy} = ${rate} ${toCcy})`;

  if (navigator.share) {
    try {
      await navigator.share({ text });
      showToast(t("shareDone"));
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await copyText(text);
    showToast(t("shareFallback"));
  } catch (error) {
    showToast(t("shareFailed"));
  }
});

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Clipboard copy failed");
}

// Dark Mode
const themeBtn = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeBtn.title = isDark ? t("themeLight") : t("themeDark");
  themeBtn.setAttribute("aria-label", themeBtn.title);
});

// Klaviatura yorliqlari (Alt+S, Alt+C)
document.addEventListener("keydown", (e) => {
  if (e.altKey && e.key.toLowerCase() === "s") {
    e.preventDefault();
    document.getElementById("swap-btn").click();
  }
  if (e.altKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    document.getElementById("copy-btn").click();
  }
});

// PWA Service Worker ro'yxatdan o'tkazish
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

applyTranslations();
fetchRates();