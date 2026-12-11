// client/src/features/timers/alerts.ts
/**
 * What happens when a timer finishes: a system notification (shown by the
 * service worker, so it also appears when the tab is in the background), a
 * beep, a vibration on phones, and a toast in the app.
 *
 * Limits: browsers slow down timers in background tabs, so a notification can
 * arrive up to about a minute late there; nothing fires while the browser is
 * fully closed (that would need a push server).
 */
import type { Timer } from './timerState';

export type NotifyPermission = NotificationPermission | 'unsupported';

export function notificationPermission(): NotifyPermission {
  return typeof Notification === 'undefined' ? 'unsupported' : Notification.permission;
}

/** Ask only after the user presses "Notify me" (browsers require a user gesture). */
export async function requestNotifications(): Promise<NotifyPermission> {
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.requestPermission();
}

export async function showTimerNotification(t: Timer): Promise<void> {
  if (notificationPermission() !== 'granted') return;
  const title = `⏰ ${t.label} is done`;
  const options: NotificationOptions & { vibrate?: number[]; renotify?: boolean } = {
    body: t.recipeName ? `${t.recipeName}` : 'Your timer has finished.',
    tag: `timer-${t.id}`, // one notification per timer, even with several tabs open
    renotify: true,
    requireInteraction: true,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    vibrate: [300, 150, 300, 150, 300],
    data: { url: t.recipeId ? `/meal/${t.recipeId}` : '/' },
  };
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification(title, options);
    else new Notification(title, options);
  } catch {
    // Some browsers only allow notifications from the service worker; ignore.
  }
}

let audio: AudioContext | undefined;

/** Create/resume the audio context during a click, so the alarm may play later. */
export function unlockAudio(): void {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    audio ??= new Ctx();
    if (audio.state === 'suspended') void audio.resume();
  } catch {
    // no audio
  }
}

/** Three short beeps. */
export function beep(): void {
  if (!audio) return;
  const start = audio.currentTime + 0.05;
  for (let i = 0; i < 3; i++) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, start + i * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.3, start + i * 0.35 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + i * 0.35 + 0.25);
    osc.connect(gain).connect(audio.destination);
    osc.start(start + i * 0.35);
    osc.stop(start + i * 0.35 + 0.3);
  }
}

export function vibrate(): void {
  navigator.vibrate?.([300, 150, 300, 150, 300]);
}
