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
$overlap = is_front_page() ? '-mt-8 sm:-mt-12' : 'py-10';
?>
<section class="relative z-20 <?php echo esc_attr( $overlap ); ?> px-4 sm:px-6 stats-bar">
    <div class="max-w-6xl mx-auto">
        <div class="bg-gradient-to-b from-[#0A192F] via-[#0E2342] to-[#0A192F] border border-amber-400/25 rounded-2xl sm:rounded-3xl shadow-2xl shadow-slate-950/40 p-4 sm:p-6 lg:p-7 backdrop-blur-xl">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 stats-grid">
                <?php foreach ( $stats as $s ) : ?>
                    <div class="bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/30 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col items-center text-center transition-all duration-300 group shadow-inner">
                        <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-2.5 sm:mb-3 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all">
                            <?php echo $s['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        </div>
                        <div class="font-serif-prestige text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight stat-number">
                            <span class="text-amber-400" data-lc="<?php echo esc_attr( $s['n_key'] ); ?>"><?php echo esc_html( $s['n'] ); ?></span>
                        </div>
                        <div class="text-[11px] sm:text-xs md:text-sm text-slate-300 mt-1 sm:mt-1.5 font-medium tracking-wide stat-label leading-tight">
                            <span data-lc="<?php echo esc_attr( $s['l_key'] ); ?>"><?php echo esc_html( $s['label'] ); ?></span>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
</section>
