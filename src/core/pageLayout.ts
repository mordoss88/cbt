/* Where things sit on a Page, so action buttons (Save…) stay above the keyboard and Quick help never covers them.
   Pure numbers, tested in __tests__/pageLayout.test.ts; Page in src/ui/kit.tsx applies them. */

export type PageLayoutInput = {
  keyboardOpen: boolean;
  hasActions: boolean; // the screen passed an action bar (Save and friends)
  barHeight: number; // measured height of the action bar, 0 before the first layout
  safeBottom: number; // safe-area inset at the bottom (gesture bar, home indicator)
  help: boolean; // the screen shows the Quick help button
};

export type PageLayout = {
  showHelp: boolean; // Quick help is hidden only while the keyboard is open (it would cover the field you type in)
  helpBottom: number; // distance of the Quick help button from the page bottom
  barPadBottom: number; // bottom padding inside the action bar
  scrollPadBottom: number; // room at the end of the scrolling content
};

const HELP_HEIGHT = 56; // the pink pill with its shadow
const GAP = 14;

export function pageLayout({ keyboardOpen, hasActions, barHeight, safeBottom, help }: PageLayoutInput): PageLayout {
  const showHelp = help && !keyboardOpen;
  // With the keyboard open the bar sits right on top of it, so the safe-area inset is not needed there.
  const barPadBottom = keyboardOpen ? 10 : safeBottom + 10;
  // Quick help floats just above the action bar, or above the safe area when there is no bar.
  const helpBottom = hasActions ? barHeight + GAP : safeBottom + GAP;
  // The scroll content needs room so its last lines can scroll out from under Quick help.
  const under = showHelp ? HELP_HEIGHT + GAP * 2 : GAP * 2;
  const scrollPadBottom = hasActions ? under : under + (keyboardOpen ? 0 : safeBottom) + (showHelp ? 36 : 0);
  return { showHelp, helpBottom, barPadBottom, scrollPadBottom };
}
