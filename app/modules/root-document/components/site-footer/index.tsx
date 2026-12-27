import { OperonLockup, OperonMark } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { StartLink } from "../../../site/start-link";
import {
  inkBandStyle,
  linkButtonOnInkStyle,
  merge,
  wrapStyle,
} from "../../../site/style";
import { useWords } from "../../../site-content";
import { NAV_LINKS } from "../site-header/data";
import * as classes from "./style";

/** `closing` adds the last call to action, on the same band as the footer. */
export const SiteFooter = ({ closing }: { closing: boolean }) => {
  const words = useWords();
  const last = words["homepage-closing"];
  // Pricing, status and terms join these when they have a page.
  const links = [
    ...NAV_LINKS,
    { label: words["homepage-buttons"].second, to: "/login", id: "sign-in" },
    { label: "Privacy", to: "/privacy", id: "privacy" },
  ];

  return (
    <div {...merge(inkBandStyle, classes.bandStyle)}>
      {closing && (
        <>
          <div {...classes.markStyle}>
            <OperonMark size={620} />
          </div>
          <section {...merge(wrapStyle, classes.closingStyle)}>
            <h2 {...classes.titleStyle}>{last.headline}</h2>
            <StartLink {...linkButtonOnInkStyle}>{last.button}</StartLink>
          </section>
        </>
      )}
      <footer {...merge(wrapStyle, classes.footerStyle)}>
        <span {...classes.logoStyle}>
          <OperonLockup height={26} />
        </span>
        {links.map(({ label, to, id }) => (
          <Link key={id} to={to} data-operon-id={id} {...classes.linkStyle}>
            {label}
          </Link>
        ))}
      </footer>
    </div>
  );
};
