# John Lester Dematera Portfolio

A personal portfolio for John Lester Dematera, a web systems developer and Computer Science student based in Las Piñas, Philippines.

[Live portfolio](https://lester0961.vercel.app/) · [GitHub](https://github.com/Lester0961) · [LinkedIn](https://www.linkedin.com/in/johnlester21/)

## The portfolio

- SISP and ARIA lead the selected work as a shared BSCS thesis at Regis Marie College.
- The thesis gallery shows the public portal, bookbind submission, and bound thesis cover with accurate captions.
- ScholarMatch PH, Vertica, PLWM-MCC Church Platform, Crunchify, RMC Grade System, and AuraHub have focused project stories and appropriate academic/private-project context.
- A current public resume, experience and education timeline, TESDA credential viewer, and professional contact paths are available directly.
- Day/night themes, a responsive portrait frame, capability exploration, and image/project dialogs invite further reading.

The page uses natural scrolling, readable typography, native dialogs, visible keyboard focus, and reduced-motion behavior. Full images load when requested; responsive WebP assets reserve their dimensions. Fonts are self-hosted. The contact action opens an email draft, and Copy email provides a selectable-text fallback when clipboard access is unavailable.

## The 3D desk

The hero is a React Three Fiber scene in `src/components/DeskScene`: Rapier gravity and collisions, soft shadows, custom GLSL for the monitor and coffee steam, and a scroll-linked camera. All models and textures are built in code. It loads after the page text, pauses off screen, and is replaced by a still image for reduced motion or when WebGL 2 is unavailable. Units are 1 = 10 cm.

After changing the scene, refresh the still images in `assets/desk`.

## Public resume

The PDF is built from `scripts/public-resume.typ` with [Typst](https://typst.app) and deliberately has no phone number, street address or references.

```powershell
typst compile --root . scripts/public-resume.typ assets/resume/John_Lester_Dematera_Resume_Public.pdf
```

## Local development

Requires Node.js compatible with Vite 8 (Node 20.19+ or 22.12+).

```powershell
npm ci
npm run dev
```

Open the address printed by Vite, normally `http://localhost:5173`. No environment variables or service credentials are required.

## Checks and production preview

```powershell
npm run check
npm run preview
```

`check` validates source anchors, local asset/import references, current resume routing, and essential files, then builds the production bundle. Browser review should cover both themes, keyboard navigation, dialogs, photo selection, clipboard feedback, and mobile widths.

## Structure

```text
assets/
  fonts/           Self-hosted typefaces and license notices
  images/          Responsive portrait
  projects/        Actual application captures
  thesis/          Submission and bound-volume photographs
  certificates/    Credential proof
  resume/          Current public resume PDF
public/            Share image and distributed font licenses
scripts/           Source verification
src/
  components/      Page sections, controls, native dialogs, and the 3D desk
  content/         Profile, projects, journey, links, and media
  hooks/           Theme and motion preferences
  styles/          Fonts, tokens, base rules, layout, and components
  App.jsx          Page composition
```

Personal source documents, old design references, and working reports stay outside the shipped site. Content is centralized in `src/content`; all resume actions share one public PDF asset.

## Deployment

Use Vercel's Vite preset, `npm run build`, and `dist` as the output directory. The canonical URL and social metadata are set in `index.html`. This project is a static client application with no backend or authentication service.

## License

The project uses the [MIT License](LICENSE). Inter and Newsreader are licensed under the SIL Open Font License; notices accompany the fonts in `assets/fonts` and `public/licenses`.
