const IK = {
    voornaam: "Lars", achternaam: "Kramer",
    initialen: "LK",
    foto: "bestanden/larsfoto.jpg",
    tagline: "Een enthousiaste, leergierige jongen uit Heemskerk.",
    bio: [
        "Hoi, ik ben Lars, 20 jaar oud en ik woon in Heemskerk, samen met mijn moeder, broer en twee katten.",
        "In mijn vrije tijd game ik veel, vooral Hypixel Skyblock in Minecraft, spreek ik met vrienden af en ga ik dagelijks naar de sportschool.",
        "Ik heb twee baantjes gehad als hulpkok bij een strandpaviljoen en een restaurant in Heemskerk. Nu ben ik actief in de logistiek van verzorgingshuizen. Kijk gerust verder om te zien wat ik nog meer doe en heb gemaakt!"
    ],
    watDoIk: [
        { icoon: "🎓", titel: "Opleiding", tekst: "Sinds 2023 volg ik de opleiding tot software developer. Ik zit nu in het vierde leerjaar en ga binnenkort op gecombineerde oriënterende en eindstage." },
        { icoon: "🍽️", titel: "Werk", tekst: "Twee zomerseizoenen gewerkt bij strandpaviljoen De Vrijheit en een paar maanden als hulpkok bij restaurant La Citadel. Nu werk ik sinds begin 2026 bij Viva Zorggroep als Logistiek medewerker/Flexpool." },
        { icoon: "🏑", titel: "Sport", tekst: "Ik hockey al 9 jaar bij BHC Overbos, sinds 3 jaar als aanvaller in Heren Onder 25-1. Ik ga ook dagelijks naar de sportschool Cardio Fitness in Beverwijk." }
    ],
    vaardigheden: [
        { titel: "SQL", niveau: 80 },
        { titel: "Frontend Development", niveau: 75 },
        { titel: "PHP", niveau: 70 },
        { titel: "Probleem Analyse", niveau: 60 },
        { titel: "Mobile Development", niveau: 60 },
        { titel: "Python", niveau: 55 }
    ],
    projecten: [
        { titel: "Pokémon Searcher",
            video: "bestanden/PokemonSearcher.mp4",
            tags: ["JavaScript", "API", "HTML/CSS"],
            tekst: "Een zoekapplicatie waarin je de naam van een Pokémon invoert. Via de PokéAPI of de Poké-database die ik heb gecreëerd haalt de pagina de gegevens op en toont type, HP, attack en defense.",
            geleerd: "werken met een externe API, data ophalen met fetch en het verwerken van JSON.",
            link: "", linkTekst: "Bekijk project" },
        { titel: "SQL eindopdrachten",
            video: "bestanden/SQLtabel.mp4",
            tags: ["SQL", "PHP", "HTML"],
            tekst: "Een website die klantgegevens uit een database toont in een tabel. Je kunt de data filteren op beginletter of per voertuig.",
            geleerd: "queries schrijven, data uit een database tonen met PHP en het ontwerpen van databases.",
            link: "", linkTekst: "Bekijk project" },
        { titel: "Mobile Development",
            video: "bestanden/MobileDevelopment.mp4",
            tags: ["Mobile", "App"],
            tekst: "Een mobiele app die de lokale temperatuur weergeeft, aardbevingen in en rondom Nederland en wereldwijde aardbevingen laat zien in verschillende pagina's.",
            geleerd: "een mobiele app opbouwen uit schermen met navigatie en data ophalen uit API's.",
            link: "", linkTekst: "Bekijk project" },
        { titel: "Python", afbeelding: "bestanden/python.png",
            tags: ["Python", "Security"],
            tekst: "Een schoolopdracht van HackThisSite.com over string manipulation, opgelost met Python. Het automatisch inloggen, string ophalen van de pagina, verwerken en het versturen van het antwoord.",
            geleerd: "websites automatiseren met Python: inloggen, data uit HTML halen met regex en formulieren versturen.",
            link: "", linkTekst: "Bekijk project" }
    ],
    contact: { tel: "+31 6 30692970", telLink: "0630692970", email: "193717@outlook.com" },
    download: "https://github.com/larskramer08/portfolio/archive/refs/heads/master.zip"
};

const $ = id => document.getElementById(id);
function el(tag, props = {}, kids = []) {
    const e = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => k === "class" ? e.className = v : e[k] = v);
    [].concat(kids).forEach(k => e.append(k));
    return e;
}
document.title = IK.voornaam + " " + IK.achternaam + " | Portfolio";
const logo = $("logo"); logo.append(IK.voornaam, el("span", { textContent: IK.achternaam }));
$("pic").textContent = IK.initialen;
if (IK.foto) { const im = el("img", { src: IK.foto, alt: IK.voornaam }); im.onload = () => $("pic").replaceChildren(im); }
const h1 = $("h1"); h1.append("Hallo! Ik ben ", el("span", { textContent: IK.voornaam })); h1.append(".");
$("tagline").textContent = IK.tagline;
IK.bio.forEach(t => $("bio").append(el("p", { textContent: t })));
const cardList = (target, list) => list.forEach(c => $(target).append(el("div", { class: "card" }, [
    el("div", { class: "ico", textContent: c.icoon }), el("h3", { textContent: c.titel }), el("p", { textContent: c.tekst })])));
cardList("doe", IK.watDoIk);

IK.vaardigheden.forEach(v => {
    const fill = el("div", { class: "fill" }, el("span", { textContent: v.niveau + "%" }));
    fill.style.setProperty("--w", v.niveau + "%");
    $("skills").append(el("div", { class: "bar" }, [
        el("div", { class: "bar-label", textContent: v.titel }),
        el("div", { class: "track" }, fill)
    ]));
});

const lightbox = $("lightbox");
function openBox(src, alt, isVideo) {
    const m = isVideo ? el("video", { src, controls: true, autoplay: true, loop: true }) : el("img", { src, alt });
    lightbox.replaceChildren(m);
    lightbox.classList.add("open");
}
function sluitBox() {
    lightbox.classList.remove("open");
    lightbox.replaceChildren();
}
lightbox.onclick = e => { if (e.target.tagName !== "VIDEO") sluitBox(); };
addEventListener("keydown", e => e.key === "Escape" && sluitBox());

function shot(p) {
    const d = el("div", { class: "shot", textContent: p.icoon });
    if (p.afbeelding) {
        const im = el("img", { src: p.afbeelding, alt: p.titel });
        im.onload = () => {
            if (d.querySelector("video")) return;
            d.replaceChildren(im);
            d.classList.add("zoom");
            d.onclick = () => openBox(p.afbeelding, p.titel);
        };
    }
    if (p.video) {
        const v = el("video", { src: p.video, muted: true, loop: true, autoplay: true, playsInline: true });
        if (p.afbeelding) v.poster = p.afbeelding;
        v.onloadeddata = () => {
            d.replaceChildren(v);
            d.classList.add("zoom");
            d.onclick = () => openBox(p.video, p.titel, true);
            v.play().catch(() => {});
        };
    }
    return d;
}
IK.projecten.forEach(p => $("proj").append(el("div", { class: "project" }, [
    shot(p),
    el("div", { class: "pbody" }, [
        el("div", { class: "tags" }, p.tags.map(t => el("span", { textContent: t }))),
        el("h3", { textContent: p.titel }), el("p", { textContent: p.tekst }),
        ...(p.geleerd ? [el("p", { class: "learned" }, [el("strong", { textContent: "Wat ik leerde: " }), p.geleerd])] : []),
        ...(p.link ? [el("a", { class: "btn", href: p.link, target: "_blank", rel: "noopener", textContent: p.linkTekst })] : [])
    ])
])));
const box = (ico, txt, href) => el("a", { class: "box", href }, [el("span", { class: "ico", textContent: ico }), el("span", { textContent: txt })]);
$("contactItems").append(box("📞", IK.contact.tel, "tel:" + IK.contact.telLink), box("✉️", IK.contact.email, "mailto:" + IK.contact.email));
if (IK.download) $("dl").append(el("a", { class: "btn alt", href: IK.download, textContent: "⬇ Download portfolio.zip" }));
$("foot").textContent = "© " + new Date().getFullYear() + " " + IK.voornaam + " " + IK.achternaam;

const menu = $("menu");
$("menu-btn").onclick = () => menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a => a.onclick = () => menu.classList.remove("open"));
addEventListener("scroll", () => $("navbar").classList.toggle("scrolled", scrollY > 50), { passive: true });
const links = [...menu.querySelectorAll("a")];
const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in");
        links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }
}), { rootMargin: "-35% 0px -55% 0px" });
document.querySelectorAll(".rv").forEach(s => io.observe(s));
const io2 = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .05 });
document.querySelectorAll(".rv").forEach(s => io2.observe(s));