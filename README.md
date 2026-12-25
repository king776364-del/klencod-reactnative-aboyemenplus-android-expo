# أبو يمن بلاس — Android / Expo

هذا المشروع هو غلاف Expo Android لتطبيق أبو يمن بلاس الحالي. يفتح نسخة الويب المتجاوبة داخل WebView مع دعم الرجوع، إعادة التحميل، شاشة التحميل، وتعامل أفضل مع الروابط الخارجية.

## التشغيل المحلي

```bash
npm install
npx expo start
```

## إخراج APK عبر EAS

1. ثبّت EAS CLI: `npm install -g eas-cli`
2. سجّل الدخول: `eas login`
3. أنشئ بناء Android تجريبي: `eas build -p android --profile preview`
4. بعد انتهاء البناء، نزّل ملف APK من رابط EAS.

يمكن تغيير رابط التطبيق عبر متغير البيئة `EXPO_PUBLIC_WEB_APP_URL`. إذا لم يُضبط، يستخدم التطبيق رابط المعاينة الافتراضي المعرّف في `App.js`.

ملاحظة: هذه البيئة لا تحتوي Android SDK أو Gradle، لذلك لم يتم إخراج ملف APK ثنائي داخل Sandbox. المشروع جاهز للبناء عبر EAS أو Android Studio.
