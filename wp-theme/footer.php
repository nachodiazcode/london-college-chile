<?php
/**
 * Pie de página del tema London College (Footer + ScrollToTop) — 100% Personalizable
 */
$college_name   = lc_option( 'lc_college_name', 'London College' );
$college_sub    = lc_option( 'lc_college_sub', 'Centro Educacional' );
$phone          = lc_option( 'lc_phone', '+56 2 2282 3235' );
$email          = lc_option( 'lc_email', 'contacto@londoncollege.cl' );
$addr_main      = lc_option( 'lc_address_main', 'Gral. Arriagada #752, La Florida' );
$addr_med       = lc_option( 'lc_address_med', 'San José De La Estrella #603' );
$schedule_short = lc_option( 'lc_schedule_short', 'Lun–Vie: 08:00–18:00' );
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$instagram      = lc_option( 'lc_instagram', 'https://www.instagram.com/londoncollege_oficial/' );
$facebook       = lc_option( 'lc_facebook', '#' );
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
                        class="w-12 h-12 object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300"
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
                    <a href="<?php echo esc_url( $instagram ); ?>" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#C41E24] flex items-center justify-center transition-all hover:scale-110" aria-label="Instagram">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                    </a>
                    <a href="<?php echo esc_url( $facebook ); ?>" class="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#1B3A6B] flex items-center justify-center transition-all hover:scale-110" aria-label="Facebook">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                    </a>
                </div>
            </div>

            <!-- Sedes -->
            <div>
                <h4 class="font-semibold mb-4 text-sm">Sedes</h4>
                <div class="space-y-3 text-sm text-gray-400">
                    <div>
                        <div class="font-medium text-gray-300">Sede Básica</div>
                        <div><?php echo esc_html( $addr_main ); ?></div>
                    </div>
                    <div>
                        <div class="font-medium text-gray-300">Sede Media</div>
                        <div><?php echo esc_html( $addr_med ); ?></div>
                    </div>
                    <div>
                        <div class="font-medium text-gray-300">Sede Adultos</div>
                        <div><?php echo esc_html( $addr_med ); ?></div>
                    </div>
                </div>
            </div>

            <!-- Enlaces -->
            <div>
                <h4 class="font-semibold mb-4 text-sm">Páginas Institucionales</h4>
                <ul class="space-y-2.5 text-sm text-gray-400">
                    <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="hover:text-white transition-colors">Inicio</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'corporacion' ) ); ?>" class="hover:text-white transition-colors">Corporación &amp; Rectoría</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'admision' ) ); ?>" class="hover:text-white transition-colors">Admisión <?php echo esc_html( $admission_year ); ?> &amp; Niveles</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'sellos' ) ); ?>" class="hover:text-white transition-colors">Sellos Educativos (PEI)</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'galeria' ) ); ?>" class="hover:text-white transition-colors">Galería de Imágenes</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'comunidad' ) ); ?>" class="hover:text-white transition-colors">Comunidad &amp; Portales</a></li>
                    <li><a href="<?php echo esc_url( lc_page_url( 'contacto' ) ); ?>" class="hover:text-white transition-colors">Contacto &amp; Sedes</a></li>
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
            <span class="mt-2 md:mt-0">La Florida, Santiago de Chile</span>
        </div>
    </div>
</footer>

<!-- ScrollToTop -->
<button
    type="button"
    id="scroll-to-top"
    aria-label="Volver arriba"
    class="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full text-white shadow-lg flex items-center justify-center transition-all duration-300 bg-[#C41E24] hover:bg-[#a81920] opacity-0 translate-y-4 pointer-events-none cursor-pointer"
>
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
</button>

<?php wp_footer(); ?>
</body>
</html>
