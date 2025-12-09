import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { WhyChooseUs } from './pages/WhyChooseUs';
import { FAQ } from './pages/FAQ';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { Roadmap } from './pages/Roadmap';
import { Hiring } from './pages/Hiring';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="why-us" element={<WhyChooseUs />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="legal" element={<Legal />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="hiring" element={<Hiring />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;