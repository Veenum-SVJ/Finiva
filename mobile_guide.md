# Finiva Mobile App Guide

## Android

1. **Open Android Studio**.
2. Select **Open** and navigate to `:\Projects AntiGravity\Finiva\android`.
3. Wait for Gradle Sync to complete.
4. Connect an Android device or create an Emulator.
    - **Physical Device Setup**:
        1. On your phone, go to **Settings > About Phone** and tap **Build Number** 7 times to enable Developer Options.
        2. Go to **Settings > System > Developer Options** and enable **USB Debugging**.
        3. Plug device into PC and accept "Allow USB debugging" prompt on phone.
5. Click the **Run** button (green play icon) to launch the app.

## iOS (Requires Mac)

1. Copy the entire project to a Mac environment.
2. Run `npm install` to install dependencies.
3. Run `npx cap sync ios` to update the iOS project.
4. Open the `ios/App` directory in Xcode. You can typically run `open ios/App/App.xcworkspace`.
5. In Xcode, select your **Team** in **Project Settings -> Signing & Capabilities**.
6. Select a Simulator or Device and click **Run**.

## Updating the App

When you make changes to the web app (React code):

1. Run `npx vite build` to rebuild the web assets.
2. Run `npx cap sync` to copy the updated assets to the native Android/iOS projects.
3. Re-run the app from Android Studio or Xcode.
