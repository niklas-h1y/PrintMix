# PrintMix PWA

PrintMix is delivered as an installable Progressive Web App so it can be used on phones and tablets without installing an APK. The same web application can later be packaged with Electron for desktop users.

## Install on a phone

- **Android:** Open the deployed PrintMix site in Chrome, open the browser menu, and choose **Install app** or **Add to Home screen** when offered.
- **iPhone/iPad:** Open the site in Safari, tap **Share**, then **Add to Home Screen**.

The site must be served over HTTPS (GitHub Pages does this automatically) for installation and service-worker support.

## Offline behavior

The service worker caches the application entry page and same-origin static JavaScript, CSS, SVG, image, and font assets after they have been loaded. Navigations prefer the network and fall back to the cached app shell when offline. This is an app-shell/offline-start foundation, not a guarantee that every editor feature works offline: editor runtimes, external fonts, collaboration, and remote services may still need a connection. Documents stored in IndexedDB remain subject to browser storage and eviction policies.

## Deployment

The manifest and service worker use relative URLs and are compatible with root deployments and the repository's /slides/ GitHub Pages base path. The service worker is registered only in production builds and only when the browser supports it.
