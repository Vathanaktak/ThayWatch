# អត្ថបទធ្វើបទបង្ហាញតាម Slide (Presentation & Demo Script) — ThayWatch

ឯកសារនេះត្រូវបានរៀបចំឱ្យ **ត្រូវគ្នា ១ ទល់ ១ ជាមួយ Slide ទាំង ១៣** ក្នុងឯកសារ **`ThayWatch_Presentation.pptx`** និងការបង្ហាញផ្ទាល់លើ Browser (`http://localhost:3000`) ដើម្បីឱ្យងាយស្រួលអាន និយាយរលូន និងដឹងច្បាស់ថាពេលណាត្រូវប្ដូរ Slide (រយៈពេលសរុបប្រហែល **៨ ទៅ ១០ នាទី** រួមទាំង Live Demo)។

---

## ការរៀបចំមុនឡើងបង្ហាញ (២ នាទីមុនចាប់ផ្ដើម)

1. បើកឯកសារ **`ThayWatch_Presentation.pptx`** ជាមុន ហើយដាក់នៅ Slide ទី ១។
2. បើក Terminal ក្នុង Folder គម្រោង រួចដំណើរការ៖
   ```bash
   npm run dev
   ```
3. បើក **`http://localhost:3000`** នៅលើ **Google Chrome** ឬ **Microsoft Edge** (ទុកក្នុង Window មួយទៀត ដើម្បីងាយ `Alt + Tab` ពេលដល់ **Slide 12: Live Demo**)។
4. **សំខាន់៖** ចុច **Logout (ចាកចេញពីគណនី)** ជាមុនសិន ដើម្បីឱ្យពេល Demo អាចបង្ហាញមុខងារការពារទំព័រ (Auth Guard / Redirect ទៅ `/login`) ជូនលោកគ្រូ/អ្នកគ្រូមើលផ្ទាល់។

---

## ផ្នែកទី ១៖ ការធ្វើបទបង្ហាញតាម Slide (Slide 01 – Slide 11)

### Slide 01 — Cover Slide: ThayWatch *(~20 វិនាទី)*
**[លើ Slide]៖** ចំណងជើង *ThayWatch*, ស្លាក *RUPP • Year 3 Web Frontend*, បច្ចេកវិទ្យាស្នូល និង Poster ភាពយន្ត ៣ សន្លឹក។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ជម្រាបសួរលោកគ្រូ អ្នកគ្រូ និងមិត្តរួមថ្នាក់ទាំងអស់គ្នា! ថ្ងៃនេះក្រុមយើងខ្ញុំសូមធ្វើបទបង្ហាញអំពីគម្រោង Web Frontend ឆ្នាំទី ៣ ដែលមានឈ្មោះថា **ThayWatch**។
>
> **ThayWatch** គឺជាគេហទំព័រស្វែងរកភាពយន្ត និងរឿងភាគ មើល Trailer និងគ្រប់គ្រងបញ្ជីរឿងដែលចូលចិត្ត (Watchlist) ដែលត្រូវបានអភិវឌ្ឍដោយប្រើ **Next.js 16**, **React 19**, **Tailwind CSS v4** និងគាំទ្រ **២ ភាសា គឺអង់គ្លេស និងខ្មែរ**។»

👉 *(ចុចប្ដូរទៅ Slide 02)*

---

### Slide 02 — OUR TEAM (`សមាជិកក្រុម`) *(~25 វិនាទី)*
**[លើ Slide]៖** កាតរូបភាព Avatar និងឈ្មោះសមាជិកក្រុមទាំង ៧ នាក់ (ជួរលើ ៣ នាក់ + ជួរក្រោម ៤ នាក់)។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «មុននឹងចូលទៅកាន់ព័ត៌មានលម្អិតនៃគម្រោង ខ្ញុំសូមណែនាំសមាជិកក្រុមទាំង ៧ នាក់របស់យើង ដែលបានសហការគ្នារចនា UI/UX អភិវឌ្ឍមុខងារនីមួយៗ ប្រព័ន្ធភាសាខ្មែរ-អង់គ្លេស និងធ្វើតេស្តគេហទំព័រ ThayWatch នេះឡើង។»

👉 *(ចុចប្ដូរទៅ Slide 03)*

---

### Slide 03 — `01 / OVERVIEW`: Project Overview & Core Objectives *(~35 វិនាទី)*
**[លើ Slide]៖** កាតសង្ខេប ៤ (`10+ Pages`, `9 Modules`, `EN & ខ្មែរ`, `Dark & Light`), ប្រអប់ *Why ThayWatch?* និង *Frontend Engineering Goals*។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ចូលមកដល់ Slide ទី ៣ នេះគឺជាទិដ្ឋភាពទូទៅ និងគោលបំណងសំខាន់ៗនៃគម្រោង៖
> - គេហទំព័ររបស់យើងមានទំព័រសរុបជាង **១០ ទំព័រ** បែងចែកជា **៩ Feature Modules** គាំទ្រទាំង **ភាសាអង់គ្លេស-ខ្មែរ** និងមាន **Dark/Light Mode** ជាមួយ Animation រលូន។
> - ចំណុចសំខាន់ដែលខ្ញុំផ្ដោតលើផ្នែក Frontend គឺការបង្កើតបទពិសោធន៍ស្វែងរកភាពយន្តដ៏រហ័ស ការប្រើប្រាស់ **React Hook Form + Zod** សម្រាប់ត្រួតពិនិត្យទិន្នន័យក្នុងគ្រប់ Form ទាំងអស់ និងការធ្វើឱ្យទិន្នន័យដូចជា Watchlist, Session, Theme និងភាសា ធ្វើបច្ចុប្បន្នភាពរួមគ្នា (Sync) គ្រប់ទំព័រ។»

👉 *(ចុចប្ដូរទៅ Slide 04)*

---

### Slide 04 — `02 / TECH STACK`: Modern Web Frontend Technology Stack *(~35 វិនាទី)*
**[លើ Slide]៖** កាតបច្ចេកវិទ្យាទាំង ៦ (Next.js 16.3.5, React 19 + TS 5, Tailwind CSS v4, Framer Motion 13, RHF + Zod v4, Lucide + Google Sans)។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ចំពោះបច្ចេកវិទ្យាដែលខ្ញុំបានប្រើប្រាស់ក្នុងគម្រោងនេះរួមមាន៖
> - **Next.js 16.3.5 (App Router)** ជាមួយ **React Compiler** និង **React 19 + TypeScript 5** ដើម្បីធានាភាពត្រឹមត្រូវនៃ Type និងល្បឿនដំណើរការ។
> - **Tailwind CSS v4** សម្រាប់រចនា Responsive UI និង Dark Mode។
> - **Framer Motion 13** រួមជាមួយ **View Transitions API** សម្រាប់បង្កើត Animation និង Effect ប្ដូរ Theme។
> - **React Hook Form + Zod v4** សម្រាប់ Form Validation នៅលើ Login, Register, Review និង Modal បន្ថែមទិន្នន័យ។
> - និងប្រើ **Lucide Icons** ព្រមទាំងពុម្ពអក្សរ **Geist** (អង់គ្លេស) និង **Google Sans** សម្រាប់អក្សរខ្មែរ។»

👉 *(ចុចប្ដូរទៅ Slide 05)*

---

### Slide 05 — `03 / ARCHITECTURE`: Feature-Based Codebase Architecture *(~40 វិនាទី)*
**[លើ Slide]៖** រចនាសម្ព័ន្ធ Folder `src/` នៅខាងឆ្វេង និង Layer ទាំង ៣ នៅខាងស្ដាំ។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «នៅ Slide ទី ៥ នេះ បង្ហាញពីរចនាសម្ព័ន្ធកូដរបស់គម្រោង ដែលខ្ញុំបានរៀបចំតាមបែប **Feature-Based Architecture** ដោយបែងចែកជា ៣ ស្រទាប់ធំៗ៖
> 1. **Route Layer (`src/app/`)៖** ជាទំព័រ App Router សម្រាប់បើកផ្លូវ (Routes) រួមទាំង Dynamic Route ដូចជា `/actors/[id]` និង RootLayout ដែលដាក់ `I18nProvider`, `Navbar` និង `Footer`។
> 2. **Domain Feature Layer (`src/features/`)៖** បែងចែកជា ៩ Module ដាច់ដោយឡែកពីគ្នា ដូចជា `auth`, `home`, `movies`, `genres`, `actors`, `watchlist`, `profiles`, `dashboard` និង `shared` ដោយ Module នីមួយៗមាន Components, Hooks, Schema និង Mock Data ផ្ទាល់ខ្លួន។
> 3. **Shared UI & i18n (`src/components/` & `src/i18n/`)៖** ផ្ទុក Component រួម (Button, Input, LanguageSwitcher) និងវចនានុក្រមភាសា។ រចនាសម្ព័ន្ធនេះធ្វើឱ្យងាយស្រួលថែទាំ និងងាយភ្ជាប់ Backend API នៅថ្ងៃក្រោយ។»

👉 *(ចុចប្ដូរទៅ Slide 06)*

---

### Slide 06 — `04 / USER FLOW`: Application Sitemap & Auth-Gated Navigation *(~35 វិនាទី)*
**[លើ Slide]៖** ដ្យាក្រាមលំហូរពី `/` → `/login` (Auth Gate) → ទំព័រទាំង ៦ (`/home`, `/movies`, `/genres`, `/actors`, `/watchlist`, `/profiles`) + `Ctrl+K Search`។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ចំពោះលំហូរនៃការប្រើប្រាស់ (User Flow) នៅពេលអ្នកប្រើប្រាស់ចូលមកដំបូង គាត់នឹងឃើញទំព័រ **Landing Showcase (`/`)**។
> - ប្រសិនបើគាត់មិនទាន់ Login ហើយចុចលើ Link ណាមួយនៅលើ Navbar, Footer ឬ Ctrl+K Search ប្រព័ន្ធនឹងបញ្ជូនគាត់ទៅទំព័រ **`/login`** ដោយភ្ជាប់ **`?redirect=<ទំព័រដែលគាត់ចុច>`**។
> - ក្រោយពី Login ជោគជ័យ ប្រព័ន្ធនឹងបញ្ជូនគាត់ត្រឡប់ទៅទំព័រនោះវិញដោយស្វ័យប្រវត្តិ ដែលរួមមានទំព័រសំខាន់ៗទាំង ៦ ដូចបង្ហាញនៅខាងក្រោមនេះគឺ `/home`, `/movies`, `/genres`, `/actors`, `/watchlist` និង `/profiles`។»

👉 *(ចុចប្ដូរទៅ Slide 07)*

---

### Slide 07 — `05 / SHOWCASE & HOME`: Landing Showcase & Home Discovery Feed *(~35 វិនាទី)*
**[លើ Slide]៖** រូបភាព Showcase ខាងឆ្វេង + មុខងារទំព័រ Landing (`/`) និង Home Feed (`/home`) ខាងស្ដាំ។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «នៅ Slide ទី ៧ នេះបង្ហាញពីទំព័រដំបូងទាំងពីរ៖
> - **ទំព័រ Landing (`/`)៖** បង្ហាញរឿងលេចធ្លោ (*Study Group*) មានតារាសម្ដែង បញ្ជីភាគ Season 1 និងកងរង្វង់ភាពយន្តពិសេស **Selected Films Arc**។
> - **ទំព័រ Home (`/home`)៖** មានផ្ទាំង **HeroBanner** ដែលប្ដូររឿងដោយស្វ័យប្រវត្តិរៀងរាល់ ១០ វិនាទី ជាមួយប្រអប់ *Up Next* ព្រមទាំងផ្នែក **Trending Now**, **Top Rated**, **Coming Soon** និង **WatchModal** សម្រាប់បើកមើល Trailer ភ្លាមៗដោយមិនបាច់ចេញពីទំព័រ។»

👉 *(ចុចប្ដូរទៅ Slide 08)*

---

### Slide 08 — `06 / CATALOG & GENRES`: Movies Catalog, Detail Reviews & Interactive Genres *(~40 វិនាទី)*
**[លើ Slide]៖** ជួរឈរឆ្វេង `/movies` និងជួរឈរស្ដាំ `/genres`។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «បន្តមក Slide ទី ៨ គឺជាមុខងារស្វែងរកភាពយន្តស្នូលចំនួនពីរ៖
> - នៅទំព័រ **`/movies`** ខ្ញុំបានសរសេរ Custom Hook `useMoviesFilter` សម្រាប់ស្វែងរក និងច្រោះតាមប្រភេទរឿង ឆ្នាំ ភាសា តម្រៀបតាមពិន្ទុ និងមាន Pagination។ ពេលចុចលើរឿងណាមួយ វានឹងបើក **MovieDetailPage** ដែលមានសាច់រឿង តារាសម្ដែង ក្រាហ្វពិន្ទុ និង **Review Form** ឱ្យអ្នកប្រើប្រាស់បញ្ចេញមតិវាយតម្លៃបានភ្លាមៗ។
> - នៅទំព័រ **`/genres`** កាតប្រភេទរឿងនីមួយៗមាន Animation ពន្លា Poster ជា 3D ពេលដាក់ Mouse លើ ហើយអ្នកប្រើប្រាស់អាចចុចបើកមើលរឿងក្នុងប្រភេទនោះ មើល Trailer និងអាចបន្ថែមប្រភេទរឿងថ្មី (`Add Genre`) ឬបន្ថែមភាពយន្តថ្មី (`Add Film`) បានផងដែរ។»

👉 *(ចុចប្ដូរទៅ Slide 09)*

---

### Slide 09 — `07 / CORE FEATURES`: Actors Directory, Watchlist & User Profile *(~40 វិនាទី)*
**[លើ Slide]៖** កាត ៣ ជួរឈរ (`/actors`, `/watchlist`, `/profiles`)។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «នៅ Slide ទី ៩ បង្ហាញពីមុខងារសំខាន់ៗ ៣ ទៀត៖
> 1. **Actors (`/actors` & `/actors/[id]`)៖** បញ្ជីតារាសម្ដែងដែលអាចស្វែងរកតាមឈ្មោះ សញ្ជាតិ (ទាំងខ្មែរ និងអង់គ្លេស) ឬរឿងល្បី មាន Modal បន្ថែមតារាថ្មី និងពេលចុចចូលនឹងទៅទំព័រលម្អិត `/actors/[id]` ដែលបង្ហាញជីវប្រវត្តិ និងស្នាដៃភាពយន្ត។
> 2. **Watchlist (`/watchlist`)៖** រក្សាទុកភាពយន្តដែលបានចុច Bookmark ក្នុង `localStorage` គណនារយៈពេលមើលប៉ាន់ស្មាន (Est. Watch Time) និងមាន Filter ច្រោះតាមប្រភេទ និងឆ្នាំ។
> 3. **User Profile (`/profiles`)៖** ផ្ទាំង Dashboard របស់អ្នកប្រើប្រាស់ ដែលបង្ហាញព័ត៌មានគណនី បញ្ជីរឿងតាមប្រភេទ ការកែប្រែ Profile និងប៊ូតុងចាកចេញ។»

👉 *(ចុចប្ដូរទៅ Slide 10)*

---

### Slide 10 — `08 / BILINGUAL i18n`: English & Khmer (ភាសាខ្មែរ) Localization System *(~40 វិនាទី)*
**[លើ Slide]៖** របៀបដំណើរការ `src/i18n/` ខាងឆ្វេង + តារាងប្រៀបធៀបភាសា EN / ខ្មែរ ខាងស្ដាំ។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ចំណុចពិសេសមួយទៀតនៅ Slide ទី ១០ គឺប្រព័ន្ធ **២ ភាសា (អង់គ្លេស និងខ្មែរ)** ដែលខ្ញុំបានបង្កើតក្នុង `src/i18n/` ដោយមិនចាំបាច់ពឹង Library ខាងក្រៅ៖
> - អ្នកប្រើប្រាស់អាចចុចប៊ូតុង **`EN` / `ខ្មែរ`** នៅលើ Navbar ឬ Mobile Menu ដើម្បីប្ដូរភាសាភ្លាមៗដោយមិនបាច់ Reload ទំព័រ ហើយវារក្សាទុកទាំងក្នុង `localStorage` និង Cookie (`NEXT_LOCALE`)។
> - ពេលប្រើភាសាខ្មែរ គេហទំព័រនឹងប្រើពុម្ពអក្សរ **Google Sans (Khmer subset)** ឱ្យស្អាត និងងាយអាន។
> - អ្វីដែលសំខាន់ គឺយើងបកប្រែតែ UI, ប៊ូតុង, ប្រភេទរឿង (*សកម្មភាព, រន្ធត់, កំប្លែង*) និងសញ្ជាតិតារា (*កូរ៉េខាងត្បូង*) ចំណែក **ឈ្មោះតារាសម្ដែង និងចំណងជើងភាពយន្ត** ត្រូវបានរក្សាទុកជាភាសាដើមឱ្យនៅត្រឹមត្រូវ។»

👉 *(ចុចប្ដូរទៅ Slide 11)*

---

### Slide 11 — `09 / UX & ENGINEERING`: UX Craft, State Persistence & Engineering Highlights *(~35 វិនាទី)*
**[លើ Slide]៖** កាត ៤ ចំណុច (Circular Theme Reveal, Cross-Component State Sync, Next.js 16 SSR Hydration Safety, Consistent Auth Protection)។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ចំពោះបច្ចេកទេសដោះស្រាយបញ្ហានៅពីក្រោយ UI នៅ Slide ទី ១១ នេះមាន ៤ ចំណុចសំខាន់ៗ៖
> 1. **Circular Theme Reveal៖** ប្រើ `document.startViewTransition` ដើម្បីបង្កើត Animation ប្ដូរ Dark/Light Mode ពង្រីកជារង្វង់ចេញពីប៊ូតុងដែលចុច។
> 2. **Cross-Component State Sync៖** ប្រើ `localStorage` រួមជាមួយ Custom Window Events ដើម្បីឱ្យ Watchlist, Login និងភាសា Update ព្រមគ្នានៅគ្រប់ Component។
> 3. **Next.js 16 SSR Hydration Safety៖** អាន `localStorage` តែនៅក្នុង `useEffect` ដើម្បីការពារកុំឱ្យកើត Hydration Mismatch Error។
> 4. **Consistent Auth Protection៖** ទាំង Navbar, Footer, Landing និង SearchModal សុទ្ធតែត្រួតពិនិត្យសិទ្ធិ Login ដូចគ្នាទាំងអស់។»

👉 *(ចុចប្ដូរទៅ Slide 12 — ត្រៀមបើក Browser ធ្វើ Live Demo)*

---

## ផ្នែកទី ២៖ ការបង្ហាញផ្ទាល់លើ Browser (Slide 12 — Live Demo)

### Slide 12 — `10 / LIVE DEMO`: Live Demo Walkthrough & Demo Accounts *(~3 ទៅ 4 នាទី)*
**[លើ Slide]៖** ជំហានទាំង ៥ នៃការ Demo + តារាង Demo Accounts (`alex@ThayWatch.com` / `alex1234`, `mia@ThayWatch.com` / `mia2024`, `ryan@ThayWatch.com` / `ryan2024`) និង Shortcut (`Ctrl+K`, `ESC`)។

**🗣️ អ្វីដែលត្រូវនិយាយមុនប្ដូរទៅ Browser៖**
> «ឥឡូវនេះនៅ Slide ទី ១២ ខ្ញុំសូមប្ដូរទៅកាន់ Browser (`http://localhost:3000`) ដើម្បីបង្ហាញដំណើរការផ្ទាល់តាមជំហានទាំង ៥ នេះជូនលោកគ្រូ/អ្នកគ្រូទស្សនា។»

👉 *(ចុច `Alt + Tab` បើក Browser `http://localhost:3000` ហើយអនុវត្តតាមជំហាន 01 ដល់ 05 ដូចលើ Slide 12)*

#### ជំហាន 01 — Landing & Auth Guard (`http://localhost:3000`)
- **[សកម្មភាព]៖** អូសមើលទំព័រ Landing (*Study Group*, Cast, Episodes, Selected Films Arc) រួចអូសដល់ **Footer ខាងក្រោម** ឬលើ **Navbar** ហើយចុចលើ **`Movies`** (ខណៈមិនទាន់ Login)។
- **🗣️ និយាយ៖** «ដូចលោកគ្រូឃើញស្រាប់ ពេលមិនទាន់ Login ហើយខ្ញុំចុចចូល `Movies` ប្រព័ន្ធនឹងបញ្ជូនមក `/login?redirect=%2Fmovies` ដោយស្វ័យប្រវត្តិ។»

#### ជំហាន 02 — Quick Sign-In (`/login`)
- **[សកម្មភាព]៖** សាកចុច **Sign In** ទាំងប្រអប់ទទេ ដើម្បីបង្ហាញ Zod Validation រួចចុចជ្រើសរើស **Demo Account (`Alex Morgan` — `alex@ThayWatch.com` / `alex1234`)** ឬចុច **Quick login**។
- **🗣️ និយាយ៖** «Form មាន Zod ត្រួតពិនិត្យភ្លាមៗ ហើយពេលខ្ញុំចុចចូលតាមគណនី Alex Morgan វាបញ្ជូនខ្ញុំចូលទៅទំព័រ `/movies` ដែលខ្ញុំចង់ចូលមុននេះវិញភ្លាម។»

#### ជំហាន 03 — Switch Theme & Khmer (`Navbar`)
- **[សកម្មភាព]៖** ចុចប៊ូតុង **ព្រះអាទិត្យ/ព្រះចន្ទ** បង្ហាញ Circular Reveal Animation បន្ទាប់មកចុចប៊ូតុង **`ខ្មែរ`** នៅលើ Navbar។
- **🗣️ និយាយ៖** «នេះគឺជា Animation ប្ដូរ Dark/Light Mode និងការប្ដូរមកភាសាខ្មែរភ្លាមៗជាមួយពុម្ពអក្សរ Google Sans។»

#### ជំហាន 04 — Home, Movies Catalog, Genres & Actors
- **[សកម្មភាព]៖**
  1. ចូល **`Home`** (`/home`) → បង្ហាញ HeroBanner, Trending និងចុច **Watch Trailer** បើក `WatchModal` រួចចុច `ESC` បិទវិញ។
  2. ចូល **`Movies`** (`/movies`) → សាកច្រោះ Filter, ចុច **Bookmark** រឿង ១–២, ចុចបើក **Movie Detail** និងបង្ហាញ **Review Form**។
  3. ចូល **`Genres`** (`/genres`) → ដាក់ Mouse លើកាតបង្ហាញ Poster 3D និងភាសាខ្មែរ (*សកម្មភាព, រន្ធត់, កំប្លែង*) រួចចុចបើកកាតមួយមើល `GenreDetailModal` និងប៊ូតុង `បន្ថែមប្រភេទរឿង`។
  4. ចូល **`Actors`** (`/actors`) → បង្ហាញកាតតារា (សញ្ជាតិជាភាសាខ្មែរ តែឈ្មោះតារា និងរឿងរក្សាជាអង់គ្លេស) រួចចុចលើតារាម្នាក់ចូល **`/actors/[id]`**។
- **🗣️ និយាយ៖** «លោកគ្រូអាចឃើញថាគ្រប់ទំព័រ ទាំង Home, Movies, Genres និង Actors សុទ្ធតែដំណើរការរលូន មាន Filter, Modal បន្ថែមទិន្នន័យ និងគាំទ្រភាសាខ្មែរពេញលេញ។»

#### ជំហាន 05 — `Ctrl + K` Search, Watchlist & User Profile
- **[សកម្មភាព]៖**
  1. ចុច **`Ctrl + K`** បើក Global Search សាកវាយឈ្មោះរឿង រួចចុច `ESC` បិទវិញ។
  2. ចូល **`Watchlist`** (`/watchlist`) បង្ហាញរឿងដែលបាន Bookmark និងរយៈពេលមើលប៉ាន់ស្មាន។
  3. ចុចលើ **Avatar (`Alex`)** នៅជ្រុងស្ដាំលើ Navbar ចូល **`/profiles`** បង្ហាញ Profile Dashboard។
- **🗣️ និយាយ៖** «ចុងក្រោយ យើងមាន Shortcut `Ctrl + K` សម្រាប់ស្វែងរករហ័ស មានទំព័រ Watchlist ដែល Sync ជាមួយការ Bookmark របស់យើង និងមានទំព័រ Profile Dashboard សម្រាប់គ្រប់គ្រងព័ត៌មានអ្នកប្រើប្រាស់។»

👉 *(ចុច `Alt + Tab` ត្រឡប់ទៅ PowerPoint ហើយចុចប្ដូរទៅ Slide 13)*

---

## ផ្នែកទី ៣៖ ទិសដៅអនាគត និងបិទបញ្ចប់ (Slide 13)

### Slide 13 — `11 / ROADMAP & Q&A`: Future Enhancements & Thank You *(~30 វិនាទី)*
**[លើ Slide]៖** កាតអនាគតទាំង ៣ (Live TMDB/Backend API, Real Auth & DB, Streaming & Social) និងផ្ទាំង *Thank You for Listening!*។

**🗣️ អ្វីដែលត្រូវនិយាយ៖**
> «ត្រឡប់មក Slide ចុងក្រោយ Slide ទី ១៣៖ ដោយសារកូដរបស់យើងបានបែងចែក Mock Data តាម Feature រួចស្រេច ជំហានបន្ទាប់សម្រាប់អភិវឌ្ឍបន្តគឺ៖
> 1. ភ្ជាប់ **TMDB API ឬ Backend REST API** ពិតប្រាកដជំនួស Mock Data។
> 2. ប្រើប្រាស់ **Authentication ពិត (JWT / NextAuth)** និង **Database (PostgreSQL / Prisma)** ដើម្បីរក្សាទុកគណនី Review និង Watchlist លើ Server។
> 3. បន្ថែមប្រព័ន្ធចាក់វីដេអូ Streaming និងការណែនាំភាពយន្តតាមចំណង់ចំណូលចិត្តអ្នកប្រើប្រាស់។
>
> បទបង្ហាញរបស់ខ្ញុំសូមបញ្ចប់តែត្រឹមនេះ។ សូមអរគុណលោកគ្រូ អ្នកគ្រូ និងមិត្តរួមថ្នាក់ដែលបានយកចិត្តទុកដាក់ស្ដាប់! តើមានសំណួរ ឬមតិកែលម្អអ្វីដែរឬទេ?»

---

## សំណួរ-ចម្លើយត្រៀមសម្រាប់ Q&A (ពេលលោកគ្រូ/អ្នកគ្រូសួរ)

1. **សំណួរ៖ តើទិន្នន័យទាំងអស់រក្សាទុកនៅឯណា បើអត់ទាន់មាន Backend Database?**
   - **ចម្លើយ៖** ទិន្នន័យគំរូដើម (Mock Data) ត្រូវបានបែងចែកតាម Feature នីមួយៗក្នុង `src/features/*/data.ts` ឬ `service.ts`។ ចំណែកទិន្នន័យសកម្មភាពអ្នកប្រើប្រាស់ ដូចជា គណនី Login (`ThayWatch_session`), បញ្ជី Watchlist (`ThayWatch_watchlist`), ភាសា (`ThayWatch_locale`) និង Theme (`theme`) ត្រូវបានរក្សាទុកក្នុង Browser `localStorage` និង Sync រវាង Component តាម Custom Window Events។

2. **សំណួរ៖ ធ្វើម៉េចទើបប្រើ `localStorage` ក្នុង Next.js 16 មិនឱ្យជួប Hydration Error?**
   - **ចម្លើយ៖** មិនអាន `localStorage` នៅពេល Server Render ឬក្នុង `useState(() => ...)` ផ្ទាល់ទេ គឺកំណត់តម្លៃដំបូងឱ្យដូចគ្នារវាង Server និង Client រួចទើបអានពី `localStorage` នៅក្នុង `useEffect` បន្ទាប់ពី Component បាន Mount រួច។

3. **សំណួរ៖ តើប្រព័ន្ធប្ដូរភាសាខ្មែរ (i18n) ធ្វើឡើងយ៉ាងដូចម្ដេច?**
   - **ចម្លើយ៖** ខ្ញុំបានបង្កើត Folder `src/i18n/` ដែលមាន `en.json` និង `kh.json` រួមជាមួយ `I18nProvider` និង Hook `useTranslations()`។ ពេលប្ដូរភាសា វាប្ដូរ State ភ្លាមៗ រក្សាទុកក្នុង `localStorage` + Cookie `NEXT_LOCALE` និងប្ដូរ `data-locale="kh"` លើ `<html>` ដើម្បីប្រើពុម្ពអក្សរ **Google Sans** សម្រាប់ភាសាខ្មែរ។

4. **សំណួរ៖ តើប្រើអ្វីសម្រាប់ធ្វើ Form Validation?**
   - **ចម្លើយ៖** ប្រើ **React Hook Form** រួមជាមួយ **Zod v4** (`@hookform/resolvers/zod`) នៅគ្រប់ Form ទាំងអស់ ដូចជា Login, Register, Review Form, Edit Profile និង Modal បន្ថែមភាពយន្ត/ប្រភេទរឿង/តារាសម្ដែង ដោយសារកំហុស (Error Messages) ក៏ត្រូវបានបកប្រែជាភាសាខ្មែរដែរ។
