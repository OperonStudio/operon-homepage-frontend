import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useWords } from "../site-content";
import { linkButtonStyle, merge } from "./style";

/** The main button of the site. It opens sign-up. */
export const StartLink = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => {
  const words = useWords();
  return (
    <Link
      to="/register"
      data-operon-id="start-for-free"
      {...merge(linkButtonStyle, { className })}
    >
      {children ?? words["homepage-buttons"].main}
    </Link>
  );
};
