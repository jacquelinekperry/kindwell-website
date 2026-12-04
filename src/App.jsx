import { Routes, Route } from 'react-router-dom';
import { PATHS } from './site.js';

import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import HowWeWork from './pages/HowWeWork.jsx';
import About from './pages/About.jsx';
import FreeAudit from './pages/FreeAudit.jsx';
import { IndustriesHub, IndustryPage } from './pages/Industries.jsx';
import { INDUSTRIES, industryPath } from './industries.js';

export default function App() {
  return (
    <Routes>
      <Route path={PATHS.Home} element={<Home />} />
      <Route path={PATHS.Services} element={<Services />} />
      <Route path={PATHS.Industries} element={<IndustriesHub />} />
      {INDUSTRIES.map((i) => (
        <Route key={i.slug} path={industryPath(i.slug)} element={<IndustryPage slug={i.slug} />} />
      ))}
      <Route path={PATHS['How We Work']} element={<HowWeWork />} />
      <Route path={PATHS.About} element={<About />} />
      <Route path={PATHS['Free Audit']} element={<FreeAudit />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
