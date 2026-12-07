import { pageLayout } from '../src/core/pageLayout';

const base = { keyboardOpen: false, hasActions: true, barHeight: 80, safeBottom: 24, help: true };

describe('pageLayout: action buttons above the keyboard', () => {
  it('keeps Quick help visible above the action bar when the keyboard is closed', () => {
    const l = pageLayout(base);
    expect(l.showHelp).toBe(true);
    expect(l.helpBottom).toBeGreaterThan(base.barHeight);
  });

  it('hides Quick help while typing so it cannot cover the field or the buttons', () => {
    expect(pageLayout({ ...base, keyboardOpen: true }).showHelp).toBe(false);
  });

  it('drops the safe-area inset from the bar when it rides on the keyboard', () => {
    expect(pageLayout(base).barPadBottom).toBe(34);
    expect(pageLayout({ ...base, keyboardOpen: true }).barPadBottom).toBe(10);
  });

  it('follows the measured bar height', () => {
    expect(pageLayout({ ...base, barHeight: 140 }).helpBottom - pageLayout(base).helpBottom).toBe(60);
  });

  it('without an action bar, Quick help sits above the safe area and the content leaves room for it', () => {
    const l = pageLayout({ ...base, hasActions: false, barHeight: 0 });
    expect(l.helpBottom).toBe(24 + 14);
    expect(l.scrollPadBottom).toBeGreaterThanOrEqual(120 + 24); // same room as before this change
  });

  it('screens without Quick help (the Quick help screen itself) never show it', () => {
    expect(pageLayout({ ...base, help: false }).showHelp).toBe(false);
  });

  it('leaves less dead space at the end of the content while typing', () => {
    expect(pageLayout({ ...base, keyboardOpen: true }).scrollPadBottom).toBeLessThan(pageLayout(base).scrollPadBottom);
  });
});
