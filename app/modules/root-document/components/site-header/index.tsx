import { useAuth } from "@operonstudio/auth";
import { Button, OperonLockup } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { StartLink } from "../../../site/start-link";
import { linkButtonStyle, merge, wrapStyle } from "../../../site/style";
import { useWords } from "../../../site-content";
import { NAV_LINKS } from "./data";
import * as classes from "./style";

export const SiteHeader = () => {
  const { isLoggedIn, logout } = useAuth();
  const words = useWords();

  return (
    <header {...classes.headerStyle}>
      <div {...merge(wrapStyle, classes.rowStyle)}>
        <Link to="/" aria-label="Operon home" {...classes.logoStyle}>
          <OperonLockup height={30} />
        </Link>
        <nav aria-label="Main" {...classes.navStyle}>
          {NAV_LINKS.map(({ label, to, id }) => (
            <Link
              key={label}
              to={to}
              data-operon-id={id}
              {...classes.navLinkStyle}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div {...classes.accountStyle}>
          {isLoggedIn ? (
            <>
              <Button
                variant="link"
                onClick={() => logout()}
                {...classes.signOutStyle}
              >
                Sign out
              </Button>
              <Link to="/studio" {...linkButtonStyle}>
                Open Studio
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                data-operon-id="sign-in"
                {...classes.accountLinkStyle}
              >
                {words["homepage-buttons"].second}
              </Link>
              <StartLink />
            </>
          )}
        </div>
      </div>
    </header>
  );
};
