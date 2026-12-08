# Design

`my-portfolio.pen` is the pen.dev design file for this site. It holds the Tokens, the Components, and the Home page at 320px and 1180px.

- **Code is the source of truth.** The design follows `src/styles/base/tokens.css` and `src/styles/base/themes.css`. When they change, update the design to match, not the other way round.
- **Titles use Da Vinci.** The font files aren't in the repo for licence reasons: before opening the file, put `TRJNDaVinci-Regular.woff` and `TRJNDaVinci-Italic-fixed.otf` in `design/fonts/` (ignored by git). The `.pen` file already points at them there, so pen.dev loads them without adding them again. Use `TRJNDaVinci-Italic-fixed.otf` for the italic, not `public/fonts/TRJNDaVinci-Italic.woff`: that file is labelled as a regular style, so pen.dev replaces the upright font with it.
- **Body text uses the site's own Inter files** (`public/fonts/Inter-*.ttf`, `../public/fonts/` from the `.pen` file), registered under the family name `Inter 18pt`, so the design matches the site rather than Google's variable Inter. pen.dev reads each file's weight from the file itself.
- **Images** come straight from the site: the photo uses `src/assets/images/leire.jpg` (`../src/assets/images/leire.jpg` from the `.pen` file), so there's no copy to keep in sync.
- Edit `my-portfolio.pen` in pen.dev only. It is a text file, so pull requests show readable diffs, but never edit it by hand.
