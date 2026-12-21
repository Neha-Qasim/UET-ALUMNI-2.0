import { useEffect } from "react";

// Adds <link> stylesheets while a page is open and removes them when it closes.
export function useStylesheets(hrefs) {
  useEffect(() => {
    const links = hrefs.map((href) => {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      document.head.appendChild(l);
      return l;
    });
    return () => links.forEach((l) => l.remove());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// Injects page CSS as a <style> tag and KEEPS it last in <head>
// so other CSS cannot overwrite the Examinations layout.
export function useInlineStyles(cssText) {
  useEffect(() => {
    const el = document.createElement("style");
    el.setAttribute("data-page-style", "");
    el.textContent = cssText;
    document.head.appendChild(el);

    const keepLast = () => {
      if (el.parentNode === document.head) {
        document.head.appendChild(el);
      }
    };
    const intervalId = setInterval(keepLast, 150);
    const timeoutId = setTimeout(() => clearInterval(intervalId), 4000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
      el.remove();
    };
  }, [cssText]);
}

// Turns OFF alumni/bootstrap CSS while Examinations / PostVacancy is open.
export function useDisabledStylesheets(parts) {
  useEffect(() => {
    const links = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) =>
      parts.some((p) => l.href.includes(p))
    );
    links.forEach((l) => (l.disabled = true));
    return () => links.forEach((l) => (l.disabled = false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}