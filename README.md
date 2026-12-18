<div align="center">

# 🕐 YumTime JS

### Ethiopian ↔ Gregorian Date & Time Converter

**A modern, lightweight, and beautiful way to bridge calendars.**

[![Made by YumStack Soft](https://img.shields.io/badge/Made%20by-YumStack%20Soft-FF6A3D?style=for-the-badge)](https://github.com/YumStackSoft)
[![Repository](https://img.shields.io/badge/Repository-YumTime--JavaScript-7C3AED?style=for-the-badge&logo=github)](https://github.com/YumStackSoft/YumTime-JavaScript)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-1F9D6A?style=for-the-badge)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-7C3AED?style=for-the-badge)](#)
[![Responsive](https://img.shields.io/badge/UI-Responsive-FF5FA2?style=for-the-badge)](#)

<br/>

> 🌍 **Bridging calendars, connecting cultures.**  
> Convert dates and times between the **Gregorian** and **Ethiopian (Ge'ez)** calendars with ease.

<br/>

[✨ Live Demo](#-demo) • [📦 Installation](#-installation) • [🚀 Quick Start](#-quick-start) • [📚 API Reference](#-api-reference) • [🧩 Integration](#-integration-guide) • [🏠 Repository](https://github.com/YumStackSoft/YumTime-JavaScript) • [🤝 Contributing](#-contributing)

</div>

---

## 🌟 Overview

**YumTime JS** is a colorful, modern demo and integration project for the [YumTime](https://github.com/YumStackSoft/yumtime) library. It showcases how to convert dates and times between the **Gregorian calendar** and the **Ethiopian (Ge'ez) calendar** in JavaScript.

📌 **Official repository:** [github.com/YumStackSoft/YumTime-JavaScript](https://github.com/YumStackSoft/YumTime-JavaScript)

It includes:
- 🎨 A **modern, responsive, colorful** landing/demo page
- 🔄 A **live Gregorian ↔ Ethiopian date converter**
- ⏰ A **Gregorian ↔ Ethiopian time converter** (day/night clock)
- 🌐 **Multi-language** month names (Amharic, English, Tigrinya, Afaan Oromo)
- 📖 Clear **integration & API instructions** for real projects

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔄 **Two-way Date Conversion** | Convert Gregorian → Ethiopian and Ethiopian → Gregorian accurately. |
| ⏰ **Ethiopian Time Support** | Convert between 24-hour Gregorian time and Ethiopian 12-hour day/night time. |
| 🗣️ **Multi-language Formatting** | Display month names in Amharic, English, Tigrinya, and Afaan Oromo. |
| 🪶 **Lightweight & Fast** | Zero dependencies and a tiny footprint. |
| ✅ **Input Validation** | Friendly errors for invalid dates and times. |
| 📱 **Responsive UI** | Works beautifully on desktop, tablet, and mobile. |
| 🎨 **Modern Colorful Design** | A polished, vibrant interface that feels great to use. |

---

## 🎬 Demo

Open the demo locally by launching `index.html` in your browser.

### What you can try:
- 🗓️ Convert a **Gregorian date** to an **Ethiopian date**
- 📅 Convert an **Ethiopian date** to a **Gregorian date**
- ⏱️ Convert **time** between Gregorian 24-hour and Ethiopian day/night format
- 🌍 Switch display language between **Amharic, English, Tigrinya, Afaan Oromo**
- 🕐 Watch the **live Ethiopian clock** update in real time

> 💡 **Tip:** Ethiopian time starts the day at sunrise. `06:00 AM` Gregorian is `12:00 Day` in Ethiopian time.

---

## 📦 Installation

### Option 1 — npm (recommended for apps)

```bash
npm install yumtime
```

Or use your preferred package manager:

```bash
# yarn
yarn add yumtime

# pnpm
pnpm add yumtime
```

### Option 2 — Clone this demo project

```bash
git clone https://github.com/YumStackSoft/YumTime-JavaScript.git
cd YumTime-JavaScript
```

Then open `index.html` in your browser (no build step required).

---

## 🚀 Quick Start

```js
import { toEthiopian, toGregorian, formatEthiopian } from 'yumtime';

// Gregorian -> Ethiopian
const eth = toEthiopian(2026, 12, 11);
console.log(eth);
// { year: 2019, month: 4, day: 2 }

// Ethiopian -> Gregorian
const greg = toGregorian(2019, 4, 2);
console.log(greg);
// { year: 2026, month: 12, day: 11 }

// Format with language support
console.log(formatEthiopian({ year: 2019, month: 4, day: 2 }, 'amharic'));
// ታህሳስ 2 2019
```

---

## ⏰ Time Conversion

Ethiopian time uses a **6-hour offset** from Gregorian time and splits the day into **day** and **night** cycles (12 hours each).

| Gregorian | Ethiopian |
|---|---|
| 06:00 | 12:00 Day |
| 07:00 | 1:00 Day |
| 12:00 | 6:00 Day |
| 15:30 | 9:30 Day |
| 18:00 | 12:00 Night |
| 00:00 | 6:00 Night |

### Example

```js
import { toEthiopianTime, toGregorianTime } from 'yumtime';

// Gregorian 24-hour -> Ethiopian day/night
const ethTime = toEthiopianTime(15, 30);
console.log(ethTime);
// { hour: 9, minute: 30, period: 'day' }

// Ethiopian day/night -> Gregorian 24-hour
const gregTime = toGregorianTime(9, 30, 'night');
console.log(gregTime);
// { hour: 3, minute: 30 }
```

---

## 📚 API Reference

### 📅 Date Conversion

| Function | Description | Returns |
|---|---|---|
| `toEthiopian(year, month, day)` | Converts a Gregorian date to an Ethiopian date. | `{ year, month, day }` |
| `toGregorian(year, month, day)` | Converts an Ethiopian date to a Gregorian date. | `{ year, month, day }` |
| `fromGregorianDate(date)` | Converts a JavaScript `Date` (local date components) to an Ethiopian date. | `{ year, month, day }` |
| `toGregorianDate(ethiopianDate)` | Converts an Ethiopian date to a JavaScript `Date` (local midnight). | `Date` |
| `today(date = new Date())` | Returns the Ethiopian date for the given JavaScript `Date`. | `{ year, month, day }` |

### 🌍 Formatting & Languages

| Function | Description | Returns |
|---|---|---|
| `formatEthiopian(date, lang = 'amharic')` | Formats an Ethiopian date using the selected language. | `string` |
| `formatGregorianDate(date, lang = 'amharic')` | Converts a JavaScript `Date` to Ethiopian and formats it. | `string` |
| `getMonthName(month, lang = 'amharic')` | Returns the Ethiopian month name for month (`1-13`). | `string` |
| `getSupportedLanguages()` | Returns supported language keys. | `string[]` |

### ⏱️ Time Conversion

| Function | Description | Returns |
|---|---|---|
| `toEthiopianTime(hour, minute)` | Converts Gregorian 24-hour time (`0-23`) to Ethiopian 12-hour time with `day`/`night`. | `{ hour, minute, period }` |
| `toGregorianTime(hour, minute, period)` | Converts Ethiopian 12-hour time (`1-12`, `day`/`night`) to Gregorian 24-hour time. | `{ hour, minute }` |

### 🧰 Calendar Helpers

| Function | Description | Returns |
|---|---|---|
| `isEthiopianLeapYear(year)` | Returns `true` when the Ethiopian year is a leap year. | `boolean` |
| `daysInEthiopianMonth(year, month)` | Returns the number of days in an Ethiopian month (Pagume = 5 or 6). | `number` |

---

## 🗣️ Supported Languages

| Language | Key | Aliases | Example Month (1) |
|---|---|---|---|
| 🇪🇹 Amharic | `amharic` | `am`, `amh` | መስከረም |
| 🇬🇧 English | `english` | `en`, `eng` | Meskerem |
| 🇪🇷 Tigrinya | `tigrinya` | `ti`, `tir`, `tig`, `tigrigna` | መስከረም |
| 🌿 Afaan Oromo | `oromo` | `om`, `orm` | Fulbaana |

### Formatting Example

```js
import { formatEthiopian, getMonthName, getSupportedLanguages } from 'yumtime';

const date = { year: 2019, month: 4, day: 2 };

formatEthiopian(date, 'amharic');  // ታህሳስ 2 2019
formatEthiopian(date, 'english');  // Tahsas 2 2019
formatEthiopian(date, 'tigrinya'); // ታሕሳስ 2 2019
formatEthiopian(date, 'oromo');    // Muddee 2 2019

getMonthName(1, 'amharic'); // መስከረም
getSupportedLanguages();    // ['amharic', 'english', 'tigrinya', 'oromo']
```

---

## 🧩 Integration Guide

### 1) 🟢 Node.js / ESM

```bash
npm install yumtime
```

```js
import { toEthiopian, toEthiopianTime, formatEthiopian } from 'yumtime';

const now = new Date();
const ethDate = toEthiopian(now.getFullYear(), now.getMonth() + 1, now.getDate());
const ethTime = toEthiopianTime(now.getHours(), now.getMinutes());

console.log(formatEthiopian(ethDate, 'english'));
console.log(`${ethTime.hour}:${String(ethTime.minute).padStart(2, '0')} ${ethTime.period}`);
```

### 2) 🟣 CommonJS (Node)

```js
const { toEthiopian, toGregorian } = require('yumtime');

console.log(toEthiopian(2026, 12, 11));
```

### 3) 🌐 Browser (with a bundler)

```js
import { today, formatEthiopian } from 'yumtime';

document.getElementById('date').textContent = formatEthiopian(today(), 'amharic');
```

### 4) ⚛️ React Example

```jsx
import { useMemo } from 'react';
import { toEthiopian, formatEthiopian, toEthiopianTime } from 'yumtime';

export default function EthiopianClock() {
  const now = new Date();

  const ethDate = useMemo(() => {
    return toEthiopian(now.getFullYear(), now.getMonth() + 1, now.getDate());
  }, [now.toDateString()]);

  const ethTime = toEthiopianTime(now.getHours(), now.getMinutes());

  return (
    <div>
      <h2>{formatEthiopian(ethDate, 'amharic')}</h2>
      <p>{ethTime.hour}:{String(ethTime.minute).padStart(2, '0')} {ethTime.period}</p>
    </div>
  );
}
```

### 5) 🧪 Quick Validation Example

```js
import { toEthiopian } from 'yumtime';

try {
  toEthiopian(2026, 2, 30); // invalid Gregorian date
} catch (err) {
  console.error(err.message); // "Invalid Gregorian day: 30 for 2026-2"
}
```

---

## 📐 Calendar & Time Rules

- 📅 Ethiopian months **1–12** have **30 days** each.
- 🌙 Month **13 (Pagume)** has **5 days**, or **6 days** in leap years.
- 🔁 Ethiopian leap year rule: `year % 4 === 3`.
- ⏳ Ethiopian time uses a **6-hour offset** from Gregorian time:
  - `06:00` Gregorian = `12:00 day` (Ethiopian)
  - `18:00` Gregorian = `12:00 night` (Ethiopian)
  - `00:00` Gregorian = `6:00 night` (Ethiopian)

---

## 🗂️ Project Structure

```text
YumTime-JavaScript/
├── index.html      # Main demo page (modern, responsive, colorful UI)
├── style.css       # Styles (gradients, responsive layout, components)
├── app.js          # Demo logic + YumTime conversion functions
├── README.md       # Documentation and integration guide
└── LICENSE         # MIT License
```

---

## 🛠️ Run Locally

No build tools required.

### Option A — Just open the file
1. Download or clone the repo
2. Open `index.html` in your browser

### Option B — Use a local dev server (recommended)

```bash
# Using Python
python3 -m http.server 8080
```

Then visit: `http://localhost:8080`

Or with Node:

```bash
npx serve .
```

---

## ✅ Browser Support

Works in all modern browsers that support ES6+:
- Chrome / Edge
- Firefox
- Safari
- Mobile browsers (iOS / Android)

---

## 🤝 Contributing

Contributions are welcome! 💚

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Ideas to contribute
- 🌐 Add more languages
- 📆 Add a full Ethiopian calendar view
- 🧪 Add automated tests
- 📦 Publish as a reusable UI widget

---

## 🔗 Related Projects

- **YumTime (Core)** — https://github.com/YumStackSoft/yumtime

---

## 📄 License

This project is licensed under the **MIT License**.  
See the [LICENSE](LICENSE) file for details.

---

<div align="center">

### Made with 💛 by <strong>YumStack Soft</strong>

**YumTime JS** — Bridging calendars, connecting cultures. 🕐✨

</div>
