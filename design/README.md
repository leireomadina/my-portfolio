# Design

`my-portfolio.pen` is the pen.dev design file for this site. It holds the Tokens, the Components, and the Home page at 320px and 1180px.

- **Code is the source of truth.** The design follows `src/styles/base/tokens.css` and `src/styles/base/themes.css`. When they change, update the design to match, not the other way round.
- **Titles use Da Vinci**, added in pen.dev through Typography > Add custom fonts from `fonts/`. Use `TRJNDaVinci-Italic-fixed.otf` for the italic, not `public/fonts/TRJNDaVinci-Italic.woff`: that file is labelled as a regular style, so pen.dev replaces the upright font with it.
- **Images** live in `images/my-portfolio/`, because the `.pen` file points to `./images/my-portfolio/leire.jpg`. Keep that path.
- Edit `my-portfolio.pen` in pen.dev only. It is a text file, so pull requests show readable diffs, but never edit it by hand.
