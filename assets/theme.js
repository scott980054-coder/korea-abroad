// In-memory theme toggle; intentionally avoids cookies and storage to match privacy policy.
(function initTheme() {
  "use strict";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const btn = document.getElementById("themeBtn");
  const lbl = document.getElementById("themeLabel");
  const ico = document.getElementById("themeIcon");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!btn || !lbl || !ico) return;

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr ? attr === "dark" : mq.matches;
  };

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }

  function renderIcon(dark) {
    while (ico.firstChild) ico.removeChild(ico.firstChild);
    if (dark) {
      ico.appendChild(svgEl("circle", { cx: "12", cy: "12", r: "5" }));
      const rays = [
        ["12", "1", "12", "3"], ["12", "21", "12", "23"],
        ["4.22", "4.22", "5.64", "5.64"], ["18.36", "18.36", "19.78", "19.78"],
        ["1", "12", "3", "12"], ["21", "12", "23", "12"],
        ["4.22", "19.78", "5.64", "18.36"], ["18.36", "5.64", "19.78", "4.22"]
      ];
      for (const [x1, y1, x2, y2] of rays) {
        ico.appendChild(svgEl("line", { x1, y1, x2, y2 }));
      }
    } else {
      ico.appendChild(svgEl("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" }));
    }
  }

  function sync() {
    const dark = isDark();
    btn.setAttribute("aria-pressed", String(dark));
    lbl.textContent = dark ? "라이트 모드" : "다크 모드";
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#0D1318" : "#F7F3EB");
    renderIcon(dark);
  }

  btn.addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", isDark() ? "light" : "dark");
    sync();
  });
  if (mq.addEventListener) mq.addEventListener("change", sync);
  sync();
})();
