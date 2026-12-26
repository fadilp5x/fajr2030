export interface LandmarkSectionMeta {
  id: string;
  number: string;
  label: string;
  themeColor: string;
}

export const LANDMARK_SECTIONS: readonly LandmarkSectionMeta[] = [
  { id: 'hero', number: '01', label: 'ഫജ്ർ 2030', themeColor: '#FFFFFF' },
  { id: 'core-vision', number: '02', label: 'പദ്ധതിയുടെ ലക്ഷ്യം', themeColor: '#0047CC' },
  { id: 'academic-language', number: '03', label: 'അക്കാദമിക് & ഭാഷ', themeColor: '#0A1A3F' },
  { id: 'smart-madrasa', number: '04', label: 'സ്മാർട്ട് മദ്രസ', themeColor: '#FFD400' },
  { id: 'future-skills', number: '05', label: 'തൊഴിൽ നൈപുണ്യം', themeColor: '#003B95' },
  { id: 'eco-agriculture', number: '06', label: 'പ്രകൃതി സൗഹൃദ കൃഷി', themeColor: '#EFF6FF' },
  { id: 'roadmap', number: '07', label: 'പ്രായോഗിക നടപ്പിലാക്കൽ', themeColor: '#FFFFFF' },
  { id: 'outcomes', number: '08', label: 'പ്രതീക്ഷിക്കുന്ന ഫലം', themeColor: '#0A1A3F' },
  { id: 'thank-you', number: '09', label: 'നന്ദി', themeColor: '#FFFFFF' },
] as const;

export const TOTAL_SLIDES = LANDMARK_SECTIONS.length;

export function formatSlideIndicator(index: number, total: number = TOTAL_SLIDES): string {
  const clamped = clampSlideIndex(index, total);
  const currentStr = String(clamped + 1).padStart(2, '0');
  const totalStr = String(total).padStart(2, '0');
  return `${currentStr} / ${totalStr}`;
}

export function clampSlideIndex(index: number, total: number = TOTAL_SLIDES): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, Math.floor(index)));
}

export function getNextSlideIndexFromKey(
  key: string,
  currentIndex: number,
  shiftKey: boolean = false,
  total: number = TOTAL_SLIDES
): number | null {
  if (key === 'ArrowDown' || key === 'PageDown' || (key === ' ' && !shiftKey)) {
    return clampSlideIndex(currentIndex + 1, total);
  }
  if (key === 'ArrowUp' || key === 'PageUp' || (key === ' ' && shiftKey)) {
    return clampSlideIndex(currentIndex - 1, total);
  }
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return clampSlideIndex(total - 1, total);
  }
  return null;
}

export function findMostVisibleSectionIndex(
  sectionRects: ReadonlyArray<{ top: number; bottom: number }>,
  viewportHeight: number
): number {
  if (sectionRects.length === 0 || viewportHeight <= 0) return 0;
  const centerY = viewportHeight * 0.42;

  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;

  for (let i = 0; i < sectionRects.length; i += 1) {
    const rect = sectionRects[i];
    if (rect.top <= centerY && rect.bottom >= centerY) {
      return i;
    }
    const distance = Math.min(
      Math.abs(rect.top - centerY),
      Math.abs(rect.bottom - centerY)
    );
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
  }

  return bestIndex;
}
