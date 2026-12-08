# Design

`my-portfolio.pen` is the pen.dev design file for this site. It holds the Tokens, the Components, and the Home page at 320px and 1180px.

- **Code is the source of truth.** The design follows `src/styles/base/tokens.css` and `src/styles/base/themes.css`. When they change, update the design to match, not the other way round.
- **The title font is a stand-in.** pen.dev can't use Da Vinci yet, so the design uses Playfair Display from Google Fonts instead.
- **Images** live in `images/my-portfolio/`, because the `.pen` file points to `./images/my-portfolio/leire.jpg`. Keep that path.
- `.pen` files are binary: open them in pen.dev, never as text.
