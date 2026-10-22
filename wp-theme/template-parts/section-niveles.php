<?php
/**
 * Sección 3: Oferta Formativa (Niveles Educativos)
 */
$niveles = array(
    array(
        'title'    => lc_option( 'lc_nivel_4_title', 'Enseñanza Pre Básica' ),
        'tag'      => lc_option( 'lc_nivel_4_tag', 'Pre Básica (NT1 y NT2) · 100% Gratuito' ),
        'desc'     => lc_option( 'lc_nivel_4_desc', 'Educación Parvularia para Nivel de Transición 1 y 2, con juego, lenguaje y un ambiente seguro antes de entrar a 1° Básico.' ),
        'color'    => lc_option( 'lc_nivel_4_color', '#0F6E56' ),
        'img'      => lc_option( 'lc_nivel_4_img', 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_4_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_resolve_url( lc_option( 'lc_nivel_4_btn_url', '' ), 'contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_4_feat1', 'NT1 (pre-kínder) y NT2 (kínder)' ),
            lc_option( 'lc_nivel_4_feat2', 'Juego, lenguaje y vínculo familiar' ),
            lc_option( 'lc_nivel_4_feat3', 'Transición acompañada a Enseñanza Básica' ),
        ) ),
    ),
    array(
        'title'    => lc_option( 'lc_nivel_1_title', 'Enseñanza Básica' ),
        'tag'      => lc_option( 'lc_nivel_1_tag', '1° a 8° Básico · 100% Gratuito' ),
        'desc'     => lc_option( 'lc_nivel_1_desc', 'Formación inicial con metodologías participativas, en un ambiente seguro y acogedor para nuestros estudiantes.' ),
        'color'    => lc_option( 'lc_nivel_1_color', '#1B3A6B' ),
        'img'      => lc_option( 'lc_nivel_1_img', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_1_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_resolve_url( lc_option( 'lc_nivel_1_btn_url', '' ), 'contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_1_feat1', 'Formación valórica y académica integral' ),
            lc_option( 'lc_nivel_1_feat2', 'Programa de Integración Escolar (PIE)' ),
            lc_option( 'lc_nivel_1_feat3', 'Talleres artísticos, deportivos y robótica' ),
        ) ),
    ),
    array(
        'title'    => lc_option( 'lc_nivel_2_title', 'Enseñanza Media' ),
        'tag'      => lc_option( 'lc_nivel_2_tag', 'Técnico-Profesional · 3 Modalidades' ),
        'desc'     => lc_option( 'lc_nivel_2_desc', 'Formación Técnico-Profesional en 3 modalidades: Gastronomía, Recursos Humanos y Contabilidad.' ),
        'color'    => lc_option( 'lc_nivel_2_color', '#C41E24' ),
        'img'      => lc_option( 'lc_nivel_2_img', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_2_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_resolve_url( lc_option( 'lc_nivel_2_btn_url', '' ), 'contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_2_feat1', 'Modalidades: Gastronomía, RRHH y Contabilidad' ),
            lc_option( 'lc_nivel_2_feat2', 'Convenios de práctica y titulación técnica' ),
            lc_option( 'lc_nivel_2_feat3', 'Preparación PAES y vocacional continua' ),
        ) ),
    ),
    array(
        'title'    => lc_option( 'lc_nivel_3_title', 'Formación de Adultos' ),
        'tag'      => lc_option( 'lc_nivel_3_tag', 'Jornada Vespertina · 2 Especialidades' ),
        'desc'     => lc_option( 'lc_nivel_3_desc', 'Nivelación de estudios en horario vespertino, con dos especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.' ),
        'color'    => lc_option( 'lc_nivel_3_color', '#D4A843' ),
        'img'      => lc_option( 'lc_nivel_3_img', 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&q=80' ),
        'btn_text' => lc_option( 'lc_nivel_3_btn_text', 'Consultar Postulación' ),
        'btn_url'  => lc_resolve_url( lc_option( 'lc_nivel_3_btn_url', '' ), 'contacto' ),
        'icon'     => '<svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        'features' => array_filter( array(
            lc_option( 'lc_nivel_3_feat1', 'Especialidad Cuidados del Adulto Mayor' ),
            lc_option( 'lc_nivel_3_feat2', 'Especialidad Manipulación de Alimentos' ),
            lc_option( 'lc_nivel_3_feat3', 'Horarios pensados para quienes trabajan' ),
        ) ),
    ),
);
?>
<section id="niveles" class="py-20 md:py-28 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
    <div class="max-w-7xl mx-auto px-6 reveal-group">
        <div class="text-center mb-16">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-3 text-[#C41E24]">
                <?php echo esc_html( lc_option( 'lc_niveles_kicker', 'Compromiso & Vocación' ) ); ?>
            </p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2240] dark:text-white">
                <?php echo esc_html( lc_option( 'lc_niveles_heading', 'Nuestra Oferta Formativa' ) ); ?>
            </h2>
            <div class="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full"></div>
        </div>

        <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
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

                            <div class="absolute bottom-4 left-5 right-4 flex items-center gap-3">
                                <div
                                    class="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                                    style="background-color: <?php echo esc_attr( $n['color'] ); ?>;"
                                >
                                    <?php echo $n['icon']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                                </div>
                                <h3 class="text-lg sm:text-xl font-bold text-white drop-shadow-md leading-tight"><?php echo esc_html( $n['title'] ); ?></h3>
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
