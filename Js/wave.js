import { forecastDays, forecastChart, wavePath } from "./dom.js";

const W = 500;   // SVG viewBox width
const H = 70;    // SVG viewBox height (CSS --wave-h ke barabar)
const PAD = 12;  // upar-neeche jagah, taaki dot kate nahi

export function drawForecastWave(maxTemps) {
  const n = maxTemps.length;
  const min = Math.min(...maxTemps);
  const max = Math.max(...maxTemps);
  const range = max - min;

  // 1) temperature -> y  (garam = upar)
  const ys = maxTemps.map((t) =>
    range === 0 ? H / 2 : H - PAD - ((t - min) / range) * (H - 2 * PAD)
  );

  // 2) x = har column ka center
  const xs = ys.map((_, i) => ((i + 0.5) / n) * W);

  // 3) points + dono kinaron tak seedhi extension
  const pts = [
    { x: 0, y: ys[0] },
    ...xs.map((x, i) => ({ x, y: ys[i] })),
    { x: W, y: ys[n - 1] },
  ];

  // 4) Catmull-Rom -> bezier curve
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  wavePath.setAttribute("d", d);

  // 5) har din ke li mein dot
  forecastDays.forEach((day, i) => {
    let dot = day.querySelector(".wave-dot");
    if (!dot) {
      dot = document.createElement("span");
      dot.className = "wave-dot";
      dot.setAttribute("aria-hidden", "true");
      day.append(dot);
    }
    dot.style.setProperty("--dot-y", `${ys[i]}px`);
  });

  forecastChart.classList.add("has-data");
   wavePath.closest(".forecast-wave").animate(
    [
      { clipPath: "inset(-20px 100% -20px 0)" },   // poori chhupi
      { clipPath: "inset(-20px -20px -20px 0)" },  // poori dikhi
    ],
    { duration: 1200, delay: 1100, easing: "ease-out", fill: "backwards" }
  );
}
