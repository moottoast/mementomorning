import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { normalizePath } from "../seo/routes";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
}

function navigateTo(path: string) {
  const normalizedPath = normalizePath(path);

  if (normalizePath(window.location.pathname) === normalizedPath) {
    return;
  }

  window.history.pushState({}, "", normalizedPath);
  window.dispatchEvent(
    typeof PopStateEvent === "function"
      ? new PopStateEvent("popstate")
      : new Event("popstate")
  );
}

export function Link({ children, href, onClick, ...props }: LinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      props.target
    ) {
      return;
    }

    const url = new URL(href, window.location.origin);

    if (url.origin !== window.location.origin) {
      return;
    }

    event.preventDefault();
    navigateTo(url.pathname);
  }

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
