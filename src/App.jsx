import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex flex-col relative w-full bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-40" />
        <div className="absolute -top-36 -left-32 w-96 h-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-36 left-1/3 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <main className="flex-grow z-10 w-full relative">
        <Routes>
          <Route path="*" element={<Home darkMode={darkMode} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
