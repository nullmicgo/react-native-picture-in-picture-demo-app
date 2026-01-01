
# PiP Detection Demo 2026 - Integration Guide

This demo uses a Web implementation for previewing the logic. To achieve the same real-time detection in a production React Native app using the provided architecture, follow these steps:

### 1. Installation
```bash
npx expo install expo-av @videosdk.live/react-native-pip-android
```

### 2. Detection Logic (Shared State)
In your React Native \`App.tsx\`, use the following pattern:

```tsx
import { Platform, DeviceEventEmitter } from 'react-native';
import PipHandler from '@videosdk.live/react-native-pip-android';

const [isPip, setIsPip] = useState(false);

useEffect(() => {
  // Android Detection
  if (Platform.OS === 'android') {
    const startSub = DeviceEventEmitter.addListener('onPipModeChanged', (event) => {
      setIsPip(event.isInPictureInPictureMode);
      console.log(event.isInPictureInPictureMode ? "PiP Started" : "PiP Stopped");
    });
    return () => startSub.remove();
  }
  
  // iOS Detection (expo-av handles this natively via props)
  // Use onPictureInPictureStart and onPictureInPictureStop props
}, []);

const enterPip = () => {
  if (Platform.OS === 'android') {
    PipHandler.enterPipMode();
  }
  // iOS enters automatically via swipe-up or full-screen button
};
```

### 3. Native File Changes
- **Android**: Ensure \`android:supportsPictureInPicture="true"\` is in your \`AndroidManifest.xml\`.
- **iOS**: Ensure Background Modes (PiP) is enabled in Xcode Capabilities.
