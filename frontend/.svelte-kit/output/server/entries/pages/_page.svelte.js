import { c as create_ssr_component, e as escape, d as add_attribute, f as add_classes, h as each } from "../../chunks/ssr.js";
import "qrcode";
const void_element_names = /^(?:area|base|br|col|command|embed|hr|img|input|keygen|link|meta|param|source|track|wbr)$/;
function is_void(name) {
  return void_element_names.test(name) || name.toLowerCase() === "!doctype";
}
const PUBLIC_API_URL = "https://habib29far.pythonanywhere.com/api";
const API_BASE = PUBLIC_API_URL;
function getMediaUrl(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const baseUrl = API_BASE.replace("/api", "").replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}
const hero = {
  name: "MD Habibullah Mahmud",
  tagline: "Full-Stack Developer & Cyber Security",
  description: "I specialize in Python, Django, JavaScript and React, building web products that are secure, useful and ready to ship.",
  github_url: "https://github.com/mdhabibullahmahmudncs13/",
  linkedin_url: "https://www.linkedin.com/in/md-habibullah-mahmud-2423841a5/",
  hackerrank_url: "https://www.hackerrank.com/profile/mdhabibullahmah1"
};
const contact = {
  email: "mdhabibullahmahmudncs13@gmail.com",
  location: "Dhaka, Bangladesh",
  availability: "Open to freelance"
};
const skills = ["Python", "Django", "React", "Next.js", "Svelte", "Docker"].map((name, order) => ({ name, order, category: order === 0 ? "language" : order === 5 ? "tool" : "framework" }));
const p = (title, category, description, github_url, demo_url = "") => ({ title, category, description, github_url, demo_url, media_type: "image", technologies: [], featured: true, order: 0 });
const projects = [
  p("ShikkhaSathi", "AI Learning Platform", "Adaptive learning for Bangladeshi students.", "https://github.com/mdhabibullahmahmudncs13/ShikkhaSathi", "https://www.youtube.com/watch?v=Y7BEiw0ZTzA"),
  p("Dig The Data 3.0", "Exam Management System", "Events and exams for competitions.", "https://github.com/mdhabibullahmahmudncs13/digthedata"),
  p("NCC Cyber Workshop", "Event Website", "Registration and admin for a workshop.", "https://github.com/mdhabibullahmahmudncs13/NCC-Cyber-Workshop-website/", "https://ncc-cyber-workshop-website-glhanepfu.vercel.app/"),
  p("Email Template Generator", "Web Application", "Design and export HTML emails.", "https://github.com/mdhabibullahmahmudncs13/Email-Temaplate-by-xenon", "https://email-template-by-xenon.netlify.app/")
];
const c = (name, issuer, issue_date) => ({ name, issuer, issue_date, category: "achievements", order: 0 });
const certifications = [
  c("National AI Build-a-thon Finalist, Top 22 of 400+ teams", "MillionX Bangladesh", "2026-01-01"),
  c("National Finalist, Innovation World Cup Bangladesh 2026", "Dreams of Bangladesh & MIICA", "2025-11-01"),
  c("Galactic Problem Solver", "NASA Space Apps Challenge", "2025-12-01")
];
const SITE = "https://www.mdhabibullahmahmud.work";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let heroVideo;
  let heroImage;
  let shownProjects;
  let shownSkills;
  let shownCerts;
  let words;
  let first;
  let last;
  let hero$1 = hero;
  let contact$1 = contact;
  let skills$1 = skills;
  let projects$1 = projects;
  let certifications$1 = certifications;
  let experience = [];
  let activities = [];
  let posts = [];
  let form = { name: "", email: "" };
  let status = "";
  const year = (d) => d ? d.slice(0, 4) : "";
  const features = [
    [
      "M3 4h18v12H3zM8 20h8M12 16v4",
      "FULL-STACK DEVELOPMENT",
      "Django, React and Next.js, from database to interface."
    ],
    [
      "M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14",
      "AI / ML INTEGRATION",
      "Local models, RAG systems and useful automation."
    ],
    [
      "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
      "CYBER SECURITY",
      "Red team knowledge applied to everything I build."
    ],
    [
      "M5 19l3-6c2-6 7-9 12-9 0 5-3 10-9 12zM8 13l-4-1 4-4h4M11 16l1 4 4-4v-4",
      "DEVOPS READY",
      "Docker, Linux and clean deployment workflows."
    ]
  ];
  heroVideo = "";
  heroImage = hero$1.image_url ? getMediaUrl(hero$1.image_url) : "";
  shownProjects = [...projects$1].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);
  shownSkills = skills$1.slice(0, 6);
  shownCerts = certifications$1.slice(0, 3);
  words = hero$1.name.replace(/^md\.?\s+/i, "").trim().split(/\s+/);
  first = words.length > 1 ? words.slice(0, -1).join(" ") : words[0];
  last = words.length > 1 ? words[words.length - 1] : "";
  return `${$$result.head += `<!-- HEAD_svelte-31axhe_START -->${$$result.title = `<title>${escape(hero$1.name)} | Portfolio</title>`, ""}<meta name="description"${add_attribute("content", hero$1.tagline, 0)}><!-- HEAD_svelte-31axhe_END -->`, ""} <main class="page"><header class="hero"><span class="star" data-svelte-h="svelte-10n4eso">✳</span> <span class="role-top" data-svelte-h="svelte-1lh9xcx">FULL-STACK DEVELOPER</span> <a class="avail" href="#contact">${escape(contact$1.availability.toUpperCase())}</a> <i class="arrow top-arrow"></i> <h1 aria-label="Portfolio" data-svelte-h="svelte-xwzey5"><svg viewBox="0 0 808 290" preserveAspectRatio="none" aria-hidden="true"><text x="0" y="289" textLength="808" lengthAdjust="spacingAndGlyphs">PORTFOLIO</text></svg></h1> <div class="side left" data-svelte-h="svelte-yd2pjp"><i></i><span>CYBER SECURITY</span><i></i><span>WEB DEVELOPMENT</span></div> <div class="side right" data-svelte-h="svelte-kvtzhk"><span>AI / ML</span><i></i><span>DIGITAL EXPERIENCES</span></div> <div class="disc"></div> ${heroVideo && true ? `<video class="portrait portrait-video"${add_attribute("src", heroVideo, 0)} autoplay muted loop playsinline><track kind="captions"></video>` : `${heroImage && true ? `<img class="portrait"${add_attribute("src", heroImage, 0)}${add_attribute("alt", hero$1.name, 0)}>` : `<div class="portrait initials" aria-hidden="true">${escape(first[0])}${escape(last[0] ?? "")}</div>`}`} <div class="badge" data-svelte-h="svelte-13un1cl"><svg viewBox="0 0 120 120" aria-hidden="true"><path id="ring" d="M60 60m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0" fill="none"></path><text><textPath href="#ring" textLength="304">AVAILABLE WORLDWIDE · AVAILABLE WORLDWIDE ·</textPath></text></svg> <b>OPEN<br>FOR NEW<br>PROJECTS</b></div> <div class="intro"><p class="hello" data-svelte-h="svelte-9a4nnm">HELLO, I’M</p> <h2${add_classes((Math.max(first.length, last.length) > 7 ? "long" : "").trim())}>${escape(first)}<br>${escape(last)}</h2> <p class="tag">${escape(hero$1.tagline)}</p> <p class="desc">${escape(hero$1.description)}</p> <p class="sign">${escape(first)} ${escape(last)}</p></div></header> <section id="projects" class="block"><div class="head"><h3 data-svelte-h="svelte-pvvcrw">SELECTED<em>PROJECTS</em></h3> <p data-svelte-h="svelte-1fcdbx2">A curated selection of recent work showcasing design, development, and problem-solving.</p> ${projects$1.length > 4 ? `<button class="more">${escape("VIEW ALL PROJECTS")} <i class="arrow"></i></button>` : ``}</div> <div class="projects">${each(shownProjects, (p2, i) => {
    return `<article><a class="${"thumb t" + escape(i % 4, true)}"${add_attribute("href", p2.demo_url || p2.github_url || null, 0)} target="_blank" rel="noreferrer">${p2.media_type === "video" && p2.video_url ? `<video${add_attribute("src", getMediaUrl(p2.video_url), 0)} autoplay muted loop playsinline></video>` : `${p2.image_url ? `<img${add_attribute("src", getMediaUrl(p2.image_url), 0)}${add_attribute("alt", p2.title, 0)} loading="lazy">` : `<span>${escape(p2.title)}</span><small>${escape(p2.description)}</small>`}`}</a> <div class="meta"><b>${escape(String(i + 1).padStart(2, "0"))}</b> <div><strong>${escape(p2.title)}</strong><span>${escape(p2.category)}</span> ${p2.github_url ? `<a${add_attribute("href", p2.github_url, 0)} target="_blank" rel="noreferrer">GitHub ↗</a>` : ``} </div></div> </article>`;
  })}</div></section> <section id="skills" class="block skills"><div><h3 data-svelte-h="svelte-1pen97p">SKILLS &amp;<em>EXPERTISE</em></h3> <ul class="bars">${each(shownSkills, (s) => {
    return `<li><span class="skill-label">${s.icon_image ? `<img class="skill-icon"${add_attribute("src", getMediaUrl(s.icon_image), 0)} alt="" loading="lazy">` : `${s.icon ? `<span class="skill-emoji" aria-hidden="true">${escape(s.icon)}</span>` : ``}`} <span class="skill-name">${escape(s.name)}</span></span> <i></i> <small>${escape(s.category)}</small> </li>`;
  })}</ul> ${skills$1.length > 6 ? `<button class="more">${escape(`ALL ${skills$1.length} SKILLS`)}</button>` : ``}</div> <blockquote data-svelte-h="svelte-1kiy2ho">I design and build digital experiences that are not only beautiful but also functional, intuitive, and impactful.</blockquote> <ul class="features">${each(features, ([d, title, text]) => {
    return `<li><i><svg viewBox="0 0 24 24"><path${add_attribute("d", d, 0)}></path></svg></i><div><strong>${escape(title)}</strong><p>${escape(text)}</p></div></li>`;
  })}</ul></section> ${certifications$1.length ? `<section id="achievements" class="block"><div class="head"><h3 data-svelte-h="svelte-1lwwfkn">WHAT I’VE<em>ACHIEVED</em></h3> <p data-svelte-h="svelte-wf5shj">Awards, certifications and milestones from the journey so far.</p> ${certifications$1.length > 3 ? `<button class="more">${escape("MORE AWARDS")} <i class="arrow"></i></button>` : ``}</div> <div class="cards">${each(shownCerts, (c2) => {
    return `${((tag) => {
      return tag ? `<${c2.credential_url ? "a" : "div"} class="card"${add_attribute("href", c2.credential_url || void 0, 0)} target="_blank" rel="noreferrer">${is_void(tag) ? "" : `${c2.image_url ? `<div class="card-media"><img${add_attribute("src", getMediaUrl(c2.image_url), 0)}${add_attribute("alt", c2.name, 0)} loading="lazy"> </div>` : ``} <div class="card-body"><b data-svelte-h="svelte-y9ft3w">“</b><p>${escape(c2.name)}</p></div> <footer><i data-svelte-h="svelte-18cvzep">★</i> <div><strong>${escape(c2.issuer)}</strong><span>${escape(year(c2.issue_date))}</span></div></footer> `}${is_void(tag) ? "" : `</${tag}>`}` : "";
    })(c2.credential_url ? "a" : "div")}`;
  })}</div></section>` : ``} ${experience.length ? `<section id="experience" class="block"><div class="head" data-svelte-h="svelte-1rzkkve"><h3>WORK<em>EXPERIENCE</em></h3></div> ${each(experience, (e) => {
    return `<div class="row"><span>${escape(year(e.start_date))} – ${escape(e.current ? "Present" : year(e.end_date))}</span><div><strong>${escape(e.position)}, ${escape(e.company)}</strong><p>${escape(e.description)}</p></div></div>`;
  })}</section>` : ``} ${activities.length ? `<section id="activities" class="block"><div class="head" data-svelte-h="svelte-xsjzvw"><h3>BEYOND<em>THE CODE</em></h3></div> ${each(activities, (a) => {
    return `<div class="row"><span>${escape(year(a.start_date))} – ${escape(a.current ? "Present" : year(a.end_date))}</span><div><strong>${escape(a.role)}, ${escape(a.organization)}</strong><p>${escape(a.description)}</p></div></div>`;
  })}</section>` : ``} ${posts.length ? `<section id="blog" class="block"><div class="head" data-svelte-h="svelte-1mhbrg0"><h3>FROM THE<em>BLOG</em></h3></div> ${each(posts, (b) => {
    return `<details class="row"><summary><strong>${escape(b.title)}</strong><p>${escape(b.excerpt)}</p></summary><p class="body">${escape(b.content)}</p></details>`;
  })}</section>` : ``} <section id="contact" class="block cta"><div data-svelte-h="svelte-1adh7n5"><h3>LET’S CREATE<em>SOMETHING GREAT</em></h3> <p>Have a project in mind? Let’s build something that makes an impact.</p></div> <div class="qr">${``} <span data-svelte-h="svelte-8zja3z">SCAN TO VISIT<br>MY WEBSITE</span></div> <ul><li>✉ <a href="${"mailto:" + escape(contact$1.email, true)}">${escape(contact$1.email)}</a></li> <li>◍ <a${add_attribute("href", SITE, 0)}>www.mdhabibullahmahmud.work</a></li> <li>⌖ <span>${escape(contact$1.location)}</span></li></ul></section> <section class="block message"><form><input placeholder="Your name" aria-label="Your name" required${add_attribute("value", form.name, 0)}> <input type="email" placeholder="Your email" aria-label="Your email" required${add_attribute("value", form.email, 0)}> <textarea placeholder="Tell me about your project" aria-label="Message" rows="3" required>${escape("")}</textarea> <button ${""}>${escape("SEND MESSAGE")}</button> <p role="status">${escape(status)}</p></form> <nav>${each(
    [
      ["GitHub", hero$1.github_url],
      ["LinkedIn", hero$1.linkedin_url],
      ["HackerRank", hero$1.hackerrank_url],
      ["X / Twitter", hero$1.twitter_url]
    ],
    ([label, url]) => {
      return `${url ? `<a${add_attribute("href", url, 0)} target="_blank" rel="noreferrer">${escape(label)} ↗</a>` : ``}`;
    }
  )} ${hero$1.resume_url ? `<a${add_attribute("href", getMediaUrl(hero$1.resume_url), 0)} target="_blank" rel="noreferrer">Résumé ↓</a>` : ``}</nav></section></main>`;
});
export {
  Page as default
};
