/** Page background of each theme. Phones paint the browser's own bar in the same colour. */
export const themeColors = { light: "#ffffff", dark: "#000000" } as const;

/**
 * Colours the phone browser's bar for a theme the visitor picked by hand.
 * Until they pick one, the two <meta name="theme-color"> tags follow the device setting.
 */
export function paintBrowserBar(dark: boolean) {
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", dark ? themeColors.dark : themeColors.light);
  });
}
