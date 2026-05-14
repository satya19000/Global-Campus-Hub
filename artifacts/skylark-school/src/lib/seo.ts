export interface PageMeta {
  title: string;
  description: string;
}

export function setPageMeta({ title, description }: PageMeta) {
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement("meta");
      const attr = selector.startsWith('[name') ? 'name' : 'property';
      const val = selector.match(/"([^"]+)"/)?.[1] ?? '';
      el.setAttribute(attr, val);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setMeta('[name="description"]', description);
  setMeta('[property="og:title"]', title);
  setMeta('[property="og:description"]', description);
  setMeta('[name="twitter:title"]', title);
  setMeta('[name="twitter:description"]', description);
}
