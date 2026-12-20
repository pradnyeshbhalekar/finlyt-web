// Edit these when you publish a new build.
// Put the APK at public/downloads/finlyt-latest.apk (or point apkUrl at a GitHub release / Drive link).
export const APP = {
  name: 'Finlyt',
  version: '0.1.10',
  apkUrl: '/downloads/finlyt-latest.apk',
  apkSize: '71 MB',
  minAndroid: 'Android 7.0+',
  updated: 'Dec 2026',
}

// Where people reach the developer: the Contact section and the footer.
export const CONTACT_EMAIL = 'pradnyeshbh@gmail.com'

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`
