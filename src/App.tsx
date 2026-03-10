import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './sections/Header';
import { FooterSection } from './sections/FooterSection';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Training } from './pages/Training';
import { Contact } from './pages/Contact';

function App() {
  return (
    <Router>
      <main className="relative w-full overflow-x-hidden bg-[#E8F5E9] min-h-screen flex flex-col">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/training" element={<Training />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <FooterSection />
      </main>
    </Router>
  );
}

export default App;
