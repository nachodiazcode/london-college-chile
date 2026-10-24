<?php
/**
 * Sección 7: Proceso de Admisión (CTA 3 Pasos)
 */
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$whatsapp       = lc_option( 'lc_whatsapp', '56939042370' );
$logo_url       = get_template_directory_uri() . '/assets/images/logo-shield-prestige.svg';
$contacto_url   = lc_page_url( 'contacto' );
?>
<section class="relative py-20 md:py-28 overflow-hidden cta-section bg-gradient-to-r from-[#961217] via-[#C41E24] to-[#1B3A6B]">
    <div class="absolute top-1/2 -left-20 -translate-y-1/2 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 bg-[#0A192F]/40 rounded-full blur-3xl pointer-events-none"></div>

    <div class="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div class="flex justify-center mb-6">
            <div id="lc-cta-logo" data-size="<?php echo esc_attr( lc_sanitize_logo_size( get_theme_mod( 'lc_cta_logo_size', 'md' ) ) ); ?>" class="<?php echo esc_attr( lc_logo_size_class( 'cta' ) ); ?> bg-white/15 backdrop-blur-md border border-white/30 shadow-2xl flex items-center justify-center hover:scale-105 transition-transform duration-300">
                <img src="<?php echo esc_url( $logo_url ); ?>" alt="Colegio London" class="w-full h-full object-contain drop-shadow-lg" />
            </div>
        </div>

        <div class="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-amber-200 mb-5">
            <span><?php echo esc_html( lc_option( 'lc_cta_badge', '✨ Proceso de Admisión ' . $admission_year . ' Abierto' ) ); ?></span>
        </div>

        <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight cta-heading drop-shadow-md">
            <?php echo esc_html( lc_option( 'lc_cta_heading', 'Sé Parte de la Familia Colegio London' ) ); ?>
        </h2>
        <p class="text-base sm:text-lg text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed cta-subheading">
            <?php echo esc_html( lc_option( 'lc_cta_subheading', 'Educación 100% gratuita, valores sólidos y excelencia técnico-profesional en La Florida. Sigue estos 3 sencillos pasos:' ) ); ?>
        </p>

        <!-- 3 Step Roadmap -->
        <div class="grid sm:grid-cols-3 gap-4 mb-10 text-left">
            <div class="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
                <div class="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 01</div>
                <div class="text-white font-bold text-base mb-1"><?php echo esc_html( lc_option( 'lc_cta_step1_title', 'Postulación SAE' ) ); ?></div>
                <p class="text-xs text-white/80 leading-relaxed"><?php echo esc_html( lc_option( 'lc_cta_step1_desc', 'Inscribe a tu hijo(a) mediante la plataforma oficial del MINEDUC seleccionando nuestro establecimiento.' ) ); ?></p>
            </div>

            <div class="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
                <div class="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 02</div>
                <div class="text-white font-bold text-base mb-1"><?php echo esc_html( lc_option( 'lc_cta_step2_title', 'Recepción & Guía' ) ); ?></div>
                <p class="text-xs text-white/80 leading-relaxed"><?php echo esc_html( lc_option( 'lc_cta_step2_desc', 'Nuestro equipo te contactará para guiarte en los antecedentes y documentación requerida.' ) ); ?></p>
            </div>

            <div class="bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-black/30 transition-all">
                <div class="text-amber-300 font-mono text-xs font-bold uppercase tracking-wider mb-1">Paso 03</div>
                <div class="text-white font-bold text-base mb-1"><?php echo esc_html( lc_option( 'lc_cta_step3_title', 'Matrícula Gratuita' ) ); ?></div>
                <p class="text-xs text-white/80 leading-relaxed"><?php echo esc_html( lc_option( 'lc_cta_step3_desc', 'Formaliza la matrícula sin costo alguno e integra a tu familia a nuestro proyecto educativo.' ) ); ?></p>
            </div>
        </div>

        <!-- Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
                href="<?php echo esc_url( $contacto_url ); ?>"
                class="cta-btn-primary w-full sm:w-auto bg-white text-[#961217] px-8 py-4 rounded-xl text-sm font-bold hover:bg-amber-50 transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2 group"
            >
                <span><?php echo esc_html( lc_option( 'lc_cta_btn1_text', 'Iniciar Consulta de Admisión' ) ); ?></span>
                <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a
                href="https://wa.me/<?php echo esc_attr( $whatsapp ); ?>"
                target="_blank"
                rel="noopener noreferrer"
                class="cta-btn-secondary w-full sm:w-auto bg-black/25 hover:bg-black/40 border-2 border-white/40 text-white px-8 py-4 rounded-xl text-sm font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
                <span><?php echo esc_html( lc_option( 'lc_cta_btn2_text', 'Consultar por WhatsApp' ) ); ?></span>
            </a>
        </div>
    </div>
</section>
