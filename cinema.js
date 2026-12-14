const cinemaDesigns = [
    [
        "Presence",
        "More time for<br><em>the person</em><br>in front of you.",
        "Let patients book and fill out forms before they arrive. Let AI Scribe help with your SOAP notes while you listen.",
    ],
    [
        "Flight",
        "Give your practice<br><em>room to grow.</em>",
        "AcuBliss helps you fill gaps in your schedule, keep charts current, and manage herbal prescriptions as your practice grows.",
    ],
    [
        "Ripple",
        "Find your <em>flow.</em>",
        "One place for appointments, patient forms, and charting. Built by acupuncturists for the way you work.",
    ],
    [
        "In Practice",
        "Less admin.<br>More <em>hands-on</em><br>care.",
        "From the first intake to the next herbal refill, keep your whole acupuncture practice together with AcuBliss.",
    ],
    [
        "First Light",
        "A calmer start<br><em>to every visit.</em>",
        "Patients book online and complete their health history before they arrive. You walk in knowing where to begin.",
    ],
];

function cinemaHero() {
    const scenes = [
        ["care", "Patient care", title, lead],
        [
            "room",
            "Scheduling",
            "Fill the gaps<br><em>in your</em><br>schedule.",
            "When a patient cancels, automated wait-list notifications help you fill the opening without a round of phone calls.",
        ],
        [
            "treatment",
            "Charting",
            "Finish notes<br><em>before you</em><br>head home.",
            "AI Scribe transcribes and summarizes your SOAP notes so you can spend less of your evening catching up on charts.",
        ],
    ];
    const frames = scenes
        .map(
            ([img], i) =>
                `<img class="frame" src="assets/${img}.webp" alt="" aria-hidden="${i !== 0}">`,
        )
        .join("");
    const controls = `<div class="scenes" role="group" aria-label="Practice highlights">${scenes.map(([, label, heading, copy], i) => `<button aria-pressed="${!i}" data-heading="${heading}" data-copy="${copy}"><span>0${i + 1}</span> ${label}</button>`).join("")}</div>`;
    const down = `<a href="#features" class="down">${icon(6)} Explore the features</a>`;
    const strips = ["herbs", "care", "room"]
        .map(
            (file, i) =>
                `<a class="strip" href="#${features[[4, 1, 0][i]].id}"><img src="assets/${file}.webp" alt=""><span>${["Herbal care", "Charting", "Scheduling"][i]} ${icon(6)}</span></a>`,
        )
        .join("");
    const timeLinks = `<div class="timeline">${[2, 3, 1].map((n, i) => `<a href="#${features[n].id}"><small>${["Before the visit", "At check-in", "In the room"][i]}</small>${["Online booking", "Custom intake forms", "Patient charts"][i]} ${icon(6)}</a>`).join("")}</div>`;
    const backdrops = {
        6: frames,
        7: '<img class="frame" src="assets/flight.webp" alt="">',
        8: '<img class="frame" src="assets/water.webp" alt="">',
    };
    const extra = {
        6: controls,
        7: down,
        8: down,
        9: `<div class="strips">${strips}</div>`,
        10: `<div class="window"><img src="assets/room.webp" alt="Morning light in a coastal acupuncture clinic">${timeLinks}</div>`,
    };
    const start = `<a class="btn start" href="${signup}">Get started ${icon(6)}</a>`;
    const actions = `<div class="actions">${start}<a class="tour" href="https://mypractice.demo.acubliss.app/start">${icon(8)} Explore the demo</a></div>`;
    return `<div class="opening"><div class="backdrop">${backdrops[v] || ""}</div>${nav}<section class="scene" id="main"><div class="pitch"><div class="headline"><div class="overline">Practice management for acupuncturists</div><h1>${title}</h1></div><div class="caption"><p>${lead}</p>${actions}</div></div>${extra[v]}</section></div>`;
}

function cinemaPage() {
    const reel = sections.join("");
    const highlights = `<div class="highlights">${features.map((f, i) => `<a href="#${f.id}" aria-current="${!i}">${icon(i)}${f.name}</a>`).join("")}</div>`;
    const preview = `<div class="showcase" aria-hidden="true">${features.map((f, i) => `<img src="assets/${i}.webp" alt="" class="${i === 0 ? "selected" : ""}">`).join("")}</div>`;
    const closer = `<section class="join"><div><div class="overline">Practice management software designed by practitioners</div><h2>${["Make time for your patients.", "Give your practice room to grow.", "Ready to find your flow?", "Put AcuBliss to work.", "Start your next day with AcuBliss."][v - 6]}</h2><a class="btn start" href="${signup}">Sign up for AcuBliss ${icon(6)}</a></div></section>`;
    const content = {
        6:
            overview +
            sections.slice(0, 2).join("") +
            quote +
            sections.slice(2, 4).join("") +
            invite +
            sections.slice(4).join("") +
            feedback,
        7:
            quote +
            overview +
            `<div class="tour-scroll">${preview}<div>${reel}</div></div>` +
            feedback +
            invite,
        8:
            overview +
            `<div class="explorer">${highlights}${reel}<div class="turn"><button aria-label="Previous feature">${icon(6)}</button><span aria-live="polite"></span><button aria-label="Next feature">${icon(6)}</button></div></div>` +
            quote +
            invite +
            feedback,
        9:
            quote +
            overview +
            `<div class="editions">${sections.slice(0, 2).join("")}${feedback}${sections.slice(2).join("")}</div>` +
            invite,
        10:
            overview +
            `<div class="visit">${sections[2] + sections[3]}${quote}${sections[1] + sections[4]}${invite}${sections[0] + sections[5]}</div>` +
            feedback,
    };
    return cinemaHero() + scribe + content[v] + faq + end + closer;
}

function selectFeature(article) {
    const pages = [...document.querySelectorAll(".explorer article")];
    const i = pages.indexOf(article);
    if (i < 0) return;
    pages.forEach((p) => (p.hidden = p !== article));
    document
        .querySelectorAll(".highlights a")
        .forEach((link, j) => link.setAttribute("aria-current", i === j));
    document.querySelector(".turn span").textContent =
        `${i + 1} / ${pages.length} · ${features[i].name}`;
}

function setupCinema() {
    if (v === 6) {
        const buttons = document.querySelectorAll(".scenes button");
        const pitch = document.querySelector(".pitch");
        pitch.setAttribute("aria-live", "polite");
        buttons.forEach(
            (b, i) =>
                (b.onclick = () => {
                    buttons.forEach((btn) =>
                        btn.setAttribute("aria-pressed", b === btn),
                    );
                    document
                        .querySelectorAll(".frame")
                        .forEach((img, j) =>
                            img.setAttribute("aria-hidden", j !== i),
                        );
                    pitch.querySelector("h1").innerHTML = b.dataset.heading;
                    pitch.querySelector("p").textContent = b.dataset.copy;
                    if (
                        !matchMedia("(prefers-reduced-motion: reduce)").matches
                    ) {
                        for (const el of pitch.querySelectorAll("h1,p"))
                            el.animate(
                                [
                                    {
                                        opacity: 0.3,
                                        transform: "translateY(6px)",
                                    },
                                    { opacity: 1, transform: "none" },
                                ],
                                { duration: 400, easing: "ease-out" },
                            );
                    }
                }),
        );
    }
    if (v === 7) {
        const images = document.querySelectorAll(".showcase img");
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const i = features.findIndex(
                        (f) => f.id === entry.target.id,
                    );
                    images.forEach((img, j) =>
                        img.classList.toggle("selected", i === j),
                    );
                }
            },
            { rootMargin: "-45% 0px -45% 0px" },
        );
        document
            .querySelectorAll(".tour-scroll article")
            .forEach((a) => observer.observe(a));
    }
    if (v === 8) {
        const pages = [...document.querySelectorAll(".explorer article")];
        selectFeature(pages[0]);
        document.querySelectorAll(".turn button").forEach(
            (button, i) =>
                (button.onclick = () => {
                    const active = pages.findIndex((a) => !a.hidden);
                    const target =
                        pages[
                            (active + (i ? 1 : -1) + pages.length) %
                                pages.length
                        ];
                    history.replaceState(null, "", "#" + target.id);
                    selectFeature(target);
                    if (target.getBoundingClientRect().top < 0)
                        target.scrollIntoView();
                }),
        );
    }
}
