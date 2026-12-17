# نخبة سلة — ثيم احترافي (React)

ثيم «نخبة» لمتاجر سلة، مبني على قالب رائد الرسمي (`@salla.sa/theme-raed@1.0.64`) بمحرك
`@salla.sa/twilight-theme-engine` (React 19 + TanStack Start). هذا هو النوع (`"type": "react"`)
الذي تقبله بوابة الشركاء حاليًا.

## ما أضافه «نخبة» فوق رائد
- **شريط إعلانات علوي** قابل للإغلاق (إعدادات: التفعيل، النص، الشارة).
- **لون ذهبي/تمييز** قابل للتعديل (`accent_color`). اللون الأساسي يؤخذ من لون المتجر في لوحة سلة.
- **عناصر للصفحة الرئيسية** يرتبها التاجر من محرر الثيم:
  - واجهة نخبة مع عدّاد العروض (`nukhba-hero`)
  - شريط المزايا (`nukhba-features`)
  - التصنيفات المميزة (`nukhba-categories`)
  - قصة العلامة والإحصائيات (`nukhba-story`)
  - الأسئلة الشائعة (`nukhba-faq`)
- آراء العملاء (عنصر رائد) بنصوص نخبة الافتراضية، وتنسيق فاخر لبطاقات المنتجات.

الملفات: `app/components/nukhba/`، `app/components/home/nukhba/`، `app/styles/04-components/nukhba.scss`.

## التشغيل محليًا
```bash
pnpm install
pnpm dev        # ثم افتح /ar
```

## التحقق
```bash
pnpm build
pnpm typecheck
pnpm test
pnpm check:manifest
```

## الاستيراد في بوابة الشركاء
1. ارفع المجلد إلى مستودع GitHub (الرابط في `twilight.json` هو `abdulraheem81/nukhba-salla-react`).
2. بوابة الشركاء ← ثيماتي ← استيراد قالب ← اختر المستودع.
