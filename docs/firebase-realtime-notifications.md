### Goal
Show a **local notification** in your Expo app whenever a Firebase **Realtime Database** node changes.

### Important limitation (background)
This implementation **listens from the app** using the Firebase JS SDK. That means:

- **Works**: while the app is open (foreground) and usually while it’s in background *if the JS runtime is still active*.
- **Does NOT work reliably**: when the OS fully suspends/kills the app.

If you need notifications when the app is closed, you must use **FCM push notifications** (server-side) instead of client listening.

---

### Firebase Console setup (Realtime Database)
1. **Create a Firebase project**
   - Firebase Console → create project.

2. **Enable Realtime Database**
   - Build → **Realtime Database** → Create database
   - Choose location
   - Start in **locked mode** (recommended). You can temporarily open it for testing.

3. **Create a “watched” path**
   - Example path used by the code: `status` (you can change it)
   - Create some data like:
     - `status: true`

4. **Database rules**
For quick local testing (NOT production), you can allow reads/writes:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

Production recommendation:
- Enable **Firebase Auth**
- Use rules like:

```json
{
  "rules": {
    ".read": "auth != null",
    ".write": "auth != null"
  }
}
```

---

### Firebase app config (for your Expo app)
1. Firebase Console → Project settings → **Your apps**
2. Click **Web app** (</>) → Register app
3. Copy the config fields:
   - apiKey, authDomain, databaseURL, projectId, storageBucket, messagingSenderId, appId

4. Paste them into:
   - `app.json` → `expo.extra.firebase`

---

### How to test
1. Run the app.
2. In Firebase Console → Realtime Database → `status`
3. Toggle it `true ↔ false` (or change whatever node you configured).
4. Your app should show a local notification like “Realtime DB updated”.

