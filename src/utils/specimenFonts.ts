// The interface uses system fonts. These families appear only in style kit and font pairing
// previews, so the stylesheet is requested when a view that shows previews first loads.
const SPECIMEN_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600&family=Bowlby+One&family=Bricolage+Grotesque:wght@600;700&family=Cormorant+Garamond:wght@500;600;700&family=Figtree:wght@400;700&family=Gaegu:wght@700&family=Gloock&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Karla:wght@400;600&family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Onest:wght@400;600&family=Pixelify+Sans:wght@400..700&family=Plus+Jakarta+Sans:wght@500;600;700&family=Sora:wght@400;600&family=Space+Grotesk:wght@500;600;700&family=Work+Sans:wght@400;600&display=swap';

let requested = false;

export function loadSpecimenFonts(): void {
  if (requested) return;
  requested = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = SPECIMEN_FONTS_URL;
  document.head.append(link);
}
