import React from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ensureNotificationsReady, notifyRobotUpdate } from '../notifications/notifications';

type LaunchScreenProps = {
  onConnectPress?: () => void;
  onDemoPress?: () => void;
  onSettingsPress?: () => void;
};

function RobotMark() {
  return (
    <View style={styles.robotMarkWrap} accessibilityLabel="Robot icon">
      <View style={styles.robotAntenna} />
      <View style={styles.robotHead}>
        <View style={styles.robotEye} />
        <View style={[styles.robotEye, { marginLeft: 10 }]} />
        <View style={styles.robotMouth} />
      </View>
      <View style={styles.robotBody} />
    </View>
  );
}

function PrimaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryBtn,
        pressed && styles.primaryBtnPressed,
      ]}
    >
      <Text style={styles.primaryBtnText}>{label}</Text>
      <Text style={styles.primaryBtnChevron}>→</Text>
    </Pressable>
  );
}

function SecondaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondaryBtn,
        pressed && styles.secondaryBtnPressed,
      ]}
    >
      <Text style={styles.secondaryBtnText}>{label}</Text>
    </Pressable>
  );
}

export default function LaunchScreen({
  onConnectPress,
  onDemoPress,
  onSettingsPress,
}: LaunchScreenProps) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.bg}>
        <View style={styles.bgGlow1} />
        <View style={styles.bgGlow2} />

        <View style={styles.content}>
          <View style={styles.hero}>
            <RobotMark />
            <Text style={styles.title}>RoboControl</Text>
            <Text style={styles.subtitle}>
              Connect, drive, and monitor your robot with low-latency controls.
            </Text>

            <View style={styles.pillsRow}>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Bluetooth</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Wi‑Fi</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Telemetry</Text>
              </View>
            </View>
          </View>

          <View style={styles.actions}>
            <PrimaryButton
              label="Connect to Robot"
              onPress={
                onConnectPress ??
                (() => Alert.alert('Connect', 'Robot connection screen coming soon.'))
              }
            />
            <View style={styles.secondaryRow}>
              <SecondaryButton
                label="Demo Mode"
                onPress={
                  onDemoPress ??
                  (() => Alert.alert('Demo', 'Demo mode coming soon.'))
                }
              />
              <SecondaryButton
                label="Settings"
                onPress={
                  onSettingsPress ??
                  (() => Alert.alert('Settings', 'Settings screen coming soon.'))
                }
              />
            </View>

            {__DEV__ ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Send test notification"
                style={({ pressed }) => [styles.testLink, pressed && { opacity: 0.85 }]}
                onPress={async () => {
                  const ok = await ensureNotificationsReady();
                  if (!ok) {
                    Alert.alert(
                      'Notifications disabled',
                      'Enable notifications for this app, then try again.'
                    );
                    return;
                  }
                  await notifyRobotUpdate({
                    title: 'Test notification',
                    body: 'If you can see this, notifications are working.',
                  });
                }}
              >
                <Text style={styles.testLinkText}>Send test notification</Text>
              </Pressable>
            ) : null}

            <View style={styles.safetyBox}>
              <Text style={styles.safetyTitle}>Safety</Text>
              <Text style={styles.safetyText}>
                Keep clear of moving parts. Always test at low speed first.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#070A12',
  },
  bg: {
    flex: 1,
    backgroundColor: '#070A12',
  },
  bgGlow1: {
    position: 'absolute',
    top: -120,
    right: -120,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: 'rgba(67, 129, 255, 0.35)',
  },
  bgGlow2: {
    position: 'absolute',
    bottom: -140,
    left: -140,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: 'rgba(46, 213, 161, 0.22)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 18,
    justifyContent: 'space-between',
  },
  hero: {
    paddingTop: 22,
    alignItems: 'center',
  },
  robotMarkWrap: {
    alignItems: 'center',
    marginBottom: 14,
  },
  robotAntenna: {
    width: 4,
    height: 16,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.7)',
    marginBottom: 6,
  },
  robotHead: {
    width: 84,
    height: 68,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  robotEye: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#46D6FF',
    shadowColor: '#46D6FF',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  robotMouth: {
    position: 'absolute',
    bottom: 14,
    width: 34,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  robotBody: {
    marginTop: 10,
    width: 68,
    height: 44,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: 0.2,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitle: {
    marginTop: 10,
    maxWidth: 320,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.72)',
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 16,
    gap: 10,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  pillText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.72)',
    fontWeight: '600',
  },
  actions: {
    paddingBottom: 8,
  },
  primaryBtn: {
    height: 54,
    borderRadius: 16,
    backgroundColor: '#2ED5A1',
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  primaryBtnPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#06120E',
  },
  primaryBtnChevron: {
    fontSize: 20,
    fontWeight: '900',
    color: '#06120E',
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  secondaryBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.86)',
  },
  testLink: {
    marginTop: 10,
    alignSelf: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  testLinkText: {
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(70, 214, 255, 0.95)',
    textDecorationLine: 'underline',
  },
  safetyBox: {
    marginTop: 14,
    borderRadius: 16,
    padding: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  safetyTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.92)',
    marginBottom: 6,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  safetyText: {
    fontSize: 13,
    lineHeight: 18,
    color: 'rgba(255,255,255,0.74)',
  },
});


