<script lang="ts">
  import { onMount } from 'svelte';
  import QRCode from 'qrcode';
  import * as api from '$lib/api';
  import { getMediaUrl } from '$lib/api';
  import * as fb from '$lib/fallback';
  import type { Hero, Skill, Project, Experience, Certification, Contact, BlogPost, ExtraCurricularActivity } from '$lib/types';

  const SITE = 'https://www.mdhabibullahmahmud.work';

  let hero: Hero = fb.hero;
  let contact: Contact = fb.contact;
  let skills: Skill[] = fb.skills;
  let projects: Project[] = fb.projects;
  let certifications: Certification[] = fb.certifications;
  let experience: Experience[] = [];
  let activities: ExtraCurricularActivity[] = [];
  let posts: BlogPost[] = [];

  let allProjects = false, allSkills = false, allCerts = false;
  let videoFailed = false;
  let imageFailed = false;
  let qr = '';
  let form = { name: '', email: '', message: '' };
  let sending = false, status = '';

  $: heroVideo = hero.media_type === 'video' && hero.video_url ? getMediaUrl(hero.video_url) : '';
  $: heroImage = hero.image_url ? getMediaUrl(hero.image_url) : '';
  $: shownProjects = allProjects ? projects : [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);
  $: shownSkills = allSkills ? skills : skills.slice(0, 6);
  $: shownCerts = allCerts ? certifications : certifications.slice(0, 3);

  const list = <T,>(v: unknown, old: T[]): T[] => (Array.isArray(v) ? (v as T[]) : old);

  onMount(() => {
    QRCode.toDataURL(SITE, { margin: 0, width: 300, color: { dark: '#161514', light: '#0000' } }).then((u) => (qr = u));
    // Each request updates its own section, so one slow or failed call never blocks the page
    api.getHero().then((d) => {
      if (d) {
        hero = d;
        videoFailed = false;
        imageFailed = false;
      }
    }).catch(console.error);
    api.getContact().then((d) => d && (contact = d)).catch(console.error);
    api.getSkills().then((d) => (skills = list(d, skills))).catch(console.error);
    api.getProjects().then((d) => (projects = list(d, projects))).catch(console.error);
    api.getCertifications().then((d) => (certifications = list(d, certifications))).catch(console.error);
    api.getExperience().then((d) => (experience = list(d, experience))).catch(console.error);
    api.getActivities().then((d) => (activities = list(d, activities))).catch(console.error);
    api.getBlogPosts().then((d) => (posts = list(d, posts))).catch(console.error);
  });

  async function send() {
    sending = true; status = '';
    try {
      // fetch directly: this endpoint is public and must not send a stale admin token
      const r = await fetch(`${api.API_BASE}/messages/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!r.ok) throw new Error();
      form = { name: '', email: '', message: '' };
      status = 'Thank you. Your message was sent.';
    } catch {
      status = 'The message could not be sent. Please email me instead.';
    } finally { sending = false; }
  }

  // "MD Habibullah Mahmud" -> two display lines
  $: words = hero.name.replace(/^md\.?\s+/i, '').trim().split(/\s+/);
  $: first = words.length > 1 ? words.slice(0, -1).join(' ') : words[0];
  $: last = words.length > 1 ? words[words.length - 1] : '';
  const year = (d?: string) => (d ? d.slice(0, 4) : '');

  const features = [
    ['M3 4h18v12H3zM8 20h8M12 16v4', 'FULL-STACK DEVELOPMENT', 'Django, React and Next.js, from database to interface.'],
    ['M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14', 'AI / ML INTEGRATION', 'Local models, RAG systems and useful automation.'],
    ['M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', 'CYBER SECURITY', 'Red team knowledge applied to everything I build.'],
    ['M5 19l3-6c2-6 7-9 12-9 0 5-3 10-9 12zM8 13l-4-1 4-4h4M11 16l1 4 4-4v-4', 'DEVOPS READY', 'Docker, Linux and clean deployment workflows.']
  ];
</script>

<svelte:head>
  <title>{hero.name} | Portfolio</title>
  <meta name="description" content={hero.tagline} />
</svelte:head>

<main class="page">
  <header class="hero">
    <span class="star">✳</span>
    <span class="role-top">FULL-STACK DEVELOPER</span>
    <a class="avail" href="#contact">{contact.availability.toUpperCase()}</a>
    <i class="arrow top-arrow"></i>

    <h1 aria-label="Portfolio">
      <svg viewBox="0 0 808 290" preserveAspectRatio="none" aria-hidden="true">
        <text x="0" y="289" textLength="808" lengthAdjust="spacingAndGlyphs">PORTFOLIO</text>
      </svg>
    </h1>

    <div class="side left"><i></i><span>CYBER SECURITY</span><i></i><span>WEB DEVELOPMENT</span></div>
    <div class="side right"><span>AI / ML</span><i></i><span>DIGITAL EXPERIENCES</span></div>

    <div class="disc"></div>
    {#if heroVideo && !videoFailed}
      <video
        class="portrait portrait-video"
        src={heroVideo}
        autoplay
        muted
        loop
        playsinline
        on:error={() => (videoFailed = true)}
      >
        <track kind="captions" />
      </video>
    {:else if heroImage && !imageFailed}
      <img
        class="portrait"
        src={heroImage}
        alt={hero.name}
        on:error={() => (imageFailed = true)}
      />
    {:else}
      <div class="portrait initials" aria-hidden="true">{first[0]}{last[0] ?? ''}</div>
    {/if}

    <div class="badge">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <path id="ring" d="M60 60m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0" fill="none" />
        <text><textPath href="#ring" textLength="304">AVAILABLE WORLDWIDE · AVAILABLE WORLDWIDE · </textPath></text>
      </svg>
      <b>OPEN<br />FOR NEW<br />PROJECTS</b>
    </div>

    <div class="intro">
      <p class="hello">HELLO, I’M</p>
      <h2 class:long={Math.max(first.length, last.length) > 7}>{first}<br />{last}</h2>
      <p class="tag">{hero.tagline}</p>
      <p class="desc">{hero.description}</p>
      <p class="sign">{first} {last}</p>
    </div>
  </header>

  <section id="projects" class="block">
    <div class="head">
      <h3>SELECTED<em>PROJECTS</em></h3>
      <p>A curated selection of recent work showcasing design, development, and problem-solving.</p>
      {#if projects.length > 4}
        <button class="more" on:click={() => (allProjects = !allProjects)}>{allProjects ? 'SHOW LESS' : 'VIEW ALL PROJECTS'} <i class="arrow"></i></button>
      {/if}
    </div>
    <div class="projects">
      {#each shownProjects as p, i}
        <article>
          <a class="thumb t{i % 4}" href={p.demo_url || p.github_url || null} target="_blank" rel="noreferrer">
            {#if p.media_type === 'video' && p.video_url}
              <video src={getMediaUrl(p.video_url)} autoplay muted loop playsinline></video>
            {:else if p.image_url}
              <img src={getMediaUrl(p.image_url)} alt={p.title} loading="lazy" />
            {:else}
              <span>{p.title}</span><small>{p.description}</small>
            {/if}
          </a>
          <div class="meta">
            <b>{String(i + 1).padStart(2, '0')}</b>
            <div><strong>{p.title}</strong><span>{p.category}</span>
              {#if p.github_url}<a href={p.github_url} target="_blank" rel="noreferrer">GitHub ↗</a>{/if}
            </div>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <section id="skills" class="block skills">
    <div>
      <h3>SKILLS &amp;<em>EXPERTISE</em></h3>
      <ul class="bars">
        {#each shownSkills as s}
          <li>
            <span class="skill-label">
              {#if s.icon_image}
                <img class="skill-icon" src={getMediaUrl(s.icon_image)} alt="" loading="lazy" />
              {:else if s.icon}
                <span class="skill-emoji" aria-hidden="true">{s.icon}</span>
              {/if}
              <span class="skill-name">{s.name}</span>
            </span>
            <i></i>
            <small>{s.category}</small>
          </li>
        {/each}
      </ul>
      {#if skills.length > 6}
        <button class="more" on:click={() => (allSkills = !allSkills)}>{allSkills ? 'SHOW LESS' : `ALL ${skills.length} SKILLS`}</button>
      {/if}
    </div>
    <blockquote>I design and build digital experiences that are not only beautiful but also functional, intuitive, and impactful.</blockquote>
    <ul class="features">
      {#each features as [d, title, text]}
        <li><i><svg viewBox="0 0 24 24"><path {d} /></svg></i><div><strong>{title}</strong><p>{text}</p></div></li>
      {/each}
    </ul>
  </section>

  {#if certifications.length}
    <section id="achievements" class="block">
      <div class="head">
        <h3>WHAT I’VE<em>ACHIEVED</em></h3>
        <p>Awards, certifications and milestones from the journey so far.</p>
        {#if certifications.length > 3}
          <button class="more" on:click={() => (allCerts = !allCerts)}>{allCerts ? 'SHOW LESS' : 'MORE AWARDS'} <i class="arrow"></i></button>
        {/if}
      </div>
      <div class="cards">
        {#each shownCerts as c}
          <svelte:element this={c.credential_url ? 'a' : 'div'} class="card" href={c.credential_url || undefined} target="_blank" rel="noreferrer">
            {#if c.image_url}
              <div class="card-media">
                <img src={getMediaUrl(c.image_url)} alt={c.name} loading="lazy" />
              </div>
            {/if}
            <div class="card-body">
              <b>“</b><p>{c.name}</p>
            </div>
            <footer>
              <i>★</i>
              <div><strong>{c.issuer}</strong><span>{year(c.issue_date)}</span></div>
            </footer>
          </svelte:element>
        {/each}
      </div>
    </section>
  {/if}

  {#if experience.length}
    <section id="experience" class="block">
      <div class="head"><h3>WORK<em>EXPERIENCE</em></h3></div>
      {#each experience as e}
        <div class="row"><span>{year(e.start_date)} – {e.current ? 'Present' : year(e.end_date)}</span><div><strong>{e.position}, {e.company}</strong><p>{e.description}</p></div></div>
      {/each}
    </section>
  {/if}

  {#if activities.length}
    <section id="activities" class="block">
      <div class="head"><h3>BEYOND<em>THE CODE</em></h3></div>
      {#each activities as a}
        <div class="row"><span>{year(a.start_date)} – {a.current ? 'Present' : year(a.end_date)}</span><div><strong>{a.role}, {a.organization}</strong><p>{a.description}</p></div></div>
      {/each}
    </section>
  {/if}

  {#if posts.length}
    <section id="blog" class="block">
      <div class="head"><h3>FROM THE<em>BLOG</em></h3></div>
      {#each posts as b}
        <details class="row"><summary><strong>{b.title}</strong><p>{b.excerpt}</p></summary><p class="body">{b.content}</p></details>
      {/each}
    </section>
  {/if}

  <section id="contact" class="block cta">
    <div>
      <h3>LET’S CREATE<em>SOMETHING GREAT</em></h3>
      <p>Have a project in mind? Let’s build something that makes an impact.</p>
    </div>
    <div class="qr">
      {#if qr}<img src={qr} alt="QR code for my website" />{/if}
      <span>SCAN TO VISIT<br />MY WEBSITE</span>
    </div>
    <ul>
      <li>✉ <a href="mailto:{contact.email}">{contact.email}</a></li>
      <li>◍ <a href={SITE}>www.mdhabibullahmahmud.work</a></li>
      <li>⌖ <span>{contact.location}</span></li>
    </ul>
  </section>

  <section class="block message">
    <form on:submit|preventDefault={send}>
      <input bind:value={form.name} placeholder="Your name" aria-label="Your name" required />
      <input bind:value={form.email} type="email" placeholder="Your email" aria-label="Your email" required />
      <textarea bind:value={form.message} placeholder="Tell me about your project" aria-label="Message" rows="3" required></textarea>
      <button disabled={sending}>{sending ? 'SENDING…' : 'SEND MESSAGE'}</button>
      <p role="status">{status}</p>
    </form>
    <nav>
      {#each [['GitHub', hero.github_url], ['LinkedIn', hero.linkedin_url], ['HackerRank', hero.hackerrank_url], ['X / Twitter', hero.twitter_url]] as [label, url]}
        {#if url}<a href={url} target="_blank" rel="noreferrer">{label} ↗</a>{/if}
      {/each}
      {#if hero.resume_url}<a href={getMediaUrl(hero.resume_url)} target="_blank" rel="noreferrer">Résumé ↓</a>{/if}
    </nav>
  </section>
</main>
