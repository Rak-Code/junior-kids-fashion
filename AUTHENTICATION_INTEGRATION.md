# Firebase Authentication - Complete Integration Guide

## ✅ What's Now Integrated

Your Firebase authentication system is now fully integrated into your application! Here's what's been set up:

### 1. **Routes Created**
- **`/register`** - Registration page with RegisterForm component
- **`/login`** - Login page with LoginForm component  
- **`/dashboard`** - User dashboard (only accessible when logged in)

### 2. **NavBar Enhanced**
The navbar now shows:
- **Not logged in:** "Login" and "Register" buttons
- **Logged in:** User email/name and "Logout" button
- **Responsive:** Works on mobile and desktop

### 3. **Hero Section Updated**
- "Register Now" button now navigates to `/register` instead of static form
- "View Success Stories" link still works

### 4. **Root Layout Wrapped**
- `AuthProvider` wraps the entire application in `src/routes/__root.tsx`
- Makes `useAuth()` hook available everywhere

## 🔄 User Flow

```
1. User visits home page (/)
   ↓
2. Clicks "Register" button in navbar or hero
   ↓
3. Redirected to /register
   ↓
4. Fills in email, password, and optional name
   ↓
5. Submits form
   ↓
6. Firebase creates account
   ↓
7. User auto-redirects to /dashboard (logged in)
   ↓
8. Navbar shows "Welcome, [email]" and "Logout"
```

## 📋 File Structure

```
src/
├── routes/
│   ├── __root.tsx          ← AuthProvider added here
│   ├── index.tsx           ← Hero button updated
│   ├── register.tsx        ← NEW: Registration page
│   ├── login.tsx           ← NEW: Login page
│   └── dashboard.tsx       ← NEW: User dashboard
├── components/
│   ├── AuthProvider.tsx    ← Auth context
│   └── site/
│       ├── Navbar.tsx      ← Updated with auth buttons
│       ├── RegisterForm.tsx ← Updated redirect
│       └── LoginForm.tsx   ← Updated redirect
└── lib/
    ├── firebase.ts         ← Firebase config
    └── auth.ts             ← Auth utilities
```

## 🚀 How to Test

### Test Registration:
1. Go to `http://localhost:5173`
2. Click "Register" button
3. Fill in email, password, and optional name
4. Click "Register"
5. Should redirect to `/dashboard` automatically
6. Navbar shows your email and "Logout"

### Test Login After Logout:
1. Click "Logout" in navbar
2. Should redirect to home page
3. Click "Login" button
4. Enter email and password you registered with
5. Click "Login"
6. Should redirect to `/dashboard`

### Test Session Persistence:
1. Register/Login successfully
2. Refresh the page
3. You should still be logged in (due to `localStorage` persistence)
4. Close and reopen browser
5. You should still be logged in

## 🔐 Security Features

✅ **Built-in Security:**
- Firebase Authentication handles all password hashing
- Session persistence only in localStorage (safe)
- Auth state is synchronized across tabs
- Unauthorized users cannot access `/dashboard`

✅ **What to Configure in Firebase Console:**
1. Go to Authentication → Sign-in method
2. Enable **Email/Password** provider
3. Go to Firestore Rules (see FIRESTORE_RULES_AND_INDEXES.md)
4. Apply the production security rules

## 🔧 How to Use Auth in Your Components

### Access Current User:
```tsx
import { useAuth } from "@/components/AuthProvider";

function MyComponent() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  
  if (user) {
    return <div>Logged in as: {user.email}</div>;
  }
  
  return <div>Please login</div>;
}
```

### Redirect If Not Logged In:
```tsx
import { useAuth } from "@/components/AuthProvider";
import { useNavigate } from "@tanstack/react-router";

function ProtectedComponent() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  if (!loading && !user) {
    navigate({ to: "/login" });
    return null;
  }

  return <div>Protected content</div>;
}
```

### Create Protected Routes:
```tsx
export const Route = createFileRoute("/my-protected-route")({
  beforeLoad: async ({ context }) => {
    const { user } = useAuth();
    if (!user) {
      throw redirect({ to: "/login" });
    }
  },
  component: ProtectedComponent,
});
```

## 📝 Available Auth Functions

```tsx
// Authentication
import { registerUser, loginUser, logoutUser } from "@/lib/auth";

await registerUser(email, password, displayName);
await loginUser(email, password);
await logoutUser();

// User Data
import { getUserData, updateUserData } from "@/lib/auth";

const userData = await getUserData(uid);
await updateUserData(uid, { phone: "1234567890" });

// Password Reset
import { resetPassword } from "@/lib/auth";

await resetPassword(email);
```

## 🎨 Customization Ideas

1. **Add Profile Picture Upload:**
   - Add image upload to dashboard
   - Store in Firebase Storage

2. **Add Profile Completion:**
   - Add fields like phone, age, location
   - Store in Firestore users collection

3. **Add Email Verification:**
   - Send verification email after signup
   - Require email verification before dashboard access

4. **Add Social Login:**
   - Enable Google/Facebook login in Firebase
   - Add buttons to login forms

5. **Add Role-Based Access:**
   - Store user roles in Firestore
   - Create role-protected routes

## ⚠️ Important Before Going Live

1. ✅ Enable **Email/Password** auth in Firebase Console
2. ✅ Set up Firestore security rules (see FIRESTORE_RULES_AND_INDEXES.md)
3. ✅ Test registration and login flow
4. ✅ Test with real Firebase credentials
5. ✅ Enable HTTPS for production
6. ✅ Add email verification
7. ✅ Set up password reset email template
8. ✅ Configure CORS for your domain

## 🆘 Troubleshooting

### "useAuth must be used within an AuthProvider"
- Make sure all routes are wrapped with AuthProvider (they should be by default now)

### Registration fails with "email-already-in-use"
- User already has an account with that email
- Have them use /login instead

### Users not staying logged in after page reload
- Check browser localStorage is enabled
- Check Firebase initialization is correct

### Can't access /dashboard
- Make sure you're logged in first
- The route should redirect to /login if not authenticated

### Firestore errors when accessing user data
- Check security rules are correctly set
- Make sure user UID in database matches auth UID

## 📚 Next Steps

1. **Configure Firebase Console:**
   - Visit https://console.firebase.google.com/
   - Select your junior-kids-fashion-week project
   - Enable Email/Password authentication
   - Set Firestore security rules

2. **Add More Fields to User Profile:**
   - Extend RegisterForm with more fields
   - Save additional data to Firestore

3. **Build Profile Completion Form:**
   - Create /profile page
   - Let users add phone, age, location, photos
   - Store in Firestore

4. **Add Opportunity Listings:**
   - Create /opportunities page
   - Show available casting opportunities
   - Let users apply for opportunities

5. **Add Email Notifications:**
   - Use Firebase Cloud Functions
   - Send notification emails on new opportunities

## 📞 Resources

- [Firebase Auth Docs](https://firebase.google.com/docs/auth)
- [TanStack Router Docs](https://tanstack.com/router/latest)
- [React Hooks Documentation](https://react.dev/reference/react)
