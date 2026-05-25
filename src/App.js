
import './App.css';
// import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from './Component/Header';
import Hero from './Main_section/Hero';
import About from './Main_section/About';
import Employ from './Main_section/Employ';
import Featured from './Main_section/Featured';
import Work from './Main_section/Work';
import Developer from './Main_section/Developer';
import Career from './Main_section/Career';
import Team from './Main_section/Team';
import Comunity from './Main_section/Comunity';
import Joining from './Main_section/Joining';
import Footer from './Component/Footer';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Employ />
      <Featured />
      <Work />
      <Developer />
      <Career />
      <Team />
      <Comunity />
      <Joining />
      <Footer />
    </>
  );
}

export default App;
