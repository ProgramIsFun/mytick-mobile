# mytick-mobile

Mobile app for MyTick built with Expo.

## Environment

- **OS:** Ubuntu 24.04.4 LTS
- **Node.js:** v22.20.0
- **npm:** 10.9.3
- **EAS CLI:** 21.0.2
- **Java (OpenJDK):** 17.0.19
- **Android SDK:** ~/android-sdk (Platforms: android-34, android-36)

## Setup

```bash
npm install
```

## Development

```bash
npx expo start
```

## Build APK

```bash
eas build --platform android --profile preview --local
```

This builds an installable `.apk` file locally. Requires Android SDK + JDK installed.

To build on EAS cloud instead (requires Expo account):

```bash
eas build --platform android --profile preview
```
