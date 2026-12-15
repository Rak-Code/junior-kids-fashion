# Firebase Firestore Rules & Indexes Setup

## Security Rules

Copy the rules below and paste them in the Firebase Console **Rules** tab:

### For Development (Testing Only - DO NOT USE IN PRODUCTION)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read/write during testing
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### For Production (Recommended)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own user document
    match /users/{userId} {
      allow read: if request.auth.uid == userId;
      allow create: if request.auth.uid == userId && request.resource.data.uid == userId;
      allow update, delete: if request.auth.uid == userId;
    }

    // Allow anyone to submit contact forms
    match /contacts/{document=**} {
      allow create: if true;
      allow read: if false; // Only admins can read via Firebase Admin SDK
    }

    // Block all other collections by default
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### Explanation of Production Rules:
- **`match /users/{userId}`** - Rules for the users collection
  - **`allow read`** - Users can only read their own document
  - **`allow create`** - Users can only create documents where uid matches their auth uid
  - **`allow update, delete`** - Users can only update/delete their own documents
- **`match /contacts/{document=**}`** - Rules for contact form submissions
  - **`allow create`** - Anyone can submit a contact form
  - **`allow read`** - Disabled (only read via Admin SDK for admins)
- **Default deny** - All other collections are blocked (fail-safe)

## Indexes

Firestore will automatically create indexes when needed. However, if you want to create compound indexes manually:

### Common Indexes for User Queries

Go to the **Indexes** tab and create these if needed:

#### Index 1: Users by Email
- Collection: `users`
- Fields: `email (Ascending)`, `createdAt (Descending)`
- Status: Will be auto-created when you query by email

#### Index 2: Users by Creation Date
- Collection: `users`
- Fields: `createdAt (Descending)`
- Status: Will be auto-created when you query by date

**Note:** Firestore will suggest creating indexes automatically when you run queries that need them. You don't need to create them manually unless you want to optimize upfront.

## How to Apply Rules in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your **junior-kids-fashion-week** project
3. Go to **Cloud Firestore** → **Rules** tab
4. Replace all the text with the production rules above
5. Click **Publish**

## How to View/Create Indexes

1. Go to **Cloud Firestore** → **Indexes** tab
2. You'll see "Build the indexes that you need to power your compound queries"
3. Firestore will auto-create indexes when needed
4. Click **Create index** if you want to manually create specific indexes

## Security Best Practices

✅ **DO:**
- Validate user identity with `request.auth.uid`
- Use collection-specific rules instead of catch-all rules
- Whitelist allowed operations
- Test rules with the Rules Simulator
- Review rules regularly

❌ **DON'T:**
- Use `allow read, write: if true;` in production
- Allow wildcard access to sensitive data
- Forget to validate user authentication
- Share or expose private user data

## Testing Rules

1. In Firebase Console, go to **Rules** tab
2. Click the **Rules simulator** button
3. Select a collection (e.g., `/users/user123`)
4. Choose operation (read, create, update, delete)
5. Set authentication context (signed-in user)
6. Click **Run** to test

## Firestore Security Rule Examples

### Allow authenticated users to read specific fields
```
allow read: if request.auth != null && 
            request.resource.data.public == true;
```

### Allow read if user is authorized role
```
allow read: if request.auth.token.role == 'admin';
```

### Allow create only with required fields
```
allow create: if request.auth.uid == request.resource.data.uid &&
              request.resource.data.email != null &&
              request.resource.data.createdAt != null;
```

## Common Issues & Solutions

### Issue: "Permission denied" when registering
**Solution:** Check your security rules. The rules above only allow authenticated users to write to their own document. Make sure the registered user UID matches the document ID.

### Issue: Rules Simulator shows different results than actual
**Solution:** Wait a few seconds after publishing rules. Firestore needs time to propagate changes globally.

### Issue: Can't see data in console but code can access it
**Solution:** Your code might have different rules than the console. The console uses the same rules, so if code has access, console should too. Check authentication status in the console.

## Next: Enable Authentication Providers

Before testing, ensure these are enabled in Firebase Console:
1. Go to **Authentication** → **Sign-in method**
2. Enable **Email/Password**
3. Disable **Email link sign-in** (optional, but keep it simple for now)

Then your users can register and login using the forms we created!
