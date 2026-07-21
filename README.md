# mytick-mobile

Mobile app for MyTick built with Expo.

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
