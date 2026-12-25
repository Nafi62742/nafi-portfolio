# Résumé sources (LaTeX)

| Folder | File | Use it for |
|---|---|---|
| `compact/` | `Nafi_Ahmed_Compact.tex` | **Use for online applications.** One page, ATS-friendly: no icons, tables or split words |
| `full/` | `Nafi_Ahmed_Full_Photo.tex` | Two pages with a photo (`full/profile.jpg`), for employers who ask for one. City only, no national ID, family details or referees |
| `compact/` | `Nafi_Ahmed_Latex.tex` | Standard 1-page résumé. `npm run compile:resume` builds it to `src/assets/PDF/Nafi_Ahmed_Resume.pdf`, the file the site's "Download CV" buttons link to |
| `compact/` | `Nafi_Ahmed_Latex_5y.tex` | 5-years-experience framing. Also built by `compile:resume` |
| `compact/` | `Nafi_Ahmed_Latex_devops.tex` | DevOps / cloud-focused roles |
| `compact/` | `Nafi_Ahmed_Latex_no_ai.tex` | Same as standard, without the AI-tools line |
| `full/` | `Nafi_Ahmed_Latex_full_without_reff.tex` | Detailed résumé that is safe to share: LinkedIn Featured, portfolio download, applications. City only, no personal details or references |
| `private/` | `Nafi_Ahmed_Latex_full.tex` | Complete personal version (NID, addresses, family, references). **Ignored by git; never commit or upload publicly** |
| `pdf/` | older and alternate PDFs (full, FlowCV, DA) | Kept here so they are **not** deployed with the site. Only `src/assets/PDF/Nafi_Ahmed_Resume.pdf` is published |

## Photo

The files in `full/` and `private/` show a photo in the top-right corner if `profile.jpg` or `profile.png` sits **in the same folder as the `.tex` file**. With no photo, the space stays empty (in `full/`) or shows a placeholder box (in `private/`).

## Compiling

All files use `fontspec`, so compile with **XeLaTeX** (or LuaLaTeX), not pdfLaTeX.
