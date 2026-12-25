# Project icons still to add

Checked on 23 December 2026. 7 left. These projects show a plain Font Awesome symbol on their card instead of an app icon.

## How to add one

1. Get a square image, at least 192 × 192 px (PNG is best).
2. Save it as `src/assets/images/project-logos/<project-slug>.png`, for example `izumi.png`. Never put it inside `src/assets/images/projects/<key>/`, or the asset sync will treat it as a screenshot.
3. In `src/app/services/portfolio.service.ts`, add `logo: 'assets/images/project-logos/<project-slug>.png',` under the project's `icon:` line.
4. Run `npm run lint`.
5. Tick the project off below.

## Client projects (XORGeek)

- [ ] **Izumi**
  - No link and no icon found. The local copies (`Nafi/Izumi Data`, `Nafi/python/izumi-aws-backend`) have no frontend or icon.
  - Ask the team or the client for the app icon or favicon.
- [x] **Ginsen**
  - Done (23 December 2026): the "GINSEN 銀泉株式会社" text logo from `Nafi/ginshen/ginsen-frontend/images/logo.png`, placed on a white square (`project-logos/ginsen.png`). Replace it if you find a proper square icon.
- [ ] **Nearest Area Finder** ([GitHub](https://github.com/Nafi62742/Nearest-Location))
  - The repo only has Flutter's default logo.
  - Also check: it is marked as XORGeek work, but the code is in your personal GitHub. Change `category` to `'personal'` if it was a personal project.
- [ ] **Voice Record & Play** ([GitHub](https://github.com/Nafi62742/Voice-record-and-player))
  - The repo's launcher icon (a bunny) was removed on request.
  - `Nafi/Flutter/voice-recorder-hd` is a different iOS app (`efusion-nishida/voice-recorder-hd`), so its icon doesn't fit this project.
  - Also check: it is marked as XORGeek work, but the code is in your personal GitHub.

## Personal projects

- [ ] **Pabo Kothay**
  - No link and no local copy found.
- [ ] **Get Fund** ([GitHub](https://github.com/Nafi62742/Getfund))
  - The repo only has a wide "GETFUND" text logo (`Getfund/images/logo.png`), which is too wide for the square.
- [ ] **Reckless Seas**
  - No link and no local copy found.
- [ ] **School Management System** ([GitHub](https://github.com/Nafi62742/School-Management-System))
  - No icon files in the repo.
