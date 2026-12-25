import { Fragment } from 'react';
import { Helmet } from 'react-helmet';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Data from './data/Data';
import Home from './pages/Home';
import Resume from './pages/Resume';
import './App.css';

const App = () => {
  const { name, company, jobTitle, careerSnapshot, social } = Data;
  const socialLinks = social.map((d) => `${d.name}: ${d.url}`).join(', ');
  const metaDescription = `${name} - ${jobTitle} at ${company}. ${careerSnapshot}. Connect: ${socialLinks}`;
  return (
    <Fragment>
      <Helmet>
        <title>{`${name} | ${jobTitle}`}</title>
        <meta name="description" content={metaDescription} />
      </Helmet>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </HashRouter>
    </Fragment>
  );
};

export default App;
