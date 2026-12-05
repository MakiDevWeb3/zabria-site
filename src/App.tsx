import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import Home from './pages/Home'; import Services from './pages/Services'; import About from './pages/About'; import Work from './pages/Work'; import Contact from './pages/Contact'; import Quote from './pages/Quote';
function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
export default function App(){return <><ScrollTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/a-propos" element={<About/>}/><Route path="/realisations" element={<Work/>}/><Route path="/contact" element={<Contact/>}/><Route path="/devis" element={<Quote/>}/><Route path="*" element={<main className="container not-found"><span className="eyebrow">404 / PAGE INTROUVABLE</span><h1>Cette page<br/>n’existe pas.</h1><a href="/" className="button button-light">Retour à l’accueil</a></main>}/></Routes><Footer/></>}
