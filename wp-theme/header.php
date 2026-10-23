<?php
/**
 * Encabezado del tema Colegio London (TopBar + Navbar) — 100% Personalizable
 */
$college_name   = lc_option( 'lc_college_name', 'Colegio London' );
$college_sub    = lc_option( 'lc_college_sub', 'Centro Educacional' );
$phone          = lc_option( 'lc_phone', '+56 2 2282 3235' );
$phone_link     = lc_option( 'lc_phone_link', '+56222823235' );
$email          = lc_option( 'lc_email', 'contacto@londoncollege.cl' );
$location_short = lc_option( 'lc_location_short', 'La Florida, Santiago' );
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$logo_url       = get_template_directory_uri() . '/assets/images/logo-shield-prestige.svg';
$home_prefix    = is_front_page() ? '' : esc_url( home_url( '/' ) );
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Centro Educacional Colegio London — Institución 100% gratuita en La Florida, Santiago. Enseñanza Pre Básica, Básica, Media y Formación de Adultos con más de 30 años de experiencia.">
    <meta name="theme-color" content="#0D2240">
    <link rel="icon" type="image/svg+xml" href="<?php echo esc_url( get_template_directory_uri() . '/assets/images/favicon.svg' ); ?>">
    <?php wp_head(); ?>
</head>
<body <?php body_class( 'min-h-screen transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A] text-[#0D2240] dark:text-white' ); ?> id="lc-body">
<?php wp_body_open(); ?>

<!-- TopBar -->
<div class="bg-[#0D2240] text-white text-xs">
    <div class="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
        <div class="flex items-center gap-5 text-gray-300">
            <a href="tel:<?php echo esc_attr( $phone_link ); ?>" class="flex items-center gap-1.5 hover:text-white transition-colors">
                <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span><?php echo esc_html( $phone ); ?></span>
            </a>
            <a href="mailto:<?php echo esc_attr( $email ); ?>" class="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
                <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span><?php echo esc_html( $email ); ?></span>
            </a>
            <span class="hidden lg:flex items-center gap-1.5">
                <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                <span><?php echo esc_html( $location_short ); ?></span>
            </span>
        </div>

        <div class="flex items-center gap-3">
            <!-- Accesibilidad -->
            <div class="relative" id="a11y-wrapper">
                <button
                    type="button"
                    id="a11y-toggle"
                    class="flex items-center gap-1.5 hover:text-white text-gray-300 transition-colors cursor-pointer"
                    aria-label="Opciones de accesibilidad"
                >
                    <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
                    <span class="hidden sm:inline">Accesibilidad</span>
                </button>
                <div
                    id="a11y-menu"
                    class="hidden absolute right-0 top-full mt-2 w-44 bg-white text-slate-700 rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50"
                >
                    <button type="button" id="a11y-zoom-in" class="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50 cursor-pointer">
                        <svg class="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>
                        <span>Aumentar texto</span>
                    </button>
                    <button type="button" id="a11y-zoom-out" class="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-2 border-b border-gray-50 cursor-pointer">
                        <svg class="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="8" x2="14" y1="11" y2="11"/></svg>
                        <span>Reducir texto</span>
                    </button>
                    <button type="button" id="a11y-contrast" class="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-2 cursor-pointer">
                        <svg class="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/></svg>
                        <span id="a11y-contrast-label">Alto contraste</span>
                    </button>
                </div>
            </div>

            <span class="w-px h-3 bg-white/20"></span>

            <!-- Modo Oscuro / Claro -->
            <button
                type="button"
                id="theme-toggle"
                class="hover:text-white text-gray-300 transition-colors cursor-pointer"
                aria-label="Cambiar modo de color"
            >
                <svg id="theme-icon-moon" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                <svg id="theme-icon-sun" class="w-3.5 h-3.5 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            </button>
        </div>
    </div>
</div>

<!-- Navbar -->
<nav class="sticky top-0 z-50 backdrop-blur-lg border-b transition-colors duration-300 bg-white/95 dark:bg-[#0D1B2A]/95 border-gray-100 dark:border-white/5">
    <div class="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <!-- Logo -->
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="flex items-center gap-3.5 group">
            <div class="relative flex items-center justify-center shrink-0">
                <?php if ( has_custom_logo() ) : ?>
                    <?php
                    $custom_logo_id  = get_theme_mod( 'custom_logo' );
                    $custom_logo_src = wp_get_attachment_image_url( $custom_logo_id, 'full' );
                    ?>
                    <img
                        src="<?php echo esc_url( $custom_logo_src ); ?>"
                        alt="<?php echo esc_attr( $college_name ); ?>"
                        class="<?php echo esc_attr( lc_logo_size_class( 'nav' ) ); ?> object-contain drop-shadow-md group-hover:scale-110 group-hover:brightness-110 transition-all duration-300"
                    />
                <?php else : ?>
                    <img
                        src="<?php echo esc_url( $logo_url ); ?>"
                        alt="<?php echo esc_attr( $college_name ); ?>"
                        class="<?php echo esc_attr( lc_logo_size_class( 'nav' ) ); ?> object-contain drop-shadow-md group-hover:scale-110 group-hover:brightness-110 transition-all duration-300"
                    />
                <?php endif; ?>
            </div>
            <div>
                <div class="font-serif-prestige font-bold text-lg sm:text-xl tracking-wider leading-none text-[#0D2240] dark:text-white">
                    <?php echo esc_html( $college_name ); ?>
                </div>
                <div class="text-[10px] font-semibold tracking-[0.2em] uppercase mt-1 text-[#C41E24]">
                    <?php echo esc_html( $college_sub ); ?>
                </div>
            </div>
        </a>

        <!-- Desktop Links -->
        <div class="hidden lg:flex items-center gap-1.5">
            <?php
            $nav_items = array(
                array( 'label' => 'Inicio', 'href' => home_url( '/' ), 'active' => is_front_page() ),
                array( 'label' => 'Corporación', 'href' => lc_page_url( 'corporacion' ), 'active' => is_page( 'corporacion' ) || is_page_template( 'page-corporacion.php' ) ),
                array( 'label' => 'Admisión', 'href' => lc_page_url( 'admision' ), 'active' => is_page( 'admision' ) || is_page_template( 'page-admision.php' ) ),
                array( 'label' => 'Sellos', 'href' => lc_page_url( 'sellos' ), 'active' => is_page( 'sellos' ) || is_page_template( 'page-sellos.php' ) ),
                array( 'label' => 'PIE', 'href' => lc_page_url( 'pie' ), 'active' => is_page( 'pie' ) || is_page_template( 'page-pie.php' ) ),
                array( 'label' => 'Galería', 'href' => lc_page_url( 'galeria' ), 'active' => is_page( 'galeria' ) || is_page_template( 'page-galeria.php' ) ),
                array( 'label' => 'Comunidad', 'href' => lc_page_url( 'comunidad' ), 'active' => is_page( 'comunidad' ) || is_page_template( 'page-comunidad.php' ) ),
                array( 'label' => 'Contacto', 'href' => lc_page_url( 'contacto' ), 'active' => is_page( 'contacto' ) || is_page_template( 'page-contacto.php' ) ),
            );

            if ( has_nav_menu( 'primary' ) ) {
                wp_nav_menu( array(
                    'theme_location' => 'primary',
                    'container'      => false,
                    'menu_class'     => 'flex items-center gap-1.5 list-none m-0 p-0',
                    'fallback_cb'    => false,
                ) );
            } else {
                foreach ( $nav_items as $item ) :
                    $active_class = $item['active']
                        ? 'text-[#C41E24] font-bold bg-[#C41E24]/10'
                        : 'text-slate-600 dark:text-gray-300 hover:text-[#C41E24] hover:bg-black/5 dark:hover:bg-white/5';
                    ?>
                    <a
                        href="<?php echo esc_url( $item['href'] ); ?>"
                        class="px-3.5 py-2 rounded-lg text-sm font-medium transition-all relative <?php echo esc_attr( $active_class ); ?>"
                    >
                        <?php echo esc_html( $item['label'] ); ?>
                    </a>
                <?php endforeach;
            }
            ?>
        </div>

        <!-- Right side CTA & Hamburger -->
        <div class="flex items-center gap-2 sm:gap-3">
            <a
                href="<?php echo esc_url( lc_page_url( 'admision' ) ); ?>"
                class="text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl transition-all hidden sm:flex items-center gap-2 shadow-sm hover:shadow-md bg-gradient-to-r from-[#C41E24] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white"
            >
                <span>Admisión <?php echo esc_html( $admission_year ); ?></span>
            </a>

            <button
                type="button"
                id="mobile-menu-toggle"
                class="lg:hidden p-2 rounded-xl transition-colors hover:bg-gray-100 dark:hover:bg-white/10 text-slate-800 dark:text-white cursor-pointer"
                aria-label="Menú de navegación"
            >
                <svg id="mobile-icon-open" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
                <svg id="mobile-icon-close" class="w-6 h-6 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
        </div>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="lg:hidden overflow-hidden transition-all duration-300 max-h-0 opacity-0">
        <div class="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-white/5 bg-white dark:bg-[#0D1B2A]">
            <?php foreach ( $nav_items as $item ) : ?>
                <a
                    href="<?php echo esc_url( $item['href'] ); ?>"
                    class="mobile-nav-link block py-3.5 text-sm font-medium border-b last:border-b-0 transition-colors border-gray-50 dark:border-white/5 <?php echo $item['active'] ? 'text-[#C41E24] font-bold' : 'text-slate-700 dark:text-gray-200 hover:text-[#C41E24]'; ?>"
                >
                    <?php echo esc_html( $item['label'] ); ?>
                </a>
            <?php endforeach; ?>

            <a
                href="<?php echo esc_url( lc_page_url( 'admision' ) ); ?>"
                class="mobile-nav-link w-full mt-4 text-center text-sm font-bold px-6 py-3.5 rounded-xl transition-all block sm:hidden shadow-md bg-gradient-to-r from-[#C41E24] to-[#961217] text-white"
            >
                Postula a Admisión <?php echo esc_html( $admission_year ); ?>
            </a>
        </div>
    </div>
</nav>
