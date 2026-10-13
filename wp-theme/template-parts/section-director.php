<?php
/**
 * Sección 4: Palabras de Rectoría + Misión, Visión y Sedes
 */
$addr_main  = lc_option( 'lc_address_main', 'Gral. Arriagada #752, La Florida' );
$addr_med   = lc_option( 'lc_address_med', 'San José De La Estrella #603' );
$footer_rbd = lc_option( 'lc_footer_rbd', '🏛️ RBD MINEDUC Oficial' );
$dir_btn    = lc_resolve_url( lc_option( 'lc_dir_btn_url', '' ), 'sellos' );
?>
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
                        href="<?php echo esc_url( $dir_btn ); ?>"
                        class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-all shadow-sm bg-[#1B3A6B] hover:bg-[#142e54] text-white hover:shadow-md"
                    >
                        <span><?php echo esc_html( lc_option( 'lc_dir_btn_text', 'Conocer Ideario Valórico' ) ); ?></span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<?php if ( ! is_front_page() ) : ?>
<!-- Misión, Visión y Sedes Institucionales -->
<section class="py-20 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
    <div class="max-w-7xl mx-auto px-6 space-y-16">
        <div>
            <div class="text-center mb-12">
                <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">Horizonte Institucional</p>
                <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">Misión, Visión y Compromiso Público</h2>
            </div>

            <div class="grid md:grid-cols-3 gap-7">
                <div class="rounded-3xl p-8 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <h3 class="font-serif-prestige text-xl font-bold mb-3 text-[#0D2240] dark:text-white">Nuestra Misión</h3>
                    <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                        Brindar una educación humanista, laica y técnico-profesional de excelencia, 100% gratuita e inclusiva, formando personas íntegras con pensamiento crítico, valores cívicos y competencias para continuar estudios superiores o integrarse con éxito al mundo laboral.
                    </p>
                </div>

                <div class="rounded-3xl p-8 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <h3 class="font-serif-prestige text-xl font-bold mb-3 text-[#0D2240] dark:text-white">Nuestra Visión</h3>
                    <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                        Consolidarnos en la comuna de La Florida y la Región Metropolitana como una corporación educacional referente en formación valórica, convivencia acogedora e innovación pedagógica desde Enseñanza Básica hasta la Formación de Adultos.
                    </p>
                </div>

                <div class="rounded-3xl p-8 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <h3 class="font-serif-prestige text-xl font-bold mb-3 text-[#0D2240] dark:text-white">Gratuidad &amp; Tradición</h3>
                    <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                        Con más de 30 años de servicio continuo desde 1990 y reconocimiento oficial del Ministerio de Educación (<?php echo esc_html( $footer_rbd ); ?>), garantizamos educación 100% libre de copago para todas nuestras familias.
                    </p>
                </div>
            </div>
        </div>

        <div class="rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <span class="text-xs font-bold uppercase tracking-widest text-[#C41E24]">Infraestructura en La Florida</span>
                    <h3 class="font-serif-prestige text-2xl sm:text-3xl font-extrabold mt-1 text-[#0D2240] dark:text-white">Nuestras Sedes Educacionales</h3>
                </div>
                <span class="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 self-start">
                    2 Campus Activos en La Florida
                </span>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
                <div class="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                    <h4 class="font-serif-prestige font-bold text-base text-[#0D2240] dark:text-white">Sede Enseñanza Básica</h4>
                    <p class="text-xs text-[#C41E24] font-semibold mb-2"><?php echo esc_html( $addr_main ); ?></p>
                    <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                        Espacio diseñado especialmente para el ciclo básico (1° a 8° Básico), con aulas seguras, patio exclusivo, apoyo del Programa de Integración Escolar (PIE) y talleres formativos.
                    </p>
                </div>

                <div class="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                    <h4 class="font-serif-prestige font-bold text-base text-[#0D2240] dark:text-white">Sede Enseñanza Media TP &amp; Adultos</h4>
                    <p class="text-xs text-[#C41E24] font-semibold mb-2"><?php echo esc_html( $addr_med ); ?></p>
                    <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                        Equipamiento para Enseñanza Media Humanístico-Científica, talleres de las 3 especialidades Técnico-Profesionales (Gastronomía, RRHH y Contabilidad) y jornada vespertina de Adultos.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
<?php endif; ?>
