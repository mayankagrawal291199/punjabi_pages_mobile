# iOS Debugger Fix Guide

## 🚨 Current Issue

The "Open Debugger" option in React Native Dev Menu is not working on iOS.

## 🔧 Step-by-Step Fix

### 1. **Manual Debugger Setup**

Instead of using the "Open Debugger" option, use these steps:

```bash
# Step 1: Start React Native Debugger manually
open -a "React Native Debugger"

# Step 2: Run your iOS app
npx react-native run-ios --port=8081

# Step 3: In your app, shake device and select "Debug with Chrome"
```

### 2. **Alternative: React DevTools**

```bash
# Start React DevTools
npx react-devtools

# Then run your app
npx react-native run-ios
```

### 3. **Chrome DevTools Method**

1. Run your app: `npx react-native run-ios`
2. Shake device → Select "Debug with Chrome"
3. Open Chrome → Press F12 for DevTools

## 🔍 Troubleshooting Steps

### If Debugger Still Doesn't Work:

1. **Clear Metro Cache**:

   ```bash
   npx react-native start --reset-cache
   ```

2. **Kill All Processes**:

   ```bash
   # Kill Metro bundler
   pkill -f "react-native"

   # Kill React Native Debugger
   pkill -f "React Native Debugger"
   ```

3. **Restart Everything**:
   ```bash
   # Start fresh
   npx react-native run-ios --port=8081
   ```

### 4. **Check Port Configuration**

Make sure port 8081 is not blocked:

```bash
# Check if port is in use
lsof -i :8081

# If blocked, kill the process
kill -9 <PID>
```

### 5. **iOS Simulator Specific**

If using iOS Simulator:

1. Go to Device → Shake Gesture
2. Or press Cmd+D
3. Select "Debug with Chrome"

### 6. **Physical Device**

If using physical device:

1. Enable Developer Mode in Settings
2. Shake device
3. Select "Debug with Chrome"

## 🛠️ Advanced Debugging

### Network Debugging:

```javascript
// Add this to your component for network debugging
console.log('API Response:', response);
```

### Performance Debugging:

```javascript
// Use React DevTools Profiler
// Or add performance marks
console.time('Component Render');
// Your component code
console.timeEnd('Component Render');
```

## ✅ Success Indicators

You'll know it's working when:

- React Native Debugger opens and shows your app
- Chrome DevTools shows React Native context
- Console logs appear in the debugger
- Network requests are visible in Network tab

## 🆘 Still Not Working?

1. **Check iOS Version**: Make sure you're using a supported iOS version
2. **Update React Native**: Consider updating to latest version
3. **Clear Derived Data**: In Xcode → Product → Clean Build Folder
4. **Reset Simulator**: iOS Simulator → Device → Erase All Content and Settings

## 📱 Quick Commands

```bash
# Quick debug setup
npm run debug:ios

# Open debugger
npm run debugger

# Start devtools
npm run devtools
```
