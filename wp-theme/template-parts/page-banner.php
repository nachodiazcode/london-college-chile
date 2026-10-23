<?php
/**
 * Cabecera institucional para páginas interiores (Page Banner + Breadcrumb)
 */
$breadcrumb     = isset( $args['breadcrumb'] ) ? $args['breadcrumb'] : get_the_title();
$badge          = isset( $args['badge'] ) ? $args['badge'] : 'Centro Educacional Colegio London';
$title          = isset( $args['title'] ) ? $args['title'] : get_the_title();
$subtitle       = isset( $args['subtitle'] ) ? $args['subtitle'] : '';
$college_name   = lc_option( 'lc_college_name', 'Colegio London' );
$hero_badge_1   = lc_option( 'lc_hero_badge_1', '100% Gratuito' );
$location_short = lc_option( 'lc_location_short', 'La Florida, Santiago' );
$logo_url       = get_template_directory_uri() . '/assets/images/logo-shield-prestige.svg';
?>
<section class="relative overflow-hidden bg-gradient-to-r from-[#0A192F] via-[#0D2240] to-[#1B3A6B] text-white py-14 sm:py-20 border-b border-amber-400/20">
    <div class="absolute -top-24 -right-24 w-96 h-96 bg-[#C41E24]/15 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-xs text-slate-300 mb-5">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="hover:text-amber-300 transition-colors font-medium">Inicio</a>
            <span class="text-slate-500">/</span>
            <span class="text-amber-300 font-semibold"><?php echo esc_html( $breadcrumb ); ?></span>
        </div>

        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="max-w-3xl">
                <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-amber-400/30 rounded-full px-3.5 py-1 text-xs font-semibold text-amber-300 mb-4">
                    <span>✨ <?php echo esc_html( $badge ); ?></span>
                </div>
                <h1 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-3">
                    <?php echo esc_html( $title ); ?>
                </h1>
                <?php if ( $subtitle ) : ?>
                    <p class="text-sm sm:text-base md:text-lg text-slate-200 font-light leading-relaxed max-w-2xl">
                        <?php echo esc_html( $subtitle ); ?>
                    </p>
                <?php endif; ?>
            </div>

            <div class="hidden lg:flex items-center gap-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 shrink-0">
                <img src="<?php echo esc_url( $logo_url ); ?>" alt="<?php echo esc_attr( $college_name ); ?>" class="<?php echo esc_attr( lc_logo_size_class( 'banner' ) ); ?> object-contain drop-shadow-md" />
                <div>
                    <div class="font-serif-prestige font-bold text-sm text-white"><?php echo esc_html( $college_name ); ?></div>
                    <div class="text-[11px] text-amber-300 font-medium"><?php echo esc_html( $hero_badge_1 ); ?></div>
                    <div class="text-[11px] text-slate-300"><?php echo esc_html( $location_short ); ?></div>
                </div>
            </div>
        </div>
        <?php lc_render_social_rail( 'inline' ); ?>
    </div>
</section>
