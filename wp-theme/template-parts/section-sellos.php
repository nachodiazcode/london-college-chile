<?php
/**
 * Sección 5: Sellos Educativos + Pilares PEI
 */
$sello_defaults = array(
    1 => array( 'Acogedora y Familiar', 'Comunidad que fomenta el sentimiento de pertenencia, donde todos son bienvenidos.' ),
    2 => array( 'Calidad Académica', 'Sólida formación con desarrollo de habilidades sociales, afectivas e intelectuales.' ),
    3 => array( 'Compromiso', 'Seguimiento y apoyo continuo en toda la trayectoria escolar de cada estudiante.' ),
    4 => array( 'Comunidad Participativa', 'Protagonismo a través de cultura, arte, deporte, talentos y concursos.' ),
);
$sello_icons = array(
    '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    '<svg class="w-6 h-6 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
);
$sellos = array();
for ( $i = 1; $i <= 12; $i++ ) {
    $fallback_title = isset( $sello_defaults[ $i ] ) ? $sello_defaults[ $i ][0] : '';
    $fallback_text  = isset( $sello_defaults[ $i ] ) ? $sello_defaults[ $i ][1] : '';
    $title          = trim( (string) lc_option( "lc_sello_{$i}_title", $fallback_title ) );
    if ( '' === $title ) {
        continue;
    }
    $sellos[] = array(
        'title' => $title,
        'text'  => lc_option( "lc_sello_{$i}_text", $fallback_text ),
        'icon'  => $sello_icons[ ( $i - 1 ) % 4 ],
    );
}
$sellos_grid = ( count( $sellos ) % 4 === 0 ) ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
?>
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

        <div class="grid <?php echo esc_attr( $sellos_grid ); ?> gap-6">
            <?php foreach ( $sellos as $idx => $s ) : ?>
                <div class="bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/40 rounded-3xl p-7 transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-500/5 relative flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between mb-6">
                            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-500/10 border border-amber-400/30 flex items-center justify-center group-hover:scale-110 group-hover:border-amber-400/60 transition-all shadow-inner">
                                <?php echo $s['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            </div>
                            <span class="text-[11px] font-mono font-semibold text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                                <?php echo esc_html( str_pad( (string) ( $idx + 1 ), 2, '0', STR_PAD_LEFT ) ); ?>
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

<!-- Pilares PEI y Apoyo PIE -->
<section class="py-20 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">Proyecto Educativo Institucional (PEI)</p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">Acompañamiento Integral en Toda la Trayectoria</h2>
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
            <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                <h3 class="font-serif-prestige text-lg font-bold mb-2 text-[#0D2240] dark:text-white">Programa de Integración Escolar (PIE)</h3>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">Equipo multidisciplinario de educadores diferenciales, psicólogos, fonoaudiólogos y psicopedagogos que acompañan el aprendizaje dentro y fuera del aula.</p>
            </div>
            <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                <h3 class="font-serif-prestige text-lg font-bold mb-2 text-[#0D2240] dark:text-white">Convivencia Escolar &amp; Buen Trato</h3>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">Protocolos preventivos, mediación escolar y talleres socioemocionales que aseguran un clima de respeto, acogida y seguridad para cada estudiante.</p>
            </div>
            <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                <h3 class="font-serif-prestige text-lg font-bold mb-2 text-[#0D2240] dark:text-white">Formación Ciudadana y Laica</h3>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">Promovemos el pluralismo, la democracia estudiantil, el respeto a la diversidad y el compromiso con el entorno social y medioambiental de La Florida.</p>
            </div>
            <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                <h3 class="font-serif-prestige text-lg font-bold mb-2 text-[#0D2240] dark:text-white">Vida Saludable, Arte y Deporte</h3>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">Academias extraprogramáticas deportivas, artísticas, musicales y científicas que potencian los talentos e intereses personales de nuestros alumnos.</p>
            </div>
        </div>
    </div>
</section>
