import { ThemeProvider, useTheme } from './hooks/useTheme'
import { CustomizerProvider, useCustomizer } from './hooks/useCustomizer'
import WireframePresenterBar from './components/WireframePresenterBar'
import DefenseGuideModal from './components/DefenseGuideModal'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import HeroCarousel from './components/HeroCarousel'
import StatsBar from './components/StatsBar'
import NivelesEducativos from './components/NivelesEducativos'
import PalabrasDirector from './components/PalabrasDirector'
import SellosEducativos from './components/SellosEducativos'
import AccesosRapidos from './components/AccesosRapidos'
import CTASection from './components/CTASection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import GridOverlay from './components/GridOverlay'
import GuidelinesPage from './components/GuidelinesPage'
import WordPressTutorialPage from './components/WordPressTutorialPage'
import WPCustomizerSidebar from './components/WPCustomizerSidebar'

function AppContent() {
  const { highContrast, bg, wireframe, currentRoute } = useTheme()
  const { isCustomizerOpen } = useCustomizer()

  if (currentRoute === 'tutorial') {
    return <WordPressTutorialPage />
  }

  if (currentRoute === 'guidelines') {
    return <GuidelinesPage />
  }

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${bg} ${
        isCustomizerOpen ? 'lg:pl-[360px]' : ''
      } ${wireframe ? 'wireframe-mode' : highContrast ? 'grayscale contrast-125' : ''}`}
    >
      <WPCustomizerSidebar />
      <GridOverlay />
      <WireframePresenterBar />
      <TopBar />
      <Navbar />
      <HeroCarousel />
      <StatsBar />
      <NivelesEducativos />
      <PalabrasDirector />
      <SellosEducativos />
      <AccesosRapidos />
      <CTASection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
      <DefenseGuideModal />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CustomizerProvider>
        <AppContent />
      </CustomizerProvider>
    </ThemeProvider>
  )
}
