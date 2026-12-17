# Business Buddy — The Complete Virtual Manager

**Your Personal & Business Manager**

Business Buddy is a bilingual (Arabic/English) virtual management workspace designed for individuals, students, freelancers, entrepreneurs, and small-business owners. It brings everyday tasks, appointments, client follow-ups, basic financial records, reports, and simple rule-based automation into one easy-to-use platform.

## Live Demo

Try Business Buddy directly in your browser:

**[Open Business Buddy — Live Demo](https://enasalshuaili.github.io/Business-Buddy/)**

The application is also available as a Progressive Web App (PWA), allowing users to install it on supported mobile devices and use it like a regular app.

## Main Features

- Dashboard with a daily briefing and work overview
- Work and project task management
- Calendar events and in-app reminders
- Virtual Manager with supported command parsing, action preview, and confirmation
- Client management and follow-up tracking
- Basic income, expense, and invoice records
- Local When–If–Then automation rules
- Reports and activity history
- Arabic/English interface with RTL/LTR layout
- Appearance options, adjustable text size, keyboard shortcuts, and built-in text-to-speech
- Responsive layout for desktop, tablet, and mobile
- PWA installation support

## Install as a Mobile App (PWA)

Business Buddy can be installed on supported mobile devices:

**Android:**
1. Open the Live Demo link in Google Chrome.
2. Open the browser menu.
3. Select **Install app** or **Add to Home Screen**.
4. Open Business Buddy from your home screen.

**iPhone:**
1. Open the Live Demo link in Safari.
2. Tap the Share button.
3. Select **Add to Home Screen**.
4. Tap **Add**.

The app uses a web app manifest and a service worker to support installation and caching of essential resources.

## Install the Chrome Extension Locally

1. Open `chrome://extensions` in Google Chrome.
2. Turn on **Developer mode**.
3. Select **Load unpacked**.
4. Choose the project folder containing `manifest.json`.
5. Select the Business Buddy extension icon to open the app.

## Project Structure

The current GitHub repository uses a flat file structure:

```text
Business-Buddy/
├── index.html
├── index-standalone.html
├── app.html
├── app.js
├── style.css
├── background.js
├── manifest.json
├── manifest.webmanifest
├── service-worker.js
├── icon-192.png
├── icon-512.png
├── icon16.png
├── icon48.png
├── icon128.png
├── README.md
└── PWA_SETUP_AR.md
```

## Important Prototype Notes

- This competition version is a front-end prototype built with HTML, CSS, and vanilla JavaScript. It does not require a backend.
- The Virtual Manager uses a deterministic parser for a defined set of supported commands. It is **not** a general-purpose AI/LLM assistant.
- Data is stored in the browser's LocalStorage. It is local to that browser/device and is not synchronized across users or devices. Do not enter sensitive real-world information.
- Reminders and automation run locally while the app is open. They are not guaranteed to run after the page or browser is closed.
- Finance features are for manual record-keeping only; they do not connect to banks or process payments.
- PWA offline support depends on previously cached resources. Some external resources or features may still require an internet connection.
- External NVDA testing was reported successful for the tested English checks. Arabic NVDA voice output was not verified on the test machine; TalkBack was not tested.

## Suggested Demo Flow

1. Open the app and complete the welcome guide.
2. Switch between Arabic and English.
3. Add a task and an appointment.
4. Open the Virtual Manager and try a supported request; review and confirm the preview.
5. Create and run a local automation rule.
6. Add a client and a finance record.
7. Show the dashboard, reports, text-size controls, color modes, and Read Aloud feature.
8. Demonstrate installing the PWA on a mobile device.

## Technology

HTML5 · CSS3 · Vanilla JavaScript · LocalStorage · Web Speech API · Service Workers · Web App Manifest · Chrome Extension Manifest V3

## Repository

**Live Demo:** https://enasalshuaili.github.io/Business-Buddy/


---

# Business Buddy — المدير الافتراضي المتكامل

**مديرك الشخصي ومدير أعمالك**

Business Buddy هو مساحة عمل وإدارة افتراضية تدعم اللغتين العربية والإنجليزية، صُممت لمساعدة الأفراد والطلاب والمستقلين ورواد الأعمال وأصحاب المشاريع الصغيرة على تنظيم وإدارة أعمالهم اليومية من خلال منصة واحدة.

يجمع البرنامج بين إدارة المهام والمشاريع، وتنظيم المواعيد، ومتابعة العملاء، وتسجيل الإيرادات والمصروفات، وإعداد التقارير، وإنشاء قواعد أتمتة بسيطة، ضمن واجهة سهلة الاستخدام.

## روابط المشروع

- **العرض المباشر (Live Demo):** https://enasalshuaili.github.io/Business-Buddy/
- **مستودع GitHub:** https://github.com/EnasAlshuaili/Business-Buddy

## المميزات الرئيسية

- لوحة تحكم تعرض ملخصًا يوميًا ونظرة عامة على الأعمال.
- إدارة المهام والمشاريع ومتابعة إنجازها.
- تقويم لتنظيم المواعيد مع تذكيرات داخل التطبيق.
- مدير افتراضي يفهم مجموعة من الأوامر المدعومة، ويعرض الإجراءات للمراجعة والتأكيد قبل تنفيذها.
- إدارة العملاء ومتابعة التواصل معهم.
- تسجيل الإيرادات والمصروفات والفواتير الأساسية.
- إنشاء قواعد أتمتة محلية باستخدام نظام: متى؟ إذا؟ إذن؟
- تقارير وسجل للأنشطة.
- واجهة ثنائية اللغة (العربية والإنجليزية) مع دعم اتجاه الكتابة من اليمين إلى اليسار (RTL) ومن اليسار إلى اليمين (LTR).
- خيارات لتخصيص المظهر، وتغيير حجم النص، واستخدام اختصارات لوحة المفاتيح، وميزة قراءة النصوص بصوت مسموع.
- تصميم متجاوب مع أجهزة الكمبيوتر والأجهزة اللوحية والهواتف.
- إمكانية تثبيت البرنامج على الهاتف كتطبيق ويب تقدمي (PWA).

## تثبيت البرنامج على الهاتف (PWA)

يمكن تثبيت Business Buddy على الأجهزة المحمولة المتوافقة واستخدامه بطريقة مشابهة للتطبيقات العادية.

**أجهزة Android:**
1. افتحي رابط العرض المباشر باستخدام Google Chrome.
2. افتحي قائمة المتصفح.
3. اختاري Install App أو Add to Home Screen.
4. افتحي التطبيق من الشاشة الرئيسية.

**أجهزة iPhone:**
1. افتحي رابط العرض المباشر باستخدام Safari.
2. اضغطي على زر المشاركة (Share).
3. اختاري Add to Home Screen.
4. اضغطي Add.

يعتمد التطبيق على ملف تعريف الويب (Web App Manifest) وService Worker لدعم التثبيت وتخزين بعض الموارد الأساسية.

## تثبيت إضافة Chrome

يمكن تشغيل إضافة Business Buddy محليًا في متصفح Google Chrome:

1. افتحي الرابط `chrome://extensions`.
2. فعّلي Developer mode.
3. اختاري Load unpacked.
4. حددي مجلد المشروع الذي يحتوي على ملف `manifest.json`.
5. اضغطي على أيقونة Business Buddy لفتح التطبيق.

## ملاحظات مهمة حول النسخة التجريبية

- هذه النسخة عبارة عن نموذج أولي يعمل من جهة الواجهة الأمامية (Front-End Prototype)، باستخدام HTML وCSS وJavaScript، ولا يحتاج إلى خادم خلفي (Backend).
- يعتمد المدير الافتراضي على محلل أوامر محدد مسبقًا (Deterministic Parser)، ويدعم مجموعة من الأوامر المعروفة، ولا يُعد مساعدًا عامًا قائمًا على نماذج الذكاء الاصطناعي (AI/LLM).
- تُحفظ البيانات محليًا في المتصفح باستخدام LocalStorage، ولا تتم مزامنتها تلقائيًا بين الأجهزة أو المستخدمين. لذلك يُنصح بعدم إدخال معلومات حقيقية أو حساسة.
- تعمل التذكيرات وقواعد الأتمتة محليًا أثناء بقاء التطبيق مفتوحًا، ولا يُضمن استمرارها بعد إغلاق الصفحة أو المتصفح.
- تقتصر الميزات المالية على تسجيل البيانات يدويًا، ولا تتصل بالحسابات البنكية أو تعالج المدفوعات.
- يعتمد دعم العمل دون إنترنت على الموارد التي سبق تخزينها، وقد تحتاج بعض الموارد أو الميزات الخارجية إلى اتصال بالإنترنت.
- أظهرت اختبارات NVDA الخارجية نجاح الاختبارات الإنجليزية التي تم تنفيذها. لم يتم التحقق من قراءة العربية باستخدام NVDA على جهاز الاختبار بسبب عدم توفر صوت عربي مناسب، كما لم يتم اختبار TalkBack.

## خطوات مقترحة لاستعراض المشروع

1. فتح التطبيق وإكمال دليل الاستخدام الترحيبي.
2. التبديل بين اللغتين العربية والإنجليزية.
3. إضافة مهمة وموعد جديد.
4. تجربة المدير الافتراضي باستخدام أحد الأوامر المدعومة ومراجعة الإجراء قبل تأكيده.
5. إنشاء قاعدة أتمتة محلية وتشغيلها.
6. إضافة عميل وسجل مالي.
7. استعراض لوحة التحكم والتقارير وخيارات حجم النص وأنماط الألوان وميزة القراءة الصوتية.
8. تجربة تثبيت التطبيق على الهاتف.

## التقنيات المستخدمة

HTML5 · CSS3 · Vanilla JavaScript · LocalStorage · Web Speech API · Service Workers · Web App Manifest · Chrome Extension Manifest V3

---
