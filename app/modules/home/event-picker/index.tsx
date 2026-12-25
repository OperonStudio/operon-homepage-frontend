import { Link } from "@tanstack/react-router";
import { Lamp } from "../../site/lamp";
import {
  floatingCardStyle,
  headingStyle,
  linkButtonQuietStyle,
  linkButtonStyle,
  merge,
  sectionStyle,
  splitPictureStyle,
  splitStyle,
  splitTextStyle,
  textStyle,
  wrapStyle,
} from "../../site/style";
import { VersionResults } from "../../site/version-results";
import * as classes from "./style";

export const EventPicker = () => (
  <section {...merge(wrapStyle, sectionStyle, splitStyle)}>
    <div {...splitTextStyle}>
      <h2 {...headingStyle}>Point at a button. It counts from now on.</h2>
      <p {...textStyle}>
        No tracking ticket. Pick the element on your live page, name it, and see
        results for each version of your copy.
      </p>
      <div {...classes.linkStyle}>
        <Link to="/analytics" {...merge(linkButtonStyle, linkButtonQuietStyle)}>
          Explore Analytics
        </Link>
      </div>
    </div>
    <div {...merge(splitPictureStyle, classes.stackStyle)}>
      <div {...merge(floatingCardStyle, classes.cardStyle)}>
        <div {...classes.productStyle}>
          <div {...classes.pictureStyle}>
            <Lamp />
          </div>
          <div {...classes.productTextStyle}>
            <div {...classes.productTitleStyle}>The Arc lamp</div>
            <div {...classes.pickedStyle}>
              <span {...classes.productButtonStyle}>Add to basket</span>
            </div>
          </div>
        </div>
        <div {...merge(floatingCardStyle, classes.nameCardStyle)}>
          <div {...classes.nameTitleStyle}>Count this as</div>
          <div {...classes.nameStyle}>arc_add_to_basket</div>
        </div>
      </div>
      <VersionResults />
    </div>
  </section>
);
