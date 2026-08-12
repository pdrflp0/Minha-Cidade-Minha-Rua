# Minha Cidade, Minha Rua

Mobile civic-tech prototype that allows citizens to register and follow urban issues in Fortaleza, such as potholes, broken streetlights, fallen trees, and accumulated waste.

The project was developed as a Computer Science application at **UNIFOR**, using React Native and Expo for the mobile experience and Firebase for authentication, data persistence, and image storage.

## Project overview

The application centralizes reports about urban infrastructure and mobility in a simple flow:

```text
User authentication
        ↓
Select an issue category
        ↓
Enter address, duration, and description
        ↓
Optionally capture a photo
        ↓
Submit to Firebase or queue the report offline
        ↓
Display registered reports in real time
```

## Main features

- Account creation and login with Firebase Authentication
- Registration of urban issues with address, category, duration, and description
- Optional photo capture and upload to Firebase Storage
- Real-time occurrence listing through Cloud Firestore listeners
- Occurrence status representation, including open, in progress, and completed states
- Offline queue using AsyncStorage
- Automatic synchronization when connectivity is restored
- Interactive map of Fortaleza embedded from OpenStreetMap
- Navigation with Expo Router and native tabs
- Platform-specific visual treatment for Android and iOS
- Help, account settings, terms of use, and accessibility prototype screens

## Technologies

- React Native
- Expo
- JavaScript
- Expo Router
- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- AsyncStorage
- NetInfo
- OpenStreetMap
- React Native WebView
- Expo Image Picker

## Architecture

```text
React Native screens
        ↓
Expo Router navigation
        ↓
Firebase services
 ┌──────────────┬──────────────┬──────────────┐
 │ Auth         │ Firestore    │ Storage      │
 │ users        │ occurrences  │ images       │
 └──────────────┴──────────────┴──────────────┘
        ↑
Offline queue with AsyncStorage and NetInfo
```

## Offline flow

When the device has no network connection, a new report is stored locally in an AsyncStorage queue. A NetInfo listener monitors connectivity and processes pending items after the connection is restored, including image upload when necessary.

## Running locally

### Prerequisites

- Node.js
- npm
- Expo development environment
- A Firebase project with Authentication, Firestore, and Storage enabled

### Installation

```bash
git clone https://github.com/pdrflp0/Minha-Cidade-Minha-Rua.git
cd Minha-Cidade-Minha-Rua/AppMinhaCidadeMinhaRua
npm install
```

Create a `.env` file inside `AppMinhaCidadeMinhaRua`:

```env
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
FIREBASE_MEASUREMENT_ID=
```

Start the project:

```bash
npx expo start
```

Then open it through an Android emulator, iOS simulator, development build, or Expo Go when supported by the installed native dependencies.

## Current project scope

This repository represents an academic functional prototype. The following items are planned or partially implemented:

- Applying the selected filters to map markers
- Converting typed addresses into geographic coordinates
- Persisting accessibility preferences throughout the application
- Editing and deleting reports through the user interface
- Automated test coverage

## What the project demonstrates

- Building a cross-platform mobile application
- Integrating authentication, real-time data, and file storage
- Handling online and offline application states
- Designing forms with validation and image capture
- Structuring navigation and reusable interface components
- Adapting the interface for Android and iOS

## Contributors

Academic project developed at the University of Fortaleza — UNIFOR. See the repository's contributor and commit history for individual contributions.
