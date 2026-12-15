# Firebase Setup Guide

This project is now configured with Firebase for authentication, database, and storage.

## Setup Summary

### Files Created:

1. **src/lib/firebase.ts** - Firebase initialization and configuration
2. **src/lib/auth.ts** - Authentication utilities (register, login, logout, etc.)
3. **src/components/AuthProvider.tsx** - Auth context provider for your app
4. **src/components/site/RegisterForm.tsx** - User registration form component
5. **src/components/site/LoginForm.tsx** - User login form component

## Firebase Credentials

Your Firebase project configuration:
- **Project ID**: junior-kids-fashion-week
- **Auth Domain**: junior-kids-fashion-week.firebaseapp.com
- **Storage Bucket**: junior-kids-fashion-week.firebasestorage.app

## Installation

Make sure you have the required Firebase packages installed:

```bash
npm install firebase
```

## Usage

### 1. Wrap Your App with AuthProvider

In your root layout or main app file (`src/routes/__root.tsx`):

```tsx
import { AuthProvider } from "@/components/AuthProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      {/* Your app routes */}
    </AuthProvider>
  );
}
```

### 2. Use Authentication Functions

```tsx
import { registerUser, loginUser, logoutUser } from "@/lib/auth";
import { useAuth } from "@/components/AuthProvider";

// In your components:
function MyComponent() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (user) {
    return <div>Welcome, {user.displayName || user.email}!</div>;
  }

  return <div>Please login</div>;
}
```

### 3. Register a New User

```tsx
try {
  const newUser = await registerUser(
    email,
    password,
    displayName // optional
  );
  console.log("User registered:", newUser);
} catch (error) {
  console.error("Registration failed:", error);
}
```

### 4. Login User

```tsx
try {
  const user = await loginUser(email, password);
  console.log("User logged in:", user);
} catch (error) {
  console.error("Login failed:", error);
}
```

### 5. Logout User

```tsx
try {
  await logoutUser();
  console.log("User logged out");
} catch (error) {
  console.error("Logout failed:", error);
}
```

### 6. Access Firestore Database

```tsx
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

const querySnapshot = await getDocs(collection(db, "users"));
querySnapshot.forEach((doc) => {
  console.log(doc.id, " => ", doc.data());
});
```

### 7. Access Firebase Storage

```tsx
import { storage } from "@/lib/firebase";
import { ref, uploadBytes } from "firebase/storage";

const storageRef = ref(storage, "images/myImage.jpg");
await uploadBytes(storageRef, file);
```

## Available Auth Functions

- **registerUser(email, password, displayName?)** - Create a new user account
- **loginUser(email, password)** - Sign in an existing user
- **logoutUser()** - Sign out the current user
- **getCurrentUser()** - Get the currently logged-in user
- **onAuthChange(callback)** - Listen to auth state changes
- **getUserData(uid)** - Fetch user data from Firestore
- **updateUserData(uid, data)** - Update user data in Firestore
- **resetPassword(email)** - Send a password reset email

## Components

### RegisterForm Component

A ready-to-use registration form with validation:
```tsx
import { RegisterForm } from "@/components/site/RegisterForm";

export default function RegisterPage() {
  return <RegisterForm />;
}
```

### LoginForm Component

A ready-to-use login form with password reset:
```tsx
import { LoginForm } from "@/components/site/LoginForm";

export default function LoginPage() {
  return <LoginForm />;
}
```

## Next Steps

1. **Set up Firebase Console**: Visit [Firebase Console](https://console.firebase.google.com/) and ensure:
   - Authentication is enabled (Email/Password provider)
   - Firestore Database is created
   - Storage is configured

2. **Create Routes**: Add `/register` and `/login` routes to your router

3. **Add Protected Routes**: Create a component to protect routes that require authentication

4. **Test**: Test registration, login, and logout functionality

## Environment Variables (Optional)

If you want to store config separately, you can create a `.env` file:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
# etc...
```

Then update `src/lib/firebase.ts` to use them.

## Troubleshooting

### "useAuth must be used within an AuthProvider" Error
Make sure your app is wrapped with `<AuthProvider>` at the root level.

### Users not persisting after page reload
The auth persistence is set to LOCAL by default in `firebase.ts`, which means users should persist. Check browser localStorage permissions.

### CORS errors with Firestore
Make sure Firestore security rules allow read/write operations for your authentication setup.

## References

- [Firebase JS SDK Documentation](https://firebase.google.com/docs/web/setup)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Cloud Firestore](https://firebase.google.com/docs/firestore)
- [Firebase Storage](https://firebase.google.com/docs/storage)
