import { useAuth } from "@operonstudio/auth";
import { Button } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { Logo } from "#/common/brand";
import { linkButtonStyle, merge, wrapStyle } from "../../../site/style";
import { NAV_LINKS } from "./data";
import * as classes from "./style";

export const SiteHeader = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <header {...classes.headerStyle}>
      <div {...merge(wrapStyle, classes.rowStyle)}>
        <Link to="/" aria-label="Operon home" {...classes.logoStyle}>
          <Logo height={30} />
        </Link>
        <nav aria-label="Main" {...classes.navStyle}>
          {NAV_LINKS.map(({ label, to, hash }) => (
            <Link
              key={label}
              to={to}
              hash={hash}
              activeOptions={{ includeHash: true }}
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
              <Link to="/login" {...classes.accountLinkStyle}>
                Sign in
              </Link>
              <Link to="/register" {...linkButtonStyle}>
                Start for free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
