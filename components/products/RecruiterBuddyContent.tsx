"use client";

import { useRef, useState } from "react";
import { useSiteLocale } from "@/components/theme/LocaleProvider";
import styles from "./RecruiterBuddyContent.module.css";

export const RECRUITERBUDDY_PROMPT =
  "Read AGENTS.md and docs/STANDARD.md at https://github.com/nickhilster/RecruiterBuddy. Run the RecruiterBuddy protocol for this candidate and this role. I am providing the job description and [resume / LinkedIn export / candidate-provided links]. Use only candidate-provided material and public professional sources. If identity is ambiguous, stop and ask me — never merge two people. Return the evidence ledger, the brief, the job-description evidence matrix, and interview questions tied to gaps. Do not score, rank, or recommend hiring or rejecting anyone. Do not contact anyone.";

const REPO = "https://github.com/nickhilster/RecruiterBuddy";
const STANDARD = `${REPO}/blob/main/docs/STANDARD.md`;

const copy = {
  en: {
    eyebrow: "Open protocol · v0.1.0 · MIT",
    title: "Better research. Better conversations.",
    lede: "RecruiterBuddy by Teambotics is an open, agent-agnostic candidate research protocol — not an application or a recruitment platform. Nothing to install, no account, no API key, and no server.",
    copy: "Copy RecruiterBuddy prompt", copied: "Copied", manual: "Clipboard unavailable — the prompt below is selected for manual copy.",
    promptLabel: "The RecruiterBuddy prompt (manual-copy fallback)",
    protocol: "Canonical protocol", standard: "Read the Standard",
    stepsTitle: "Three steps, in the agent you already use",
    steps: [
      ["Copy", "Copy the prompt into any AI agent. The repository is the method and the instructions that run it."],
      ["Provide", "Attach the job description and the candidate material you already have. A job description is required."],
      ["Review", "Review the evidence ledger, brief, evidence matrix, and questions tied to gaps. You must check the output."],
    ],
    returnsTitle: "What comes back",
    returns: [
      ["Evidence ledger", "Every material claim as stated, sources actually read, dates, and sources grouped by independence."],
      ["One verdict per claim", "Supported, Partially supported, Self-reported only, No external evidence found, or Contradicted."],
      ["Evidence matrix", "Each stated requirement mapped to the evidence. No percentages. No fit score."],
      ["Questions earned by gaps", "Each question tied to a claim or gap. Discrepancies become questions, not accusations."],
    ],
    fictionLabel: "Fictional example — invented person, companies, sources, and dates",
    fictionTitle: "Jordan Vale · Senior Backend Engineer",
    fiction: [
      ["Supported", "Backend role at Example Systems, 2022–2025; maintainer of a fictional open-source repository."],
      ["Unclear", "Checkout launch partially supported; March versus June and sole leadership are not established."],
      ["Candidate-claimed", "40% latency reduction and production Kubernetes are self-reported only."],
      ["Question", "How was the 40% latency reduction measured, over what period and traffic?"],
    ],
    fictionNote: "This example contains no score, ranking, or hiring recommendation. Placeholder links are not evidence.",
    guardTitle: "The safeguards are the architecture",
    guards: [
      "Identity ambiguity is a stop rule: if evidence could belong to two people, the run stops and asks.",
      "Job-relevant professional evidence only. Protected characteristics are never inferred or used; no private life or private data.",
      "No numeric score, ranking, automated rejection, or hire / no-hire recommendation. A named human decides.",
      "Absence of public evidence is reported as absence, not suspicion. Candidates get a correction path.",
      "Not an ATS, background check, or legal advice. Your organisation is responsible for using this lawfully.",
    ],
  },
  "fr-CA": {
    eyebrow: "Protocole ouvert · v0.1.0 · MIT",
    title: "Une meilleure recherche. De meilleures conversations.",
    lede: "RecruiterBuddy by Teambotics est un protocole ouvert de recherche sur les candidatures, indépendant de l’agent — pas une application ni une plateforme de recrutement. Rien à installer, aucun compte et aucun serveur.",
    copy: "Copier l’invite RecruiterBuddy", copied: "Copié", manual: "Presse-papiers indisponible — l’invite ci-dessous est sélectionnée.",
    promptLabel: "L’invite RecruiterBuddy (copie manuelle)",
    protocol: "Protocole canonique", standard: "Lire la norme",
    stepsTitle: "Trois étapes, dans votre agent actuel",
    steps: [["Copier","Copiez l’invite dans tout agent d’IA."],["Fournir","Joignez la description du poste et les documents que vous avez déjà. La description est requise."],["Examiner","Examinez le registre, le dossier, la matrice et les questions. Vous devez vérifier le résultat."]],
    returnsTitle: "Ce que vous recevez",
    returns: [["Registre des preuves","Affirmations, sources réellement lues, dates et indépendance."],["Un verdict par affirmation","Soutenue, partiellement soutenue, autodéclarée, sans preuve externe ou contredite."],["Matrice de preuves","Chaque exigence reliée aux preuves. Aucun pourcentage ni note."],["Questions liées aux lacunes","Les écarts deviennent des questions, pas des accusations."]],
    fictionLabel: "Exemple fictif — personne, entreprises, sources et dates inventées",
    fictionTitle: "Jordan Vale · Ingénierie backend senior",
    fiction: [["Soutenu","Poste backend chez Example Systems, 2022–2025."],["Incertain","Lancement partiellement soutenu; date et portée non établies."],["Autodéclaré","Réduction de latence de 40 % et Kubernetes en production."],["Question","Comment la réduction de 40 % a-t-elle été mesurée?"]],
    fictionNote: "Aucune note, aucun classement et aucune recommandation d’embauche.",
    guardTitle: "Les garde-fous sont l’architecture",
    guards: ["L’ambiguïté d’identité arrête l’exécution.","Preuves professionnelles pertinentes seulement; aucune caractéristique protégée déduite.","Aucune note, aucun classement, aucun rejet automatisé. Une personne humaine décide.","L’absence de preuve n’est pas un soupçon. Un moyen de correction existe.","Ni ATS, ni vérification d’antécédents, ni avis juridique."],
  },
  "es-419": {
    eyebrow: "Protocolo abierto · v0.1.0 · MIT",
    title: "Mejor investigación. Mejores conversaciones.",
    lede: "RecruiterBuddy by Teambotics es un protocolo abierto de investigación de candidaturas, independiente del agente — no una aplicación ni una plataforma de reclutamiento. Nada que instalar, sin cuenta y sin servidor.",
    copy: "Copiar el prompt de RecruiterBuddy", copied: "Copiado", manual: "Portapapeles no disponible — el prompt quedó seleccionado.",
    promptLabel: "El prompt de RecruiterBuddy (copia manual)",
    protocol: "Protocolo canónico", standard: "Leer el estándar",
    stepsTitle: "Tres pasos, en el agente que ya usas",
    steps: [["Copiar","Copia el prompt en cualquier agente de IA."],["Proporcionar","Adjunta la descripción del puesto y el material que ya tienes. La descripción es obligatoria."],["Revisar","Revisa el registro, el informe, la matriz y las preguntas. Debes comprobar el resultado."]],
    returnsTitle: "Qué recibes",
    returns: [["Registro de evidencia","Afirmaciones, fuentes realmente leídas, fechas e independencia."],["Un veredicto por afirmación","Respaldada, parcialmente respaldada, autodeclarada, sin evidencia externa o contradicha."],["Matriz de evidencia","Cada requisito vinculado a la evidencia. Sin porcentajes ni puntuación."],["Preguntas por brechas","Las discrepancias se convierten en preguntas, no en acusaciones."]],
    fictionLabel: "Ejemplo ficticio — persona, empresas, fuentes y fechas inventadas",
    fictionTitle: "Jordan Vale · Ingeniería backend senior",
    fiction: [["Respaldado","Puesto backend en Example Systems, 2022–2025."],["No claro","Lanzamiento parcialmente respaldado; fecha y alcance no establecidos."],["Autodeclarado","Reducción de latencia del 40 % y Kubernetes en producción."],["Pregunta","¿Cómo se midió la reducción del 40 %?"]],
    fictionNote: "Sin puntuación, clasificación ni recomendación de contratación.",
    guardTitle: "Las protecciones son la arquitectura",
    guards: ["La ambigüedad de identidad detiene la ejecución.","Solo evidencia profesional relevante; nunca se infieren características protegidas.","Sin puntuación, clasificación ni rechazo automatizado. Decide una persona humana.","La ausencia de evidencia no es sospecha. Existe una vía de corrección.","No es un ATS, verificación de antecedentes ni asesoría legal."],
  },
} as const;

export function RecruiterBuddyContent() {
  const { locale } = useSiteLocale();
  const t = copy[locale];
  const [status, setStatus] = useState("");
  const promptRef = useRef<HTMLTextAreaElement>(null);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(RECRUITERBUDDY_PROMPT);
      setStatus(t.copied);
    } catch {
      promptRef.current?.focus();
      promptRef.current?.select();
      setStatus(t.manual);
    }
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.brand}>RecruiterBuddy <span>by Teambotics</span></p>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className={styles.lede}>{t.lede}</p>
          <div className={styles.actions}>
            <button className={styles.primary} type="button" onClick={copyPrompt}>{t.copy}</button>
            <a className={styles.secondary} href={REPO} target="_blank" rel="noopener noreferrer">{t.protocol} ↗</a>
            <a className={styles.secondary} href={STANDARD} target="_blank" rel="noopener noreferrer">{t.standard} ↗</a>
          </div>
          <p className={styles.status} aria-live="polite">{status}</p>
          <label className={styles.promptLabel} htmlFor="recruiterbuddy-prompt">{t.promptLabel}</label>
          <textarea id="recruiterbuddy-prompt" ref={promptRef} className={styles.prompt} readOnly rows={6} value={RECRUITERBUDDY_PROMPT} />
        </div>
      </section>
      <section className={styles.section}><div className={styles.wrap}>
        <h2>{t.stepsTitle}</h2>
        <div className={styles.grid3}>{t.steps.map(([h,b],i)=>(<article className={styles.card} key={h}><span className={styles.num}>{i+1}</span><h3>{h}</h3><p>{b}</p></article>))}</div>
      </div></section>
      <section className={styles.tint}><div className={styles.wrap}>
        <h2>{t.returnsTitle}</h2>
        <div className={styles.grid2}>{t.returns.map(([h,b])=>(<article className={styles.card} key={h}><h3>{h}</h3><p>{b}</p></article>))}</div>
      </div></section>
      <section className={styles.section}><div className={styles.wrap}>
        <p className={styles.fictionLabel}>{t.fictionLabel}</p>
        <h2>{t.fictionTitle}</h2>
        <div className={styles.brief}>{t.fiction.map(([h,b])=>(<div className={styles.row} key={h}><strong>{h}</strong><p>{b}</p></div>))}</div>
        <p>{t.fictionNote}</p>
      </div></section>
      <section className={styles.tint}><div className={styles.wrap}>
        <h2>{t.guardTitle}</h2>
        <ul className={styles.guards}>{t.guards.map(g=><li key={g}>{g}</li>)}</ul>
        <div className={styles.actions}>
          <button className={styles.primary} type="button" onClick={copyPrompt}>{t.copy}</button>
          <a className={styles.link} href={STANDARD} target="_blank" rel="noopener noreferrer">{t.standard} ↗</a>
        </div>
      </div></section>
    </div>
  );
}
