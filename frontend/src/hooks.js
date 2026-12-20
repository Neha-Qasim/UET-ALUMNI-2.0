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

// Adds the text of a CSS file that lives in src/styles (imported with "?inline")
// as a <style> tag while the page is open, and removes it when the page closes.
// Needed because Examinations.css / PostVacancy.css contain global rules (body, *, .uetheader ...)
// that must NOT affect the other pages.
export function useInlineStyles(cssText) {
  useEffect(() => {
    const el = document.createElement("style");
    el.setAttribute("data-page-style", "");
    el.textContent = cssText;
    document.head.appendChild(el);
    return () => el.remove();
  }, [cssText]);
}

// Turns OFF the global stylesheets from index.html (alumni.css, bootstrap 3.4 ...) while a
// full-page design (Examinations / PostVacancy) is open, then turns them back ON when it closes.
// index.html itself is not edited.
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

// Replaces the <title> each original HTML page had
export function useDocumentTitle(title) {
  useEffect(() => { document.title = title; }, [title]);
}
