# Google Play — Apologists / Апологети

| Field | Value |
|---|---|
| Package | ua.famous37.apologists |
| Version | 1.0.1 |
| Version code | 10005 |
| Target SDK | 36 |
| Category | Books & Reference |
| Pricing | Free |
| Ads | No |
| Account required | No |
| Privacy policy | https://famous37.github.io/kalendar-upckp-android/privacy-apologety.html |

## Submission files

- [Signed AAB](https://github.com/famous37/apologists-upckp-android/releases/download/apologists-v1.0.1/Apologists-1.0.1-signed.aab)
- [English listing](listing-en.txt) and [Ukrainian listing](listing-uk.txt)
- [512 × 512 icon](icon.png)
- [Store archive](https://github.com/famous37/apologists-upckp-android/releases/download/apologists-v1.0.1/store-listing.zip): feature graphic 1024 × 500 and 20 localized phone/tablet captures, five per language and screen size. Use the updated listing files from this repository rather than any earlier copies in the release archive.

Use separate localized screenshots for en-US and uk-UA (select Ukrainian in Play Console). Captures are from the actual bundled HTML reader in Chromium, not from a physical Android device. Check the native appearance before submission.

## App content and privacy

Google Play AAB excludes the external updater and network permissions. No ads, analytics, accounts or developer-side data collection/sharing are implemented. Data safety responses should reflect the actual Play build, including Android backup and user-directed sharing as described in the privacy policy. Complete the rating questionnaire and choose the actual intended audience. Retain the publisher's permission to distribute the Ukrainian translations.

Add your real support email in Play Console. Complete any account-specific testing requirements and Play App Signing enrollment before production submission.

## Signing and future updates

The published APK and AAB have been verified using the existing permanent certificate. Future independent builds require the same four repository secrets: ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD. Do not generate a replacement key. Configure them privately under Settings → Secrets and variables → Actions. The existing published AAB is not affected by missing repository secrets.

Official requirements: https://support.google.com/googleplay/android-developer/answer/9859152 and https://support.google.com/googleplay/android-developer/answer/9866151.
