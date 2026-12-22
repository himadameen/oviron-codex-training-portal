const SPLASH_PLAYED_KEY = 'react-academy-splash-played';

/** Splash once per tab session; survives normal and hard refresh (sessionStorage). */
export function shouldPlaySplash() {
  if (typeof sessionStorage === 'undefined') return true;
  return sessionStorage.getItem(SPLASH_PLAYED_KEY) !== '1';
}

export function markSplashPlayed() {
  try {
    sessionStorage.setItem(SPLASH_PLAYED_KEY, '1');
  } catch {
    /* private mode / blocked storage */
  }
}