# BloodConnect

React Native mobile application connecting blood donors with the transfusion needs of the Institute for Blood Transfusion of Bosnia and Herzegovina — faster and more efficiently.

## About the project

Most blood donor and transfusion records in Bosnia and Herzegovina are still managed through outdated, disconnected systems, which can slow down the process of finding the right donor in urgent cases. BloodConnect was built as a high school graduation project to explore how a mobile-first approach, built with React Native and Firebase, can make that connection faster, by putting donor registration, transfusion requests, and live blood supply information directly into people's hands.

The app pulls live public data directly from the Institute for Blood Transfusion of the Federation of Bosnia and Herzegovina ([ztmfbih.ba](https://www.ztmfbih.ba)), so users always see current news and blood reserve levels.

## Features

- **Home** — live news feed pulled directly from ztmfbih.ba, with article previews that open the full story in-browser.
- **Transfusion** — active blood donation requests, with urgent cases visually flagged separately from regular ones.
- **Blood Status** — live blood reserve levels per blood type, sourced directly from the ztmfbih.ba homepage and sorted by urgency (lowest reserves first).
- **Profile** — donor's name, contact info, and blood type, editable and stored per account.
- **Sign Up / Login** — email & password authentication via Firebase, with data (name, blood type, phone) saved automatically to the donor's profile.
- **Settings** — app preferences (in progress).
- **Drawer navigation** with Share and Log Out actions.

## Tech stack

- [React Native](https://reactnative.dev/) (Expo SDK 54) — cross-platform mobile framework
- [React Navigation 7](https://reactnavigation.org/) — drawer & stack navigation
- [Firebase](https://firebase.google.com/) — Authentication and Firestore database
- react-native-reanimated, react-native-gesture-handler, react-native-svg — animation & UI primitives
- react-native-feather — icon set

## Project structure

```
BloodConnect/
├── App.js                     # Entry point — auth state routing (Login/SignUp vs. main app)
├── firebase.js                 # Firebase project configuration
├── app.json                    # Expo app configuration
├── assets/                     # App icons, splash screen, images
└── src/
    └── screens/
        ├── LogScreen.js         # Login screen
        ├── SignUp.js             # Registration screen
        ├── HomeScreen.js         # News feed (ztmfbih.ba)
        ├── TransfusionScreen.js  # Blood donation requests
        ├── BloodStatusScreen.js  # Live blood reserve levels
        ├── ProfileScreen.js      # Donor profile
        ├── SettingsScreen.js     # App settings
        ├── Navigation/
        │   └── AppStack.js       # Drawer navigator (post-login)
        └── components/
            ├── CustomDrawer.js   # Custom drawer menu
            ├── Cards.js           # Transfusion request cards
            └── ImageDetail.js     # Reusable image header
```

## Getting started

**Prerequisites:** Node.js, the [Expo Go](https://expo.dev/go) app on a physical device (or an iOS/Android simulator), and a Firebase project with Authentication (Email/Password) and Firestore enabled.

```bash
git clone https://github.com/aisab04/BloodConnect.git
cd BloodConnect
npm install --legacy-peer-deps
```

Add your own Firebase project credentials to `firebase.js`, then set your Firestore security rules to allow authenticated users to read/write their own profile and read transfusion requests:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /requests/{requestId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

Run the app:

```bash
node node_modules/expo/bin/cli start -c
```

(If `npx expo start -c` works reliably in your environment, that's the more common shorthand — use whichever runs cleanly for you.)

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Future improvements

- Integration with hospital systems, allowing healthcare professionals to schedule transfusions and access patient records directly from the app.
- Automated blood inventory tracking to ensure the correct blood type is available when needed.
- Push/SMS notifications alerting donors of a matching blood type when an urgent request is posted.

## Author

**Aiša Bečić** — developed as part of a high school graduation thesis, *"Mobile Application Development in React Native."*
