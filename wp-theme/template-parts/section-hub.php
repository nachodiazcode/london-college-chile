<?php
/**
 * Recorrido Institucional Multipágina (Tarjetas hacia cada página del sitio)
 */
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$hub_pages = array(
    array(
        'slug'   => 'corporacion',
        'title'  => 'Corporación & Dirección',
        'tag'    => 'Nuestra Identidad',
        'desc'   => 'Conoce las palabras de Dirección, nuestra historia desde 1990, misión, visión y nuestra sede en La Florida.',
        'accent' => 'from-[#1B3A6B] to-[#0D2240]',
    ),
    array(
        'slug'   => 'admision',
        'title'  => 'Admisión ' . $admission_year . ' & Niveles',
        'tag'    => '100% Gratuito · SAE',
        'desc'   => 'Pre Básica (NT1 y NT2), Enseñanza Básica, Media Técnico-Profesional (3 modalidades) y Educación de Adultos vespertina.',
        'accent' => 'from-[#C41E24] to-[#961217]',
    ),
    array(
        'slug'   => 'sellos',
        'title'  => 'Sellos Educativos (PEI)',
        'tag'    => 'Pilares Formativos',
        'desc'   => 'Descubre los 4 sellos institucionales, el Programa de Integración Escolar (PIE) y formación ciudadana.',
        'accent' => 'from-[#D4A843] to-[#b5892b]',
    ),
    array(
        'slug'   => 'pie',
        'title'  => 'Programa de Integración (PIE)',
        'tag'    => 'Educación Inclusiva',
        'desc'   => 'Apoyo a estudiantes con Necesidades Educativas Especiales desde Pre Básica hasta IV° Medio, con equipo multidisciplinario.',
        'accent' => 'from-[#0F6E56] to-[#1B3A6B]',
    ),
    array(
        'slug'   => 'galeria',
        'title'  => 'Galería de Imágenes',
        'tag'    => 'Thumbnails & Comentarios',
        'desc'   => 'Álbum fotográfico con thumbnails de bordes redondeados, visor en alta resolución y descripciones comentables.',
        'accent' => 'from-[#C41E24] to-[#D4A843]',
    ),
    array(
        'slug'   => 'comunidad',
        'title'  => 'Comunidad & Portales',
        'tag'    => 'Accesos Directos',
        'desc'   => 'Portales de UTP, Estudiantes, Convivencia Escolar, Apoderados y descarga de reglamentos oficiales.',
        'accent' => 'from-[#1B3A6B] to-[#2a5490]',
    ),
    array(
        'slug'   => 'contacto',
        'title'  => 'Contacto & Ubicación',
        'tag'    => 'Atención Apoderados',
        'desc'   => 'Formulario directo a Secretaría Académica, teléfonos, WhatsApp institucional, horarios y mapa de ubicación.',
        'accent' => 'from-[#C41E24] to-[#1B3A6B]',
    ),
);
?>
<section class="py-20 transition-colors duration-300 bg-white dark:bg-[#0F2133]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-14">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2.5 text-[#C41E24]">
                Recorrido Institucional Multipágina
            </p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">
                Explora Cada Área de Nuestro Colegio
            </h2>
            <p class="mt-3 text-sm sm:text-base max-w-2xl mx-auto font-light text-slate-600 dark:text-gray-300">
                Navega por nuestras páginas dedicadas para conocer en detalle el proyecto educativo, proceso de admisión, galería fotográfica, portales de la comunidad y canales de atención.
            </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <?php foreach ( $hub_pages as $p ) : ?>
                <a
                    href="<?php echo esc_url( lc_page_url( $p['slug'] ) ); ?>"
                    class="group text-left rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]"
                >
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-5">
                            <div class="w-11 h-11 rounded-2xl bg-gradient-to-br <?php echo esc_attr( $p['accent'] ); ?> text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                                <span class="font-serif-prestige font-bold text-sm">LC</span>
                            </div>
                            <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                                <?php echo esc_html( $p['tag'] ); ?>
                            </span>
                        </div>
                        <h3 class="font-serif-prestige text-lg font-bold mb-2 group-hover:text-[#C41E24] transition-colors text-[#0D2240] dark:text-white">
                            <?php echo esc_html( $p['title'] ); ?>
                        </h3>
                        <p class="text-xs leading-relaxed text-slate-600 dark:text-gray-300">
                            <?php echo esc_html( $p['desc'] ); ?>
                        </p>
                    </div>

                    <div class="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs font-bold text-[#C41E24]">
                        <span>Ir a la página</span>
                        <span class="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>
