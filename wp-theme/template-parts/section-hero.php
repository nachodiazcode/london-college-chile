<?php
/**
 * Sección 1: Hero Carousel Principal
 */
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$logo_url       = get_template_directory_uri() . '/assets/images/logo-shield-prestige.svg';

$slides = array(
    array(
        'img'      => lc_option( 'lc_slide_1_img', 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80' ),
        'title'    => lc_option( 'lc_slide_1_title', 'Formando Personas con Valores' ),
        'subtitle' => lc_option( 'lc_slide_1_subtitle', 'Más de 30 años educando en La Florida con compromiso y excelencia.' ),
    ),
    array(
        'img'      => lc_option( 'lc_slide_2_img', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80' ),
        'title'    => lc_option( 'lc_slide_2_title', 'Educación Humanística-Científica y Técnico-Profesional' ),
        'subtitle' => lc_option( 'lc_slide_2_subtitle', 'Contribuimos a la formación integral de estudiantes que optan libremente por la superación.' ),
    ),
    array(
        'img'      => lc_option( 'lc_slide_3_img', 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=80' ),
        'title'    => lc_option( 'lc_slide_3_title', 'Admisión ' . $admission_year . ' Abierta' ),
        'subtitle' => lc_option( 'lc_slide_3_subtitle', 'Institución 100% gratuita. Pre Básica (NT1 y NT2), Básica, Media y Educación de Adultos.' ),
    ),
);

$btn1_url = lc_resolve_url( lc_option( 'lc_hero_btn1_url', '' ), 'contacto' );
$btn2_url = lc_resolve_url( lc_option( 'lc_hero_btn2_url', '' ), 'admision' );
?>
<section id="inicio" class="relative">
    <div class="relative flex min-h-[max(560px,calc(100svh-6.8125rem))] md:min-h-[max(620px,min(820px,calc(100svh-6.8125rem)))] overflow-hidden">
        <?php foreach ( $slides as $i => $s ) : ?>
            <div
                data-hero-slide="<?php echo esc_attr( $i ); ?>"
                data-title="<?php echo esc_attr( $s['title'] ); ?>"
                data-subtitle="<?php echo esc_attr( $s['subtitle'] ); ?>"
                data-lc-title="lc_slide_<?php echo esc_attr( $i + 1 ); ?>_title"
                data-lc-subtitle="lc_slide_<?php echo esc_attr( $i + 1 ); ?>_subtitle"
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
        <div class="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 flex items-center pt-10 pb-20 sm:py-16">
            <div class="hero-copy max-w-2xl" data-long="0">
                <!-- Accreditation Badge -->
                <div class="hero-badge inline-flex items-center gap-2 bg-[#0D2240]/85 backdrop-blur-md border border-amber-400/30 rounded-full pl-2 pr-3.5 sm:pr-4 py-1.5 mb-5 sm:mb-6 shadow-lg shadow-black/20 hover:border-amber-400/50 transition-all max-w-full">
                    <img src="<?php echo esc_url( $logo_url ); ?>" alt="" class="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0 drop-shadow-sm" />
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                    <span class="text-[11px] sm:text-xs font-semibold text-white tracking-wide truncate">
                        <span data-lc="lc_hero_badge_1"><?php echo esc_html( lc_option( 'lc_hero_badge_1', '100% Gratuito' ) ); ?></span>
                        <span class="text-amber-300 font-normal" data-lc="lc_hero_badge_2"><?php echo esc_html( lc_option( 'lc_hero_badge_2', '· Reconocido MINEDUC' ) ); ?></span>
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
                        href="<?php echo esc_url( $btn1_url ); ?>"
                        class="hero-cta group bg-gradient-to-r from-[#C41E24] via-[#b8181e] to-[#961217] hover:from-[#d62830] hover:to-[#a9171d] text-white px-6 sm:px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-red-900/40 hover:shadow-xl hover:scale-[1.02] text-center"
                    >
                        <span data-lc="lc_hero_btn1_text"><?php echo esc_html( lc_option( 'lc_hero_btn1_text', 'Postula a Admisión ' . $admission_year ) ); ?></span>
                        <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </a>
                    <a
                        href="<?php echo esc_url( $btn2_url ); ?>"
                        class="hero-cta-sec bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 hover:border-white/40 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:scale-[1.02] text-center justify-center"
                    >
                        <span data-lc="lc_hero_btn2_text"><?php echo esc_html( lc_option( 'lc_hero_btn2_text', 'Explorar Niveles' ) ); ?></span>
                    </a>
                </div>
                <?php lc_render_social_rail( 'flow' ); ?>
            </div>
        </div>

        <?php lc_render_social_rail( 'hero' ); ?>

        <!-- Navigation arrows -->
        <button type="button" id="hero-prev" aria-label="Slide anterior" class="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md items-center justify-center text-white transition-all hover:scale-105 cursor-pointer">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button type="button" id="hero-next" aria-label="Siguiente slide" class="hidden md:flex absolute right-[4.5rem] top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md items-center justify-center text-white transition-all hover:scale-105 cursor-pointer">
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
