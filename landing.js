const designs = [
    [
        "Studio",
        "More time for<br><em>patient care.</em>",
        "AcuBliss brings scheduling, charting, and herbal prescriptions together, so you can give each patient your full attention.",
    ],
    [
        "Focus",
        "Be present.<br><em>Even on your<br>busiest days.</em>",
        "Let patients book and complete forms before they arrive. Let AI Scribe help with SOAP notes while you focus on the conversation.",
    ],
    [
        "Daybook",
        "Your whole practice.<br><em>One clear view.</em>",
        "From the first booking to the last SOAP note, manage your acupuncture practice in one place.",
    ],
    [
        "Bloom",
        "More healing.<br><em>Less admin.</em>",
        "You opened a practice to care for people. Let AcuBliss fill gaps in your calendar, send intake forms, and help write your notes.",
    ],
    [
        "Horizon",
        "Leave the paperwork<br><em>at the practice.</em>",
        "Finish the day with fewer loose ends. Manage appointments, charts, and herbal formulas in software built by acupuncturists.",
    ],
    ...cinemaDesigns,
];
const version = Number(new URLSearchParams(location.search).get("design"));
const v = designs[version - 1] ? version : 6;
const cinematic = v >= 6;
const [name, title, lead] = designs[v - 1];
const site = "https://www.acubliss.app";
const signup = "https://register.acubliss.app/";
const demo = "https://calendly.com/dynabliss/product-demo-webinar";
const paths = [
    "M4 6h16v15H4z M8 3v6m8-6v6M4 11h16m-11 5 2 2 4-4",
    "M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8M8 16h5",
    "M4 4h16v13H9l-5 4z M8 9h8m-8 4h5",
    "M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4",
    "M4 21 17 8M8 17C1 6 17 6 21 3c0 13-5 18-13 14Z",
    "M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6",
    "M4 12h16m-7-7 7 7-7 7",
    "M5 12l5 5L20 6",
    "M8 5v14l11-7z",
];
const icon = (i) =>
    `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>`;
const brand = cinematic
    ? '<a class="brand" href="#top" aria-label="AcuBliss home"><img src="assets/acubliss.webp" alt="AcuBliss" width="2500" height="563"></a>'
    : `<a class="brand" href="#top" aria-label="AcuBliss home"><svg viewBox="0 0 40 40" aria-hidden="true">${[-65, -33, 0, 33, 65].map((a) => `<path transform="rotate(${a} 20 32)" d="M20 32Q9 17 20 4Q31 17 20 32Z"/>`).join("")}</svg>AcuBliss</a>`;
const cta = `<a class="btn" href="${demo}">Book a demo ${icon(6)}</a>`;
const register = `<a class="register" href="${signup}">Sign up now</a>`;
const nav = `<header id="top">${brand}<nav id="menu"><a href="#features">Features</a><a href="${site}/pricing">Pricing</a><a href="${site}/contact">Contact</a><a href="${site}/updates">Updates</a><a href="https://help.acubliss.app/">Help</a></nav><div class="account"><a href="https://findpractice.acubliss.app/">Log in</a>${register}</div><button aria-controls="menu" aria-expanded="false" aria-label="Menu">☰</button></header>`;
const scribe = `<a class="scribe" href="${site}/features/#aiscribe"><b>✦</b> <span>Use our AI Scribe to transcribe and summarize your SOAP notes</span><strong>Watch video ${icon(8)}</strong></a>`;
const photo = `<img class="portrait" src="assets/practitioner.webp" alt="Acupuncturist reviewing a tablet in her clinic">`;
const booking = `<div class="booking">${icon(0)}<div>Appointment confirmed<small>Acupuncture · 10:30 AM</small></div></div>`;
const schedule = `<div class="calendar"><div class="toolbar">${icon(0)} Schedule <small>Monday, June 8</small></div><div class="grid"><span></span><b>Room 1</b><b>Room 2</b><b>Room 3</b>${[
    "9 AM",
    "10 AM",
    "11 AM",
    "12 PM",
]
    .map(
        (t, i) =>
            `<small>${t}</small>${[
                ["Initial visit", "Follow-up", ""],
                ["", "Herbal consult", "Acupuncture"],
                ["Follow-up", "", "Initial visit"],
                ["Acupuncture", "Follow-up", ""],
            ][i]
                .map(
                    (x, j) =>
                        `<div class="event e${(i + j) % 4}">${x ? x + "<small>" + t + " · 45 min</small>" : ""}</div>`,
                )
                .join("")}`,
    )
    .join("")}</div></div>`;
const bloom = `<svg class="flower" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<ellipse rx="22" ry="59" cy="-40" transform="rotate(${i * 30})"/>`).join("")}<circle r="25"/></svg>`;
const scenery = `<svg class="land" viewBox="0 0 1440 410" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="grain"><feTurbulence baseFrequency=".51" numOctaves="3" stitchTiles="stitch"/></filter></defs>
<circle cx="720" cy="320" r="111" fill="#f7ab72"/>
${["#c2ceba", "#93b9ac", "#628e86", "#386d69", "#174e50"]
    .map((fill, i) => {
        let y = 130 + i * 42;
        return `<path fill="${fill}" d="M0 ${y} ${Array.from({ length: 181 }, (_, j) => `L${j * 8} ${y + Math.sin(j / 57) * 166 + Math.sin(j * 0.1 + i * 13) * 28 + Math.sin(j * 0.35 + i * 4) * 5 + Math.cos(j * 2) * 2 + (i % 2 ? j * 0.35 : 0)}`).join(" ")}V420H0Z"/>`;
    })
    .join(
        "",
    )}<rect width="100%" height="100%" filter="url(#grain)" opacity=".12"/></svg>`;
const art = [
    '<div class="arch">' + photo + booking + "</div>",
    "",
    schedule + booking,
    '<div class="collage">' +
        photo +
        '<img class="round" src="assets/treatment.webp" alt="Acupuncture treatment">' +
        bloom +
        "</div>",
    scenery,
][v - 1];
const hero = `<section class="hero"><div class="intro"><div class="overline">Practice management software designed by practitioners</div><h1>${title}</h1><p>${lead}</p><div class="actions">${cta}<a href="https://mypractice.demo.acubliss.app/start" class="tour">${icon(8)} Explore the demo</a></div></div><div class="art">${art}</div></section>`;
const overview = `<section id="features"><div class="overline">We’ve solved the pain points in your practice</div><h2>Automate your practice for success</h2><p>Leverage technology to save you money so you can focus on your patients.</p><div class="links">${features.map((f, i) => `<a href="#${f.id}">${icon(i)}<span>${f.label}</span>${icon(6)}</a>`).join("")}</div></section>`;
const quote = `<figure>${v === 3 || v === 5 ? photo : ""}<div><blockquote>“I really appreciate a software company that knows how we practice.”</blockquote><figcaption>AcuBliss Customer</figcaption></div></figure>`;
const feedback = `<aside class="feedback"><div class="overline">Our most common feedback</div><h2>“You guys thought of everything”</h2></aside>`;
const invite = `<aside class="invite"><div><div class="overline">We’re constantly improving the platform</div><h3>Experience a live demo where we can show you our features and answer your questions</h3></div><a href="${demo}" class="btn">Schedule a demo ${icon(6)}</a></aside>`;
function feature(f, i) {
    const content = `<div class="detail"><div class="description"><div class="overline">${f.subtitle}</div><h3>${f.title}</h3><ul>${f.points.map((p) => `<li>${icon(7)}${p}</li>`).join("")}</ul><a class="more" href="${f.link[1]}">${f.link[0]} ${icon(6)}</a></div><div class="screen"><img src="assets/${i}.webp" alt="AcuBliss ${f.name}"></div></div>`;
    const label = `<span class="num">${v === 10 ? "" : `0${i + 1} / `}${f.name}</span>`;
    return v === 5
        ? `<details id="${f.id}" ${i === 0 ? "open" : ""}><summary>${label}</summary>${content}</details>`
        : `<article id="${f.id}">${label}${content}</article>`;
}
const sections = features.map(feature);
const body = [
    sections.slice(0, 2).join("") +
        feedback +
        sections[2] +
        invite +
        sections.slice(3).join(""),
    `<div class="chapters"><div class="rail">${features.map((f) => `<a href="#${f.id}">${f.name}</a>`).join("")}</div><div>${sections.join("")}</div></div>` +
        feedback +
        invite,
    `<div class="pairs">${sections.slice(0, 2).join("")}${invite}${sections.slice(2).join("")}</div>` +
        feedback,
    sections.slice(0, 3).join("") +
        feedback +
        sections.slice(3).join("") +
        invite,
    `<div class="folds">${sections.join("")}</div>` + invite + feedback,
][v - 1];
const faq = `<section class="faq"><h2>Frequently asked questions</h2><div>${questions.map(([q, a]) => `<details><summary>${q}</summary><p>${a.replace("Sign up Now", `<a href="${signup}">Sign up Now</a>`).replace("schedule a tech support Zoom meeting", `<a href="${site}/techsupport">schedule a tech support Zoom meeting</a>`)}</p></details>`).join("")}</div></section>`;
const end = `<section id="demo"><div class="overline">Ready to take the next step?</div><h2>Sign up for a demo!</h2><p>The best way to get a hands-on feel for our software, experience a live demo, and ask your questions.</p><div class="actions">${cta}<a href="${signup}">Or, ready to sign up?</a></div><small>If you’re needing a tech support call, please <a href="${site}/techsupport">schedule that here</a>.</small></section>`;
const footer = `<footer><div>${brand}<p>Made with ♥ in the Bay Area, California<br>© AcuBliss 2026</p></div><div><a href="${site}/about/">About Us</a><a href="https://go.acubliss.app/docs/policies.html">Terms of Use</a><a href="https://go.acubliss.app/docs/policies.html">Privacy Policy</a></div><div><a href="${site}/contact">Send us a message!</a><a href="tel:8773962254">877-396-2254</a></div></footer>`;
const page = cinematic
    ? cinemaPage()
    : `<div class="mast">${nav}<div id="main">${hero}</div></div>${scribe}${v === 2 || v === 4 ? quote + overview : overview + quote}${body}${faq}${end}`;
document.body.className = (cinematic ? "cinema " : "") + "v" + v;
const switcher = `
    <div class="picker" role="navigation" aria-label="Landing page designs">
        <span class="design-name">${name}</span>
        <div id="designs">
            ${designs
                .map(([label], i) => {
                    const id = i + 1;
                    const text = String(id).padStart(2, "0");
                    return `<a href="?design=${id}" aria-label="${text} · ${label}" title="${label}" ${v === id ? 'aria-current="page"' : ""}>${text}</a>`;
                })
                .join("")}
        </div>
        <button aria-controls="designs" aria-expanded="true" aria-label="Hide designs">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
    </div>`;
document.title = `AcuBliss · ${v} / ${designs.length} · ${name}`;
document.body.innerHTML = `<a class="skip" href="#main">Skip to content</a><main>${page}</main>${footer}${switcher}`;
if (cinematic) setupCinema();
const designToggle = document.querySelector(".picker button");
const designLinks = document.getElementById("designs");
designToggle.onclick = () => {
    designLinks.hidden = !designLinks.hidden;
    designToggle.setAttribute("aria-expanded", String(!designLinks.hidden));
    designToggle.setAttribute(
        "aria-label",
        designLinks.hidden ? "Show designs" : "Hide designs",
    );
};
const button = document.querySelector("header button");
const menu = document.querySelector("nav");
function toggle(open) {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
    button.textContent = open ? "×" : "☰";
}
button.onclick = () => toggle(!menu.classList.contains("open"));
menu.onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
});
function reveal() {
    const section = document.getElementById(location.hash.slice(1));
    if (!section) return;
    if (v === 8 && section.matches("article")) selectFeature(section);
    if (section.tagName === "DETAILS") section.open = true;
    section.scrollIntoView();
}
window.addEventListener("hashchange", reveal);
document.querySelectorAll(".links a, .highlights a").forEach(
    (a) =>
        (a.onclick = () => {
            if (location.hash === a.hash) reveal();
        }),
);
if (location.hash) document.fonts.ready.then(reveal);
