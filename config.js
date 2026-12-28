// Public Client ID of the Spotify app. This is not a secret.
window.SPOTIFY_CLIENT_ID='bb4b4afc39e8424fa19bab89440ed41d';
window.MEHFIL_LIVE=true;
// Other Vercel addresses go to the main one, because Spotify only accepts that one.
window.MEHFIL_HOME='https://music-gamma-lemon.vercel.app/';
if(location.hostname.endsWith('.vercel.app')&&location.origin+'/'!==window.MEHFIL_HOME)location.replace(window.MEHFIL_HOME+location.hash);
