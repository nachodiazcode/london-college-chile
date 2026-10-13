<?php
/**
 * Plantilla de Página de Inicio (Front Page) — 100% Personalizable desde Apariencia > Personalizar
 */
get_header();

$phone          = lc_option( 'lc_phone', '+56 2 2282 3235' );
$phone_link     = lc_option( 'lc_phone_link', '+56222823235' );
$whatsapp       = lc_option( 'lc_whatsapp', '56222823235' );
$email          = lc_option( 'lc_email', 'contacto@londoncollege.cl' );
$addr_main      = lc_option( 'lc_address_main', 'Gral. Arriagada #752, La Florida' );
$schedule       = lc_option( 'lc_schedule', 'Lunes a Viernes: 08:00 a 17:30 hrs' );
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$map_url        = lc_option( 'lc_map_url', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.7!2d-70.58!3d-33.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLTMzLjUyLC03MC41OA!5e0!3m2!1ses!2scl!4v1' );
$logo_url       = get_template_directory_uri() . '/assets/images/logo-shield-prestige.svg';

// 1. Hero Slides (Personalizables)
$slides = array(
    array(
        'img'      => lc_option( 'lc_slide_1_img', 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80' ),
        'title'    => lc_option( 'lc_slide_1_title', 'Formando Personas con Valores' ),
        'subtitle' => lc_option( 'lc_slide_1_subtitle', 'Más de 30 años educando en La Florida con compromiso y excelencia.' ),
    ),
    array(
        'img'      => lc_option( 'lc_slide_2_img', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80' ),
        'title'    => lc_option( 'lc_slide_2_title', 'Educación Humanista Laica' ),
        'subtitle' => lc_option( 'lc_slide_2_subtitle', 'Contribuimos a la formación integral de estudiantes que optan libremente por la superación.' ),
    ),
    array(
        'img'      => lc_option( 'lc_slide_3_img', 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=80' ),
        'title'    => lc_option( 'lc_slide_3_title', 'Admisión ' . $admission_year . ' Abierta' ),
        'subtitle' => lc_option( 'lc_slide_3_subtitle', 'Institución 100% gratuita. Básica, Media y Educación de Adultos.' ),
    ),
);

// 2. Estadísticas / Métricas (Personalizables)
$stats = array(
    array(
        'n'     => lc_option( 'lc_stat_1_num', '550+' ),
        'label' => lc_option( 'lc_stat_1_label', 'Alumnos' ),
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    ),
    array(
        'n'     => lc_option( 'lc_stat_2_num', '3' ),
        'label' => lc_option( 'lc_stat_2_label', 'Especialidades TP' ),
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>',
    ),
    array(
        'n'     => lc_option( 'lc_stat_3_num', '75+' ),
        'label' => lc_option( 'lc_stat_3_label', 'Profesionales' ),
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    ),
    array(
        'n'     => lc_option( 'lc_stat_4_num', '2' ),
        'label' => lc_option( 'lc_stat_4_label', 'Sedes en La Florida' ),
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
    ),
);

// 3. Niveles Educativos (Personalizables)
$niveles = array(
    array(
        'title'    => lc_option( 'lc_nivel_1_title', 'Enseñanza Básica' ),
        'tag'      => lc_option( 'lc_nivel_1_tag', '1° a 8° Básico · 100% Gratuito' ),
        'desc'     => lc_option( 'lc_nivel_1_desc', 'Formación inicial con metodologías participativas, en un ambiente seguro y acogedor para nuestros estudiantes.' ),
        'color'    => lc_option( 'lc_nivel_1_color', '#1B3A6B' ),
        'img'      => lc_option( 'lc_nivel_1_img', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_1_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_option( 'lc_nivel_1_btn_url', '#contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_1_feat1', 'Formación valórica y académica integral' ),
            lc_option( 'lc_nivel_1_feat2', 'Programa de Integración Escolar (PIE)' ),
            lc_option( 'lc_nivel_1_feat3', 'Talleres artísticos, deportivos y robótica' ),
        ) ),
    ),
    array(
        'title'    => lc_option( 'lc_nivel_2_title', 'Enseñanza Media' ),
        'tag'      => lc_option( 'lc_nivel_2_tag', 'Técnico-Profesional · 3 Menciones' ),
        'desc'     => lc_option( 'lc_nivel_2_desc', 'Desarrollo humanístico-científico y técnico profesional: Gastronomía, RRHH y Contabilidad.' ),
        'color'    => lc_option( 'lc_nivel_2_color', '#C41E24' ),
        'img'      => lc_option( 'lc_nivel_2_img', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_2_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_option( 'lc_nivel_2_btn_url', '#contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_2_feat1', 'Gastronomía, RRHH y Contabilidad' ),
            lc_option( 'lc_nivel_2_feat2', 'Convenios de práctica y titulación técnica' ),
            lc_option( 'lc_nivel_2_feat3', 'Preparación PAES y vocacional continua' ),
        ) ),
    ),
    array(
        'title'    => lc_option( 'lc_nivel_3_title', 'Formación de Adultos' ),
        'tag'      => lc_option( 'lc_nivel_3_tag', 'Jornada Vespertina Flexible' ),
        'desc'     => lc_option( 'lc_nivel_3_desc', 'Oportunidades reales de superación y nivelación de estudios en horario vespertino.' ),
        'color'    => lc_option( 'lc_nivel_3_color', '#D4A843' ),
        'img'      => lc_option( 'lc_nivel_3_img', 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_3_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_option( 'lc_nivel_3_btn_url', '#contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_3_feat1', 'Nivelación y culminación de estudios' ),
            lc_option( 'lc_nivel_3_feat2', 'Horarios diseñados para trabajadores' ),
            lc_option( 'lc_nivel_3_feat3', 'Acompañamiento docente cercano y humano' ),
        ) ),
    ),
);

// 4. Sellos Educativos (Personalizables)
$sellos = array(
    array(
        'title' => lc_option( 'lc_sello_1_title', 'Acogedora y Familiar' ),
        'text'  => lc_option( 'lc_sello_1_text', 'Comunidad que fomenta el sentimiento de pertenencia, donde todos son bienvenidos.' ),
        'icon'  => '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    ),
    array(
        'title' => lc_option( 'lc_sello_2_title', 'Calidad Académica' ),
        'text'  => lc_option( 'lc_sello_2_text', 'Sólida formación con desarrollo de habilidades sociales, afectivas e intelectuales.' ),
        'icon'  => '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    ),
    array(
        'title' => lc_option( 'lc_sello_3_title', 'Compromiso' ),
        'text'  => lc_option( 'lc_sello_3_text', 'Seguimiento y apoyo continuo en toda la trayectoria escolar de cada estudiante.' ),
        'icon'  => '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    ),
    array(
        'title' => lc_option( 'lc_sello_4_title', 'Comunidad Participativa' ),
        'text'  => lc_option( 'lc_sello_4_text', 'Protagonismo a través de cultura, arte, deporte, talentos y concursos.' ),
        'icon'  => '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    ),
);

// 5. Accesos Frecuentes (Personalizables)
$quick_access = array(
    array(
        'label'    => lc_option( 'lc_acceso_1_label', 'UTP' ),
        'subtitle' => lc_option( 'lc_acceso_1_sub', 'Planificación & Currículum' ),
        'url'      => lc_option( 'lc_acceso_1_url', '#contacto' ),
        'color'    => 'from-[#1B3A6B] to-[#2a5490]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    ),
    array(
        'label'    => lc_option( 'lc_acceso_2_label', 'Estudiantes' ),
        'subtitle' => lc_option( 'lc_acceso_2_sub', 'Aula Virtual & Calificaciones' ),
        'url'      => lc_option( 'lc_acceso_2_url', '#contacto' ),
        'color'    => 'from-[#C41E24] to-[#e03038]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    ),
    array(
        'label'    => lc_option( 'lc_acceso_3_label', 'Convivencia' ),
        'subtitle' => lc_option( 'lc_acceso_3_sub', 'Orientación & Mediación Escolar' ),
        'url'      => lc_option( 'lc_acceso_3_url', '#contacto' ),
        'color'    => 'from-[#1B3A6B] to-[#2a5490]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    ),
    array(
        'label'    => lc_option( 'lc_acceso_4_label', 'Apoderados' ),
        'subtitle' => lc_option( 'lc_acceso_4_sub', 'Circulares & Reuniones' ),
        'url'      => lc_option( 'lc_acceso_4_url', '#contacto' ),
        'color'    => 'from-[#C41E24] to-[#e03038]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    ),
);
?>

<main>
    <!-- ============================================================== -->
    <!-- 1. HERO CAROUSEL                                               -->
    <!-- ============================================================== -->
    <section id="inicio" class="relative">
        <div class="relative min-h-[580px] sm:min-h-[560px] md:h-[620px] lg:h-[640px] overflow-hidden">
            <?php foreach ( $slides as $i => $s ) : ?>
                <div
                    data-hero-slide="<?php echo esc_attr( $i ); ?>"
                    data-title="<?php echo esc_attr( $s['title'] ); ?>"
                    data-subtitle="<?php echo esc_attr( $s['subtitle'] ); ?>"
                    class="absolute inset-0 transition-opacity duration-700 <?php echo 0 === $i ? 'opacity-100' : 'opacity-0 pointer-events-none'; ?>"
                >
                    <img
                        src="<?php echo esc_url( $s['img'] ); ?>"
                        alt="<?php echo esc_attr( $s['title'] ); ?>"
                        class="absolute inset-0 w-full h-full object-cover"
                        style="<?php echo 0 === $i ? 'animation: kenburns 8s ease-out forwards;' : 'animation: none;'; ?>"
                    />
                    <div class="hero-overlay absolute inset-0 bg-gradient-to-r from-[#0D2240]/90 via-[#0D2240]/60 to-[#0D2240]/20 sm:to-transparent"></div>
                </div>
            <?php endforeach; ?>

            <!-- Content overlay -->
            <div class="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-6 flex items-center pt-8 pb-16 sm:py-0">
                <div class="max-w-2xl">
                    <!-- Accreditation Badge -->
                    <div class="hero-badge inline-flex items-center gap-2 bg-[#0D2240]/85 backdrop-blur-md border border-amber-400/30 rounded-full pl-2 pr-3.5 sm:pr-4 py-1.5 mb-5 sm:mb-6 shadow-lg shadow-black/20 hover:border-amber-400/50 transition-all max-w-full">
                        <img src="<?php echo esc_url( $logo_url ); ?>" alt="" class="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0 drop-shadow-sm" />
                        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                        <span class="text-[11px] sm:text-xs font-semibold text-white tracking-wide truncate">
                            <?php echo esc_html( lc_option( 'lc_hero_badge_1', '100% Gratuito' ) ); ?>
                            <span class="text-amber-300 font-normal"><?php echo esc_html( lc_option( 'lc_hero_badge_2', '· Reconocido MINEDUC' ) ); ?></span>
                        </span>
                    </div>

                    <!-- Title -->
                    <h1 id="hero-title" class="hero-title font-serif-prestige text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] sm:leading-[1.1] mb-4 sm:mb-5 drop-shadow-md">
                        <?php echo esc_html( $slides[0]['title'] ); ?>
                    </h1>

                    <!-- Subtitle -->
                    <p id="hero-subtitle" class="hero-subtitle text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed mb-6 sm:mb-8 max-w-xl font-light">
                        <?php echo esc_html( $slides[0]['subtitle'] ); ?>
                    </p>

                    <!-- Action buttons -->
                    <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                        <a
                            href="<?php echo esc_url( lc_option( 'lc_hero_btn1_url', '#contacto' ) ); ?>"
                            class="hero-cta group bg-gradient-to-r from-[#C41E24] via-[#b8181e] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white px-6 sm:px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-red-900/40 hover:shadow-xl hover:scale-[1.02] text-center"
                        >
                            <span><?php echo esc_html( lc_option( 'lc_hero_btn1_text', 'Postula a Admisión ' . $admission_year ) ); ?></span>
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </a>
                        <a
                            href="<?php echo esc_url( lc_option( 'lc_hero_btn2_url', '#niveles' ) ); ?>"
                            class="hero-cta-sec bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 hover:border-white/40 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:scale-[1.02] text-center justify-center"
                        >
                            <?php echo esc_html( lc_option( 'lc_hero_btn2_text', 'Explorar Niveles' ) ); ?>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Navigation arrows -->
            <button type="button" id="hero-prev" aria-label="Slide anterior" class="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md items-center justify-center text-white transition-all hover:scale-105 cursor-pointer">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button type="button" id="hero-next" aria-label="Siguiente slide" class="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md items-center justify-center text-white transition-all hover:scale-105 cursor-pointer">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>

            <!-- Dots -->
            <div class="absolute bottom-10 sm:bottom-8 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                <?php foreach ( $slides as $i => $s ) : ?>
                    <button
                        type="button"
                        data-hero-dot="<?php echo esc_attr( $i ); ?>"
                        aria-label="Slide <?php echo esc_attr( $i + 1 ); ?>"
                        class="h-2 rounded-full transition-all duration-500 cursor-pointer <?php echo 0 === $i ? 'w-7 sm:w-8 bg-gradient-to-r from-amber-400 to-[#C41E24]' : 'w-2 bg-white/40 hover:bg-white/70'; ?>"
                    ></button>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 2. STATS BAR                                                   -->
    <!-- ============================================================== -->
    <section class="relative z-20 -mt-8 sm:-mt-12 px-4 sm:px-6 stats-bar">
        <div class="max-w-6xl mx-auto">
            <div class="bg-gradient-to-b from-[#0A192F] via-[#0E2342] to-[#0A192F] border border-amber-400/25 rounded-2xl sm:rounded-3xl shadow-2xl shadow-slate-950/40 p-4 sm:p-6 lg:p-7 backdrop-blur-xl">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 stats-grid">
                    <?php foreach ( $stats as $s ) : ?>
                        <div class="bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/30 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col items-center text-center transition-all duration-300 group shadow-inner">
                            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-2.5 sm:mb-3 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all">
                                <?php echo $s['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            </div>
                            <div class="font-serif-prestige text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight stat-number">
                                <span class="text-amber-400"><?php echo esc_html( $s['n'] ); ?></span>
                            </div>
                            <div class="text-[11px] sm:text-xs md:text-sm text-slate-300 mt-1 sm:mt-1.5 font-medium tracking-wide stat-label leading-tight">
                                <?php echo esc_html( $s['label'] ); ?>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 3. NIVELES EDUCATIVOS                                          -->
    <!-- ============================================================== -->
    <section id="niveles" class="py-20 md:py-28 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
        <div class="max-w-7xl mx-auto px-6 reveal-group">
            <div class="text-center mb-16">
                <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-3 text-[#C41E24]">
                    <?php echo esc_html( lc_option( 'lc_niveles_kicker', 'Excelencia & Vocación' ) ); ?>
                </p>
                <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2240] dark:text-white">
                    <?php echo esc_html( lc_option( 'lc_niveles_heading', 'Nuestra Oferta Formativa' ) ); ?>
                </h2>
                <div class="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="grid md:grid-cols-3 gap-6 lg:gap-8">
                <?php foreach ( $niveles as $n ) : ?>
                    <div class="group rounded-3xl overflow-hidden border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 flex flex-col justify-between border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                        <div>
                            <div class="relative h-56 overflow-hidden">
                                <img
                                    src="<?php echo esc_url( $n['img'] ); ?>"
                                    alt="<?php echo esc_attr( $n['title'] ); ?>"
                                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    loading="lazy"
                                />
                                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                                <div class="absolute top-4 left-4">
                                    <span class="bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                                        <?php echo esc_html( $n['tag'] ); ?>
                                    </span>
                                </div>

                                <div class="absolute bottom-4 left-5 flex items-center gap-3">
                                    <div
                                        class="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                                        style="background-color: <?php echo esc_attr( $n['color'] ); ?>;"
                                    >
                                        <?php echo $n['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                    </div>
                                    <h3 class="text-xl font-bold text-white drop-shadow-md"><?php echo esc_html( $n['title'] ); ?></h3>
                                </div>
                            </div>

                            <div class="p-6">
                                <p class="text-sm leading-relaxed mb-5 text-slate-600 dark:text-gray-300"><?php echo esc_html( $n['desc'] ); ?></p>

                                <ul class="space-y-2.5 mb-6 border-t pt-4 border-slate-100 dark:border-white/5">
                                    <?php foreach ( $n['features'] as $feat ) : ?>
                                        <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                            <svg class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                                            <span><?php echo esc_html( $feat ); ?></span>
                                        </li>
                                    <?php endforeach; ?>
                                </ul>
                            </div>
                        </div>

                        <div class="p-6 pt-0">
                            <a
                                href="<?php echo esc_url( $n['btn_url'] ); ?>"
                                class="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all gap-2 group-hover:gap-3 bg-slate-100 hover:bg-[#C41E24] text-slate-800 hover:text-white dark:bg-white/5 dark:text-white dark:hover:bg-[#C41E24]"
                            >
                                <span><?php echo esc_html( $n['btn_text'] ); ?></span>
                                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                            </a>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 4. PALABRAS DE RECTORÍA                                        -->
    <!-- ============================================================== -->
    <section id="director" class="py-20 md:py-28 transition-colors duration-300 bg-white dark:bg-[#0F2133]">
        <div class="max-w-7xl mx-auto px-6 reveal-group">
            <div class="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                <!-- Image with prestige frame -->
                <div class="relative">
                    <div class="absolute -top-2.5 -left-2.5 sm:-top-3 sm:-left-3 w-full h-full rounded-3xl border-2 border-amber-400/40 -z-10"></div>
                    <div class="absolute -bottom-2.5 -right-2.5 sm:-bottom-3 sm:-right-3 w-full h-full rounded-3xl bg-[#0D2240]/15 dark:bg-amber-400/5 -z-10"></div>

                    <div class="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 group">
                        <img
                            src="<?php echo esc_url( lc_option( 'lc_dir_img', 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=700&q=80' ) ); ?>"
                            alt="Dirección del Centro Educacional London College"
                            class="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                            loading="lazy"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                    </div>

                    <!-- Quotation floating card -->
                    <div class="absolute -bottom-4 right-2 sm:-right-6 sm:-bottom-6 p-4 sm:p-6 rounded-2xl shadow-xl max-w-[210px] sm:max-w-[240px] bg-white dark:bg-[#132238] border border-amber-400/30 backdrop-blur-md">
                        <div class="font-serif-prestige text-2xl sm:text-3xl font-extrabold text-amber-500 leading-none mb-1.5 sm:mb-2">“</div>
                        <p class="text-xs sm:text-sm italic font-medium leading-snug text-slate-600 dark:text-gray-300">
                            <?php echo esc_html( lc_option( 'lc_dir_quote', 'Formar personas íntegras con empatía, disciplina y superación continua.' ) ); ?>
                        </p>
                    </div>
                </div>

                <!-- Text Content -->
                <div>
                    <div class="inline-flex items-center gap-2 mb-3">
                        <span class="w-6 h-0.5 bg-[#C41E24]"></span>
                        <p class="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#C41E24]">
                            <?php echo esc_html( lc_option( 'lc_dir_kicker', 'Liderazgo Educacional' ) ); ?>
                        </p>
                    </div>

                    <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-[#0D2240] dark:text-white">
                        <?php echo esc_html( lc_option( 'lc_dir_heading', 'Palabras de Rectoría' ) ); ?>
                    </h2>

                    <div class="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-gray-300">
                        <p class="font-medium text-slate-800 dark:text-slate-200">
                            <?php echo esc_html( lc_option( 'lc_dir_p1', 'Estimados padres, apoderados y estudiantes de nuestra querida comunidad:' ) ); ?>
                        </p>
                        <p>
                            <?php echo esc_html( lc_option( 'lc_dir_p2', 'Es un honor darles la más cálida bienvenida al Centro Educacional London College. Durante más de tres décadas, nuestra vocación ha sido brindar una educación pública de excelencia, formativa, inclusiva y con un profundo sentido de pertenencia.' ) ); ?>
                        </p>
                        <p>
                            <?php echo esc_html( lc_option( 'lc_dir_p3', 'Nuestra propuesta pedagógica no se limita a resultados académicos; cultivamos el talento, la empatía y la responsabilidad cívica para que nuestros graduados lideren positivamente sus vidas y el desarrollo del país.' ) ); ?>
                        </p>
                    </div>

                    <!-- Signature & Role -->
                    <div class="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div class="font-serif-prestige font-bold text-base text-slate-900 dark:text-white">
                                <?php echo esc_html( lc_option( 'lc_rector_name', 'Héctor Valenzuela B.' ) ); ?>
                            </div>
                            <div class="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                <?php echo esc_html( lc_option( 'lc_rector_role', 'Rector & Sostenedor Institucional' ) ); ?>
                            </div>
                        </div>

                        <a
                            href="<?php echo esc_url( lc_option( 'lc_dir_btn_url', '#sellos' ) ); ?>"
                            class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-all shadow-sm bg-[#1B3A6B] hover:bg-[#142e54] text-white hover:shadow-md"
                        >
                            <span><?php echo esc_html( lc_option( 'lc_dir_btn_text', 'Conocer Ideario Valórico' ) ); ?></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 5. SELLOS EDUCATIVOS                                           -->
    <!-- ============================================================== -->
    <section id="sellos" class="bg-gradient-to-b from-[#0A192F] via-[#0D2240] to-[#0A192F] py-20 md:py-28 relative overflow-hidden sellos-section border-y border-amber-400/15">
        <div class="absolute top-0 right-0 w-96 h-96 bg-[#C41E24]/10 rounded-full blur-[120px]"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-amber-400/10 rounded-full blur-[120px]"></div>

        <div class="max-w-7xl mx-auto px-6 relative z-10 reveal-group">
            <div class="text-center mb-16">
                <p class="text-xs sm:text-sm font-bold text-amber-400 tracking-[0.25em] uppercase mb-3">
                    <?php echo esc_html( lc_option( 'lc_sellos_kicker', 'Ideario & Pilares Formativos' ) ); ?>
                </p>
                <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
                    <?php echo esc_html( lc_option( 'lc_sellos_heading', 'Nuestros Sellos Educativos' ) ); ?>
                </h2>
                <div class="w-20 h-1 bg-gradient-to-r from-amber-400 to-[#C41E24] mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <?php foreach ( $sellos as $idx => $s ) : ?>
                    <div class="bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/40 rounded-3xl p-7 transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-500/5 relative flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-6">
                                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-500/10 border border-amber-400/30 flex items-center justify-center group-hover:scale-110 group-hover:border-amber-400/60 transition-all shadow-inner">
                                    <?php echo $s['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                </div>
                                <span class="text-[11px] font-mono font-semibold text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                                    0<?php echo esc_html( $idx + 1 ); ?>
                                </span>
                            </div>

                            <h3 class="font-serif-prestige text-xl font-bold text-white mb-3 group-hover:text-amber-200 transition-colors">
                                <?php echo esc_html( $s['title'] ); ?>
                            </h3>
                            <p class="text-sm text-slate-300 leading-relaxed font-light">
                                <?php echo esc_html( $s['text'] ); ?>
                            </p>
                        </div>

                        <div class="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-amber-400/80 font-semibold group-hover:text-amber-300">
                            <span>Pilar Formativo</span>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 6. ACCESOS RÁPIDOS                                             -->
    <!-- ============================================================== -->
    <section id="accesos" class="py-20 md:py-28 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
        <div class="max-w-7xl mx-auto px-6 reveal-group">
            <div class="text-center mb-16">
                <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-3 text-[#C41E24]">
                    <?php echo esc_html( lc_option( 'lc_accesos_kicker', 'Plataformas Institucionales' ) ); ?>
                </p>
                <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2240] dark:text-white">
                    <?php echo esc_html( lc_option( 'lc_accesos_heading', 'Accesos Frecuentes' ) ); ?>
                </h2>
                <div class="w-20 h-1 bg-gradient-to-r from-[#1B3A6B] via-amber-400 to-[#C41E24] mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <?php foreach ( $quick_access as $a ) : ?>
                    <a
                        href="<?php echo esc_url( $a['url'] ); ?>"
                        class="quick-access-card relative overflow-hidden bg-gradient-to-br <?php echo esc_attr( $a['color'] ); ?> rounded-3xl p-7 text-white group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white/15 flex flex-col justify-between"
                    >
                        <div class="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>

                        <div class="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <?php echo $a['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        </div>

                        <div>
                            <h4 class="font-serif-prestige text-xl font-bold mb-1 tracking-wide"><?php echo esc_html( $a['label'] ); ?></h4>
                            <p class="text-xs text-white/80 font-light leading-relaxed"><?php echo esc_html( $a['subtitle'] ); ?></p>
                        </div>

                        <div class="mt-5 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-white/90 group-hover:text-white">
                            <span>Ingresar al portal</span>
                            <span class="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 7. CTA SECTION                                                 -->
    <!-- ============================================================== -->
    <section class="relative py-20 md:py-28 overflow-hidden cta-section bg-gradient-to-r from-[#961217] via-[#C41E24] to-[#1B3A6B]">
        <div class="absolute top-1/2 -left-20 -translate-y-1/2 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 bg-[#0A192F]/40 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <div class="flex justify-center mb-6">
                <div class="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md border border-white/30 p-3.5 shadow-2xl flex items-center justify-center hover:scale-105 transition-all duration-300">
                    <img src="<?php echo esc_url( $logo_url ); ?>" alt="London College" class="w-full h-full object-contain drop-shadow-lg" />
                </div>
            </div>

            <div class="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-amber-200 mb-5">
                <span><?php echo esc_html( lc_option( 'lc_cta_badge', '✨ Proceso de Admisión ' . $admission_year . ' Abierto' ) ); ?></span>
            </div>

            <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight cta-heading drop-shadow-md">
                <?php echo esc_html( lc_option( 'lc_cta_heading', 'Sé Parte de la Familia London College' ) ); ?>
            </h2>
            <p class="text-base sm:text-lg text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed cta-subheading">
                <?php echo esc_html( lc_option( 'lc_cta_subheading', 'Educación 100% gratuita, valores sólidos y excelencia técnico-profesional en La Florida. Sigue estos 3 sencillos pasos:' ) ); ?>
            </p>

            <!-- 3 Step Roadmap -->
            <div class="grid sm:grid-cols-3 gap-4 mb-10 text-left">
                <div class="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
                    <div class="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 01</div>
                    <div class="text-white font-bold text-base mb-1"><?php echo esc_html( lc_option( 'lc_cta_step1_title', 'Postulación SAE' ) ); ?></div>
                    <p class="text-xs text-white/80 leading-relaxed"><?php echo esc_html( lc_option( 'lc_cta_step1_desc', 'Inscribe a tu hijo(a) mediante la plataforma oficial del MINEDUC seleccionando nuestras sedes.' ) ); ?></p>
                </div>

                <div class="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
                    <div class="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 02</div>
                    <div class="text-white font-bold text-base mb-1"><?php echo esc_html( lc_option( 'lc_cta_step2_title', 'Recepción & Guía' ) ); ?></div>
                    <p class="text-xs text-white/80 leading-relaxed"><?php echo esc_html( lc_option( 'lc_cta_step2_desc', 'Nuestro equipo te contactará para guiarte en los antecedentes y documentación requerida.' ) ); ?></p>
                </div>

                <div class="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
                    <div class="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 03</div>
                    <div class="text-white font-bold text-base mb-1"><?php echo esc_html( lc_option( 'lc_cta_step3_title', 'Matrícula Gratuita' ) ); ?></div>
                    <p class="text-xs text-white/80 leading-relaxed"><?php echo esc_html( lc_option( 'lc_cta_step3_desc', 'Formaliza la matrícula sin costo alguno e integra a tu familia a nuestro proyecto educativo.' ) ); ?></p>
                </div>
            </div>

            <!-- Buttons -->
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                    href="#contacto"
                    class="cta-btn-primary w-full sm:w-auto bg-white text-[#961217] px-8 py-4 rounded-xl text-sm font-bold hover:bg-amber-50 transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2 group"
                >
                    <span><?php echo esc_html( lc_option( 'lc_cta_btn1_text', 'Iniciar Consulta de Admisión' ) ); ?></span>
                    <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
                <a
                    href="https://wa.me/<?php echo esc_attr( $whatsapp ); ?>"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="cta-btn-secondary w-full sm:w-auto bg-black/25 hover:bg-black/40 border-2 border-white/40 text-white px-8 py-4 rounded-xl text-sm font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                    <span><?php echo esc_html( lc_option( 'lc_cta_btn2_text', 'Consultar por WhatsApp' ) ); ?></span>
                </a>
            </div>
        </div>
    </section>

    <!-- ============================================================== -->
    <!-- 8. CONTACT SECTION                                             -->
    <!-- ============================================================== -->
    <section id="contacto" class="py-20 md:py-28 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
        <div class="max-w-7xl mx-auto px-6 reveal-group">
            <div class="text-center mb-16">
                <p class="text-xs sm:text-sm font-bold text-[#C41E24] tracking-[0.25em] uppercase mb-3 contact-badge">
                    <?php echo esc_html( lc_option( 'lc_contact_kicker', 'Atención a la Comunidad' ) ); ?>
                </p>
                <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2240] dark:text-white">
                    <?php echo esc_html( lc_option( 'lc_contact_heading', 'Canales de Contacto & Admisión' ) ); ?>
                </h2>
                <div class="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full"></div>
                <p class="mt-4 text-slate-600 dark:text-gray-300 max-w-xl mx-auto text-sm sm:text-base font-light">
                    <?php echo esc_html( lc_option( 'lc_contact_subheading', 'Estamos a tu disposición para orientarte sobre vacantes, requisitos y visitas guiadas a nuestras sedes.' ) ); ?>
                </p>
            </div>

            <div class="grid lg:grid-cols-5 gap-10">
                <!-- Contact Info -->
                <div class="lg:col-span-2 space-y-6">
                    <div class="bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-6 contact-card shadow-sm">
                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-2xl bg-[#C41E24]/10 flex items-center justify-center shrink-0">
                                <svg class="w-5 h-5 text-[#C41E24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            </div>
                            <div>
                                <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Central Telefónica</h4>
                                <a href="tel:<?php echo esc_attr( $phone_link ); ?>" class="text-sm text-slate-600 dark:text-gray-300 hover:text-[#C41E24] transition-colors font-medium"><?php echo esc_html( $phone ); ?></a>
                                <p class="text-[11px] text-slate-400 mt-0.5">Línea directa secretaría académica</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                                <svg class="w-5 h-5 text-[#1B3A6B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                            </div>
                            <div>
                                <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Correo Electrónico</h4>
                                <a href="mailto:<?php echo esc_attr( $email ); ?>" class="text-sm text-slate-600 dark:text-gray-300 hover:text-[#C41E24] transition-colors font-medium"><?php echo esc_html( $email ); ?></a>
                                <p class="text-[11px] text-slate-400 mt-0.5">Respuestas en menos de 24h hábiles</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-2xl bg-amber-400/10 flex items-center justify-center shrink-0">
                                <svg class="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            </div>
                            <div>
                                <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Horario de Atención</h4>
                                <p class="text-sm text-slate-600 dark:text-gray-300 font-medium"><?php echo esc_html( $schedule ); ?></p>
                                <p class="text-[11px] text-slate-400 mt-0.5">Atención continuada presencial y remota</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                                <svg class="w-5 h-5 text-[#1B3A6B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                            </div>
                            <div>
                                <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Dirección Sede Central</h4>
                                <p class="text-sm text-slate-600 dark:text-gray-300 font-medium"><?php echo esc_html( $addr_main ); ?></p>
                                <p class="text-[11px] text-slate-400 mt-0.5">Región Metropolitana, Santiago de Chile</p>
                            </div>
                        </div>
                    </div>

                    <!-- WhatsApp CTA -->
                    <a
                        href="https://wa.me/<?php echo esc_attr( $whatsapp ); ?>"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="flex items-center gap-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-3xl p-5 sm:p-6 transition-all group whatsapp-btn shadow-lg shadow-green-900/10 hover:shadow-xl hover:scale-[1.02]"
                    >
                        <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                            </svg>
                        </div>
                        <div class="flex-1">
                            <div class="flex items-center gap-2">
                                <span class="font-bold text-sm sm:text-base">WhatsApp Institucional</span>
                                <span class="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                            </div>
                            <div class="text-xs text-white/90 font-light">Asistencia rápida para postulaciones y consultas</div>
                        </div>
                    </a>

                    <!-- Map -->
                    <div class="rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 h-52 map-box shadow-sm">
                        <iframe
                            src="<?php echo esc_url( $map_url ); ?>"
                            width="100%"
                            height="100%"
                            style="border: 0;"
                            allowfullscreen=""
                            loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade"
                            title="Ubicación London College"
                        ></iframe>
                    </div>
                </div>

                <!-- Contact Form -->
                <div class="lg:col-span-3 bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-2xl p-8 contact-form-card">
                    <div id="lc-contact-success" class="hidden h-full flex-col items-center justify-center text-center py-12">
                        <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                            <svg class="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        </div>
                        <h3 class="text-xl font-bold mb-2 text-[#0D2240] dark:text-white">¡Mensaje Enviado!</h3>
                        <p class="text-slate-600 dark:text-gray-300">Te contactaremos pronto. Gracias por tu interés.</p>
                    </div>

                    <?php
                    $input_class = 'w-full px-4 py-3.5 rounded-xl border text-base sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#C41E24]/30 focus:border-[#C41E24] contact-input bg-slate-50 dark:bg-[#0A192F] border-gray-200 dark:border-white/10 text-slate-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:bg-white';
                    ?>
                    <form id="lc-contact-form" class="space-y-5">
                        <div class="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Nombre</label>
                                <input type="text" name="nombre" placeholder="Tu nombre" class="<?php echo esc_attr( $input_class ); ?>" required />
                            </div>
                            <div>
                                <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Apellido</label>
                                <input type="text" name="apellido" placeholder="Tu apellido" class="<?php echo esc_attr( $input_class ); ?>" required />
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Email</label>
                            <input type="email" name="email" placeholder="tu@email.com" class="<?php echo esc_attr( $input_class ); ?>" required />
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Teléfono</label>
                            <input type="tel" name="telefono" placeholder="+56 9 1234 5678" class="<?php echo esc_attr( $input_class ); ?>" />
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Asunto</label>
                            <select name="asunto" class="<?php echo esc_attr( $input_class ); ?>" required>
                                <option value="">Selecciona un asunto</option>
                                <option value="admision">Admisión <?php echo esc_html( $admission_year ); ?></option>
                                <option value="informacion">Información general</option>
                                <option value="visita">Agendar visita</option>
                                <option value="otro">Otro</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Mensaje</label>
                            <textarea name="mensaje" rows="4" placeholder="Escribe tu mensaje aquí..." class="<?php echo esc_attr( $input_class ); ?> resize-none" required></textarea>
                        </div>
                        <button
                            type="submit"
                            class="w-full bg-[#C41E24] hover:bg-[#a81920] text-white px-6 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md submit-btn cursor-pointer"
                        >
                            <span>Enviar Mensaje</span>
                            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
</main>

<?php
get_footer();
