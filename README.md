# CS 512 Mobile App Development Project

This repository contains a simple Expo mobile application built for the CS 512 Mobile App Development course. The app demonstrates Expo, React Native, and a straightforward matching app implementation without any advanced game complexity.

## Features

- Built with Expo and React Native
- Uses Expo Router for app navigation
- Supports Android and web development
- Includes splash screen and adaptive Android icon support
- TypeScript-based configuration

## Setup

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Open the app on a device or emulator from the Expo CLI menu.

## Development commands

- Start Android

  ```bash
  npm run android
  ```

- Start iOS

  ```bash
  npm run ios
  ```

- Start web

  ```bash
  npm run web
  ```

- Lint project

  ```bash
  npm run lint
  ```

## Project structure

- `app/` – main app routes and screens
- `components/` – reusable UI components
- `constants/` – theme values and shared constants
- `hooks/` – custom hooks
- `assets/` – images and splash assets

## Build Android APK

1. Install EAS CLI

   ```bash
   npm install --global eas-cli
   ```

2. Log in to Expo

   ```bash
   eas login
   ```

3. Build Android APK

   ```bash
   eas build --platform android --profile preview
   ```

4. Download the APK from the URL provided after the build completes.

## Notes

- Update the `android.package` field in `app.json` with a unique package identifier before building.
- This project is intended as a CS 512 coursework submission and demonstrates a small, interactive mobile app.
