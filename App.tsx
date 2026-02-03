import { StatusBar } from 'expo-status-bar';
import React from 'react';
import LaunchScreen from './src/screens/LaunchScreen';
import { useRealtimeDbNotifications } from './src/firebase/useRealtimeDbNotifications';

export default function App() {
  // Change this path to whatever node you want to watch in Realtime Database.
  // For your current DB (screenshot): root has "status: true", so path is "status".
  useRealtimeDbNotifications({ path: 'status', title: 'Realtime DB updated' });

  return (
    <>
      <StatusBar style="light" />
      <LaunchScreen />
    </>
  );
}
