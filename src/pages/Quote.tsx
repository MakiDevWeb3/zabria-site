import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, Clock3, Sparkles } from 'lucide-react';

const projectTypes = [
  { title: 'Site vitrine', desc: 'Présenter mon activité et générer des contacts' },
  { title: 'Boutique en ligne', desc: 'Vendre mes produits et gérer mes commandes' },
  { title: 'Refonte de site', desc: 'Moderniser un site déjà existant' },
  { title: 'Automatisation', desc: 'Supprimer des tâches répétitives' },
  { title: 'Outil ou développement sur mesure', desc: 'Créer une solution adaptée à mon métier' },
  { title: 'Je ne sais pas encore', desc: 'J’aimerais être conseillé' },
];
const budgets = ['Moins de 1 000 €', '1 000 à 3 000 €', '3 000 à 6 000 €', '6 000 à 10 000 €', 'Plus de 10 000 €', 'À définir ensemble'];
const timelines = ['Dès que possible', 'Dans le mois', 'Dans les 1 à 3 mois', 'Dans 3 à 6 mois', 'Je prépare simplement mon projet'];
const sectors = ['Commerce / boutique', 'Artisanat / bâtiment', 'Restauration', 'Services / conseil', 'Santé / bien-être', 'Création / marque', 'Autre'];
const goals = ['Obtenir plus de demandes', 'Vendre en ligne', 'Améliorer mon image', 'Gagner du temps', 'Centraliser mon activité', 'Lancer une nouvelle idée'];
const commonFeatures = ['Formulaire de contact', 'Prise de rendez-vous', 'Paiement en ligne', 'Espace client', 'Gestion de produits / commandes', 'Connexion à des outils existants', 'Automatisations', 'Référencement naturel'];

type Answers = { type: string; sector: string; company: string; currentSite: string; goal: string[]; features: string[]; details: string; budget: string; timeline: string; name: string; email: string; phone: string };
const initial: Answers = { type: '', sector: '', company: '', currentSite: '', goal: [], features: [], details: '', budget: '', timeline: '', name: '', email: '', phone: '' };

export default function Quote() {
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>(initial);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const update = <K extends keyof Answers>(key: K, value: Answers[K]) => setA(old => ({ ...old, [key]: value }));
  const toggle = (key: 'goal' | 'features', value: string) => update(key, a[key].includes(value) ? a[key].filter(x => x !== value) : [...a[key], value]);
  const progress = step / 5 * 100;
  const tailoredFeatures = a.type === 'Boutique en ligne' ? ['Catalogue produits', 'Paiement sécurisé', 'Suivi des commandes', 'Gestion des stocks', 'Codes promotionnels', 'Livraison / retrait'] : a.type === 'Automatisation' ? ['Synchronisation entre applications', 'Traitement automatique de formulaires', 'Notifications et relances', 'Génération de documents', 'Tableau de bord', 'Connexion API'] : a.type === 'Outil ou développement sur mesure' ? ['Comptes utilisateurs', 'Tableau de bord métier', 'Gestion de données', 'Rôles et permissions', 'Intégration API', 'Automatisation de processus'] : commonFeatures;
  const canContinue = useMemo(() => {
    if (step === 1) return !!a.type;
    if (step === 2) return !!a.sector && a.goal.length > 0;
    if (step === 3) return !!a.budget && !!a.timeline;
    if (step === 4) return a.name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email);
    return true;
  }, [step, a]);
  const summary = [
    `Type de projet : ${a.type}`, `Secteur : ${a.sector}`, `Entreprise : ${a.company || 'Non précisée'}`,
    `Site actuel : ${a.currentSite || 'Non renseigné'}`, `Objectifs : ${a.goal.join(', ')}`,
    `Fonctionnalités : ${a.features.length ? a.features.join(', ') : 'À définir'}`,
    `Budget : ${a.budget}`, `Délai : ${a.timeline}`, '', `Précisions : ${a.details || 'Aucune précision'}`,
  ].join('\n');
  async function send() {
    setSending(true); setError('');
    try {
      const message = `${summary}\n\nCoordonnées : ${a.name} — ${a.email}${a.phone ? ` — ${a.phone}` : ''}`;
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'quote', subject: 'Nouvelle demande de devis ZABRIA', name: a.name, email: a.email, company: a.company, type: a.type, budget: a.budget, message }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'L’envoi a échoué.'); setDone(true);
    } catch (e) { setError(e instanceof Error ? e.message : 'Une erreur est survenue.'); }
    finally { setSending(false); }
  }
  const next = () => { setError(''); setStep(s => Math.min(5, s + 1)); };
  const back = () => { setError(''); setStep(s => Math.max(1, s - 1)); };
  const choices = (items: string[], selected: string[], onPick: (v: string) => void, multi = false) => (
    <div className={multi ? 'choice-grid choice-grid-multi' : 'choice-grid'}>{items.map(item => <button key={item} type="button" aria-pressed={selected.includes(item)} className={selected.includes(item) ? 'choice active' : 'choice'} onClick={() => onPick(item)}><span className="choice-label">{item}</span><span className="choice-check">{selected.includes(item) ? <Check size={16}/> : <ChevronRight size={16}/>}</span></button>)}</div>
  );
  return <main className="page container quote-page">
    <div className="page-hero quote-intro"><span className="eyebrow"><Sparkles size={13}/> BRIEF PROJET / ÉCHANGE PERSONNALISÉ</span><h1>Votre idée,<br/><span className="outline-text">en mouvement.</span></h1><p>Un questionnaire guidé pour comprendre votre activité, vos objectifs et les contours de votre projet. Comptez environ 3 minutes.</p><div className="quote-meta"><span><Clock3 size={14}/> 3 min environ</span><span>Sans engagement</span><span>Réponse personnalisée</span></div></div>
    {done ? <div className="success-panel"><CheckCircle2 size={34}/><span className="eyebrow">BRIEF TRANSMIS</span><h2>Merci, on prend le relais.</h2><p>Votre demande a bien été transmise à ZABRIA. Nous reviendrons vers vous par e-mail pour échanger sur les prochaines étapes.</p><a className="button button-light" href="/">Retour à l’accueil <ArrowRight size={16}/></a></div> : <section className="quote-card" aria-label="Questionnaire de projet">
      <div className="quote-topline"><span className="eyebrow">ÉTAPE {String(step).padStart(2, '0')} / 05</span><span className="quote-percent">{Math.round(progress)} %</span></div><div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }}/></div>
      <div className="quote-step" key={step}>
        {step === 1 && <><h2>Quel projet souhaitez-vous réaliser ?</h2><p className="muted">Choisissez le besoin principal. Nous affinerons ensuite ensemble.</p>{choices(projectTypes.map(x => x.title), [a.type], v => update('type', v))}<div className="quote-context"><span>À savoir</span><p>Vous hésitez entre plusieurs solutions ? Sélectionnez « Je ne sais pas encore » : nous vous aiderons à cadrer le besoin.</p></div></>}
        {step === 2 && <><h2>Parlons de votre activité.</h2><p className="muted">Ces informations nous aident à imaginer une solution adaptée à votre réalité.</p><div className="form-grid"><label>Secteur d’activité<select value={a.sector} onChange={e => update('sector', e.target.value)}><option value="">Sélectionner un secteur</option>{sectors.map(x => <option key={x}>{x}</option>)}</select></label><label>Nom de l’entreprise <span className="optional">Facultatif</span><input value={a.company} onChange={e => update('company', e.target.value)} maxLength={120} placeholder="Nom de votre entreprise"/></label><label className="full">Site internet actuel <span className="optional">Facultatif — indiquez une URL ou « aucun »</span><input value={a.currentSite} onChange={e => update('currentSite', e.target.value)} maxLength={250} placeholder="https://… ou aucun"/></label></div><h3 className="question-subtitle">Quel est votre objectif prioritaire ? <span>Plusieurs choix possibles</span></h3>{choices(goals, a.goal, v => toggle('goal', v), true)}</>}
        {step === 3 && <><h2>Définissons le périmètre.</h2><p className="muted">Pas besoin d’avoir toutes les réponses. Une estimation nous suffit pour commencer.</p><h3 className="question-subtitle">Quelles fonctionnalités vous intéressent ? <span>Facultatif, plusieurs choix</span></h3>{choices(tailoredFeatures, a.features, v => toggle('features', v), true)}<div className="form-grid quote-selects"><label>Budget envisagé<select value={a.budget} onChange={e => update('budget', e.target.value)}><option value="">Choisir une fourchette</option>{budgets.map(x => <option key={x}>{x}</option>)}</select></label><label>Quand souhaitez-vous avancer ?<select value={a.timeline} onChange={e => update('timeline', e.target.value)}><option value="">Choisir un délai</option>{timelines.map(x => <option key={x}>{x}</option>)}</select></label><label className="full">Autres précisions <span className="optional">Facultatif</span><textarea rows={4} value={a.details} onChange={e => update('details', e.target.value)} maxLength={3000} placeholder="Une idée, une contrainte, un exemple de site que vous aimez…"/></label></div></>}
        {step === 4 && <><h2>Comment vous recontacter ?</h2><p className="muted">Nous utiliserons ces informations uniquement pour donner suite à votre demande.</p><div className="form-grid"><label>Nom et prénom<input value={a.name} onChange={e => update('name', e.target.value)} autoComplete="name" maxLength={100} placeholder="Votre nom" required/></label><label>Adresse e-mail<input type="email" value={a.email} onChange={e => update('email', e.target.value)} autoComplete="email" maxLength={254} placeholder="vous@exemple.fr" required/></label><label className="full">Téléphone <span className="optional">Facultatif</span><input type="tel" value={a.phone} onChange={e => update('phone', e.target.value)} autoComplete="tel" maxLength={40} placeholder="Pour faciliter un éventuel échange"/></label></div><p className="form-note">En envoyant ce formulaire, vous acceptez que ZABRIA utilise ces informations pour répondre à votre demande. Elles ne sont pas revendues.</p></>}
        {step === 5 && <><h2>Votre brief est prêt.</h2><p className="muted">Vérifiez les informations avant de transmettre votre demande.</p><div className="quote-review"><div><span>PROJET</span><strong>{a.type}</strong></div><div><span>ACTIVITÉ</span><strong>{a.sector}{a.company ? ` · ${a.company}` : ''}</strong></div><div><span>OBJECTIFS</span><strong>{a.goal.join(' · ')}</strong></div><div><span>FONCTIONNALITÉS</span><strong>{a.features.length ? a.features.join(' · ') : 'À définir ensemble'}</strong></div><div><span>BUDGET & DÉLAI</span><strong>{a.budget} · {a.timeline}</strong></div><div><span>CONTACT</span><strong>{a.name} · {a.email}{a.phone ? ` · ${a.phone}` : ''}</strong></div></div><p className="form-note">Vous pourrez préciser les détails techniques lors du premier échange. La demande ne vous engage à aucune commande.</p></>}
      </div>
      <div className="quote-controls">{step > 1 ? <button className="button button-ghost" type="button" onClick={back}><ArrowLeft size={16}/> Retour</button> : <span className="quote-secure">Vos réponses restent confidentielles.</span>}{step < 5 ? <button className="button button-light" type="button" disabled={!canContinue} onClick={next}>Continuer <ArrowRight size={16}/></button> : <button className="button button-light" type="button" disabled={sending} onClick={send}>{sending ? 'Envoi…' : 'Envoyer mon brief'} <ArrowRight size={16}/></button>}</div>
      {error && <p role="alert" className="form-status-error">{error}</p>}
    </section>}
  </main>;
}
