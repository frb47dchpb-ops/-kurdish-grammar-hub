import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Coverage from './components/Coverage';
import Modules from './components/Modules';
import GrammarExplorer from './components/GrammarExplorer';
import StudyGuide from './components/StudyGuide';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

type Preview = 'mixed' | 'rtl' | 'ltr';
export default function App() {
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState<Preview>('mixed');
  const goToExplorer = () => document.getElementById('explorer')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <div className="app-shell"><Navbar preview={preview} onPreview={setPreview}/><main><Hero query={query} onQuery={setQuery} onExplore={goToExplorer}/><Coverage/><Modules/><GrammarExplorer query={query} preview={preview}/><StudyGuide/><Newsletter/></main><Footer/></div>;
}
