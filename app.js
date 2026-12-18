/**
 * YumTime JS Demo
 * A lightweight, self-contained implementation of YumTime for the demo page.
 * Mirrors the core logic of the yumtime package.
 */
(function () {
  'use strict';

  // --------------------------------------------------
  // YumTime core (browser-friendly port)
  // --------------------------------------------------
  const MONTH_NAMES = {
    amharic: ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታህሳስ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜ'],
    english: ['Meskerem', 'Tikimt', 'Hidar', 'Tahsas', 'Tir', 'Yekatit', 'Megabit', 'Miazia', 'Ginbot', 'Sene', 'Hamle', 'Nehase', 'Pagume'],
    tigrinya: ['መስከረም', 'ጥቕምቲ', 'ሕዳር', 'ታሕሳስ', 'ጥሪ', 'ለካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰነ', 'ሓምለ', 'ነሓሰ', 'ጳጉሜ'],
    oromo: ['Fulbaana', 'Onkololeessa', 'Sadaasa', 'Muddee', 'Amajjii', 'Guraandhala', 'Bitooteessa', 'Elba', 'Caamsa', 'Waxabajjii', 'Adooleessa', 'Hagayya', 'Qaammee']
  };

  const LANG_LABELS = {
    amharic: 'Amharic',
    english: 'English',
    tigrinya: 'Tigrinya',
    oromo: 'Afaan Oromo'
  };

  const ETHIOPIAN_EPOCH_OFFSET = 1724221;

  function isGregorianLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }

  function daysInGregorianMonth(year, month) {
    switch (month) {
      case 1: case 3: case 5: case 7: case 8: case 10: case 12: return 31;
      case 4: case 6: case 9: case 11: return 30;
      case 2: return isGregorianLeapYear(year) ? 29 : 28;
      default: return -1;
    }
  }

  function gregorianToJdn(year, month, day) {
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  }

  function jdnToGregorian(jdn) {
    const a = jdn + 32044;
    const b = Math.floor((4 * a + 3) / 146097);
    const c = a - Math.floor((146097 * b) / 4);
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 3 - 12 * Math.floor(m / 10);
    const year = 100 * b + d - 4800 + Math.floor(m / 10);
    return { year, month, day };
  }

  function isEthiopianLeapYear(year) {
    return year % 4 === 3;
  }

  function daysInEthiopianMonth(year, month) {
    if (month < 1 || month > 13) return -1;
    if (month <= 12) return 30;
    return isEthiopianLeapYear(year) ? 6 : 5;
  }

  function assertInteger(value, name) {
    if (!Number.isInteger(value)) {
      throw new TypeError(name + ' must be an integer');
    }
  }

  function validateGregorianDate(year, month, day) {
    assertInteger(year, 'year');
    assertInteger(month, 'month');
    assertInteger(day, 'day');
    if (month < 1 || month > 12) {
      throw new RangeError('Invalid Gregorian month: ' + month);
    }
    const maxDay = daysInGregorianMonth(year, month);
    if (day < 1 || day > maxDay) {
      throw new RangeError('Invalid Gregorian day: ' + day + ' for ' + year + '-' + month);
    }
  }

  function validateEthiopianDate(year, month, day) {
    assertInteger(year, 'year');
    assertInteger(month, 'month');
    assertInteger(day, 'day');
    if (year < 1) {
      throw new RangeError('Invalid Ethiopian year: ' + year);
    }
    if (month < 1 || month > 13) {
      throw new RangeError('Invalid Ethiopian month: ' + month);
    }
    const maxDay = daysInEthiopianMonth(year, month);
    if (day < 1 || day > maxDay) {
      throw new RangeError('Invalid Ethiopian day: ' + day + ' for ' + year + '-' + month);
    }
  }

  function jdnToEthiopian(jdn) {
    const n = jdn - ETHIOPIAN_EPOCH_OFFSET;
    let year = Math.floor((4 * n + 1463) / 1461);
    let yearStart = 365 * (year - 1) + Math.floor(year / 4);
    let rem = n - yearStart;

    if (rem < 0) {
      year -= 1;
      yearStart = 365 * (year - 1) + Math.floor(year / 4);
      rem = n - yearStart;
    }

    const yearLength = isEthiopianLeapYear(year) ? 366 : 365;
    if (rem >= yearLength) {
      rem -= yearLength;
      year += 1;
    }

    const month = Math.floor(rem / 30) + 1;
    const day = (rem % 30) + 1;
    return { year, month, day };
  }

  function toEthiopian(year, month, day) {
    validateGregorianDate(year, month, day);
    return jdnToEthiopian(gregorianToJdn(year, month, day));
  }

  function toGregorian(year, month, day) {
    validateEthiopianDate(year, month, day);
    const jdn = ETHIOPIAN_EPOCH_OFFSET - 1 + 365 * (year - 1) + Math.floor(year / 4) + 30 * (month - 1) + day;
    return jdnToGregorian(jdn);
  }

  function toEthiopianTime(hour, minute) {
    assertInteger(hour, 'hour');
    assertInteger(minute, 'minute');
    if (hour < 0 || hour > 23) {
      throw new RangeError('Invalid hour: ' + hour);
    }
    if (minute < 0 || minute > 59) {
      throw new RangeError('Invalid minute: ' + minute);
    }
    const period = hour >= 6 && hour < 18 ? 'day' : 'night';
    let ethHour = ((hour - 6) % 12 + 12) % 12;
    if (ethHour === 0) ethHour = 12;
    return { hour: ethHour, minute, period };
  }

  function toGregorianTime(hour, minute, period) {
    assertInteger(hour, 'hour');
    assertInteger(minute, 'minute');
    if (hour < 1 || hour > 12) {
      throw new RangeError('Invalid Ethiopian hour: ' + hour);
    }
    if (minute < 0 || minute > 59) {
      throw new RangeError('Invalid minute: ' + minute);
    }
    if (period !== 'day' && period !== 'night') {
      throw new RangeError('Invalid period: ' + String(period) + ". Expected 'day' or 'night'");
    }
    const baseHour = hour % 12;
    let gregorianHour = period === 'day' ? baseHour + 6 : baseHour + 18;
    if (gregorianHour >= 24) gregorianHour -= 24;
    return { hour: gregorianHour, minute };
  }

  function getMonthName(month, lang) {
    const names = MONTH_NAMES[lang] || MONTH_NAMES.amharic;
    return names[month - 1] || '';
  }

  function formatEthiopian(date, lang) {
    return getMonthName(date.month, lang) + ' ' + date.day + ', ' + date.year;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatGregorianTime(h, m) {
    return pad2(h) + ':' + pad2(m);
  }

  function formatEthiopianTime(t) {
    return t.hour + ':' + pad2(t.minute) + ' ' + (t.period === 'day' ? 'Day' : 'Night');
  }

  function formatGregorianLong(g) {
    const d = new Date(g.year, g.month - 1, g.day);
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  // --------------------------------------------------
  // State
  // --------------------------------------------------
  let currentLang = 'amharic';

  // --------------------------------------------------
  // DOM helpers
  // --------------------------------------------------
  function $(id) { return document.getElementById(id); }

  function setResult(resultEl, valueEl, metaEl, value, meta, isError) {
    valueEl.textContent = value;
    metaEl.textContent = meta || '';
    resultEl.classList.toggle('error', !!isError);
    resultEl.classList.toggle('success', !isError && value !== '—');
  }
  // --------------------------------------------------
  // Live Today card
  // --------------------------------------------------
  function updateTodayCard() {
    const now = new Date();
    const eth = toEthiopian(now.getFullYear(), now.getMonth() + 1, now.getDate());
    const ethTime = toEthiopianTime(now.getHours(), now.getMinutes());

    $('todayMonth').textContent = getMonthName(eth.month, currentLang);
    $('todayDay').textContent = String(eth.day);
    $('todayYear').textContent = String(eth.year);
    $('todayLangPill').textContent = LANG_LABELS[currentLang];

    $('todayGregorian').textContent = now.toLocaleDateString('en-US', {
      weekday: 'short', year: 'numeric', month: 'long', day: 'numeric'
    });

    $('todayEthTime').textContent = formatEthiopianTime(ethTime);

    $('liveClock').textContent =
      pad2(now.getHours()) + ':' + pad2(now.getMinutes()) + ':' + pad2(now.getSeconds());
  }

  // --------------------------------------------------
  // Populate Ethiopian month select
  // --------------------------------------------------
  function populateEthMonthSelect() {
    const select = $('ethMonth');
    const previous = parseInt(select.value, 10) || 1;
    select.innerHTML = '';
    for (let m = 1; m <= 13; m++) {
      const opt = document.createElement('option');
      opt.value = String(m);
      opt.textContent = m + ' — ' + getMonthName(m, currentLang);
      select.appendChild(opt);
    }
    select.value = String(Math.min(Math.max(previous, 1), 13));
  }

  // --------------------------------------------------
  // Converters
  // --------------------------------------------------
  function convertGregorianToEthiopian() {
    const input = $('gregInput').value;
    const resultEl = $('gregResult');
    const valueEl = $('gregResultValue');
    const metaEl = $('gregResultMeta');

    if (!input) {
      setResult(resultEl, valueEl, metaEl, 'Please pick a date', 'Choose a Gregorian date to convert.', true);
      return;
    }

    const parts = input.split('-').map(Number);
    const y = parts[0], m = parts[1], d = parts[2];
    if (!y || !m || !d) {
      setResult(resultEl, valueEl, metaEl, 'Invalid date', 'Could not read the selected date.', true);
      return;
    }

    try {
      const eth = toEthiopian(y, m, d);
      const formatted = formatEthiopian(eth, currentLang);
      const meta = 'EC ' + eth.year + '/' + pad2(eth.month) + '/' + pad2(eth.day) + ' • Leap year: ' + (isEthiopianLeapYear(eth.year) ? 'Yes' : 'No');
      setResult(resultEl, valueEl, metaEl, formatted, meta, false);
    } catch (err) {
      setResult(resultEl, valueEl, metaEl, 'Conversion error', err.message, true);
    }
  }

  function convertEthiopianToGregorian() {
    const year = parseInt($('ethYear').value, 10);
    const month = parseInt($('ethMonth').value, 10);
    const day = parseInt($('ethDay').value, 10);
    const resultEl = $('ethResult');
    const valueEl = $('ethResultValue');
    const metaEl = $('ethResultMeta');

    if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
      setResult(resultEl, valueEl, metaEl, 'Invalid input', 'Please enter a valid year, month, and day.', true);
      return;
    }
    if (year < 1) {
      setResult(resultEl, valueEl, metaEl, 'Invalid year', 'Ethiopian year must be 1 or greater.', true);
      return;
    }
    if (month < 1 || month > 13) {
      setResult(resultEl, valueEl, metaEl, 'Invalid month', 'Ethiopian month must be between 1 and 13.', true);
      return;
    }
    const maxDay = daysInEthiopianMonth(year, month);
    if (day < 1 || day > maxDay) {
      setResult(resultEl, valueEl, metaEl, 'Invalid day', 'Day must be between 1 and ' + maxDay + ' for this month/year.', true);
      return;
    }

    try {
      const g = toGregorian(year, month, day);
      const formatted = formatGregorianLong(g);
      const meta = 'GC ' + g.year + '/' + pad2(g.month) + '/' + pad2(g.day);
      setResult(resultEl, valueEl, metaEl, formatted, meta, false);
    } catch (err) {
      setResult(resultEl, valueEl, metaEl, 'Conversion error', err.message, true);
    }
  }

  // --------------------------------------------------
  // Time converter
  // --------------------------------------------------
  let timeMode = 'g2e';

  function setTimeMode(mode) {
    timeMode = mode;
    $('timeModeG2E').classList.toggle('active', mode === 'g2e');
    $('timeModeE2G').classList.toggle('active', mode === 'e2g');
    $('timeG2E').classList.toggle('hidden', mode !== 'g2e');
    $('timeE2G').classList.toggle('hidden', mode !== 'e2g');
    // clear result
    setResult($('timeResult'), $('timeResultValue'), $('timeResultMeta'), '—', '', false);
  }

  function convertTime() {
    const resultEl = $('timeResult');
    const valueEl = $('timeResultValue');
    const metaEl = $('timeResultMeta');

    try {
      if (timeMode === 'g2e') {
        const val = $('gregTimeInput').value;
        if (!val) {
          setResult(resultEl, valueEl, metaEl, 'Please pick a time', 'Choose a Gregorian time to convert.', true);
          return;
        }
        const parts = val.split(':').map(Number);
        const h = parts[0];
        const m = parts[1];
        if (!Number.isInteger(h) || !Number.isInteger(m)) {
          setResult(resultEl, valueEl, metaEl, 'Invalid time', 'Could not read the selected time.', true);
          return;
        }
        const eth = toEthiopianTime(h, m);
        const label = eth.hour + ':' + pad2(eth.minute) + ' ' + (eth.period === 'day' ? 'Day (ቀን)' : 'Night (ማታ)');
        const meta = 'Gregorian ' + formatGregorianTime(h, m) + ' → Ethiopian ' + (eth.period === 'day' ? 'daytime' : 'nighttime');
        setResult(resultEl, valueEl, metaEl, label, meta, false);
      } else {
        const hour = parseInt($('ethHour').value, 10);
        const minute = parseInt($('ethMinute').value, 10);
        const period = $('ethPeriod').value;
        if (!Number.isInteger(hour) || hour < 1 || hour > 12) {
          setResult(resultEl, valueEl, metaEl, 'Invalid hour', 'Ethiopian hour must be between 1 and 12.', true);
          return;
        }
        if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
          setResult(resultEl, valueEl, metaEl, 'Invalid minute', 'Minute must be between 0 and 59.', true);
          return;
        }
        const g = toGregorianTime(hour, minute, period);
        const label = formatGregorianTime(g.hour, g.minute) + ' (24-hour)';
        const meta = 'Ethiopian ' + hour + ':' + pad2(minute) + ' ' + period + ' → Gregorian time';
        setResult(resultEl, valueEl, metaEl, label, meta, false);
      }
    } catch (err) {
      setResult(resultEl, valueEl, metaEl, 'Conversion error', err.message, true);
    }
  }
  // --------------------------------------------------
  // Code samples (Integration section)
  // --------------------------------------------------
  const CODE_SAMPLES = {
    install: [
      '<span class="tok-comment"># Install with npm</span>',
      'npm install yumtime',
      '',
      '<span class="tok-comment"># Or with yarn / pnpm</span>',
      'yarn add yumtime',
      'pnpm add yumtime'
    ].join('\n'),

    usage: [
      '<span class="tok-keyword">import</span> { toEthiopian, toGregorian, formatEthiopian } <span class="tok-keyword">from</span> <span class="tok-string">\'yumtime\'</span>;',
      '',
      '<span class="tok-comment">// Gregorian → Ethiopian</span>',
      '<span class="tok-keyword">const</span> eth = <span class="tok-fn">toEthiopian</span>(<span class="tok-const">2026</span>, <span class="tok-const">12</span>, <span class="tok-const">11</span>);',
      'console.<span class="tok-fn">log</span>(eth);',
      '<span class="tok-comment">// { year: 2019, month: 4, day: 2 }</span>',
      '',
      '<span class="tok-comment">// Ethiopian → Gregorian</span>',
      '<span class="tok-keyword">const</span> greg = <span class="tok-fn">toGregorian</span>(<span class="tok-const">2019</span>, <span class="tok-const">4</span>, <span class="tok-const">2</span>);',
      'console.<span class="tok-fn">log</span>(greg);',
      '<span class="tok-comment">// { year: 2026, month: 12, day: 11 }</span>',
      '',
      '<span class="tok-comment">// Format with language support</span>',
      'console.<span class="tok-fn">log</span>(<span class="tok-fn">formatEthiopian</span>(eth, <span class="tok-string">\'amharic\'</span>));',
      '<span class="tok-comment">// ታህሳስ 2 2019</span>'
    ].join('\n'),

    time: [
      '<span class="tok-keyword">import</span> { toEthiopianTime, toGregorianTime } <span class="tok-keyword">from</span> <span class="tok-string">\'yumtime\'</span>;',
      '',
      '<span class="tok-comment">// Gregorian 24-hour → Ethiopian day/night</span>',
      '<span class="tok-keyword">const</span> ethTime = <span class="tok-fn">toEthiopianTime</span>(<span class="tok-const">15</span>, <span class="tok-const">30</span>);',
      'console.<span class="tok-fn">log</span>(ethTime);',
      '<span class="tok-comment">// { hour: 9, minute: 30, period: \'day\' }</span>',
      '',
      '<span class="tok-comment">// Ethiopian day/night → Gregorian 24-hour</span>',
      '<span class="tok-keyword">const</span> gregTime = <span class="tok-fn">toGregorianTime</span>(<span class="tok-const">9</span>, <span class="tok-const">30</span>, <span class="tok-string">\'night\'</span>);',
      'console.<span class="tok-fn">log</span>(gregTime);',
      '<span class="tok-comment">// { hour: 3, minute: 30 }</span>'
    ].join('\n'),

    format: [
      '<span class="tok-keyword">import</span> {',
      '  formatEthiopian,',
      '  formatGregorianDate,',
      '  getMonthName,',
      '  getSupportedLanguages',
      '} <span class="tok-keyword">from</span> <span class="tok-string">\'yumtime\'</span>;',
      '',
      '<span class="tok-comment">// Format an Ethiopian date in different languages</span>',
      '<span class="tok-keyword">const</span> date = { <span class="tok-prop">year</span>: <span class="tok-const">2019</span>, <span class="tok-prop">month</span>: <span class="tok-const">4</span>, <span class="tok-prop">day</span>: <span class="tok-const">2</span> };',
      '',
      '<span class="tok-fn">formatEthiopian</span>(date, <span class="tok-string">\'amharic\'</span>);  <span class="tok-comment">// ታህሳስ 2 2019</span>',
      '<span class="tok-fn">formatEthiopian</span>(date, <span class="tok-string">\'english\'</span>);  <span class="tok-comment">// Tahsas 2 2019</span>',
      '<span class="tok-fn">formatEthiopian</span>(date, <span class="tok-string">\'tigrinya\'</span>); <span class="tok-comment">// ታሕሳስ 2 2019</span>',
      '<span class="tok-fn">formatEthiopian</span>(date, <span class="tok-string">\'oromo\'</span>);    <span class="tok-comment">// Muddee 2 2019</span>',
      '',
      '<span class="tok-comment">// Get a month name</span>',
      '<span class="tok-fn">getMonthName</span>(<span class="tok-const">1</span>, <span class="tok-string">\'amharic\'</span>); <span class="tok-comment">// መስከረም</span>',
      '',
      '<span class="tok-comment">// List supported languages</span>',
      '<span class="tok-fn">getSupportedLanguages</span>();',
      '<span class="tok-comment">// [\'amharic\', \'english\', \'tigrinya\', \'oromo\']</span>'
    ].join('\n')
  };

  // Plain-text versions for copying
  const CODE_SAMPLES_PLAIN = {
    install: `# Install with npm
npm install yumtime

# Or with yarn / pnpm
yarn add yumtime
pnpm add yumtime`,
    usage: `import { toEthiopian, toGregorian, formatEthiopian } from 'yumtime';

// Gregorian → Ethiopian
const eth = toEthiopian(2026, 12, 11);
console.log(eth);
// { year: 2019, month: 4, day: 2 }

// Ethiopian → Gregorian
const greg = toGregorian(2019, 4, 2);
console.log(greg);
// { year: 2026, month: 12, day: 11 }

// Format with language support
console.log(formatEthiopian(eth, 'amharic'));
// ታህሳስ 2 2019`,
    time: `import { toEthiopianTime, toGregorianTime } from 'yumtime';

// Gregorian 24-hour → Ethiopian day/night
const ethTime = toEthiopianTime(15, 30);
console.log(ethTime);
// { hour: 9, minute: 30, period: 'day' }

// Ethiopian day/night → Gregorian 24-hour
const gregTime = toGregorianTime(9, 30, 'night');
console.log(gregTime);
// { hour: 3, minute: 30 }`,
    format: `import {
  formatEthiopian,
  formatGregorianDate,
  getMonthName,
  getSupportedLanguages
} from 'yumtime';

// Format an Ethiopian date in different languages
const date = { year: 2019, month: 4, day: 2 };

formatEthiopian(date, 'amharic');  // ታህሳስ 2 2019
formatEthiopian(date, 'english');  // Tahsas 2 2019
formatEthiopian(date, 'tigrinya'); // ታሕሳስ 2 2019
formatEthiopian(date, 'oromo');    // Muddee 2 2019

// Get a month name
getMonthName(1, 'amharic'); // መስከረም

// List supported languages
getSupportedLanguages();
// ['amharic', 'english', 'tigrinya', 'oromo']`
  };

  let activeTab = 'install';

  function renderCodeTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.code-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });
    $('codeBlock').innerHTML = CODE_SAMPLES[tab] || '';
  }

  function copyCode() {
    const text = CODE_SAMPLES_PLAIN[activeTab] || '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showCopied();
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showCopied(); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  function showCopied() {
    const btnText = $('copyBtnText');
    btnText.textContent = 'Copied!';
    setTimeout(function () { btnText.textContent = 'Copy'; }, 1600);
  }
  // --------------------------------------------------
  // Language switching
  // --------------------------------------------------
  function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('.pill[data-lang]').forEach(function (pill) {
      pill.classList.toggle('active', pill.getAttribute('data-lang') === lang);
    });
    populateEthMonthSelect();
    updateTodayCard();
    // Refresh visible results if they already have a value
    if ($('gregInput').value) convertGregorianToEthiopian();
    // Refresh eth result only if it has been computed (not the placeholder)
    if ($('ethResultValue').textContent !== '—') convertEthiopianToGregorian();
  }

  // --------------------------------------------------
  // Nav toggle (mobile)
  // --------------------------------------------------
  function setupNav() {
    const toggle = $('navToggle');
    const links = $('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', function () {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked (mobile)
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------
  // Init
  // --------------------------------------------------
  function init() {
    // Footer year
    $('footerYear').textContent = String(new Date().getFullYear());

    // Nav
    setupNav();

    // Default Gregorian date = today
    const now = new Date();
    const todayStr = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
    $('gregInput').value = todayStr;

    // Default Gregorian time = current time
    $('gregTimeInput').value = pad2(now.getHours()) + ':' + pad2(now.getMinutes());

    // Populate month select
    populateEthMonthSelect();

    // Set default Ethiopian date to today's Ethiopian date
    const ethToday = toEthiopian(now.getFullYear(), now.getMonth() + 1, now.getDate());
    $('ethYear').value = String(ethToday.year);
    $('ethMonth').value = String(ethToday.month);
    $('ethDay').value = String(ethToday.day);

    // Language pills
    document.querySelectorAll('.pill[data-lang]').forEach(function (pill) {
      pill.addEventListener('click', function () {
        setLanguage(pill.getAttribute('data-lang'));
      });
    });

    // Converter buttons
    $('btnToEth').addEventListener('click', convertGregorianToEthiopian);
    $('btnToGreg').addEventListener('click', convertEthiopianToGregorian);
    $('btnConvertTime').addEventListener('click', convertTime);

    // Time mode toggle
    $('timeModeG2E').addEventListener('click', function () { setTimeMode('g2e'); });
    $('timeModeE2G').addEventListener('click', function () { setTimeMode('e2g'); });

    // Code tabs
    document.querySelectorAll('.code-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderCodeTab(tab.getAttribute('data-tab'));
      });
    });
    $('copyCodeBtn').addEventListener('click', copyCode);

    // Live clock
    updateTodayCard();
    setInterval(updateTodayCard, 1000);

    // Initial conversions so the page feels alive
    renderCodeTab('install');
    convertGregorianToEthiopian();
    convertEthiopianToGregorian();
    convertTime();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
