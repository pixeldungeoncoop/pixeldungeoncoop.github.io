// Pixel Dungeon COOP website: language switch, embers, lightbox, reveal on scroll, solid navigation

const DE = {
	navScreens: "Bilder", navFeatures: "Features", navTogether: "Zusammen spielen", navCredits: "Credits", navDownload: "Download",
	slogan: "Ein Dungeon. <em>Zwei Helden.</em>",
	lead: "Ein Online-Koop-Roguelike für zwei Geräte: gemeinsam erkunden, kämpfen und plündern, jeder auf seinem eigenen Handy. Rundenbasiert.",
	ctaDownload: "Download für Android", ctaSource: "Quellcode",
	ctaNote: "Frei und quelloffen · kein Konto · keine Werbung · basiert auf Shattered Pixel Dungeon",

	kScreens: "Im Dungeon", hScreens: "Zwei Spieler, ein Abenteuer",
	iScreens: "Jeder sieht das Dungeon auf seinem eigenen Gerät, mit dem eigenen Helden im Blick, und weiß immer, was der Partner gerade vorhat.",
	s1t: "Seite an Seite kämpfen", s1: "Markierungen in der Farbe jedes Spielers zeigen die gewählten Ziele.",
	s2t: "Wieder auf die Beine", s2: "Gefallene Helden sind nur niedergestreckt, bis der Partner sie wiederbelebt.",
	s3t: "Zeigen und chatten", s3: "Auf ein Feld zeigen oder eine kurze Nachricht schicken, um den nächsten Zug zu planen.",
	s4t: "Partner einladen", s4: "Eine Einladung per Messenger teilen, ohne Konto.",
	s5t: "Das Dungeon wartet", s5: "Das vertraute Shattered Pixel Dungeon, jetzt zu zweit.",

	kFeatures: "Features", hFeatures: "Gemacht für zwei",
	iFeatures: "Das ganze Shattered Pixel Dungeon, umgebaut, damit zwei Helden gemeinsam hinabsteigen können, ohne aus dem klassischen Roguelike etwas anderes zu machen.",
	f1t: "Rundenbasiert, gemeinsam", f1: "Beide Helden handeln auf einer gemeinsamen Zeitleiste, jeder in seinem Tempo. Du siehst, wohin dein Partner geht und wann du dran bist.",
	f2t: "Nieder, nicht tot", f2: "Wer fällt, ist erst einmal niedergestreckt. Stell dich daneben, um den Helden wieder auf die Beine zu bringen. Verloren ist erst, wenn beide am Boden liegen.",
	f3t: "Beute teilen", f3: "Gold und alchemistische Energie sind gemeinsam, jeder Held behält seinen eigenen Rucksack. Gegenstände übergeben, Stapel mit Schieberegler.",
	f4t: "Ausbalanciert für zwei", f4: "Gegner und Bosse sind auf zwei Helden angepasst. Drei Schwierigkeitsstufen, und jeder Wert lässt sich fein einstellen.",
	f5t: "Kein Konto, kein Server", f5: "Der Host teilt eine Einladung, der Partner öffnet sie. Keine Registrierung, keine Lobby, keine Werbung.",
	f6t: "Verschlüsselte Verbindung", f6: "Direkt im selben WLAN oder über das Internet, sonst über Relays. Immer Ende-zu-Ende verschlüsselt.",
	f7t: "Zeigen und chatten", f7: "Zeig deinem Partner, wohin es geht, warne vor einer Falle oder sag einfach Hallo.",
	f8t: "Spielstände zum Mitnehmen", f8: "Ein Autospeicher plus sechs Plätze. Alle Spielstände in eine Datei exportieren und auf einem anderen Gerät importieren.",
	f9t: "Ganz Shattered PD", f9: "Sechs Helden mit Unterklassen und Talenten, Hunderte Gegenstände, fünf Regionen mit 26 Ebenen, Bosse, Herausforderungen und Abzeichen.",

	kTogether: "Zusammen spielen", hTogether: "In drei Schritten bereit",
	iTogether: "Beide brauchen das Spiel in derselben Version und eine Netzwerkverbindung.",
	st1t: "Spiel hosten", st1: "Koop-Menü → „Online-Spiel hosten“ → „Einladung teilen“. Schick sie deinem Partner, am besten über einen Ende-zu-Ende verschlüsselten Messenger.",
	st2t: "Beitreten", st2: "Dein Partner öffnet die Einladung mit dem Spiel oder fügt sie unter „Online-Spiel beitreten“ ein. Klappt keine Verbindung, bietet das Spiel eine Antwort zum Zurückschicken an.",
	st3t: "Helden wählen", st3: "Jeder wählt auf seinem Gerät einen Helden, der Host die Schwierigkeit. Und hinab geht’s.",

	kNet: "Netzwerk und Datenschutz", hNet: "Ehrlich zur Verbindung",
	iNet: "Das Spiel braucht eine Netzwerkverbindung. Es nutzt ein paar öffentliche Dienste, um einen Weg zwischen den beiden Geräten zu finden; keiner davon kann das Spiel mitlesen.",
	n1t: "Erst direkt", n1: "Wo möglich, reden die Geräte direkt miteinander: im selben WLAN, über IPv6 oder UDP-Hole-Punching.",
	n2t: "Relays als Ausweg", n2: "Sonst laufen die Pakete über öffentliche MQTT-Broker (HiveMQ, EMQX, Mosquitto, im Spiel änderbar). Sie sehen nur verschlüsselte Daten, IP-Adressen und die Datenmenge.",
	n3t: "Helfer", n3: "Öffentliche STUN-Server (Google, Cloudflare) verraten dem Spiel seine öffentliche Adresse; DNS über HTTPS hilft, wenn ein Broker-Name nicht aufgelöst werden kann.",
	n4t: "Kein Tracking", n4: "Kein Konto, keine Analyse, keine Werbung. Fehlerberichte verlassen das Gerät nur, wenn du sie selbst teilst.",

	kCredits: "Credits", hCredits: "Gebaut auf Shattered Pixel Dungeon",
	c1: 'Pixel Dungeon COOP ist ein Fork von <a href="https://shatteredpixel.com/">Shattered Pixel Dungeon</a> von Evan Debenham, das auf <a href="https://github.com/watabou/pixel-dungeon">Pixel Dungeon</a> von Watabou beruht. Das Dungeon, die Helden, Grafik, Musik und Regeln sind ihre Arbeit.',
	c2: "Ein großes Dankeschön an Evan für die Liebe und Arbeit, die er in das Spiel steckt. Diese Koop-Version wurde mit Hilfe von KI gebaut und ist ganz auf seine Arbeit angewiesen.",
	c3: "Gefällt dir das Dungeon? Spiel und unterstütze das Original.",
	l2: "Shattered PD auf GitHub", l3: "Pixel Dungeon von Watabou",
	c4: "Pixel Dungeon COOP ist ein inoffizielles Fan-Projekt und steht in keiner Verbindung zu Shattered Pixel. Fehler in dieser Version bitte an uns melden, nicht an Shattered Pixel Dungeon.",

	hFaq: "Fragen",
	q1: "Kann ich allein spielen?", a1: 'Nein, diese Version ist für zwei Spieler auf zwei Geräten gemacht. Allein spielst du am besten das Original <a href="https://shatteredpixel.com/">Shattered Pixel Dungeon</a>.',
	q2: "Was kostet es?", a2: "Nichts. Pixel Dungeon COOP ist frei und quelloffen (GPL-3.0), ohne Werbung und ohne In-App-Käufe.",
	q3: "Gibt es eine iPhone-Version?", a3: "Im Moment nicht. Das Spiel ist für Android gemacht; eine Desktop-Version gibt es zum Testen.",
	q4: "Kann ich meine Shattered-PD-Spielstände mitnehmen?", a4: "Nein. Pixel Dungeon COOP ist eine eigene App mit eigenen Koop-Spielständen; Shattered Pixel Dungeon bleibt daneben unberührt.",
	q5: "Kann ich später von der APK zu F-Droid wechseln?", a5: "Ja, aber F-Droid signiert Apps mit einem eigenen Schlüssel, deshalb muss die App neu installiert werden. Vorher die Spielstände exportieren (Koop-Menü → „Spielstände übertragen“) und danach importieren.",
	q6: "Wo melde ich Fehler?", a6: 'Im <a href="https://github.com/pixeldungeoncoop/pixel-dungeon-coop/issues">Issue-Tracker</a>, bitte nicht bei Shattered Pixel Dungeon.',

	kDl: "Download", hDl: "Schnapp dir jemanden und steig hinab",
	iDl: "Aktuelle Version 0.1.0, basiert auf Shattered Pixel Dungeon 4.0.3. Android 5.0 oder neuer.",
	dlApk: "APK auf GitHub", dlFdroid: "F-Droid: bald verfügbar",
	dlNote: "Zum Installieren der APK musst du deinem Browser oder Dateimanager erlauben, Apps zu installieren.",
	foot: "Pixel Dungeon COOP · GPL-3.0 · Grafik und Musik aus Shattered Pixel Dungeon",
	fSource: "Quellcode", fSite: "Diese Webseite"
};

const EN = {};
document.querySelectorAll("[data-i18n]").forEach(e => EN[e.dataset.i18n] = e.innerHTML);

function setLang(l) {
	const t = l === "de" ? DE : EN;
	document.documentElement.lang = l;
	document.querySelectorAll("[data-i18n]").forEach(e => { const v = t[e.dataset.i18n]; if (v) e.innerHTML = v; });
	document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === l));
	try { localStorage.setItem("lang", l); } catch (e) {}
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.set)));
let saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
setLang(saved || ((navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en"));

// embers rising from the dungeon
const embers = document.querySelector(".embers");
for (let i = 0; i < 28; i++) {
	const s = document.createElement("i");
	s.style.left = Math.random() * 100 + "%";
	s.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
	s.style.animationDuration = 9 + Math.random() * 12 + "s";
	s.style.animationDelay = -Math.random() * 20 + "s";
	if (Math.random() < .3) s.className = "g";
	embers.appendChild(s);
}

// navigation gets a background once the page scrolls
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("solid", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// fade sections in while scrolling
if ("IntersectionObserver" in window) {
	const io = new IntersectionObserver(entries => entries.forEach(en => {
		if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
	}), { rootMargin: "0px 0px -8% 0px" });
	document.querySelectorAll(".reveal").forEach(e => io.observe(e));
} else {
	document.querySelectorAll(".reveal").forEach(e => e.classList.add("in"));
}

// screenshots in a lightbox
const box = document.getElementById("lightbox");
const boxImg = box.querySelector("img");
document.querySelectorAll(".shot img").forEach(img => img.addEventListener("click", () => {
	boxImg.src = img.src; boxImg.alt = img.alt; box.classList.add("open");
}));
box.addEventListener("click", () => box.classList.remove("open"));
document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
