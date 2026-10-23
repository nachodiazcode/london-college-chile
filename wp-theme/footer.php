<?php
/**
 * Pie de página del tema Colegio London (Footer + ScrollToTop) — 100% Personalizable
 */
$college_name   = lc_option( 'lc_college_name', 'Colegio London' );
$college_sub    = lc_option( 'lc_college_sub', 'Centro Educacional' );
$phone          = lc_option( 'lc_phone', '+56 2 2282 3235' );
$email          = lc_option( 'lc_email', 'contacto@londoncollege.cl' );
$addr_main      = lc_option( 'lc_address_main', 'San José de la Estrella #603, La Florida' );
$schedule_short = lc_option( 'lc_schedule_short', 'Lun–Jue: 08:00–18:00 · Vie: 08:00–14:00' );
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$whatsapp        = lc_option( 'lc_whatsapp', '56939042370' );
$whatsapp_digits = preg_replace( '/\D+/', '', (string) $whatsapp );
$bot_questions   = lc_bot_questions();
$social_links   = lc_social_links();
$footer_desc    = lc_option( 'lc_footer_desc', 'Comunidad educativa laica y humanista, comprometida con el desarrollo integral y técnico de sus estudiantes desde 1990.' );
$footer_rbd     = lc_option( 'lc_footer_rbd', '🏛️ RBD MINEDUC Oficial' );
$logo_url       = get_template_directory_uri() . '/assets/images/logo-shield-prestige.svg';
$home_prefix    = is_front_page() ? '' : esc_url( home_url( '/' ) );
?>

<footer class="bg-gradient-to-b from-[#0A192F] to-[#060D17] text-white border-t border-amber-400/20">
    <div class="max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div class="grid md:grid-cols-4 gap-10">
            <!-- Brand -->
            <div class="md:col-span-1">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>#inicio" class="flex items-center gap-3 mb-4 group">
                    <img
                        src="<?php echo esc_url( $logo_url ); ?>"
                        alt="<?php echo esc_attr( $college_name ); ?>"
                        class="<?php echo esc_attr( lc_logo_size_class( 'footer' ) ); ?> object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                    />
                    <div>
                        <div class="font-serif-prestige font-bold text-lg leading-tight tracking-wider"><?php echo esc_html( $college_name ); ?></div>
                        <div class="text-[10px] text-amber-400/90 font-semibold tracking-[0.2em] uppercase"><?php echo esc_html( $college_sub ); ?></div>
                    </div>
                </a>
                <p class="text-sm text-slate-300 leading-relaxed font-light">
                    <?php echo esc_html( $footer_desc ); ?>
                </p>
                <div class="mt-4 pt-3 border-t border-white/10">
                    <span class="text-[11px] text-amber-300 font-medium inline-block bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-md">
                        <?php echo esc_html( $footer_rbd ); ?>
                    </span>
                </div>
                <div class="flex gap-3 mt-5">
                    <?php foreach ( $social_links as $social ) : ?>
                        <a href="<?php echo esc_url( $social['url'] ); ?>" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl bg-white/10 <?php echo esc_attr( $social['hover'] ); ?> flex items-center justify-center transition-all hover:scale-110" aria-label="<?php echo esc_attr( $social['label'] ); ?>">
                            <?php echo lc_social_icon( $social['label'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Sede -->
            <div>
                <h4 class="font-semibold mb-4 text-sm">Nuestra Sede</h4>
                <div class="space-y-3 text-sm text-gray-400">
                    <div>
                        <div class="font-medium text-gray-300">Pre Básica, Básica, Media y Adultos</div>
                        <div><?php echo esc_html( $addr_main ); ?></div>
                    </div>
                </div>
            </div>

            <!-- Enlaces -->
            <div>
                <h4 class="font-semibold mb-4 text-sm">Páginas Institucionales</h4>
                <ul class="space-y-2.5 text-sm text-gray-400">
                    <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="hover:text-white transition-colors">Inicio</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'corporacion' ) ); ?>" class="hover:text-white transition-colors">Corporación &amp; Dirección</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'admision' ) ); ?>" class="hover:text-white transition-colors">Admisión <?php echo esc_html( $admission_year ); ?> &amp; Niveles</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'sellos' ) ); ?>" class="hover:text-white transition-colors">Sellos Educativos (PEI)</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'pie' ) ); ?>" class="hover:text-white transition-colors">Programa de Integración (PIE)</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'galeria' ) ); ?>" class="hover:text-white transition-colors">Galería de Imágenes</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'comunidad' ) ); ?>" class="hover:text-white transition-colors">Comunidad &amp; Portales</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'contacto' ) ); ?>" class="hover:text-white transition-colors">Contacto &amp; Ubicación</a></li>
                </ul>
            </div>

            <!-- Contacto -->
            <div>
                <h4 class="font-semibold mb-4 text-sm">Contacto</h4>
                <div class="space-y-3 text-sm text-gray-400">
                    <div class="flex items-center gap-2">
                        <svg class="w-3.5 h-3.5 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        <span><?php echo esc_html( $phone ); ?></span>
                    </div>
                    <div class="flex items-center gap-2">
                        <svg class="w-3.5 h-3.5 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                        <span><?php echo esc_html( $email ); ?></span>
                    </div>
                    <div class="flex items-center gap-2">
                        <svg class="w-3.5 h-3.5 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        <span><?php echo esc_html( $schedule_short ); ?></span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Copyright -->
    <div class="border-t border-white/10">
        <div class="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
            <span>© <?php echo esc_html( date( 'Y' ) ); ?> <?php echo esc_html( $college_sub . ' ' . $college_name ); ?>. Todos los derechos reservados.</span>
            <span class="mt-2 md:mt-0 flex items-center gap-3">
                <a href="https://wordpress.org/" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">WordPress.org</a>
                <span>La Florida, Santiago de Chile</span>
            </span>
        </div>
    </div>
</footer>

<?php lc_render_social_rail( 'fixed' ); ?>

<div id="lc-bot" class="print:hidden">
    <section
        id="lc-bot-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="lc-bot-title"
        class="fixed bottom-40 right-4 z-[60] hidden max-h-[min(32rem,70vh)] w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:right-6"
    >
        <header class="flex items-start justify-between gap-3 bg-[#0D2240] px-4 py-3 text-white">
            <div>
                <p id="lc-bot-title" class="text-sm font-bold">Asistente <?php echo esc_html( $college_name ); ?></p>
                <p class="text-[11px] text-white/70">Responde con la información del colegio</p>
            </div>
            <button type="button" id="lc-bot-close" aria-label="Cerrar asistente" class="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
        </header>
        <div id="lc-bot-log" class="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            <p id="lc-bot-hint" class="text-xs leading-relaxed text-slate-500">Elige una pregunta o escribe la tuya.</p>
            <div class="flex flex-wrap gap-2">
                <?php foreach ( $bot_questions as $item ) : ?>
                    <button type="button" class="lc-bot-q rounded-full border border-slate-200 px-3 py-1.5 text-left text-[11px] font-semibold text-[#0D2240] hover:border-[#C41E24] hover:text-[#C41E24]" data-question="<?php echo esc_attr( $item['question'] ); ?>">
                        <?php echo esc_html( $item['question'] ); ?>
                    </button>
                <?php endforeach; ?>
            </div>
            <p id="lc-bot-pending" class="hidden text-[11px] text-slate-400">Escribiendo…</p>
        </div>
        <form id="lc-bot-form" class="flex items-center gap-2 border-t border-slate-100 px-3 py-3">
            <input id="lc-bot-input" maxlength="500" placeholder="Escribe tu consulta" aria-label="Escribe tu consulta" class="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#2271b1]" />
            <button type="submit" aria-label="Enviar consulta" class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C41E24] text-white disabled:opacity-40">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </button>
        </form>
        <?php if ( $whatsapp_digits ) : ?>
            <a href="https://wa.me/<?php echo esc_attr( $whatsapp_digits ); ?>" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 border-t border-slate-100 px-3 py-2.5 text-[11px] font-bold text-[#128C7E] hover:bg-slate-50">
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                También por WhatsApp
            </a>
        <?php endif; ?>
    </section>
    <button
        type="button"
        id="lc-bot-toggle"
        aria-expanded="false"
        aria-label="Abrir asistente"
        title="Asistente"
        class="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/25 transition-all hover:scale-105 hover:bg-[#20bd5a]"
    >
        <svg id="lc-bot-icon-bot" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
        <svg id="lc-bot-icon-close" class="hidden h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
    </button>
</div>

<!-- ScrollToTop -->
<button
    type="button"
    id="scroll-to-top"
    aria-label="Volver arriba"
    class="fixed bottom-44 right-6 z-50 w-11 h-11 rounded-full text-white shadow-lg flex items-center justify-center transition-all duration-300 bg-[#C41E24] hover:bg-[#a81920] opacity-0 translate-y-4 pointer-events-none cursor-pointer"
>
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
</button>

<?php wp_footer(); ?>
</body>
</html>
