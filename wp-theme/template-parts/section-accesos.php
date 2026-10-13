<?php
/**
 * Sección 6: Accesos Rápidos + Documentación Oficial y Estamentos
 */
$quick_access = array(
    array(
        'label'    => lc_option( 'lc_acceso_1_label', 'UTP' ),
        'subtitle' => lc_option( 'lc_acceso_1_sub', 'Planificación & Currículum' ),
        'url'      => lc_resolve_url( lc_option( 'lc_acceso_1_url', '' ), 'contacto' ),
        'color'    => 'from-[#1B3A6B] to-[#2a5490]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    ),
    array(
        'label'    => lc_option( 'lc_acceso_2_label', 'Estudiantes' ),
        'subtitle' => lc_option( 'lc_acceso_2_sub', 'Aula Virtual & Calificaciones' ),
        'url'      => lc_resolve_url( lc_option( 'lc_acceso_2_url', '' ), 'contacto' ),
        'color'    => 'from-[#C41E24] to-[#e03038]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    ),
    array(
        'label'    => lc_option( 'lc_acceso_3_label', 'Convivencia' ),
        'subtitle' => lc_option( 'lc_acceso_3_sub', 'Orientación & Mediación Escolar' ),
        'url'      => lc_resolve_url( lc_option( 'lc_acceso_3_url', '' ), 'contacto' ),
        'color'    => 'from-[#1B3A6B] to-[#2a5490]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    ),
    array(
        'label'    => lc_option( 'lc_acceso_4_label', 'Apoderados' ),
        'subtitle' => lc_option( 'lc_acceso_4_sub', 'Circulares & Reuniones' ),
        'url'      => lc_resolve_url( lc_option( 'lc_acceso_4_url', '' ), 'contacto' ),
        'color'    => 'from-[#C41E24] to-[#e03038]',
        'icon'     => '<svg class="w-7 h-7 text-white drop-shadow-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    ),
);
?>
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

<!-- Documentación Oficial y Estamentos -->
<section class="py-20 transition-colors duration-300 bg-white dark:bg-[#0F2133]">
    <div class="max-w-7xl mx-auto px-6 space-y-14">
        <div class="text-center">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">Transparencia &amp; Normativa Escolar</p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">Reglamentos y Documentación Oficial</h2>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <?php
            $docs = array(
                array( 'title' => 'Proyecto Educativo Institucional (PEI)', 'cat' => 'Documento Rector MINEDUC', 'desc' => 'Principios pedagógicos, misión, visión, sellos educativos y perfiles de egreso del establecimiento.' ),
                array( 'title' => 'Reglamento Interno y de Convivencia (RICE)', 'cat' => 'Normativa & Protocolos', 'desc' => 'Derechos y deberes de la comunidad escolar, normas de buena convivencia y protocolos de actuación.' ),
                array( 'title' => 'Reglamento de Evaluación y Promoción', 'cat' => 'Decreto 67 MINEDUC', 'desc' => 'Criterios de evaluación formativa y sumativa, requisitos de asistencia y promoción escolar.' ),
                array( 'title' => 'Plan de Mejoramiento Educativo (PME)', 'cat' => 'Gestión Pedagógica', 'desc' => 'Acciones estratégicas en gestión pedagógica, liderazgo, convivencia escolar y recursos educativos.' ),
            );
            foreach ( $docs as $d ) :
                ?>
                <div class="rounded-3xl p-6 border border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] flex flex-col justify-between">
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-[#C41E24]"><?php echo esc_html( $d['cat'] ); ?></span>
                        <h3 class="font-serif-prestige text-base font-bold mt-1 mb-2 text-[#0D2240] dark:text-white"><?php echo esc_html( $d['title'] ); ?></h3>
                        <p class="text-xs leading-relaxed text-slate-600 dark:text-gray-300"><?php echo esc_html( $d['desc'] ); ?></p>
                    </div>
                    <a href="<?php echo esc_url( lc_page_url( 'contacto' ) ); ?>" class="mt-5 pt-3 border-t border-slate-100 dark:border-white/10 text-xs font-bold text-[#1B3A6B] dark:text-amber-300 hover:text-[#C41E24] flex items-center justify-between">
                        <span>Solicitar en Secretaría</span>
                        <span>→</span>
                    </a>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>
