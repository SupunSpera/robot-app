import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import { onValue, ref, Unsubscribe } from 'firebase/database';
import { getFirebaseDatabase } from './firebase';
import { ensureNotificationsReady, notifyRobotUpdate } from '../notifications/notifications';

type UseRealtimeDbNotificationsOptions = {
  /**
   * Realtime Database path to watch, e.g. "robot/status" or "events/latest".
   */
  path: string;
  /**
   * Title prefix for the notification.
   */
  title?: string;
};

/**
 * Listens to a Realtime Database path and triggers a local notification whenever the value changes.
 *
 * Notes:
 * - Skips the first snapshot (initial load) to avoid an immediate notification on app open.
 * - Basic dedupe: if the snapshot JSON is identical to last one, we don't notify.
 */
export function useRealtimeDbNotifications({
  path,
  title = 'Robot update',
}: UseRealtimeDbNotificationsOptions) {
  const didInit = useRef(false);
  const lastPayload = useRef<string | null>(null);

  useEffect(() => {
    let unsubscribe: Unsubscribe | null = null;
    let isMounted = true;

    (async () => {
      try {
        const ok = await ensureNotificationsReady();
        if (!ok || !isMounted) {
          if (__DEV__ && isMounted) {
            Alert.alert(
              'Notifications disabled',
              'Enable notifications for this app to see Realtime Database updates.'
            );
          }
          return;
        }

        const db = getFirebaseDatabase();
        const r = ref(db, path);

        if (__DEV__) {
          // eslint-disable-next-line no-console
          console.log(`[RTDB] Listening to path: "${path}"`);
        }

        unsubscribe = onValue(
          r,
          async (snap) => {
            if (!isMounted) return;

            let payload: unknown = null;
            try {
              payload = snap.val();
            } catch {
              payload = null;
            }

            const json = safeJson(payload);

            if (!didInit.current) {
              didInit.current = true;
              lastPayload.current = json;
              if (__DEV__) {
                // eslint-disable-next-line no-console
                console.log('[RTDB] Initial snapshot received (skipping notify):', payload);
              }
              return;
            }

            if (lastPayload.current === json) return;
            lastPayload.current = json;

            if (__DEV__) {
              // eslint-disable-next-line no-console
              console.log('[RTDB] Change detected, notifying:', payload);
            }

            const body = toBody(payload);
            await notifyRobotUpdate({ title, body });
          },
          (err) => {
            if (__DEV__) {
              // eslint-disable-next-line no-console
              console.error('[RTDB] Listener error:', err);
            }
            if (isMounted) {
              Alert.alert(
                'Realtime Database error',
                `${err?.message ?? String(err)}\n\nCommon causes:\n- RTDB rules deny read\n- Wrong databaseURL\n- Missing Firebase config in app.json\n- You need to fully restart Expo after changing app.json`
              );
            }
          }
        );
      } catch (e: any) {
        if (__DEV__) {
          // eslint-disable-next-line no-console
          console.error('[RTDB] Setup failed:', e);
        }
        if (isMounted) {
          Alert.alert(
            'Firebase setup failed',
            `${e?.message ?? String(e)}\n\nFix: fill app.json -> expo.extra.firebase with your Web app config and restart Expo.`
          );
        }
      }
    })();

    return () => {
      isMounted = false;
      if (unsubscribe) unsubscribe();
    };
  }, [path, title]);
}

function safeJson(value: unknown) {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function toBody(value: unknown) {
  if (value == null) return 'Realtime Database value changed.';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return `Value: ${String(value)}`;

  try {
    const s = JSON.stringify(value);
    // Keep notifications short.
    return s.length > 220 ? `${s.slice(0, 220)}…` : s;
  } catch {
    return 'Realtime Database value changed.';
  }
}

