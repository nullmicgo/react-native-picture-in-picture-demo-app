
export const VIDEO_URL = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

export const COLORS = {
  ACTIVE: 'text-green-400 bg-green-900/30 border-green-500/50',
  INACTIVE: 'text-gray-400 bg-gray-800/30 border-gray-700/50'
};

export const SETUP_INSTRUCTIONS = `
# React Native PiP Demo Setup (2026)

### 1. Prerequisites
- Expo SDK 51+
- Node.js 18+

### 2. Android Configuration
Add to \`app.json\`:
\`\`\`json
{
  "expo": {
    "android": {
      "package": "com.pip.demo",
      "intentFilters": [{ "action": "android.intent.action.VIEW" }]
    },
    "plugins": [
      ["@videosdk.live/react-native-pip-android", { "aspectRatio": [16, 9] }]
    ]
  }
}
\`\`\`

### 3. iOS Configuration
Add to \`Info.plist\`:
- \`UIBackgroundModes\`: [\`audio\`, \`picture-in-picture\`]

### 4. Required Packages
\`\`\`bash
npx expo install expo-av @videosdk.live/react-native-pip-android
\`\`\`
`;
