const $ = (id) => document.getElementById(id);
const DAY = 24 * 60 * 60 * 1000;

const format = (ms) =>
    new Date(ms).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });

export function drawSunArc(data) {
    const now = new Date(data.current.time).getTime();
    const rise = data.daily.sunrise.map((t) => new Date(t).getTime());
    const set = data.daily.sunset.map((t) => new Date(t).getTime());

    const isDay = now >= rise[0] && now < set[0];
    let start = rise[0];
    let end = set[0];

    if (!isDay) {
        const early = now < rise[0];
        start = early ? set[0] - DAY : set[0];   // kal ka sunset (andaaza)
        end = early ? rise[0] : rise[1];
    }

    const p = Math.min(Math.max((now - start) / (end - start), 0), 1);
    const track = document.querySelector(".sun-track");
    const point = track.getPointAtLength(track.getTotalLength() * p);

    $("sun-dot").setAttribute("cx", point.x);
    $("sun-dot").setAttribute("cy", point.y);
    document.querySelector(".sun-done").style.strokeDasharray = `${p * 100} 100`;
    document.querySelector(".sun-card").classList.toggle("is-night", !isDay);

    const mins = Math.round((end - now) / 60000);
    $("sun-title").textContent = isDay ? "Sun Path" : "Moon Path";
    $("sun-left").textContent =
        `${Math.floor(mins / 60)}h ${mins % 60}m to ${isDay ? "sunset" : "sunrise"}`;
    $("sun-start-label").textContent = isDay ? "Sunrise" : "Sunset";
    $("sun-end-label").textContent = isDay ? "Sunset" : "Sunrise";
    $("sun-start").textContent = format(start);
    $("sun-end").textContent = format(end);
}