import Header from './components/Header';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import Methodology from './components/Methodology';
import Expertise from './components/Expertise';
import FireSafetyPartner from './components/FireSafetyPartner';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="bg-background min-h-screen flex flex-col font-sans">
        <CustomCursor />
        <Header />
        <main className="flex-1">
          <Hero />
          <SelectedWork />
          <Methodology />
          <Expertise />
          <FireSafetyPartner />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </LanguageProvider>
  );
}

export default App;
