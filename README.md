# BONA Roblox

A mobile-first Android Lua workspace with a local script editor, save support, and an embedded standard-Lua sandbox.

## Download the APK
Every push to `main` triggers **Build Android APK**. Open the repository's **Actions** tab, select the latest successful run, and download the `BONA-Roblox-debug-apk` artifact.

## Compatibility
The embedded runtime is Fengari (standard Lua), not Roblox Luau. It does not provide Roblox APIs such as `game`, `workspace`, `Instance`, or Roblox services, and it does not inject into or modify the official Roblox app. Use Roblox Studio to run and test scripts in your own Roblox experiences.

## Local build
Install Node.js 20, Gradle 8.9, Android SDK platform 35 and build tools. Run `npm install && npm run build`, copy `dist/` into `android/app/src/main/assets/www/`, then run `gradle assembleDebug` from `android/`.
