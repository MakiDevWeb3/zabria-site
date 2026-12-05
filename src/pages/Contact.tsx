import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Contact(){
 const [sending,setSending]=useState(false); const [status,setStatus]=useState(''); const [error,setError]=useState('');
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setSending(true);setStatus('');setError('');const form=e.currentTarget;const data=Object.fromEntries(new FormData(form).entries());
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,subject:'Nouveau message depuis le site ZABRIA',kind:'contact'})});const j=await r.json();if(!r.ok)throw new Error(j.error||'Impossible d’envoyer votre message.');setStatus('Votre message a bien été envoyé. Nous reviendrons vers vous dès que possible.');form.reset();}
  catch(err){setError(err instanceof Error?err.message:'Une erreur est survenue. Réessayez dans quelques instants.');}finally{setSending(false)}
 }
 return <main className="page container"><div className="page-hero"><span className="eyebrow">CONTACT / PREMIER ÉCHANGE</span><h1>Parlons de<br/><span className="outline-text">votre projet.</span></h1><p>Une question, une idée ou un besoin précis ? Donnez-nous quelques éléments pour commencer.</p></div><div className="contact-layout"><div className="contact-aside"><span className="eyebrow">COMMENT ÇA SE PASSE ?</span><h3>Un premier échange, sans pression.</h3><p className="muted">Présentez votre besoin. Nous clarifierons le périmètre et les prochaines étapes ensemble.</p><div className="contact-line"><span>01</span> Vous décrivez votre besoin</div><div className="contact-line"><span>02</span> Nous étudions votre demande</div><div className="contact-line"><span>03</span> Nous revenons vers vous par e-mail</div></div><form className="form-card" onSubmit={submit}>
 <label>Votre nom<input required minLength={2} maxLength={100} name="name" autoComplete="name" placeholder="Prénom et nom"/></label>
 <label>Votre adresse e-mail<input required type="email" maxLength={254} name="email" autoComplete="email" placeholder="vous@entreprise.fr"/></label>
 <label>Entreprise <span className="optional">(facultatif)</span><input name="company" maxLength={120} autoComplete="organization" placeholder="Nom de votre entreprise"/></label>
 <label>Votre message<textarea required minLength={10} maxLength={5000} name="message" rows={5} placeholder="Parlez-nous de votre projet…"/></label>
 <label className="hp-field" aria-hidden="true">Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off"/></label>
 <p className="form-note">Les informations saisies servent uniquement à répondre à votre demande. Ne transmettez pas de données sensibles.</p>
 <button className="button button-light" type="submit" disabled={sending}>{sending?'Envoi en cours…':'Envoyer le message'} <ArrowUpRight size={16}/></button>
 {status&&<p role="status" className="form-status-success"><CheckCircle2 size={17}/> {status}</p>}{error&&<p role="alert" className="form-status-error">{error}</p>}
 </form></div></main>
}
