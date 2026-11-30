<?php
/**
 * Sección 2: Barra de Estadísticas (StatsBar)
 */
$stats = array(
    array(
        'n'     => lc_option( 'lc_stat_1_num', '550+' ),
        'n_key' => 'lc_stat_1_num',
        'label' => lc_option( 'lc_stat_1_label', 'Alumnos' ),
        'l_key' => 'lc_stat_1_label',
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    ),
    array(
        'n'     => lc_option( 'lc_stat_2_num', '3' ),
        'n_key' => 'lc_stat_2_num',
        'label' => lc_option( 'lc_stat_2_label', 'Modalidades TP' ),
        'l_key' => 'lc_stat_2_label',
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>',
    ),
    array(
        'n'     => lc_option( 'lc_stat_3_num', '75+' ),
        'n_key' => 'lc_stat_3_num',
        'label' => lc_option( 'lc_stat_3_label', 'Profesionales' ),
        'l_key' => 'lc_stat_3_label',
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    ),
    array(
        'n'     => lc_option( 'lc_stat_4_num', '30+' ),
        'n_key' => 'lc_stat_4_num',
        'label' => lc_option( 'lc_stat_4_label', 'Años en La Florida' ),
        'l_key' => 'lc_stat_4_label',
        'icon'  => '<svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
    ),
);
$spacing = is_front_page() ? 'pt-14 sm:pt-20 md:pt-24 pb-4 sm:pb-6' : 'py-6 sm:py-8';
?>
<section class="relative z-20 <?php echo esc_attr( $spacing ); ?> px-4 sm:px-6 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A] stats-bar">
    <div class="max-w-6xl mx-auto">
        <div class="overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0A192F] via-[#0D2240] to-[#0A192F] border border-amber-400/20 shadow-xl shadow-slate-950/15">
            <div class="grid grid-cols-2 md:grid-cols-4 stats-grid">
                <?php foreach ( $stats as $idx => $s ) : ?>
                    <?php
                    $dividers = '';
                    if ( 0 === $idx ) {
                        $dividers = 'border-b border-r border-white/10 md:border-b-0';
                    } elseif ( 1 === $idx ) {
                        $dividers = 'border-b border-white/10 md:border-b-0 md:border-r';
                    } elseif ( 2 === $idx ) {
                        $dividers = 'border-r border-white/10';
                    }
                    ?>
                    <div class="px-4 py-4 sm:px-6 sm:py-6 lg:py-7 flex flex-col items-center justify-center text-center transition-colors duration-300 hover:bg-white/[0.04] group <?php echo esc_attr( $dividers ); ?>">
                        <div class="mb-1.5 sm:mb-2.5 group-hover:scale-110 transition-transform">
                            <?php echo $s['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        </div>
                        <div class="font-serif-prestige text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-none stat-number">
                            <span class="text-amber-400" data-lc="<?php echo esc_attr( $s['n_key'] ); ?>"><?php echo esc_html( $s['n'] ); ?></span>
                        </div>
                        <div class="text-[11px] sm:text-xs md:text-sm text-slate-300 mt-1.5 sm:mt-2 font-medium tracking-wide stat-label leading-snug">
                            <span data-lc="<?php echo esc_attr( $s['l_key'] ); ?>"><?php echo esc_html( $s['label'] ); ?></span>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
</section>
