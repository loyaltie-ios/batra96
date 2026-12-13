import CasePreview from './components/CasePreview.jsx';
import {lazy,Suspense,useEffect} from 'react';
import {initializeInteractions} from './interactions.js';
import HeroSection from './sections/HeroSection.jsx';
import WorkSection from './sections/WorkSection.jsx';
import ResearchSection from './sections/ResearchSection.jsx';
import IdeaSection from './sections/IdeaSection.jsx';
import RendersSection from './sections/RendersSection.jsx';
import RoomsSection from './sections/RoomsSection.jsx';
import MapsSection from './sections/MapsSection.jsx';
import ProcessSection from './sections/ProcessSection.jsx';
import ScreencastsSection from './sections/ScreencastsSection.jsx';
import PricingSection from './sections/PricingSection.jsx';
import ContactSection from './sections/ContactSection.jsx';
import './sections/figma-cards.css';
const PublishedPatterns=lazy(()=>import('./studio/PublishedPatterns.jsx'));
export default function App({heroTarget,projectType}){const isKp=projectType==='kp';useEffect(()=>initializeInteractions(),[]);return <><CasePreview/><main><HeroSection heroTarget={heroTarget} isKp={isKp} /><WorkSection isKp={isKp} /><ResearchSection isKp={isKp} /><IdeaSection isKp={isKp} /><RendersSection isKp={isKp} /><RoomsSection /><MapsSection isKp={isKp} /><ProcessSection isKp={isKp} /><ScreencastsSection isKp={isKp} /><PricingSection /><ContactSection /></main><footer className="site-footer"><img src="/assets/figma/batra-logo.svg" alt="Batra" /></footer>{!new URLSearchParams(location.search).has('studio')&&<Suspense fallback={null}><PublishedPatterns/></Suspense>}</>;}
