# Gym Tracker Mobile App 🏋️‍♂️

A high-performance, cross-platform mobile application built to track gym workouts, routines, and physical progress. Powered by Expo, React Native, and a robust Laravel API backend.

## 🚀 Tech Stack

- **Framework:** [Expo](https://expo.dev/) (React Native)
- **Language:** TypeScript
- **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Data Fetching & Caching:** [TanStack Query](https://tanstack.com/query/latest) (React Query) + Axios
- **Global State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Local Storage:** Expo Secure Store (for JWT Tokens)

## 🏗️ Architecture (Feature-Driven Design)

This project strictly follows a Feature-Driven Architecture to ensure high scalability and maintainability. Instead of grouping files by type (e.g., all hooks together), we group them by business domain.

```text
src/
├── app/                  # Expo Router screens & layouts (Navigation)
├── core/                 # Global configurations (Axios instance, Zustand auth store)
├── features/             # Business domains (The core of the app)
│   ├── exercises/        # Contains specific api/, components/, hooks/, and types/
│   ├── routines/
│   └── workouts/
├── shared/               # Dumb/UI components (Buttons, Inputs) and generic utilities
└── assets/               # Fonts, local images, icons
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Expo Go app installed on your physical device (iOS/Android).

### Installation

### Clone the repository:

```
git clone https://github.com/JDRL555/FitBest_App.git
cd FitBest_App
```

### Install dependencies:

```
npm install
```

### Configure Environment Variables:
Create a .env file in the root directory and add your Laravel API URL:

```
EXPO_PUBLIC_API_URL=http://your-laravel-api-url.com/api
```

### Start the Expo development server:

```
npx expo start
```

Scan the QR code generated in your terminal using the Expo Go app on your phone.

## 💡 Development Guidelines

- **API Calls**: All external requests must be handled through the custom Axios instance located in src/core/api/axios.ts.

- **State Management**: Use TanStack Query for asynchronous server state. Only use Zustand for synchronous, global client state (e.g., userSession, theme).

- **Styling**: Use className with Tailwind utility classes via NativeWind. Avoid inline StyleSheet.create unless absolutely necessary for complex animations.
