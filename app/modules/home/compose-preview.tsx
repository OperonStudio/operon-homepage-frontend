import { css } from "@morph-css/kit";
import { Link } from "@tanstack/react-router";
import { ProductEditor } from "../site/product-editor";
import {
  headingStyle,
  linkButtonQuietStyle,
  linkButtonStyle,
  merge,
  sunkenBandStyle,
  textStyle,
  windowStyle,
  wrapStyle,
} from "../site/style";

const bandStyle = css({ overflow: "hidden" });

const innerStyle = css({
  paddingTop: "112px",
  "@media (max-width: 700px)": { paddingTop: "72px" },
});

const headStyle = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  justifyContent: "space-between",
  columnGap: "60px",
  rowGap: "24px",
  marginBottom: "56px",
});

/** The window runs off the bottom of the band. */
const cropStyle = css({
  "&&": {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
});

export const ComposePreview = () => (
  <section {...merge(sunkenBandStyle, bandStyle)}>
    <div {...merge(wrapStyle, innerStyle)}>
      <div {...headStyle}>
        <div>
          <h2 {...headingStyle}>Compose knows who is reading.</h2>
          <p {...textStyle}>
            Write a version for each audience, and say who gets it. Pick any
            visitor to see their page and the rule behind it.
          </p>
        </div>
        <Link
          to="/compose"
          data-operon-id="compose"
          {...merge(linkButtonStyle, linkButtonQuietStyle)}
        >
          Explore Compose
        </Link>
      </div>
      <div {...merge(windowStyle, cropStyle)}>
        <ProductEditor minHeight={600} />
      </div>
    </div>
  </section>
);
