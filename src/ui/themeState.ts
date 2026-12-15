// Gestione deterministica del selettore tema a 2 stati esclusivamente in RAM (ADR-0001, ADR-0007):
// - Default: nessun override (`override = null`), <meta name="color-scheme" content="light dark">.
// - Clic sul selettore: commuta verso l'opposto del tema reso; se coincide con il sistema operativo
//   rimuove l'override (ritorna a `light dark`), altrimenti fissa `'light' | 'dark'` solo in RAM.
export type EffectiveTheme = 'light' | 'dark';
export type ThemeOverride = EffectiveTheme | null;

export interface ThemeState {
  override: ThemeOverride;
  effective: EffectiveTheme;
  metaContent: 'light dark' | 'light' | 'dark';
}

export function resolveThemeState(
  override: ThemeOverride,
  system: EffectiveTheme
): ThemeState {
  if (override === 'light' || override === 'dark') {
    return { override, effective: override, metaContent: override };
  }
  return { override: null, effective: system, metaContent: 'light dark' };
}

export function computeNextThemeState(
  override: ThemeOverride,
  system: EffectiveTheme
): ThemeState {
  const current = override ?? system;
  const target: EffectiveTheme = current === 'dark' ? 'light' : 'dark';
  if (target === system) {
    return { override: null, effective: system, metaContent: 'light dark' };
  }
  return { override: target, effective: target, metaContent: target };
}
