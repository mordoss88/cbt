import { requireOptionalNativeModule } from 'expo';

const Native = requireOptionalNativeModule<{ getProps(name: string): string | null; getLastRedraw?(): string | null }>('WidgetProps');

/* Android only. Returns the widget's stored props as JSON text, or null. */
export function getWidgetPropsJson(name: string): string | null {
  try {
    return Native?.getProps(name) ?? null;
  } catch {
    return null;
  }
}

/* Android only. When the home-screen widget last redrew on its own, and why. Null when unknown (no widget yet,
   an older build, or another platform). */
export function getWidgetLastRedraw(): { at: number; reason: string } | null {
  try {
    const json = Native?.getLastRedraw?.() ?? null;
    if (!json) return null;
    const v = JSON.parse(json);
    return typeof v?.at === 'number' && v.at > 0 ? { at: v.at, reason: String(v.reason ?? '') } : null;
  } catch {
    return null;
  }
}
