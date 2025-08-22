# Ranu - Dark Themed Diary App

A beautiful, dark-themed diary app built with React Native, Expo, and Firebase.

## Features

- 🌙 **Dark Theme**: Elegant dark UI with smooth shadows and rounded corners
- 🔐 **Firebase Authentication**: Secure email/password login with persistent sessions
- 📝 **Rich Diary Entries**: Add, edit, delete, and categorize your thoughts
- 🏷️ **Categories**: Organize entries by Romantic, Dosti, and Motivation
- 🔍 **Search**: Find entries by title or content
- 📱 **Responsive Design**: Optimized for all screen sizes
- ⚡ **Offline Support**: Works with Firebase offline caching

## Setup Instructions

### 1. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one
3. Enable Authentication with Email/Password
4. Create a Firestore database
5. Copy your Firebase config and replace the placeholder in `src/config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

### 2. Firestore Rules

Set up your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /diary_entries/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 3. Installation

```bash
npm install
```

### 4. Run the App

```bash
npm run dev
```

## Tech Stack

- **React Native & Expo**: Cross-platform mobile development
- **TypeScript**: Type-safe development
- **Firebase Auth**: User authentication
- **Firestore**: Real-time database
- **React Navigation**: Navigation between screens
- **Expo Router**: File-based routing
- **Lucide Icons**: Beautiful icon set

## App Structure

```
src/
├── config/
│   └── firebase.ts          # Firebase configuration
├── services/
│   ├── auth.ts             # Authentication service
│   └── firestore.ts        # Database operations
├── components/
│   ├── NeonButton.tsx      # Glowing button component
│   ├── InputBox.tsx        # Styled input component
│   ├── EntryCard.tsx       # Diary entry card
│   └── CategoryTabs.tsx    # Category filter tabs
└── screens/
    ├── Login.tsx           # Login screen
    ├── Signup.tsx          # Registration screen
    ├── Home.tsx            # Home screen with entry list
    ├── AddEntry.tsx        # Add/Edit entry screen
    └── ViewEntry.tsx       # View single entry screen
```

## Features in Detail

### Authentication
- Email/password authentication
- Persistent login sessions
- Secure logout functionality

### Diary Management
- Create entries with title, content, and category
- Edit existing entries
- Delete entries with confirmation
- View entries in a beautiful card layout

### Categories
- **Romantic**: For love and relationship thoughts
- **Dosti**: For friendship memories
- **Motivation**: For inspirational content

### UI/UX
- Dark theme (#0D0D0D background)
- Elegant "Ranu" title in script font
- Smooth animations and transitions
- Floating action button
- Glowing accents (#8B5CF6)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for personal or commercial purposes.