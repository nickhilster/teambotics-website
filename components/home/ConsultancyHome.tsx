"use client";

import { LeadCaptureForm } from "@/components/home/LeadCaptureForm";
import { FlowText } from "@/components/content/FlowText";
import { Tagline } from "@/components/layout/Tagline";
import { useSiteLocale } from "@/components/theme/LocaleProvider";
import styles from "./ConsultancyHome.module.css";

const copy = {
  en: {
    eyebrow: "AI consultancy · from workflow to working system",
    title: "Make AI useful where the work happens.",
    intro: "We help teams improve everyday workflows with the tools they already use. When something is missing, we build it.",
    discuss: "Discuss your workflow",
    seeMethod: "See how we work",
    methodLabel: "The method",
    methodTitle: "Start with the work, then choose the tools.",
    methodIntro: "A useful system begins with a clear handoff between people and agents. **We map that handoff before proposing a build.**",
    steps: ["Human intent", "Scoped context", "Agent work", "Human review", "Usable output", "Next-run lessons"],
    methodNote: "Existing tools stay in the loop when they fit. **We design a focused bridge for the gap they leave.**",
    methodExampleLabel: "Example: Frontline service",
    methodExample: "For a frontline service question: approved policy context → agent draft → **human review** → corrections that inform the next run.",
    proofLabel: "Selected work",
    proofTitle: "Selected work.",
    proofIntro: "Published products, submitted proposals, and prototypes show different parts of the method. **Each is labeled by what was actually made or submitted.**",
    proposals: "Submitted proposals",
    products: "Published products and early access",
    prototypes: "Submitted and delivered prototypes",
    open: "View project",
    viewCaseStudy: "View case study",
    pilotLabel: "A possible starting format",
    pilotTitle: "Start with one workflow.",
    pilotIntro: "A two-week pilot can be a useful starting point. **We scope access, deliverables, acceptance criteria, and support with each team before work begins.**",
    weekOne: "Week 1 · Understand and enable",
    weekOneCopy: "Map the task, handoffs, constraints, and tools already available.",
    weekTwo: "Week 2 · Build the bridge",
    weekTwoCopy: "Prototype one agreed gap and review the result with the people who will use it.",
    credibilityLabel: "Perspective",
    credibilityTitle: "Nikhil Khedkar’s prior roles.",
    credibilityCopy: "Nikhil Khedkar's experience spans customer service supporting Rogers Wireless through Gemma Communications, frontline team leadership at Best Buy Canada, and platform enablement at RBH.",
    contactLabel: "Start a conversation",
    contactTitle: "What work should AI make easier for your team?",
    contactCopy: "Tell us where the task stalls, what tools you already use, and **what a useful first result would look like.** Send a brief or email us to start the conversation.",
  },
  "fr-CA": {
    eyebrow: "Conseil en IA · du processus au système utilisable",
    title: "Rendre l’IA utile là où le travail se fait.",
    intro: "Nous aidons les équipes à améliorer leurs processus quotidiens avec les outils qu’elles utilisent déjà. S’il manque quelque chose, nous le créons.",
    discuss: "Parlons de votre processus",
    seeMethod: "Voir notre approche",
    methodLabel: "La méthode",
    methodTitle: "Commencer par le travail, puis choisir les outils.",
    methodIntro: "Un système utile repose sur un transfert clair entre les personnes et les agents. **Nous définissons ce transfert avant de proposer une solution.**",
    steps: ["Intention humaine", "Contexte délimité", "Travail de l’agent", "Révision humaine", "Résultat utilisable", "Leçons pour la suite"],
    methodNote: "Nous conservons les outils existants lorsqu’ils conviennent et **concevons un lien ciblé pour combler l’écart.**",
    methodExampleLabel: "Exemple : service à la clientèle de première ligne",
    methodExample: "Pour une question de service : contexte approuvé → brouillon de l’agent → **révision humaine** → corrections pour la prochaine exécution.",
    proofLabel: "Travaux sélectionnés",
    proofTitle: "Travaux sélectionnés.",
    proofIntro: "Produits publiés, propositions soumises et prototypes illustrent différents aspects de la méthode. **Chaque exemple précise ce qui a été réalisé ou soumis.**",
    proposals: "Propositions soumises",
    products: "Produits publiés et accès anticipé",
    prototypes: "Prototypes soumis et livrés",
    open: "Voir le projet",
    viewCaseStudy: "Voir l’étude de cas",
    pilotLabel: "Un point de départ possible",
    pilotTitle: "Commencez par un seul processus.",
    pilotIntro: "Un pilote de deux semaines peut être un bon départ. **Nous définissons l’accès, les livrables, les critères d’acceptation et le soutien avec chaque équipe.**",
    weekOne: "Semaine 1 · Comprendre et outiller",
    weekOneCopy: "Cartographier la tâche, les transferts, les contraintes et les outils disponibles.",
    weekTwo: "Semaine 2 · Créer le lien",
    weekTwoCopy: "Prototyper une lacune convenue et examiner le résultat avec les personnes concernées.",
    credibilityLabel: "Expérience",
    credibilityTitle: "Fonctions antérieures de Nikhil Khedkar.",
    credibilityCopy: "L’expérience de Nikhil Khedkar comprend le service à la clientèle pour Rogers Wireless par l’entremise de Gemma Communications, la direction d’une équipe de première ligne chez Best Buy Canada et l’habilitation de plateformes chez RBH.",
    contactLabel: "Entamons la conversation",
    contactTitle: "Quel travail l’IA devrait-elle faciliter pour votre équipe?",
    contactCopy: "Décrivez le point de blocage, vos outils actuels et **le premier résultat qui vous serait utile.** Envoyez un bref descriptif ou écrivez-nous pour entamer la conversation.",
  },
  "es-419": {
    eyebrow: "Consultoría de IA · del flujo de trabajo al sistema útil",
    title: "Hacer que la IA sirva donde ocurre el trabajo.",
    intro: "Ayudamos a los equipos a mejorar sus flujos de trabajo diarios con las herramientas que ya usan. Cuando falta algo, lo creamos.",
    discuss: "Hablemos de tu flujo de trabajo",
    seeMethod: "Conoce nuestro método",
    methodLabel: "El método",
    methodTitle: "Empezar por el trabajo y luego elegir las herramientas.",
    methodIntro: "Un sistema útil empieza con un traspaso claro entre personas y agentes. **Definimos ese traspaso antes de proponer una solución.**",
    steps: ["Intención humana", "Contexto delimitado", "Trabajo del agente", "Revisión humana", "Resultado útil", "Aprendizaje para la siguiente vez"],
    methodNote: "Mantenemos las herramientas existentes cuando funcionan y **diseñamos un enlace específico para cubrir lo que falta.**",
    methodExampleLabel: "Ejemplo: atención al cliente de primera línea",
    methodExample: "Para una consulta de atención: contexto aprobado → borrador del agente → **revisión humana** → correcciones para la siguiente ejecución.",
    proofLabel: "Trabajo seleccionado",
    proofTitle: "Trabajo seleccionado.",
    proofIntro: "Los productos publicados, las propuestas presentadas y los prototipos muestran distintas partes del método. **Cada uno indica qué se creó o presentó.**",
    proposals: "Propuestas presentadas",
    products: "Productos publicados y acceso anticipado",
    prototypes: "Prototipos presentados y entregados",
    open: "Ver proyecto",
    viewCaseStudy: "Ver el caso de estudio",
    pilotLabel: "Un posible punto de partida",
    pilotTitle: "Empieza con un solo flujo de trabajo.",
    pilotIntro: "Un piloto de dos semanas puede ser un buen comienzo. **Definimos acceso, entregables, criterios de aceptación y soporte con cada equipo.**",
    weekOne: "Semana 1 · Comprender y habilitar",
    weekOneCopy: "Mapear la tarea, los traspasos, las limitaciones y las herramientas disponibles.",
    weekTwo: "Semana 2 · Construir el enlace",
    weekTwoCopy: "Crear un prototipo para una brecha acordada y revisar el resultado con quienes lo usarán.",
    credibilityLabel: "Experiencia",
    credibilityTitle: "Experiencia profesional previa de Nikhil Khedkar.",
    credibilityCopy: "La experiencia de Nikhil Khedkar incluye atención al cliente para Rogers Wireless a través de Gemma Communications, liderazgo de primera línea en Best Buy Canada y habilitación de plataformas en RBH.",
    contactLabel: "Iniciemos la conversación",
    contactTitle: "¿Qué trabajo debería facilitar la IA para tu equipo?",
    contactCopy: "Cuéntanos dónde se detiene la tarea, qué herramientas usan y **cómo sería un primer resultado útil.** Envía un resumen o escríbenos para iniciar la conversación.",
  },
} as const;

const evidence = {
  en: {
    proposals: [
      { name: "Instinct", detail: "Trust, **visible review states, and voices** in an agent-assisted product concept.", href: "https://instinct.teambotics.app/" },
      { name: "Muse", detail: "A product-design proposal for **legible agent work, trust, and identity.**", href: "https://muse.teambotics.app/" },
    ],
    products: [
      { name: "LTB Buddy", status: "Public beta", detail: "**Guided Ontario tenant intake and filing support.**", href: "https://ltbbuddy.ca/" },
      { name: "RyFine", status: "Live product", detail: "A clearer workflow for **writing and refining AI instructions.**", href: "https://ryfine.app/" },
      { name: "Code2Motion", status: "Early access", detail: "Explore PlayRoom and ToyMaker for **browser-native creative experiences.**", href: "https://code2motion.app/" },
      { name: "RecruiterBuddy by Teambotics", status: "Open protocol", detail: "**Better research. Better conversations.** Evidence-backed candidate research with any AI agent — no score, no ranking, a human decides.", href: "/products/recruiterbuddy" },
    ],
    prototypes: [
      { name: "RBH Marketer Agent", status: "Submitted prototype", detail: "A campaign-drafting concept built after Nikhil’s RBH role and submitted to RBH. **Drafts require human compliance review.**", href: "/case-studies/marketing-prototype" },
      { name: "IKOKI", status: "Prototype delivered", detail: "A guided, role-aware knowledge access concept. **The HTML prototype was delivered to IKO.**", href: "/case-studies/ikoki" },
    ],
  },
  "fr-CA": {
    proposals: [
      { name: "Instinct", detail: "Une proposition de produit assisté par agent axée sur la confiance, **les étapes de révision visibles et les voix.**", href: "https://instinct.teambotics.app/" },
      { name: "Muse", detail: "Une proposition de design pour rendre **le travail des agents, la confiance et l’identité plus lisibles.**", href: "https://muse.teambotics.app/" },
    ],
    products: [
      { name: "LTB Buddy", status: "Bêta publique", detail: "**Accompagnement des locataires ontariens pour l’accueil et les demandes au Tribunal.**", href: "https://ltbbuddy.ca/" },
      { name: "RyFine", status: "Produit en ligne", detail: "Un processus plus clair pour **rédiger et améliorer les instructions destinées à l’IA.**", href: "https://ryfine.app/" },
      { name: "Code2Motion", status: "Accès anticipé", detail: "Explorer PlayRoom et ToyMaker pour **des expériences créatives natives du navigateur.**", href: "https://code2motion.app/" },
      { name: "RecruiterBuddy by Teambotics", status: "Protocole ouvert", detail: "**Une meilleure recherche. De meilleures conversations.** Recherche fondee sur des preuves, sans note ni classement.", href: "/fr-CA/products/recruiterbuddy" },
    ],
    prototypes: [
      { name: "RBH Marketer Agent", status: "Prototype soumis", detail: "Un concept de rédaction de campagnes créé après le poste de Nikhil chez RBH et soumis à RBH. **Les brouillons exigent une révision humaine de conformité.**", href: "/case-studies/marketing-prototype" },
      { name: "IKOKI", status: "Prototype livré", detail: "Un concept d’accès guidé aux connaissances selon les rôles. **Le prototype HTML a été livré à IKO.**", href: "/case-studies/ikoki" },
    ],
  },
  "es-419": {
    proposals: [
      { name: "Instinct", detail: "Una propuesta de producto asistido por agentes sobre confianza, **estados visibles de revisión y voces.**", href: "https://instinct.teambotics.app/" },
      { name: "Muse", detail: "Una propuesta de diseño para hacer más legible **el trabajo de agentes, la confianza y la identidad.**", href: "https://muse.teambotics.app/" },
    ],
    products: [
      { name: "LTB Buddy", status: "Beta pública", detail: "**Orientación para inquilinos de Ontario sobre admisión y solicitudes al tribunal.**", href: "https://ltbbuddy.ca/" },
      { name: "RyFine", status: "Producto disponible", detail: "Un proceso más claro para **escribir y mejorar instrucciones para IA.**", href: "https://ryfine.app/" },
      { name: "Code2Motion", status: "Acceso anticipado", detail: "Explora PlayRoom y ToyMaker para **experiencias creativas nativas del navegador.**", href: "https://code2motion.app/" },
      { name: "RecruiterBuddy by Teambotics", status: "Protocolo abierto", detail: "**Mejor investigacion. Mejores conversaciones.** Investigacion con evidencia, sin puntuacion ni clasificacion.", href: "/es-419/products/recruiterbuddy" },
    ],
    prototypes: [
      { name: "RBH Marketer Agent", status: "Prototipo presentado", detail: "Un concepto de redacción de campañas creado después del empleo de Nikhil en RBH y presentado a RBH. **Los borradores requieren revisión humana de cumplimiento.**", href: "/case-studies/marketing-prototype" },
      { name: "IKOKI", status: "Prototipo entregado", detail: "Un concepto de acceso guiado al conocimiento según el rol. **El prototipo HTML se entregó a IKO.**", href: "/case-studies/ikoki" },
    ],
  },
} as const;

export function ConsultancyHome() {
  const { locale } = useSiteLocale();
  const t = copy[locale];
  const work = evidence[locale];

  return (
    <div className={`${styles.home} consultancy-home`}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <p className={styles.brandTagline}><Tagline /></p>
          <h1 id="home-title">{t.title}</h1>
          <p className={styles.lede}><FlowText text={t.intro} /></p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#contact">{t.discuss} <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="#systems">{t.seeMethod} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <section className={styles.section} id="systems" aria-labelledby="method-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>{t.methodLabel} / 01</p>
          <div className={styles.sectionHead}>
            <h2 id="method-title">{t.methodTitle}</h2>
            <p><FlowText text={t.methodIntro} /></p>
          </div>
          <ol className={styles.flow}>
            {t.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}
          </ol>
          <p className={styles.methodNote}><FlowText text={t.methodNote} /></p>
          <div className={styles.methodExample}><span>{t.methodExampleLabel}</span><p><FlowText text={t.methodExample} /></p></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.proof}`} id="capabilities" aria-labelledby="proof-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>{t.proofLabel} / 02</p>
          <div className={styles.sectionHead}>
            <h2 id="proof-title">{t.proofTitle}</h2>
            <p><FlowText text={t.proofIntro} /></p>
          </div>
          <h3 className={styles.groupTitle}>{t.proposals}</h3>
          <div className={styles.grid}>
            {work.proposals.map((item) => <article className={styles.card} key={item.name}><span className={styles.tag}>{t.proposals}</span><h4>{item.name}</h4><p><FlowText text={item.detail} /></p><a href={item.href} target="_blank" rel="noopener noreferrer">{t.open} ↗</a></article>)}
          </div>
          <h3 className={styles.groupTitle}>{t.products}</h3>
          <div className={styles.grid}>
            {work.products.map((item) => <article className={styles.card} key={item.name}><span className={styles.tag}>{item.status}</span><h4>{item.name}</h4><p><FlowText text={item.detail} /></p><a href={item.href} target="_blank" rel="noopener noreferrer">{t.open} ↗</a></article>)}
          </div>
          <h3 className={styles.groupTitle}>{t.prototypes}</h3>
          <div className={styles.grid}>
            {work.prototypes.map((item) => <article className={styles.card} key={item.name}><span className={styles.tag}>{item.status}</span><h4>{item.name}</h4><p><FlowText text={item.detail} /></p><a href={item.href}>{t.viewCaseStudy} ↗</a></article>)}
          </div>
        </div>
      </section>

      <section className={styles.section} id="engagement" aria-labelledby="pilot-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>{t.pilotLabel} / 03</p>
          <div className={styles.sectionHead}><h2 id="pilot-title">{t.pilotTitle}</h2><p><FlowText text={t.pilotIntro} /></p></div>
          <div className={styles.weeks}><div><span>01</span><h3>{t.weekOne}</h3><p><FlowText text={t.weekOneCopy} /></p></div><div><span>02</span><h3>{t.weekTwo}</h3><p><FlowText text={t.weekTwoCopy} /></p></div></div>
          <a className={styles.textLink} href="#contact">{t.discuss} ↗</a>
          <div className={styles.credibility}><p className={styles.eyebrow}>{t.credibilityLabel}</p><h3>{t.credibilityTitle}</h3><p><FlowText text={t.credibilityCopy} /></p></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.contact}`} id="contact" aria-labelledby="contact-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>{t.contactLabel} / 04</p>
          <div className={styles.sectionHead}><h2 id="contact-title">{t.contactTitle}</h2><p><FlowText text={t.contactCopy} /></p></div>
          <LeadCaptureForm />
        </div>
      </section>
    </div>
  );
}
