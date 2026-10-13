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
import GaleriaSection from './components/GaleriaSection'
import {
  PageBanner,
  HomeInstitutionalHub,
  CorporacionMisionVision,
  AdmisionEspecialidadesSAE,
  SellosPilaresPEI,
  ComunidadDocumentosEstamentos,
  ContactoSedesGrid,
} from './components/MultiPageSections'

function AppContent() {
  const { highContrast, bg, wireframe, currentRoute } = useTheme()
  const { isCustomizerOpen, data } = useCustomizer()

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

      {/* 1. PÁGINA DE INICIO (/) */}
      {(currentRoute === 'home' || currentRoute === 'wireframe') && (
        <main>
          <HeroCarousel />
          <StatsBar />
          <HomeInstitutionalHub />
          <NivelesEducativos />
          <CTASection />
        </main>
      )}

      {/* 2. PÁGINA CORPORACIÓN (/corporacion) */}
      {currentRoute === 'corporacion' && (
        <main>
          <PageBanner
            breadcrumb="Corporación & Rectoría"
            badge="Liderazgo e Identidad Institucional"
            title={`Corporación Educacional ${data.collegeName}`}
            subtitle="Más de tres décadas de vocación pública, humanista y laica formando personas íntegras con valores en la comuna de La Florida."
          />
          <PalabrasDirector />
          <StatsBar />
          <CorporacionMisionVision />
          <CTASection />
        </main>
      )}

      {/* 3. PÁGINA ADMISIÓN Y NIVELES (/admision) */}
      {currentRoute === 'admision' && (
        <main>
          <PageBanner
            breadcrumb={`Admisión ${data.admissionYear} & Niveles`}
            badge={`Proceso de Admisión ${data.admissionYear} Abierto · 100% Gratuito`}
            title="Oferta Formativa & Admisión Escolar"
            subtitle="Enseñanza Básica, Enseñanza Media Técnico-Profesional (Gastronomía, RRHH y Contabilidad) y Formación de Adultos adscrita a gratuidad MINEDUC."
          />
          <NivelesEducativos />
          <AdmisionEspecialidadesSAE />
          <CTASection />
        </main>
      )}

      {/* 4. PÁGINA SELLOS EDUCATIVOS (/sellos) */}
      {currentRoute === 'sellos' && (
        <main>
          <PageBanner
            breadcrumb="Sellos Educativos (PEI)"
            badge="Proyecto Educativo Institucional"
            title="Nuestros Sellos & Pilares Formativos"
            subtitle="Comunidad acogedora, excelencia académica, compromiso con cada trayectoria escolar y participación activa."
          />
          <SellosEducativos />
          <SellosPilaresPEI />
          <CTASection />
        </main>
      )}

      {/* 5. PÁGINA COMUNIDAD (/comunidad) */}
      {currentRoute === 'comunidad' && (
        <main>
          <PageBanner
            breadcrumb="Comunidad & Portales"
            badge="Plataformas & Normativa Escolar"
            title="Comunidad London College & Accesos"
            subtitle="Portales de gestión académica para estudiantes, apoderados y docentes, junto con nuestros reglamentos oficiales."
          />
          <AccesosRapidos />
          <ComunidadDocumentosEstamentos />
          <CTASection />
        </main>
      )}

      {/* 6. PÁGINA GALERÍA DE IMÁGENES (/galeria) */}
      {currentRoute === 'galeria' && (
        <main>
          <PageBanner
            breadcrumb="Galería de Imágenes"
            badge="Memoria Visual & Vida Escolar"
            title="Galería Institucional de Imágenes"
            subtitle="Explora nuestras aulas, talleres técnico-profesionales y actividades comunitarias con miniaturas de bordes redondeados, descripciones editables y comentarios."
          />
          <GaleriaSection />
          <CTASection />
        </main>
      )}

      {/* 7. PÁGINA CONTACTO (/contacto) */}
      {currentRoute === 'contacto' && (
        <main>
          <PageBanner
            breadcrumb="Contacto & Sedes"
            badge="Atención a Familias y Postulantes"
            title="Canales de Contacto & Ubicación"
            subtitle="Escríbenos directamente a Secretaría Académica, contáctanos por WhatsApp o visítanos en nuestras dos sedes en La Florida."
          />
          <ContactSection />
          <ContactoSedesGrid />
        </main>
      )}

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
