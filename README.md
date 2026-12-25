# أبو يمن بلاس — Android / Expo

هذا المشروع هو نسخة Android/Expo من تطبيق أبو يمن بلاس. يحتوي الآن على مجلد `android/` مولّد من Expo، لذلك يمكن بناؤه محليًا عبر Gradle أو تلقائيًا عبر GitHub Actions.

## البناء عبر GitHub Actions

1. ارفع محتويات هذا المشروع إلى مستودع GitHub.
2. افتح تبويب **Actions**.
3. شغّل workflow باسم **Build Android APK** من خلال **Run workflow**.
4. بعد نجاح البناء، افتح صفحة التشغيل ثم قسم **Artifacts** وحمّل `abu-yemen-plus-apk`.
5. فك ضغط artifact وستجد ملف APK.

## البناء المحلي

```bash
npm ci
cd android
./gradlew assembleRelease --no-daemon
```

سيظهر الملف في:

`android/app/build/outputs/apk/release/app-release.apk`

يمكن تغيير رابط التطبيق عبر متغير البيئة `EXPO_PUBLIC_WEB_APP_URL`. إذا لم يُضبط، يستخدم التطبيق رابط المعاينة الافتراضي في `App.js`.

هذه البيئة لا تحتوي Android SDK كاملًا لإخراج APK ثنائي هنا، لكن ملفات Android وGradle وGitHub Actions أصبحت مضمنة في المشروع.
