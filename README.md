# Subwoofer Studio PWA v0.1

Mobile-first installable web prototype. Designed to be uploaded to a GitHub repository and published with GitHub Pages.

## Publish from an Android phone
1. Sign into GitHub in Chrome and create a **public** repository named `subwoofer-studio` (or another name).
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. Open repository Settings → Pages.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the Pages URL to appear. Open it in Chrome on the phone.
6. Chrome menu ⋮ → Install app / Add to Home screen.

## Included
- PWA manifest and service worker for install/offline shell
- Touch-friendly 3D-style cabinet editor: drag two drivers and slot port; drag empty scene to rotate; edit cabinet dimensions
- Helmholtz tuning and solve-for-port-length estimates
- Gross internal volume calculation from outer dimensions and material thickness
- Browser-generated 3-second sine tone
- Local project save in browser storage

## Limits
The 3D-style editor is a visual prototype, not a true CAD solid model. The acoustic calculator is a simplified Helmholtz estimate and omits driver/port/bracing displacement, complex slot-port end corrections, port compression, cabin response, excursion, and nonlinearities. The tone generator is not yet modeled enclosure playback. Do not use this prototype alone to cut a final enclosure.
