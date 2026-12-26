import { OperonLockup, OperonMark } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import {
  inkBandStyle,
  linkButtonOnInkStyle,
  linkButtonStyle,
  merge,
  wrapStyle,
} from "../../../site/style";
import { NAV_LINKS } from "../site-header/data";
import * as classes from "./style";

/** Docs, pricing, status, privacy and terms join these when they have a page. */
const FOOTER_LINKS = [...NAV_LINKS, { label: "Sign in", to: "/login" }];

/** `closing` adds the last call to action, on the same band as the footer. */
export const SiteFooter = ({ closing }: { closing: boolean }) => (
  <div {...merge(inkBandStyle, classes.bandStyle)}>
    {closing && (
      <>
        <div {...classes.markStyle}>
          <OperonMark size={620} />
        </div>
        <section {...merge(wrapStyle, classes.closingStyle)}>
          <h2 {...classes.titleStyle}>
            Make your next change without a release.
          </h2>
          <Link
            to="/register"
            {...merge(linkButtonStyle, linkButtonOnInkStyle)}
          >
            Start for free
          </Link>
        </section>
      </>
    )}
    <footer {...merge(wrapStyle, classes.footerStyle)}>
      <span {...classes.logoStyle}>
        <OperonLockup height={26} />
      </span>
      {FOOTER_LINKS.map((link) => (
        <Link key={link.label} {...link} {...classes.linkStyle}>
          {link.label}
        </Link>
      ))}
    </footer>
  </div>
);
