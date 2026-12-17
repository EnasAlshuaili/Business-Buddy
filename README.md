# Business Buddy — The Complete Virtual Manager

**Your Personal & Business Manager**

Business Buddy is a bilingual (Arabic/English) virtual management workspace for individuals, students, freelancers, entrepreneurs, and small-business owners. It brings everyday tasks, appointments, client follow-ups, basic finance records, reports, and simple rule-based automation into one interface.

## Main features

- Dashboard with a daily briefing and work overview
- Work and project task management
- Calendar events and in-app reminders
- Virtual Manager with supported command parsing, action preview, and confirmation
- Clients and follow-up tracking
- Basic income, expense, and invoice records
- Local When–If–Then automation rules
- Reports and activity history
- Arabic/English interface with RTL/LTR layout
- Appearance options, adjustable text size, keyboard shortcuts, and built-in text-to-speech
- Responsive layout for desktop, tablet, and mobile

## Run the web demo

Open `Live_Demo/index.html` in a modern browser, or deploy the **contents of the `Live_Demo` folder** to a static hosting service such as Netlify or Vercel. No build step is required.

## Install the Chrome extension locally

1. Open `chrome://extensions` in Google Chrome.
2. Turn on **Developer mode**.
3. Select **Load unpacked**.
4. Choose the `Chrome_Extension` folder in this package.
5. Select the Business Buddy extension icon to open the app.

## Project structure

```text
Business_Buddy_Submission/
├── Chrome_Extension/
│   ├── app.html
│   ├── app.js
│   ├── background.js
│   ├── style.css
│   ├── manifest.json
│   └── icons/
├── Live_Demo/
│   └── index.html
├── Source_Code/
└── README.md
```

## Important prototype notes

- This competition version is a front-end prototype built with HTML, CSS, and vanilla JavaScript; it does not require a backend.
- The Virtual Manager uses a deterministic parser for a defined set of supported commands. It is **not** a general-purpose AI/LLM assistant.
- Data is stored in the browser's LocalStorage. It is local to that browser/device and is not synchronized across users or devices. Do not enter sensitive real-world information.
- Reminders and automation run locally while the app is open. They are not guaranteed to run after the page/browser is closed.
- Finance features are for manual record-keeping only; they do not connect to banks or process payments.
- External NVDA testing was reported successful for the tested English checks. Arabic NVDA voice output was not verified on the test machine; TalkBack was not tested.

## Suggested demo flow

1. Open the app and complete the welcome guide.
2. Switch between Arabic and English.
3. Add a task and an appointment.
4. Open the Virtual Manager and try a supported request; review and confirm the preview.
5. Create and run a local automation rule.
6. Add a client and a finance record.
7. Show the dashboard, reports, text-size controls, color modes, and Read Aloud feature.

## Technology

HTML5 · CSS3 · Vanilla JavaScript · LocalStorage · Web Speech API · Chrome Extension Manifest V3
