# NILIMESH SMART BANGLA AND ENGLISH WRITER

Sky Blue themed mobile-first writing PWA starter.

## GitHub Pages setup
1. Create a public repository named `nilimesh-smart-bangla-english-writer`.
2. Upload all files and folders from this project to the repository root.
3. Open Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. Wait for the published URL shown in Settings → Pages.

## Current starter features
- Mobile-first rich text editor
- Basic formatting, alignment, lists, undo/redo
- Table insertion
- Local autosave in the current browser
- Browser print dialog for Save as PDF
- HTML document download
- Custom font upload for the current session
- Speech recognition where the browser supports it
- PWA manifest and basic offline app shell

## Important limitations in this starter
- Voice recognition availability and Bangla/English accuracy depend on browser, device, permissions, and network. This starter currently sets recognition to Bangla (Bangladesh); language switching and robust punctuation commands are future work.
- Custom uploaded fonts currently apply to the current session and are not permanently stored.
- HTML download is not DOCX export. A proper DOCX export module is a later development step.
- Offline mode caches the app shell; online speech recognition is not guaranteed offline.
- This is a first working foundation, not yet a full Microsoft Word replacement.
