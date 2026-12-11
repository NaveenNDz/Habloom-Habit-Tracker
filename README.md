# 🌱 Habloom – Habit Tracker App

**Build better habits. Stay consistent. Grow every day.**

Habloom is a mobile habit-tracking application built with **React Native, Expo, TypeScript, and Firebase**. It helps users create and manage daily habits, track their consistency, monitor personal progress, and build a more productive lifestyle.

The application provides a clean interface, personalized theme settings, and scheduled reminders to help users stay on track with their goals.

---

## ✨ Features

### 🔐 Authentication
- User registration and login with email and password.
- Firebase Authentication integration.
- Forgot password functionality.
- Change password functionality.
- Edit profile name.
- Secure authentication state management.

### 📋 Habit Management
- Create, view, update, and delete habits.
- Organize habits by categories.
- Add habit descriptions and customize icons and colors.
- Select specific weekdays for each habit.
- View all created habits.
- Mark habits as completed.

### 🔔 Habit Reminders
- Schedule reminders for individual habits.
- Select reminder times.
- Configure reminders for specific weekdays.
- Receive local notifications on your device.

### 📊 Progress Tracking
- Monitor daily habit completion.
- Track current and best streaks.
- View total habit check-ins.
- Monitor weekly completion percentages.
- Review individual habit progress.

### 🎨 Theme Customization
- Light mode.
- Dark mode.
- System mode.
- Automatically follow the device's appearance settings.
- Save theme preferences.

### 👤 Profile Management
- View account information.
- Update profile name.
- Change account password.
- Set a profile picture.
- Access all created habits.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and build platform |
| TypeScript | Type-safe application development |
| Expo Router | File-based navigation |
| NativeWind | Tailwind CSS styling for React Native |
| Firebase Authentication | User authentication |
| Cloud Firestore | Cloud database |
| AsyncStorage | Local data persistence |
| Expo Notifications | Local habit reminders |
| Expo Image Picker | Profile image selection |
| React Native DateTimePicker | Reminder time selection |

---

## 📁 Project Structure

```text
Habloom/
│
├── assets/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (tabs)/
│   │   ├── habit/
│   │   └── profile/
│   │
│   ├── component/
│   │
│   ├── config/
│   │   └── firebase.ts
│   │
│   ├── context/
│   │
│   ├── hook/
│   │
│   ├── service/
│   │
│   ├── utils/
│   │
│   └── global.css/
│
├── app.json
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
├── package.json
├── tsconfig.json
├── eas.json
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run Habloom locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)
- An Expo account.
- A Firebase account.

### 1. Clone the Repository

```bash
git clone https://github.com/NaveenNDz/Habloom-Habit-Tracker.git
```

Navigate into the project directory:

```bash
cd Habloom
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Firebase

Habloom uses Firebase Authentication and Cloud Firestore.

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project.
3. Register a Firebase web application.
4. Copy your Firebase configuration values.
5. Enable **Email/Password** authentication.
6. Create a Cloud Firestore database.

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your Firebase configuration:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your actual Firebase configuration.

**Important:** Never commit your `.env` file or private server credentials to GitHub.

### 5. Configure Firestore Security Rules

Open Firestore Database → Rules in the Firebase Console.

Use rules that restrict each authenticated user to their own documents. For Habloom's current data structure, the following is a starting point:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{userId} {
      allow read, write:
        if request.auth != null
        && request.auth.uid == userId;
    }

    match /habits/{habitId} {
      allow create:
        if request.auth != null
        && request.resource.data.userId == request.auth.uid;

      allow read, delete:
        if request.auth != null
        && resource.data.userId == request.auth.uid;

      allow update:
        if request.auth != null
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid;
    }
  }
}
```

These rules restrict access by authenticated user ID. Review and test them against your complete application requirements before deployment.

### 6. Run the Application

Start the Expo development server:

```bash
npx expo start
```

You can then:

- Scan the QR code using Expo Go.
- Press `a` to open an available Android emulator.
- Press `w` to run the web version, where supported.

---

## 📦 Build Android APK

Habloom uses Expo Application Services (EAS) to generate Android builds.

Install EAS CLI:

```bash
npm install -g eas-cli
```

Log in to your Expo account:

```bash
eas login
```

Configure the project if it has not already been configured:

```bash
eas build:configure
```

Generate an Android APK using the preview profile:

```bash
eas build --platform android --profile preview
```

Once the build completes, download the generated APK from the Expo build page and install it on your Android device.

---

## 🔒 Data & Storage

- Firebase Authentication manages user accounts.
- Cloud Firestore stores user profiles and habit information.
- AsyncStorage stores selected local application preferences.
- Profile pictures are stored locally on the device in the current implementation.

An internet connection is required for Firebase authentication and cloud database operations.

---

## 🎯 Project Goal

Habloom was developed to explore practical mobile application development concepts, including authentication, cloud database integration, CRUD operations, state management, navigation, local notifications, and responsive user interface design.

The goal is to provide a simple and effective tool that encourages users to develop positive habits through consistency and progress tracking.

---

## 👨‍💻 Author

**Naveen Dhananjaya**

Software Engineering Undergraduate

---

## 📄 License

This project is developed for educational and personal learning purposes.

If you plan to distribute or reuse this project, add an appropriate open-source license.
