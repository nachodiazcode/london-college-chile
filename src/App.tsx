import { ThemeProvider, useTheme } from './hooks/useTheme'
import { CustomizerProvider, useCustomizer } from './hooks/useCustomizer'
import { EditorAuthProvider, useEditorAuth } from './editorAuth'
import EditorLogin from './components/EditorLogin'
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
import SocialRail from './components/SocialRail'
import SchoolBot from './components/SchoolBot'
import GridOverlay from './components/GridOverlay'
import GuidelinesPage from './components/GuidelinesPage'
import WordPressTutorialPage from './components/WordPressTutorialPage'
import WPCustomizerSidebar from './components/WPCustomizerSidebar'
import GaleriaSection from './components/GaleriaSection'
import DocumentacionPage from './components/DocumentacionPage'
import {
  PageBanner,
  HomeInstitutionalHub,
  CorporacionMisionVision,
  AdmisionEspecialidadesSAE,
  SellosPilaresPEI,
  ComunidadDocumentosEstamentos,
  ContactoSedesGrid,
  ProgramaIntegracionPIE,
} from './components/MultiPageSections'

function AppContent() {
  const { highContrast, bg, wireframe, currentRoute } = useTheme()
  const { isCustomizerOpen, data } = useCustomizer()
  const { isEditor } = useEditorAuth()

  if ((currentRoute === 'tutorial' || currentRoute === 'guidelines') && !isEditor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A192F] p-6">
        <EditorLogin panel />
      </div>
    )
  }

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
            breadcrumb="Corporación & Dirección"
            badge="Liderazgo e Identidad Institucional"
            title={`Corporación Educacional ${data.collegeName}`}
            subtitle="Más de tres décadas de vocación pública, humanista y laica formando personas íntegras con valores en la comuna de La Florida."
          />
          <PalabrasDirector />
          <StatsBar compact />
          <CorporacionMisionVision />
        </main>
      )}

      {/* 3. PÁGINA ADMISIÓN Y NIVELES (/admision) */}
      {currentRoute === 'admision' && (
        <main>
          <PageBanner
            breadcrumb={`Admisión ${data.admissionYear} & Niveles`}
            badge={`Proceso de Admisión ${data.admissionYear} Abierto · 100% Gratuito`}
            title="Oferta Formativa & Admisión Escolar"
            subtitle="Pre Básica (NT1 y NT2), Enseñanza Básica, Media Técnico-Profesional (3 modalidades) y jornada vespertina con 2 especialidades."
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
        </main>
      )}

      {/* PÁGINA PIE (/pie) */}
      {currentRoute === 'pie' && (
        <main>
          <PageBanner
            breadcrumb="Programa de Integración Escolar (PIE)"
            badge="Educación Inclusiva · Decreto 170"
            title="Programa de Integración Escolar"
            subtitle="Apoyos especializados para estudiantes con Necesidades Educativas Especiales, desde Pre Básica hasta IV° Medio, dentro y fuera del aula."
          />
          <ProgramaIntegracionPIE />
        </main>
      )}

      {/* 5. PÁGINA COMUNIDAD (/comunidad) */}
      {currentRoute === 'comunidad' && (
        <main>
          <PageBanner
            breadcrumb="Comunidad & Portales"
            badge="Plataformas & Normativa Escolar"
            title="Comunidad Colegio London & Accesos"
            subtitle="Portales de gestión académica para estudiantes, apoderados y docentes, junto con nuestros reglamentos oficiales."
          />
          <AccesosRapidos />
          <ComunidadDocumentosEstamentos />
        </main>
      )}

      {/* 6. PÁGINA GALERÍA DE IMÁGENES (/galeria) */}
      {currentRoute === 'galeria' && (
        <main>
          <PageBanner
            breadcrumb="Galería de Imágenes"
            badge={data.galeriaKicker}
            title={data.galeriaHeading}
            subtitle={data.galeriaSubheading}
          />
          <GaleriaSection />
        </main>
      )}

      {currentRoute === 'documentacion' && (
        <main>
          <PageBanner
            breadcrumb="Documentación del sitio"
            badge="Diseño, desarrollo y guía"
            title="Documentación del sitio"
            subtitle="Cómo está escrito, diseñado y desarrollado el sitio del Colegio London."
          />
          <DocumentacionPage />
        </main>
      )}

      {/* 7. PÁGINA CONTACTO (/contacto) */}
      {currentRoute === 'contacto' && (
        <main>
          <PageBanner
            breadcrumb="Contacto & Ubicación"
            badge="Atención a Familias y Postulantes"
            title="Canales de Contacto & Ubicación"
            subtitle="Escríbenos directamente a Secretaría Académica, contáctanos por WhatsApp o visítanos en San José de la Estrella #603, La Florida."
          />
          <ContactSection />
          <ContactoSedesGrid />
        </main>
      )}

      <Footer />
      <EditorLogin />
      <SocialRail />
      <SchoolBot />
      <ScrollToTop />
      <DefenseGuideModal />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CustomizerProvider>
        <EditorAuthProvider>
          <AppContent />
        </EditorAuthProvider>
      </CustomizerProvider>
    </ThemeProvider>
  )
}
