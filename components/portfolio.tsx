import fs from "node:fs"
import path from "node:path"
import Image from "next/image"
import { FileText, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { ShippedIndex, type ShippedGroup } from "@/components/shipped-index"
import { MotionRoot } from "@/components/motion-root"
import { HoverPreview } from "@/components/hover-preview"
import { PhotoGallery } from "@/components/photo-gallery"
import { LangSwitch } from "@/components/lang-switch"
import { ShaderField } from "@/components/shader-field"
import { zelligeFrag } from "@/lib/shaders/zellige"
import { auraFrag } from "@/lib/shaders/aura"
import { dissolveFrag } from "@/lib/shaders/dissolve"
import { getPhotos } from "@/lib/photos"
import { getDictionary, type Dict } from "@/content/dictionary"
import { fill, localePath, type Locale } from "@/lib/i18n"

/* Screenshots live in public/work/<slug>.(jpg|png|webp). Missing files are simply skipped. */
function shot(slug: string): string | undefined {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "work", `${slug}.${ext}`))) return `/work/${slug}.${ext}`
  }
}

const contact = {
  email: "bouamlatm642@gmail.com",
  phone: "+212 7 63 80 46 74",
  phoneHref: "tel:+212763804674",
  linkedin: "https://www.linkedin.com/in/mohamed-bouamlat",
  github: "https://github.com/midobatlmios",
  whatsapp: "212763804674", // wa.me number: country code, no + or spaces
}

/* Freelance offers: starting prices in MAD. Change them here; the copy is in content/*.ts (services) */
const offers: { key: keyof Dict["services"]["items"]; price: number; monthly?: boolean }[] = [
  { key: "showcase", price: 4000 },
  { key: "store", price: 7000 },
  { key: "care", price: 500, monthly: true },
]

const whatsappLink = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
const mad = (locale: Locale, n: number) => `${new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(n)} MAD`

/* Language-neutral data: names, links, stacks, images. Every sentence around it comes from content/en.ts and content/fr.ts. */
const skills: { key: keyof Dict["skills"]["labels"]; items?: string[]; strong?: boolean }[] = [
  { key: "production", items: ["JavaScript", "TypeScript", "PHP", "React.js", "Next.js", "Laravel", "Inertia.js", "Strapi", "Tailwind CSS", "Shopify (Liquid)", "WordPress / Elementor Pro", "MySQL"], strong: true },
  { key: "learning", items: ["Java 17", "Spring Boot 3", "Spring Security", "JPA / Hibernate", "Angular", "Redux", "Python", "MongoDB", "Docker", "Linux / Unix", "UML"] },
  { key: "tools", items: ["Git", "GitHub", "GitLab", "OVH Cloud", "Hostinger", "cPanel", "DNS", "SSL"] },
  { key: "methods", items: ["Agile", "Scrum", "Jira", "Gantt", "PERT"] },
  { key: "languages" }, // items are per language
]

/* by: done as a Xerus Group employee, or for my own freelance client. Xerus work comes first, right after the Xerus "Shipped" list */
const cases: { slug: keyof Dict["cases"]["items"]; by: keyof Dict["cases"]["by"]; name: string; stack: string; link: { label: string; href: string } }[] = [
  { slug: "gigalab", by: "xerus", name: "Gigalab", stack: "React / Next.js, Tailwind CSS", link: { label: "gigalab.ma/en", href: "https://gigalab.ma/en" } },
  { slug: "afg", by: "xerus", name: "AFG Asset Management", stack: "React.js, Laravel, Strapi", link: { label: "afgassetmanagement.com", href: "https://www.afgassetmanagement.com/" } },
  { slug: "trm", by: "freelance", name: "Technique Résistances Maroc", stack: "Next.js, React, TypeScript, Vercel", link: { label: "techniqueresistances.com", href: "https://www.techniqueresistances.com/" } },
]

const getSiteGroups = (t: Dict["shipped"]): ShippedGroup[] => [
  {
    stack: "Next.js",
    ...t.groups.nextjs,
    clients: [
      { name: "REA Partners", img: shot("rea-partners") },
      { name: "Ma Foncière", img: shot("ma-fonciere") },
      { name: "El Yazid Assilah", img: shot("el-yazid-assilah") },
      { name: "B-Concepts", href: "https://bconcepts.ma", img: shot("bconcepts") },
    ],
  },
  {
    stack: "Shopify",
    ...t.groups.shopify,
    clients: [
      { name: "Velario", href: "https://velario.ma", img: shot("velario") },
      { name: "Kambukka", href: "https://kambukka.ma", img: shot("kambukka") },
      { name: "Wonderwall", img: shot("wonderwall") },
      { name: "Braza", href: "https://braza.ma/", img: shot("braza") },
    ],
  },
  {
    stack: "WordPress",
    ...t.groups.wordpress,
    clients: [
      { name: "CybernityOne", href: "https://www.cybernity.one/", note: "OVH", img: shot("cybernity") },
      { name: "Mille et un fils", note: "cPanel", img: shot("mille-et-un-fils") },
      { name: "ABS", note: "cPanel", img: shot("abs") },
      { name: "Shido Mind Yoga", note: "Hostinger", img: shot("shido-mind-yoga") },
    ],
  },
]

type Shot = { src: string; w: number; h: number }

const internship: { key: keyof Dict["experience"]["internship"]; name: string; stack: string; img?: Shot; repo?: string; more?: string }[] = [
  { key: "oumnitrade", name: "Omnitrade", stack: "React / TypeScript, Laravel, Inertia.js", more: "#project-sirh" },
  { key: "sunlux", name: "Sunlux Maroc", stack: "WordPress, Elementor" },
]

const projects: { key: keyof Dict["projects"]["items"]; stack?: string; backend?: string; frontend?: string; img: Shot; repo: string; live?: string }[] = [
  {
    key: "sirh",
    stack: "React / TypeScript, Laravel, Inertia.js, MySQL, PHPUnit, Playwright",
    img: { src: "/projects/oumnitrade.webp", w: 1917, h: 915 },
    repo: "https://github.com/midobatlmios/conge_4",
    live: "https://conge-4-production-b5qqg7.laravel.cloud/",
  },
  {
    key: "library",
    backend: "Java 17, Spring Boot, Spring Security (JWT, Google OAuth), JPA / Hibernate, MySQL, JUnit",
    frontend: "React 19, Redux Toolkit, React Router, Material UI, Tailwind CSS, Vite",
    img: { src: "/projects/library.png", w: 1916, h: 912 },
    repo: "https://github.com/midobatlmios/library-management-system",
  },
  {
    key: "tasks",
    backend: "Java 17, Spring Boot, Spring Security (JWT), JPA / Hibernate, MySQL, Kimi AI API (Moonshot), Swagger, JUnit / Mockito, Docker",
    frontend: "Angular 21, Angular Material, Angular CDK (drag & drop), Chart.js, RxJS, SSR",
    img: { src: "/projects/task-manager.png", w: 1917, h: 908 },
    repo: "https://github.com/midobatlmios/smart-task-manager",
  },
]

const certifications: { key: keyof Dict["education"]["certifications"]["items"]; img: Shot }[] = [
  { key: "devdb", img: { src: "/documents/certificat-megacampus-dev-applicatif-bdd.webp", w: 1600, h: 1148 } },
  { key: "frontmobile", img: { src: "/documents/certificat-megacampus-front-end-mobile.webp", w: 1600, h: 1154 } },
  { key: "sysadmin", img: { src: "/documents/certificat-megacampus-admin-systemes-bdd.webp", w: 1600, h: 1118 } },
]

const education: { key: keyof Dict["education"]["items"]; date: string; diploma?: Shot }[] = [
  // In progress, so no diploma yet
  { key: "master", date: "2026 – 2027" },
  // Date of birth, CNI and serial number are covered in this copy
  { key: "licence", date: "2025 – 2026", diploma: { src: "/documents/licence-pro-supemir.webp", w: 1600, h: 1194 } },
  // Personal identifiers (date of birth, CNI, matricule, serial, barcode) are covered in this copy
  { key: "ofppt", date: "2023 – 2025", diploma: { src: "/documents/diplome-technicien-specialise-ofppt.webp", w: 1600, h: 1200 } },
]

function Ext({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
}

/* Eight-point star (khatam), a motif from Moroccan zellige, used as the monogram */
function Star({ size = 18 }: { size?: number }) {
  return <svg className="cv-star" width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <rect x="5" y="5" width="14" height="14" />
    <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
  </svg>
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section className="cv-wrap cv-section" id={id} aria-labelledby={`${id}-title`}>
    <h2 className="cv-h2" id={`${id}-title`}>{title}</h2>
    <div className="cv-body">{children}</div>
  </section>
}

export function Portfolio({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const other: Locale = locale === "en" ? "fr" : "en"
  const photos = getPhotos({ locale, fallbackAlt: t.photography.fallbackAlt })
  return <MotionRoot><div className="cv">
    <a className="cv-skip" href="#work">{t.skip}</a>
    <header className="cv-header">
      <div className="cv-wrap cv-header-inner">
        <a href="#top" className="cv-mark" aria-label={t.backToTop}><Star /> <span>Mohamed Bouamlat</span></a>
        <div className="cv-header-end">
          <nav className="cv-nav" aria-label={t.nav.label}>
            <a href="#work">{t.nav.work}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#projects">{t.nav.projects}</a>
            {photos.length > 0 && <a href="#photography" className="cv-nav-photos">{t.nav.photography}</a>}
            <a href="#services" className="cv-nav-services">{t.nav.services}</a>
            <a href="#contact" className="cv-nav-cta">{t.nav.contact}</a>
          </nav>
          <LangSwitch href={localePath(other)} hrefLang={other} label={t.switchTo.label} short={t.switchTo.short} />
        </div>
      </div>
    </header>

    <main id="top">
      <section className="cv-wrap cv-hero" aria-labelledby="name">
        <ShaderField frag={auraFrag()} cell={56} className="cv-fx-aura" />
        <div className="cv-hero-main">
          <h1 id="name" className="cv-name">Mohamed<br />Bouamlat</h1>
          <p className="cv-role">{t.hero.role}</p>
          <div className="cv-actions">
            <a className="cv-btn cv-btn-primary" href={`mailto:${contact.email}`}><Mail size={17} aria-hidden /> {t.hero.emailMe}</a>
            <a className="cv-btn" href="#work">{t.hero.seeWork}</a>
          </div>
        </div>

        <figure className="cv-portrait">
          <div className="cv-portrait-frame">
            <Image src="/me.jpg" alt={t.hero.portraitAlt} width={844} height={1500} priority sizes="(max-width: 900px) 90vw, 420px" />
          </div>
          <a className="cv-badge" href="#contact" aria-label={t.hero.badgeLabel}>
            <svg className="cv-badge-ring" viewBox="0 0 120 120" aria-hidden>
              <defs><path id="badge-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <text><textPath href="#badge-ring">{t.hero.badgeRing}</textPath></text>
            </svg>
            <Star size={26} />
          </a>
        </figure>

        <dl className="cv-hero-band">
          <div className="cv-band-profile">
            <dt>{t.hero.profileLabel}</dt>
            <dd>{t.hero.profile}</dd>
          </div>
          <div className="cv-band-stack">
            <dt>{t.hero.stackLabel}</dt>
            <dd><span className="cv-band-k">{t.hero.shipsWith}</span> React, Next.js, Laravel</dd>
            <dd><span className="cv-band-k">{t.hero.trainingIn}</span> Java, Spring Boot, Angular</dd>
          </div>
          <div>
            <dt>{t.hero.contactLabel}</dt>
            <dd><MapPin size={15} aria-hidden /> {t.location}</dd>
            <dd><Phone size={15} aria-hidden /> <a href={contact.phoneHref}>{contact.phone}</a></dd>
            <dd className="cv-band-links"><Ext href={contact.linkedin}>LinkedIn</Ext><Ext href={contact.github}>GitHub</Ext></dd>
          </div>
        </dl>
      </section>

      <section className="cv-wrap cv-work" id="work" aria-labelledby="work-title">
        <div className="cv-work-head">
          <h2 id="work-title" className="cv-display cv-work-title">{t.work.title}</h2>
          <p><span className="cv-by cv-by-xerus">{t.cases.by.xerus}</span>{t.work.intro}</p>
        </div>
        <ShippedIndex groups={getSiteGroups(t.shipped)} labels={{ homepageOf: t.shipped.homepageOf, openLive: t.shipped.openLive }} dissolveFrag={dissolveFrag()} />
      </section>

      <section className="cv-wrap cv-cases" aria-label={t.cases.label}>
        {cases.map((c) => {
          const tc = t.cases.items[c.slug]
          const main = shot(c.slug)
          const second = shot(`${c.slug}-2`)
          const alt = fill(t.cases.alt, { name: c.name })
          const body = <>
            {main && <div className={second ? "cv-case-media cv-case-media-two" : "cv-case-media"}>
              <Image src={main} alt={alt} width={1917} height={913} sizes="(max-width: 900px) 100vw, 1120px" />
              {second && <Image src={second} alt={fill(t.cases.altInner, { name: c.name })} width={1917} height={913} sizes="(max-width: 900px) 100vw, 560px" />}
            </div>}
            <div className="cv-case-info">
              <div className="cv-case-title">
                <p className={`cv-by cv-by-${c.by}`}>{t.cases.by[c.by]}</p>
                <h3>{c.name}</h3>
                <p>{tc.kind}</p>
                <Ext className="cv-link" href={c.link.href}>{c.link.label}</Ext>
              </div>
              <div className="cv-case-text">
                <p>{tc.text}</p>
                <span className="cv-mono">{c.stack}</span>
              </div>
              <dl className="cv-case-facts">
                {tc.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            </div>
          </>
          return main
            ? <HoverPreview as="article" className="cv-case hp-row" key={c.slug} id={`case-${c.slug}`} img={{ src: main, w: 1917, h: 913, alt }}>{body}</HoverPreview>
            : <article className="cv-case" key={c.slug} id={`case-${c.slug}`}>{body}</article>
        })}
      </section>

      <Section id="experience" title={t.experience.title}>
        <div className="cv-company">
          <div><h3>{t.experience.freelance.company}</h3><p className="cv-company-place">Casablanca</p></div>
          <span className="cv-date">{t.experience.freelance.dates}</span>
        </div>
        <div className="cv-role-block">
          <div className="cv-role-head"><h4>{t.experience.freelance.role}</h4></div>
          <p className="cv-lead">{t.experience.freelance.lead} <a className="cv-inline" href="#case-trm">{t.experience.freelance.seeCase}</a></p>
        </div>
        <div className="cv-company">
          <div><h3>Xerus Group</h3><p className="cv-company-place">Casablanca</p></div>
          <span className="cv-date">{t.experience.companyDates}</span>
        </div>
        <div className="cv-role-block">
          <div className="cv-role-head"><h4>{t.experience.role}</h4><span className="cv-date">{t.experience.roleDates}</span></div>
          <p className="cv-lead">{t.experience.lead} <a className="cv-inline" href="#work">{t.experience.seeWork}</a></p>
          <figure className="cv-reco">
            <blockquote lang="fr">« Je retiens de lui sa fiabilité et son honnêteté dans le compte rendu. »</blockquote>
            {t.experience.recoTranslation && <p className="cv-reco-en">{t.experience.recoTranslation}</p>}
            <figcaption>
              <span><b>El Andaloussi Ben Brahim Othman</b>{t.experience.recoRole}</span>
              <a className="cv-reco-doc" href="/documents/xerus-group-lettre-de-recommandation.pdf" target="_blank" rel="noreferrer">
                <FileText size={18} aria-hidden /> {t.experience.recoDoc} <small>{t.experience.recoDocMeta}</small>
              </a>
            </figcaption>
          </figure>
        </div>
        <div className="cv-role-block">
          <div className="cv-role-head"><h4>{t.experience.internRole}</h4><span className="cv-date">{t.experience.internDates}</span></div>
          <ul className="cv-list">
            {internship.map((i) => {
              const ti = t.experience.internship[i.key]
              const img = i.img && { ...i.img, alt: ti.alt ?? i.name }
              const body = <>
                <strong>{i.name}</strong> {ti.text} <span className="cv-mono">{i.stack}</span>
                {i.more && ti.more && <a className="cv-repo" href={i.more}>{ti.more}</a>}
                {i.repo && <Ext className="cv-repo" href={i.repo}>{t.experience.codeOnGitHub}</Ext>}
                {img && <figure className="cv-shot"><Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="100vw" /></figure>}
              </>
              return img
                ? <HoverPreview as="li" key={i.key} img={img} className="hp-row">{body}</HoverPreview>
                : <li key={i.key}>{body}</li>
            })}
          </ul>
        </div>
      </Section>

      <Section id="projects" title={t.projects.title}>
        <div className="cv-features">
          {projects.map((p) => {
            const tp = t.projects.items[p.key]
            const img = { ...p.img, alt: tp.alt }
            return <HoverPreview as="article" className="cv-feature hp-row" key={p.key} id={"project-" + p.key} img={img}>
              <div className="cv-feature-head">
                <h5>{tp.name}</h5>
                <p className="cv-small">{t.projects.kind}</p>
                {p.live && <Ext className="cv-repo" href={p.live}>{t.projects.liveDemo}</Ext>}
                <Ext className="cv-repo" href={p.repo}>{t.experience.codeOnGitHub}</Ext>
              </div>
              <div className="cv-feature-body">
                <figure className="cv-shot"><Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="100vw" /></figure>
                <p>{tp.text}</p>
                <dl className="cv-stack-dl">
                  {tp.points?.map((pt) => <div key={pt.label}><dt>{pt.label}</dt><dd>{pt.text}</dd></div>)}
                  {p.stack && <div><dt>Stack</dt><dd>{p.stack}</dd></div>}
                  {p.backend && <div><dt>Backend</dt><dd>{p.backend}</dd></div>}
                  {p.frontend && <div><dt>Frontend</dt><dd>{p.frontend}</dd></div>}
                </dl>
              </div>
            </HoverPreview>
          })}
        </div>
      </Section>

      <Section id="background" title={t.background.title}>
        <div className="cv-sub" id="skills" role="group" aria-labelledby="skills-title">
          <h3 className="cv-sub-title" id="skills-title">{t.skills.title}</h3>
          {skills.map((g) => <div className="cv-skill" key={g.key}>
            <h4>{t.skills.labels[g.key]}</h4>
            <ul className={g.strong ? "cv-tags cv-tags-strong" : "cv-tags"}>{(g.items ?? t.skills.languages).map((i) => <li key={i}>{i}</li>)}</ul>
          </div>)}
        </div>
        <div className="cv-sub" id="education" role="group" aria-labelledby="education-title">
          <h3 className="cv-sub-title" id="education-title">{t.education.title}</h3>
          {education.map((e) => {
            const te = t.education.items[e.key]
            const diploma = e.diploma && { ...e.diploma, alt: te.diplomaAlt ?? te.title }
            const body = <>
              <div className="cv-role-head"><h4>{te.title}</h4><span className="cv-date">{e.date}</span></div>
              <p className="cv-place">{te.place}</p>
              <p className="cv-edu-text">{te.text}</p>
              {diploma && <>
                <a className="cv-reco-doc cv-edu-doc" href={diploma.src} target="_blank" rel="noreferrer">
                  <FileText size={18} aria-hidden /> {t.education.viewDiploma} {te.diplomaMeta && <small>{te.diplomaMeta}</small>}
                </a>
                <figure className="cv-shot cv-shot-doc"><Image src={diploma.src} alt={diploma.alt} width={diploma.w} height={diploma.h} sizes="100vw" /></figure>
              </>}
            </>
            return diploma
              ? <HoverPreview key={e.key} className="cv-edu hp-row" img={diploma}>{body}</HoverPreview>
              : <div className="cv-edu" key={e.key}>{body}</div>
          })}
          <h4 className="cv-certs-title">{t.education.certifications.title}</h4>
          <ul className="cv-certs">
            {certifications.map((c) => {
              const tc = t.education.certifications.items[c.key]
              const img = { ...c.img, alt: tc.alt }
              return <HoverPreview as="li" key={c.key} className="cv-cert hp-row" img={img}>
                <span className="cv-cert-title">{tc.title}</span>
                <a className="cv-repo" href={img.src} target="_blank" rel="noreferrer">
                  <FileText size={15} aria-hidden /> {t.education.certifications.view} <small>{t.education.certifications.meta}</small>
                </a>
                <figure className="cv-shot cv-shot-doc"><Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="100vw" /></figure>
              </HoverPreview>
            })}
          </ul>
        </div>
      </Section>

      <Section id="interests" title={t.interests.title}>
        <ul className="cv-likes">
          <li><span>{t.interests.kickboxing}</span><Star size={22} /></li>
          <li><a href="#shelf">{t.interests.reading}</a><Star size={22} /></li>
          <li><span>{t.interests.film}</span><Star size={22} /></li>
          <li>{photos.length > 0 ? <a href="#photography">{t.interests.photography}</a> : <span>{t.interests.photography}</span>}</li>
        </ul>
        <div className="cv-shelf" id="shelf">
          <div className="cv-shelf-text">
            <h3>{t.interests.shelfTitle}</h3>
            <p>{t.interests.shelfText}</p>
          </div>
          <div className="cv-shelf-photos">
            <figure><Image src="/shelf-1.jpg" alt={t.interests.shelf1Alt} width={1600} height={900} sizes="(max-width: 900px) 100vw, 440px" /></figure>
            <figure><Image src="/shelf-2.jpg" alt={t.interests.shelf2Alt} width={1600} height={900} sizes="(max-width: 900px) 100vw, 440px" /></figure>
          </div>
        </div>
      </Section>

      {photos.length > 0 && <section className="cv-photos" id="photography" aria-labelledby="photography-title">
        <PhotoGallery photos={photos} labels={t.photography} head={
          <div className="cv-wrap cv-photos-head">
            <h2 id="photography-title" className="cv-display">{t.photography.title}</h2>
            <p>{photos.length === 1 ? t.photography.introOne : fill(t.photography.introMany, { n: photos.length })}</p>
          </div>
        } />
      </section>}

      <Section id="services" title={t.services.title}>
        <p className="cv-svc-intro">{t.services.intro}</p>
        <ol className="cv-svc-list">
          {offers.map((o) => {
            const s = t.services.items[o.key]
            const price = fill(o.monthly ? t.services.fromMonthly : t.services.from, { price: mad(locale, o.price) })
            return <li className="cv-svc" key={o.key}>
              <div className="cv-svc-head">
                <h3 className="cv-svc-name">{s.name}</h3>
                <p className="cv-svc-price">{price}</p>
              </div>
              <div className="cv-svc-body">
                <p>{s.text}</p>
                <ul aria-label={t.services.includesLabel}>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <Ext className="cv-link" href={whatsappLink(fill(t.services.whatsappMessage, { offer: s.name }))}>{t.services.ask}</Ext>
              </div>
            </li>
          })}
        </ol>
        <div className="cv-sub" role="group" aria-labelledby="steps-title">
          <h3 className="cv-sub-title" id="steps-title">{t.services.stepsTitle}</h3>
          <ol className="cv-steps">
            {t.services.steps.map((s) => <li key={s.title}><h4>{s.title}</h4><p>{s.text}</p></li>)}
          </ol>
        </div>
        <div className="cv-actions">
          <Ext className="cv-btn cv-btn-primary" href={whatsappLink(t.services.whatsappGeneral)}><MessageCircle size={17} aria-hidden /> {t.services.whatsapp}</Ext>
          <a className="cv-btn" href={`mailto:${contact.email}?subject=${encodeURIComponent(t.services.emailSubject)}`}><Mail size={17} aria-hidden /> {t.services.email}</a>
        </div>
        <p className="cv-svc-note">{t.services.note}</p>
      </Section>

      <section className="cv-wrap cv-contact" id="contact" aria-labelledby="contact-title">
        <ShaderField frag={zelligeFrag()} />
        <Star size={28} />
        <h2 id="contact-title">{t.contact.title}</h2>
        <p>{t.contact.text}</p>
        <div className="cv-actions">
          <a className="cv-btn cv-btn-primary" href={`mailto:${contact.email}`}><Mail size={17} aria-hidden /> {contact.email}</a>
          <a className="cv-btn" href={contact.phoneHref}><Phone size={17} aria-hidden /> {contact.phone}</a>
        </div>
        <div className="cv-contact-links">
          <Ext href={contact.linkedin}>LinkedIn</Ext>
          <Ext href={contact.github}>GitHub</Ext>
        </div>
      </section>
    </main>

    <footer className="cv-wrap cv-footer"><span>© 2026 Mohamed Bouamlat</span><span>{t.location}</span></footer>
  </div></MotionRoot>
}
