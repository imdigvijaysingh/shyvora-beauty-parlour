import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/utils/ScrollToTop';
import FloatingActions from './components/layout/FloatingActions';
import Home from './pages/Home';
import About from './pages/About';
import DirectorMessage from './pages/DirectorMessage';
import HappyClients from './pages/HappyClients';
import Contact from './pages/Contact';
import Membership from './pages/Membership';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen relative">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/director" element={<DirectorMessage />} />
            <Route path="/clients" element={<HappyClients />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/membership" element={<Membership />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </Router>
  );
}

export default App;
