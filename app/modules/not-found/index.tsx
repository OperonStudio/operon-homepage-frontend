import { css } from "@morph-css/kit";
import { Link } from "@tanstack/react-router";
import {
  linkButtonStyle,
  merge,
  openingTextStyle,
  titleStyle,
  wrapStyle,
} from "../site/style";

const pageStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  flex: 1,
  minHeight: "min(640px, 80vh)",
  paddingTop: "96px",
  paddingBottom: "96px",
  "@media (max-width: 700px)": {
    paddingTop: "56px",
    paddingBottom: "56px",
  },
});

export const NotFoundPage = () => (
  <section {...merge(wrapStyle, pageStyle)}>
    <title>Page not found · Operon</title>
    <h1 {...titleStyle}>This page isn’t here.</h1>
    <p {...openingTextStyle}>
      The link may be old, or the address may have a typo.
    </p>
    <Link to="/" {...linkButtonStyle}>
      Back to the homepage
    </Link>
  </section>
);
