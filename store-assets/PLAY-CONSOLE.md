# Google Play — Apologists / Апологети

| Field | Value |
|---|---|
| Package | ua.famous37.apologists |
| Version | 1.0.3 |
| Version code | 10007 |
| Target SDK | 36 |
| Category | Books & Reference |
| Pricing | Free |
| Ads | No |
| Account required | No |
| Privacy policy | https://famous37.github.io/kalendar-upckp-android/privacy-apologety.html |

## Submission files

- [Signed AAB](https://github.com/famous37/apologists-upckp-android/releases/download/apologists-v1.0.3/Apologists-1.0.3-signed.aab)
- [English listing](listing-en.txt) and [Ukrainian listing](listing-uk.txt)
- [512 × 512 icon](icon.png)
- [Store archive](https://github.com/famous37/apologists-upckp-android/releases/download/apologists-v1.0.3/store-listing.zip): feature graphic 1024 × 500 and 24 localized phone/tablet captures, six per language and screen size. Use the updated listing files from this repository rather than any earlier copies in the release archive.

Use separate localized screenshots for en-US and uk (select Ukrainian in Play Console). Captures are from the actual bundled HTML reader in Chromium, not from a physical Android device. Check the native appearance before submission.

## App content and privacy

Google Play AAB excludes the external updater and network permissions. No ads, analytics, accounts or developer-side data collection/sharing are implemented. Data safety responses should reflect the actual Play build, including Android backup and user-directed sharing as described in the privacy policy. Complete the rating questionnaire and choose the actual intended audience. Retain the publisher's permission to distribute the Ukrainian translations.

Add your real support email in Play Console. Complete any account-specific testing requirements and Play App Signing enrollment before production submission.

## Signing and future updates

Version 1.0.1 was signed using the previous certificate. Starting with 1.0.2, builds require the new dedicated Apologists release key, with pinned SHA-256: `121a6259343dfc66c8e206a3cfeba78556e69abc6cf67063da97313412ec01f7`. Direct APK updates from 1.0.1 signed with the previous key are not compatible. If Play Console already registered the previous upload key, request an upload key reset before uploading the new AAB. This does not change the Play app signing key. The 1.0.3 files are available only after the signed release workflow succeeds. Future independent builds require two repository secrets: ANDROID_KEYSTORE_BASE64 and ANDROID_KEYSTORE_PASSWORD. The alias is fixed to apologists. The supplied dedicated keystore uses the same password for store and key; ANDROID_KEY_PASSWORD is optional and falls back to the store password. Do not generate a replacement key. Configure the two required repository secrets privately under Settings → Secrets and variables → Actions. The previously published 1.0.1 AAB is not affected by missing repository secrets.

Official requirements: https://support.google.com/googleplay/android-developer/answer/9859152 and https://support.google.com/googleplay/android-developer/answer/9866151.
