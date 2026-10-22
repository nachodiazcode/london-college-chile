<?php
/**
 * Funciones, soporte del tema, menús, Personalizador 100% editable,
 * Custom Post Type de Mensajes y endpoints AJAX para London College.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * 1. Configuración general del tema
 */
function london_college_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'custom-logo', array(
        'height'      => 96,
        'width'       => 96,
        'flex-height' => true,
        'flex-width'  => true,
    ) );
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );

    register_nav_menus( array(
        'primary' => __( 'Menú Principal', 'london-college' ),
        'footer'  => __( 'Menú Pie de Página', 'london-college' ),
    ) );
}
add_action( 'after_setup_theme', 'london_college_setup' );

/**
 * 2. Carga de fuentes, hojas de estilo y scripts
 */
function london_college_scripts() {
    wp_enqueue_style(
        'london-college-fonts',
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800;900&display=swap',
        array(),
        null
    );

    wp_enqueue_style( 'london-college-style', get_stylesheet_uri(), array(), '1.1.0' );

    $tailwind_path = get_template_directory() . '/assets/css/tailwind.css';
    $tailwind_ver  = file_exists( $tailwind_path ) ? filemtime( $tailwind_path ) : '1.1.0';
    wp_enqueue_style(
        'london-college-tailwind',
        get_template_directory_uri() . '/assets/css/tailwind.css',
        array( 'london-college-fonts' ),
        $tailwind_ver
    );

    $js_path = get_template_directory() . '/assets/js/main.js';
    $js_ver  = file_exists( $js_path ) ? filemtime( $js_path ) : '1.1.0';
    wp_enqueue_script(
        'london-college-main',
        get_template_directory_uri() . '/assets/js/main.js',
        array(),
        $js_ver,
        true
    );

    wp_localize_script( 'london-college-main', 'londonCollegeData', array(
        'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        'nonce'   => wp_create_nonce( 'london_college_contact_nonce' ),
    ) );
}
add_action( 'wp_enqueue_scripts', 'london_college_scripts' );

/**
 * Helper para obtener opciones del personalizador con valor por defecto
 */
function lc_option( $key, $default = '' ) {
    $val = get_theme_mod( $key, $default );
    return ( '' === $val || null === $val ) ? $default : $val;
}

/**
 * Obtiene la URL de una página institucional por su slug (corporacion, admision, sellos, comunidad, contacto)
 */
function lc_page_url( $slug ) {
    if ( empty( $slug ) || 'inicio' === $slug || 'home' === $slug ) {
        return home_url( '/' );
    }
    $page = get_page_by_path( $slug );
    if ( $page ) {
        return get_permalink( $page->ID );
    }
    return home_url( '/' . trim( $slug, '/' ) . '/' );
}

/**
 * Convierte anclas antiguas (#contacto, #niveles, etc.) a URLs multipágina reales
 */
function lc_resolve_url( $raw_url, $default_slug = 'contacto' ) {
    $clean = trim( (string) $raw_url );
    if ( '' === $clean || '#contacto' === $clean || '/contacto' === $clean ) {
        return lc_page_url( 'contacto' );
    }
    if ( '#niveles' === $clean || '#admision' === $clean || '/admision' === $clean || '/niveles' === $clean ) {
        return lc_page_url( 'admision' );
    }
    if ( '#director' === $clean || '#corporacion' === $clean || '/corporacion' === $clean ) {
        return lc_page_url( 'corporacion' );
    }
    if ( '#sellos' === $clean || '/sellos' === $clean ) {
        return lc_page_url( 'sellos' );
    }
    if ( '#accesos' === $clean || '#comunidad' === $clean || '/comunidad' === $clean ) {
        return lc_page_url( 'comunidad' );
    }
    if ( '#pie' === $clean || '/pie' === $clean ) {
        return lc_page_url( 'pie' );
    }
    if ( '#galeria' === $clean || '/galeria' === $clean ) {
        return lc_page_url( 'galeria' );
    }
    if ( '#inicio' === $clean || '/' === $clean ) {
        return home_url( '/' );
    }
    return $raw_url;
}

/**
 * Crea automáticamente las 7 páginas interiores de WordPress al activar o inicializar el tema
 */
function london_college_ensure_multipage_setup() {
    if ( get_option( 'lc_multipage_seeded_v4' ) ) {
        return;
    }

    $pages = array(
        'corporacion' => array(
            'title'    => 'Corporación',
            'template' => 'page-corporacion.php',
        ),
        'admision'    => array(
            'title'    => 'Admisión',
            'template' => 'page-admision.php',
        ),
        'sellos'      => array(
            'title'    => 'Sellos',
            'template' => 'page-sellos.php',
        ),
        'pie'         => array(
            'title'    => 'Programa de Integración Escolar',
            'template' => 'page-pie.php',
        ),
        'galeria'     => array(
            'title'    => 'Galería',
            'template' => 'page-galeria.php',
        ),
        'comunidad'   => array(
            'title'    => 'Comunidad',
            'template' => 'page-comunidad.php',
        ),
        'contacto'    => array(
            'title'    => 'Contacto',
            'template' => 'page-contacto.php',
        ),
    );

    foreach ( $pages as $slug => $info ) {
        $existing = get_page_by_path( $slug );
        if ( ! $existing ) {
            $page_id = wp_insert_post( array(
                'post_title'   => $info['title'],
                'post_name'    => $slug,
                'post_status'  => 'publish',
                'post_type'    => 'page',
                'post_content' => '',
            ) );
            if ( $page_id && ! is_wp_error( $page_id ) ) {
                update_post_meta( $page_id, '_wp_page_template', $info['template'] );
            }
        } else {
            update_post_meta( $existing->ID, '_wp_page_template', $info['template'] );
        }
    }

    update_option( 'lc_multipage_seeded_v4', 1 );
}
add_action( 'init', 'london_college_ensure_multipage_setup' );

/**
 * 3. Personalizador Completo (Apariencia > Personalizar > London College)
 * Permite editar el 100% de textos, imágenes, enlaces y colores de la plantilla.
 */
function london_college_customize_register( $wp_customize ) {
    // Panel Principal
    $wp_customize->add_panel( 'lc_panel', array(
        'title'       => __( '🏛️ London College (Editar Plantilla)', 'london-college' ),
        'description' => __( 'Personaliza todos los textos, fotos, métricas, niveles, sellos y datos de contacto del colegio.', 'london-college' ),
        'priority'    => 25,
    ) );

    // Helper interno para registrar campos rápido
    $add_field = function( $section, $id, $label, $default, $type = 'text' ) use ( $wp_customize ) {
        $sanitize = 'sanitize_text_field';
        if ( 'textarea' === $type ) {
            $sanitize = 'sanitize_textarea_field';
        } elseif ( 'url' === $type || 'image' === $type ) {
            $sanitize = 'esc_url_raw';
        } elseif ( 'color' === $type ) {
            $sanitize = 'sanitize_hex_color';
        }

        $wp_customize->add_setting( $id, array(
            'default'           => $default,
            'sanitize_callback' => $sanitize,
        ) );

        if ( 'image' === $type ) {
            $wp_customize->add_control( new WP_Customize_Image_Control( $wp_customize, $id, array(
                'label'   => $label,
                'section' => $section,
            ) ) );
        } elseif ( 'color' === $type ) {
            $wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, $id, array(
                'label'   => $label,
                'section' => $section,
            ) ) );
        } else {
            $wp_customize->add_control( $id, array(
                'label'   => $label,
                'section' => $section,
                'type'    => $type,
            ) );
        }
    };

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 1: Identidad, Contacto y Pie de Página                     */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_info', array(
        'title' => __( '1. Identidad, Contacto y Footer', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_info', 'lc_college_name', 'Nombre Institución', 'London College' );
    $add_field( 'lc_sec_info', 'lc_college_sub', 'Subtítulo Institución', 'Centro Educacional' );
    $add_field( 'lc_sec_info', 'lc_admission_yr', 'Año de Admisión', '2027' );
    $add_field( 'lc_sec_info', 'lc_phone', 'Teléfono visible', '+56 2 2282 3235' );
    $add_field( 'lc_sec_info', 'lc_phone_link', 'Teléfono para llamada (tel:)', '+56222823235' );
    $add_field( 'lc_sec_info', 'lc_whatsapp', 'Número WhatsApp (solo dígitos)', '56222823235' );
    $add_field( 'lc_sec_info', 'lc_email', 'Correo Electrónico', 'contacto@londoncollege.cl' );
    $add_field( 'lc_sec_info', 'lc_location_short', 'Ubicación corta (TopBar)', 'La Florida, Santiago' );
    $add_field( 'lc_sec_info', 'lc_address_main', 'Dirección del Colegio', 'San José de la Estrella #603, La Florida' );
    $add_field( 'lc_sec_info', 'lc_schedule', 'Horario de Atención (Contacto)', 'Lunes a Jueves: 08:00 a 17:30 hrs · Viernes: 08:00 a 14:00 hrs' );
    $add_field( 'lc_sec_info', 'lc_schedule_short', 'Horario corto (Footer)', 'Lun–Jue: 08:00–18:00 · Vie: 08:00–14:00' );
    $add_field( 'lc_sec_info', 'lc_instagram', 'URL Instagram', 'https://www.instagram.com/londoncollege_oficial/', 'url' );
    $add_field( 'lc_sec_info', 'lc_facebook', 'URL Facebook', '#' );
    $add_field( 'lc_sec_info', 'lc_footer_desc', 'Descripción en Pie de Página', 'Comunidad educativa laica y humanista, comprometida con el desarrollo integral y técnico de sus estudiantes desde 1990.', 'textarea' );
    $add_field( 'lc_sec_info', 'lc_footer_rbd', 'Insignia RBD (Footer)', '🏛️ RBD MINEDUC Oficial' );
    $add_field( 'lc_sec_info', 'lc_map_url', 'URL Embed de Google Maps', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.7!2d-70.58!3d-33.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLTMzLjUyLC03MC41OA!5e0!3m2!1ses!2scl!4v1', 'url' );

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 2: Hero / Carrusel Principal                               */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_hero', array(
        'title' => __( '2. Hero & Carrusel Principal', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_hero', 'lc_hero_badge_1', 'Badge Principal (Texto Blanco)', '100% Gratuito' );
    $add_field( 'lc_sec_hero', 'lc_hero_badge_2', 'Badge Secundario (Texto Dorado)', '· Reconocido MINEDUC' );
    $add_field( 'lc_sec_hero', 'lc_hero_btn1_text', 'Texto Botón Primario', 'Postula a Admisión 2027' );
    $add_field( 'lc_sec_hero', 'lc_hero_btn1_url', 'Enlace Botón Primario', '#contacto' );
    $add_field( 'lc_sec_hero', 'lc_hero_btn2_text', 'Texto Botón Secundario', 'Explorar Niveles' );
    $add_field( 'lc_sec_hero', 'lc_hero_btn2_url', 'Enlace Botón Secundario', '#niveles' );

    $default_slides = array(
        1 => array(
            'title'    => 'Formando Personas con Valores',
            'subtitle' => 'Más de 30 años educando en La Florida con compromiso y excelencia.',
            'img'      => 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80',
        ),
        2 => array(
            'title'    => 'Educación Científico-Humanista y Técnico-Profesional',
            'subtitle' => 'Contribuimos a la formación integral de estudiantes que optan libremente por la superación.',
            'img'      => 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80',
        ),
        3 => array(
            'title'    => 'Admisión 2027 Abierta',
            'subtitle' => 'Institución 100% gratuita. Pre Básica (NT1 y NT2), Básica, Media y Educación de Adultos.',
            'img'      => 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=80',
        ),
    );
    foreach ( $default_slides as $i => $sl ) {
        $add_field( 'lc_sec_hero', "lc_slide_{$i}_title", "Slide {$i}: Título", $sl['title'] );
        $add_field( 'lc_sec_hero', "lc_slide_{$i}_subtitle", "Slide {$i}: Subtítulo", $sl['subtitle'], 'textarea' );
        $add_field( 'lc_sec_hero', "lc_slide_{$i}_img", "Slide {$i}: Imagen de Fondo", $sl['img'], 'image' );
    }

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 3: Barra de Estadísticas / Métricas                        */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_stats', array(
        'title' => __( '3. Barra de Estadísticas (Métricas)', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $default_stats = array(
        1 => array( '550+', 'Alumnos' ),
        2 => array( '3', 'Modalidades TP' ),
        3 => array( '75+', 'Profesionales' ),
        4 => array( '30+', 'Años en La Florida' ),
    );
    foreach ( $default_stats as $i => $st ) {
        $add_field( 'lc_sec_stats', "lc_stat_{$i}_num", "Métrica {$i}: Número", $st[0] );
        $add_field( 'lc_sec_stats', "lc_stat_{$i}_label", "Métrica {$i}: Etiqueta", $st[1] );
    }

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 4: Niveles Educativos (Oferta Formativa)                   */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_niveles', array(
        'title' => __( '4. Oferta Formativa (Niveles)', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_niveles', 'lc_niveles_kicker', 'Subtítulo Superior', 'Compromiso & Vocación' );
    $add_field( 'lc_sec_niveles', 'lc_niveles_heading', 'Título Principal', 'Nuestra Oferta Formativa' );

    $default_niveles = array(
        1 => array(
            'title' => 'Enseñanza Básica',
            'tag'   => '1° a 8° Básico · 100% Gratuito',
            'desc'  => 'Formación inicial con metodologías participativas, en un ambiente seguro y acogedor para nuestros estudiantes.',
            'color' => '#1B3A6B',
            'img'   => 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
            'f1'    => 'Formación valórica y académica integral',
            'f2'    => 'Programa de Integración Escolar (PIE)',
            'f3'    => 'Talleres artísticos, deportivos y robótica',
        ),
        2 => array(
            'title' => 'Enseñanza Media',
            'tag'   => 'Técnico-Profesional · 3 Modalidades',
            'desc'  => 'Formación Técnico-Profesional en 3 modalidades: Gastronomía, Recursos Humanos y Contabilidad.',
            'color' => '#C41E24',
            'img'   => 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80',
            'f1'    => 'Modalidades: Gastronomía, RRHH y Contabilidad',
            'f2'    => 'Convenios de práctica y titulación técnica',
            'f3'    => 'Preparación PAES y vocacional continua',
        ),
        3 => array(
            'title' => 'Formación de Adultos',
            'tag'   => 'Jornada Vespertina · 2 Especialidades',
            'desc'  => 'Nivelación de estudios en horario vespertino, con dos especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.',
            'color' => '#D4A843',
            'img'   => 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&q=80',
            'f1'    => 'Especialidad Cuidados del Adulto Mayor',
            'f2'    => 'Especialidad Manipulación de Alimentos',
            'f3'    => 'Horarios pensados para quienes trabajan',
        ),
        4 => array(
            'title' => 'Enseñanza Pre Básica',
            'tag'   => 'Pre Básica (NT1 y NT2) · 100% Gratuito',
            'desc'  => 'Educación Parvularia para Nivel de Transición 1 y 2, con juego, lenguaje y un ambiente seguro antes de entrar a 1° Básico.',
            'color' => '#0F6E56',
            'img'   => 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
            'f1'    => 'NT1 (pre-kínder) y NT2 (kínder)',
            'f2'    => 'Juego, lenguaje y vínculo familiar',
            'f3'    => 'Transición acompañada a Enseñanza Básica',
        ),
    );
    foreach ( $default_niveles as $i => $nv ) {
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_title", "Nivel {$i}: Título", $nv['title'] );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_tag", "Nivel {$i}: Etiqueta Superior", $nv['tag'] );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_desc", "Nivel {$i}: Descripción", $nv['desc'], 'textarea' );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_color", "Nivel {$i}: Color Ícono", $nv['color'], 'color' );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_img", "Nivel {$i}: Imagen", $nv['img'], 'image' );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_feat1", "Nivel {$i}: Característica 1", $nv['f1'] );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_feat2", "Nivel {$i}: Característica 2", $nv['f2'] );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_feat3", "Nivel {$i}: Característica 3", $nv['f3'] );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_btn_text", "Nivel {$i}: Texto Botón", 'Consultar Postulación' );
        $add_field( 'lc_sec_niveles', "lc_nivel_{$i}_btn_url", "Nivel {$i}: Enlace Botón", '#contacto' );
    }

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 5: Palabras de Dirección                                    */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_director', array(
        'title' => __( '5. Palabras de Dirección', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_director', 'lc_dir_kicker', 'Subtítulo Superior', 'Liderazgo Educacional' );
    $add_field( 'lc_sec_director', 'lc_dir_heading', 'Título Principal', 'Palabras de Dirección' );
    $add_field( 'lc_sec_director', 'lc_dir_img', 'Fotografía de Dirección', 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=700&q=80', 'image' );
    $add_field( 'lc_sec_director', 'lc_dir_quote', 'Cita Destacada Flotante', 'Formar personas íntegras con empatía, disciplina y superación continua.', 'textarea' );
    $add_field( 'lc_sec_director', 'lc_dir_p1', 'Saludo Inicial', 'Estimados padres, apoderados y estudiantes de nuestra querida comunidad:' );
    $add_field( 'lc_sec_director', 'lc_dir_p2', 'Párrafo 1', 'Es un honor darles la más cálida bienvenida al Centro Educacional London College. Durante más de tres décadas, nuestra vocación ha sido brindar una educación pública de excelencia, formativa, inclusiva y con un profundo sentido de pertenencia.', 'textarea' );
    $add_field( 'lc_sec_director', 'lc_dir_p3', 'Párrafo 2', 'Nuestra propuesta pedagógica no se limita a resultados académicos; cultivamos el talento, la empatía y la responsabilidad cívica para que nuestros graduados lideren positivamente sus vidas y el desarrollo del país.', 'textarea' );
    $add_field( 'lc_sec_director', 'lc_rector_name', 'Nombre de Dirección', 'Héctor Valenzuela B.' );
    $add_field( 'lc_sec_director', 'lc_rector_role', 'Cargo de Dirección', 'Director & Sostenedor Institucional' );
    $add_field( 'lc_sec_director', 'lc_dir_btn_text', 'Texto Botón', 'Conocer Ideario Valórico' );
    $add_field( 'lc_sec_director', 'lc_dir_btn_url', 'Enlace Botón', '#sellos' );

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 6: Sellos Educativos                                       */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_sellos', array(
        'title' => __( '6. Sellos Educativos', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_sellos', 'lc_sellos_kicker', 'Subtítulo Superior', 'Ideario & Pilares Formativos' );
    $add_field( 'lc_sec_sellos', 'lc_sellos_heading', 'Título Principal', 'Nuestros Sellos Educativos' );

    $default_sellos = array(
        1 => array( 'Acogedora y Familiar', 'Comunidad que fomenta el sentimiento de pertenencia, donde todos son bienvenidos.' ),
        2 => array( 'Calidad Académica', 'Sólida formación con desarrollo de habilidades sociales, afectivas e intelectuales.' ),
        3 => array( 'Compromiso', 'Seguimiento y apoyo continuo en toda la trayectoria escolar de cada estudiante.' ),
        4 => array( 'Comunidad Participativa', 'Protagonismo a través de cultura, arte, deporte, talentos y concursos.' ),
    );
    foreach ( $default_sellos as $i => $se ) {
        $add_field( 'lc_sec_sellos', "lc_sello_{$i}_title", "Sello {$i}: Título", $se[0] );
        $add_field( 'lc_sec_sellos', "lc_sello_{$i}_text", "Sello {$i}: Descripción", $se[1], 'textarea' );
    }

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 7: Accesos Frecuentes                                      */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_accesos', array(
        'title' => __( '7. Accesos Frecuentes', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_accesos', 'lc_accesos_kicker', 'Subtítulo Superior', 'Plataformas Institucionales' );
    $add_field( 'lc_sec_accesos', 'lc_accesos_heading', 'Título Principal', 'Accesos Frecuentes' );

    $default_accesos = array(
        1 => array( 'UTP', 'Planificación & Currículum', '#contacto' ),
        2 => array( 'Estudiantes', 'Aula Virtual & Calificaciones', '#contacto' ),
        3 => array( 'Convivencia', 'Orientación & Mediación Escolar', '#contacto' ),
        4 => array( 'Apoderados', 'Circulares & Reuniones', '#contacto' ),
    );
    foreach ( $default_accesos as $i => $ac ) {
        $add_field( 'lc_sec_accesos', "lc_acceso_{$i}_label", "Acceso {$i}: Título", $ac[0] );
        $add_field( 'lc_sec_accesos', "lc_acceso_{$i}_sub", "Acceso {$i}: Subtítulo", $ac[1] );
        $add_field( 'lc_sec_accesos', "lc_acceso_{$i}_url", "Acceso {$i}: Enlace URL", $ac[2] );
    }

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 8: Embudo de Admisión (CTA) y Contacto                     */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_cta', array(
        'title' => __( '8. Admisión (CTA) y Sección Contacto', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_cta', 'lc_cta_badge', 'Etiqueta Superior CTA', '✨ Proceso de Admisión 2027 Abierto' );
    $add_field( 'lc_sec_cta', 'lc_cta_heading', 'Título CTA', 'Sé Parte de la Familia London College' );
    $add_field( 'lc_sec_cta', 'lc_cta_subheading', 'Subtítulo CTA', 'Educación 100% gratuita, valores sólidos y excelencia técnico-profesional en La Florida. Sigue estos 3 sencillos pasos:', 'textarea' );
    $add_field( 'lc_sec_cta', 'lc_cta_step1_title', 'Paso 01: Título', 'Postulación SAE' );
    $add_field( 'lc_sec_cta', 'lc_cta_step1_desc', 'Paso 01: Descripción', 'Inscribe a tu hijo(a) mediante la plataforma oficial del MINEDUC seleccionando nuestro establecimiento.', 'textarea' );
    $add_field( 'lc_sec_cta', 'lc_cta_step2_title', 'Paso 02: Título', 'Recepción & Guía' );
    $add_field( 'lc_sec_cta', 'lc_cta_step2_desc', 'Paso 02: Descripción', 'Nuestro equipo te contactará para guiarte en los antecedentes y documentación requerida.', 'textarea' );
    $add_field( 'lc_sec_cta', 'lc_cta_step3_title', 'Paso 03: Título', 'Matrícula Gratuita' );
    $add_field( 'lc_sec_cta', 'lc_cta_step3_desc', 'Paso 03: Descripción', 'Formaliza la matrícula sin costo alguno e integra a tu familia a nuestro proyecto educativo.', 'textarea' );
    $add_field( 'lc_sec_cta', 'lc_cta_btn1_text', 'Botón 1 CTA', 'Iniciar Consulta de Admisión' );
    $add_field( 'lc_sec_cta', 'lc_cta_btn2_text', 'Botón 2 CTA (WhatsApp)', 'Consultar por WhatsApp' );

    $add_field( 'lc_sec_cta', 'lc_contact_kicker', 'Subtítulo Sección Contacto', 'Atención a la Comunidad' );
    $add_field( 'lc_sec_cta', 'lc_contact_heading', 'Título Sección Contacto', 'Canales de Contacto & Admisión' );
    $add_field( 'lc_sec_cta', 'lc_contact_subheading', 'Descripción Sección Contacto', 'Estamos a tu disposición para orientarte sobre vacantes, requisitos y visitas guiadas a nuestro colegio.', 'textarea' );

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 9: Galería de Imágenes Institucional                       */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_galeria', array(
        'title' => __( '9. Galería de Imágenes', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_galeria', 'lc_galeria_kicker', 'Subtítulo Superior', 'Memoria Visual & Comunidad' );
    $add_field( 'lc_sec_galeria', 'lc_galeria_heading', 'Título Principal', 'Galería de Imágenes Institucional' );
    $add_field( 'lc_sec_galeria', 'lc_galeria_subheading', 'Descripción de Galería', 'Recorre los mejores momentos de nuestra vida escolar, laboratorios técnico-profesionales y actividades culturales. Haz clic en cada fotografía para verla en pantalla completa o comentar su descripción.', 'textarea' );

    $default_galeria = array(
        1 => array(
            'title' => 'Campus y Patio Central',
            'cat'   => 'Infraestructura',
            'desc'  => 'Espacios amplios, seguros y áreas de recreación diseñadas para la sana convivencia de nuestros estudiantes de 1° a 8° Básico en La Florida.',
            'img'   => 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000&q=80',
        ),
        2 => array(
            'title' => 'Taller Práctico de Gastronomía TP',
            'cat'   => 'Modalidades TP',
            'desc'  => 'Estudiantes de III y IV Medio desarrollando técnicas de alta cocina y pastelería en cocinas equipadas con estándar profesional.',
            'img'   => 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80',
        ),
        3 => array(
            'title' => 'Aula Colaborativa y Humanista',
            'cat'   => 'Vida Escolar',
            'desc'  => 'Metodologías participativas y acompañamiento docente cercano para potenciar las habilidades académicas y socioemocionales.',
            'img'   => 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000&q=80',
        ),
        4 => array(
            'title' => 'Laboratorio de Contabilidad y Gestión RRHH',
            'cat'   => 'Modalidades TP',
            'desc'  => 'Práctica en software ERP, gestión tributaria y legislación laboral para una inserción laboral y continuidad de estudios exitosa.',
            'img'   => 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1000&q=80',
        ),
        5 => array(
            'title' => 'Feria Científica, Arte y Cultura',
            'cat'   => 'Deporte & Cultura',
            'desc'  => 'Exposición anual de proyectos de ciencias, robótica, artes visuales y muestras musicales abierta a todas las familias de La Florida.',
            'img'   => 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000&q=80',
        ),
        6 => array(
            'title' => 'Ceremonia de Licenciatura y Titulación',
            'cat'   => 'Vida Escolar',
            'desc'  => 'Reconocimiento al esfuerzo y perseverancia de nuestros graduados de Enseñanza Media y Educación Vespertina de Adultos.',
            'img'   => 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1000&q=80',
        ),
    );
    foreach ( $default_galeria as $i => $g ) {
        $add_field( 'lc_sec_galeria', "lc_galeria_{$i}_title", "Foto {$i}: Título", $g['title'] );
        $add_field( 'lc_sec_galeria', "lc_galeria_{$i}_category", "Foto {$i}: Categoría", $g['cat'] );
        $add_field( 'lc_sec_galeria', "lc_galeria_{$i}_desc", "Foto {$i}: Descripción", $g['desc'], 'textarea' );
        $add_field( 'lc_sec_galeria', "lc_galeria_{$i}_img", "Foto {$i}: Imagen", $g['img'], 'image' );
    }

    /* ------------------------------------------------------------------ */
    /* SECCIÓN 10: Programa de Integración Escolar (PIE)                  */
    /* ------------------------------------------------------------------ */
    $wp_customize->add_section( 'lc_sec_pie', array(
        'title' => __( '10. Programa de Integración (PIE)', 'london-college' ),
        'panel' => 'lc_panel',
    ) );
    $add_field( 'lc_sec_pie', 'lc_pie_kicker', 'Subtítulo Superior', 'Educación Inclusiva · Decreto 170' );
    $add_field( 'lc_sec_pie', 'lc_pie_heading', 'Título Principal', 'Programa de Integración Escolar' );
    $add_field( 'lc_sec_pie', 'lc_pie_subheading', 'Descripción del Banner', 'Apoyos especializados para estudiantes con Necesidades Educativas Especiales, desde Pre Básica hasta IV° Medio, dentro y fuera del aula.', 'textarea' );
    $add_field( 'lc_sec_pie', 'lc_pie_intro_1', '¿Qué es el PIE? (Párrafo 1)', 'El Programa de Integración Escolar es una estrategia inclusiva del sistema escolar que entrega apoyos adicionales a estudiantes con Necesidades Educativas Especiales (NEE), para que participen y aprendan en igualdad de oportunidades junto a sus compañeros.', 'textarea' );
    $add_field( 'lc_sec_pie', 'lc_pie_intro_2', '¿Qué es el PIE? (Párrafo 2)', 'En London College acompañamos a estudiantes desde Pre Básica hasta IV° Medio, trabajando en conjunto con docentes, asistentes de la educación y familias.', 'textarea' );
}
add_action( 'customize_register', 'london_college_customize_register' );

/**
 * 4. Registro de Custom Post Type "Mensajes Web" para guardar consultas del formulario en wp-admin
 */
function london_college_register_messages_cpt() {
    register_post_type( 'lc_mensaje', array(
        'labels' => array(
            'name'          => __( 'Mensajes Web', 'london-college' ),
            'singular_name' => __( 'Mensaje', 'london-college' ),
            'menu_name'     => __( '📩 Mensajes Web', 'london-college' ),
            'all_items'     => __( 'Todos los Mensajes', 'london-college' ),
        ),
        'public'       => false,
        'show_ui'      => true,
        'show_in_menu' => true,
        'menu_icon'    => 'dashicons-email-alt',
        'supports'     => array( 'title', 'editor', 'custom-fields' ),
    ) );
}
add_action( 'init', 'london_college_register_messages_cpt' );

/**
 * 5. Procesamiento AJAX del formulario de contacto (Guarda en WP Admin y envía email)
 */
function london_college_handle_contact() {
    check_ajax_referer( 'london_college_contact_nonce', 'nonce' );

    $nombre   = isset( $_POST['nombre'] ) ? sanitize_text_field( wp_unslash( $_POST['nombre'] ) ) : '';
    $apellido = isset( $_POST['apellido'] ) ? sanitize_text_field( wp_unslash( $_POST['apellido'] ) ) : '';
    $email    = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
    $telefono = isset( $_POST['telefono'] ) ? sanitize_text_field( wp_unslash( $_POST['telefono'] ) ) : '';
    $asunto   = isset( $_POST['asunto'] ) ? sanitize_text_field( wp_unslash( $_POST['asunto'] ) ) : '';
    $mensaje  = isset( $_POST['mensaje'] ) ? sanitize_textarea_field( wp_unslash( $_POST['mensaje'] ) ) : '';

    if ( empty( $nombre ) || empty( $email ) || empty( $mensaje ) ) {
        wp_send_json_error( array( 'message' => 'Por favor completa los campos obligatorios.' ) );
    }

    $subject = sprintf( '[%s] %s %s (%s)', strtoupper( $asunto ), $nombre, $apellido, $email );
    $body    = "Nombre: {$nombre} {$apellido}\n";
    $body   .= "Email: {$email}\n";
    $body   .= "Teléfono: {$telefono}\n";
    $body   .= "Asunto: {$asunto}\n\n";
    $body   .= "Mensaje:\n{$mensaje}\n";

    // Guardar en el panel de WordPress (📩 Mensajes Web)
    wp_insert_post( array(
        'post_type'    => 'lc_mensaje',
        'post_title'   => $subject,
        'post_content' => $body,
        'post_status'  => 'publish',
    ) );

    // Enviar correo electrónico
    $to      = lc_option( 'lc_email', get_option( 'admin_email' ) );
    $headers = array( 'Content-Type: text/plain; charset=UTF-8', "Reply-To: {$nombre} <{$email}>" );
    wp_mail( $to, $subject, $body, $headers );

    wp_send_json_success( array( 'message' => '¡Mensaje enviado y registrado correctamente!' ) );
}
add_action( 'wp_ajax_london_college_contact', 'london_college_handle_contact' );
add_action( 'wp_ajax_nopriv_london_college_contact', 'london_college_handle_contact' );
