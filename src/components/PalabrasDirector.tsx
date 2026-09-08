import { useTheme } from '../hooks/useTheme'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionAnnotation from './SectionAnnotation'

export default function PalabrasDirector() {
  const { dark, bgCard, text1, text2, border, wireframe } = useTheme()
  const ref = useScrollReveal()

  return (
    <section id="director" className={`py-20 md:py-28 transition-colors duration-300 ${dark ? 'bg-[#0F2133]' : 'bg-white'}`}>
      <div ref={ref} className="max-w-7xl mx-auto px-6 reveal-group">
        <SectionAnnotation
          code="ARQ-04"
          title="Liderazgo & Humanización Institucional"
          rationale="Conecta a los sostenedores con la comunidad mediante un mensaje cercano, reforzando la misión formadora del colegio."
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-[#1B3A6B]/10 -z-10" />
            <img
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=700&q=80"
              alt="Director del Centro Educacional London College"
              className="w-full aspect-[4/5] object-cover rounded-2xl shadow-lg"
              loading="lazy"
            />
            <div className={`absolute -bottom-6 -right-6 p-5 rounded-xl shadow-lg max-w-[200px] ${bgCard} border ${border}`}>
              <div className={`font-serif text-4xl leading-none mb-1 ${wireframe ? 'text-slate-600' : 'text-[#C41E24]'}`}>"</div>
              <p className={`text-sm italic font-medium ${text2}`}>Formar personas íntegras con empatía y compromiso.</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className={`text-sm font-semibold tracking-widest uppercase mb-2 ${
              wireframe ? 'text-slate-600 font-mono' : 'text-[#C41E24]'
            }`}>
              Mensaje Institucional
            </p>
            <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${text1}`}>Palabras del Director</h2>
            <div className={`space-y-4 text-[15px] leading-relaxed ${text2}`}>
              <p>Estimados miembros de nuestra comunidad educativa:</p>
              <p>Es un honor para mí como sostenedor y Director de la Corporación Educacional London College darles la más cordial bienvenida.</p>
              <p>Nuestro enfoque se sustenta en cuatro sellos: <strong className={text1}>institución educativa acogedora y familiar, calidad académica, compromiso y comunidad participativa.</strong></p>
              <p>No buscamos solo resultados académicos, sino formar personas íntegras que actúen con empatía y compromiso frente a los desafíos de la sociedad actual.</p>
            </div>
            <a href="#sellos" className={`inline-block mt-8 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm ${
              wireframe ? 'bg-slate-800 hover:bg-slate-900 border border-slate-900' : 'bg-[#1B3A6B] hover:bg-[#14305a]'
            }`}>
              Leer Proyecto Educativo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
