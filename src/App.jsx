import Navbar from './components/navbar'; 
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Footer />
    </div>
  );
}
export default App;