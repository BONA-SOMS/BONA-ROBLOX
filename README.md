# BONA Roblox

BONA Roblox is a mobile-first companion workspace for scripts and Roblox Studio projects.

## Features
- Local script library and editor.
- Standard Lua sandbox for simple Lua practice (not a Roblox runtime).
- Luau-oriented snippets and API reference in the editor.
- Android floating companion panel (requires the user to grant Android's display-over-other-apps permission).
- Roblox Studio plugin in `studio-plugin/BONAStudioPlugin.lua` to load and update Script/LocalScript source in your own Studio experience.
- GitHub Actions builds the Android debug APK.

## Roblox compatibility
The Android app does not attach to, inject into, modify, or execute code inside the official Roblox mobile client. The floating panel is a companion overlay only. Actual Roblox Luau script editing and application to a project is provided by the Studio plugin, which must be used inside Roblox Studio on a supported desktop environment.

The built-in Fengari runner executes standard Lua only. Roblox-specific APIs such as `game`, `workspace`, `Instance`, and Roblox services are available only in Roblox Studio/game runtime, not in the local Lua sandbox.

## Build
Push to `main` or run the **Build Android APK** workflow from the Actions tab. Download the `BONA-Roblox-debug-apk` artifact after a successful run.
