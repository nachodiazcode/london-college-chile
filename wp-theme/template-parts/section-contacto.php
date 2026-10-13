<?php
/**
 * Sección 8: Canales de Contacto, Sedes y Mapa
 */
$phone          = lc_option( 'lc_phone', '+56 2 2282 3235' );
$phone_link     = lc_option( 'lc_phone_link', '+56222823235' );
$whatsapp       = lc_option( 'lc_whatsapp', '56222823235' );
$email          = lc_option( 'lc_email', 'contacto@londoncollege.cl' );
$addr_main      = lc_option( 'lc_address_main', 'Gral. Arriagada #752, La Florida' );
$addr_med       = lc_option( 'lc_address_med', 'San José De La Estrella #603' );
$schedule       = lc_option( 'lc_schedule', 'Lunes a Viernes: 08:00 a 17:30 hrs' );
$admission_year = lc_option( 'lc_admission_yr', '2027' );
$map_url        = lc_option( 'lc_map_url', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.7!2d-70.58!3d-33.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLTMzLjUyLC03MC41OA!5e0!3m2!1ses!2scl!4v1' );
?>
<section id="contacto" class="py-20 md:py-28 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0D1B2A]">
    <div class="max-w-7xl mx-auto px-6 reveal-group">
        <div class="text-center mb-16">
            <p class="text-xs sm:text-sm font-bold text-[#C41E24] tracking-[0.25em] uppercase mb-3 contact-badge">
                <?php echo esc_html( lc_option( 'lc_contact_kicker', 'Atención a la Comunidad' ) ); ?>
            </p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2240] dark:text-white">
                <?php echo esc_html( lc_option( 'lc_contact_heading', 'Canales de Contacto & Admisión' ) ); ?>
            </h2>
            <div class="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full"></div>
            <p class="mt-4 text-slate-600 dark:text-gray-300 max-w-xl mx-auto text-sm sm:text-base font-light">
                <?php echo esc_html( lc_option( 'lc_contact_subheading', 'Estamos a tu disposición para orientarte sobre vacantes, requisitos y visitas guiadas a nuestras sedes.' ) ); ?>
            </p>
        </div>

        <div class="grid lg:grid-cols-5 gap-10">
            <!-- Contact Info -->
            <div class="lg:col-span-2 space-y-6">
                <div class="bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-6 contact-card shadow-sm">
                    <div class="flex items-start gap-4">
                        <div class="w-11 h-11 rounded-2xl bg-[#C41E24]/10 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5 text-[#C41E24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        </div>
                        <div>
                            <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Central Telefónica</h4>
                            <a href="tel:<?php echo esc_attr( $phone_link ); ?>" class="text-sm text-slate-600 dark:text-gray-300 hover:text-[#C41E24] transition-colors font-medium"><?php echo esc_html( $phone ); ?></a>
                            <p class="text-[11px] text-slate-400 mt-0.5">Línea directa secretaría académica</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-4">
                        <div class="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5 text-[#1B3A6B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                        </div>
                        <div>
                            <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Correo Electrónico</h4>
                            <a href="mailto:<?php echo esc_attr( $email ); ?>" class="text-sm text-slate-600 dark:text-gray-300 hover:text-[#C41E24] transition-colors font-medium"><?php echo esc_html( $email ); ?></a>
                            <p class="text-[11px] text-slate-400 mt-0.5">Respuestas en menos de 24h hábiles</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-4">
                        <div class="w-11 h-11 rounded-2xl bg-amber-400/10 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        </div>
                        <div>
                            <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Horario de Atención</h4>
                            <p class="text-sm text-slate-600 dark:text-gray-300 font-medium"><?php echo esc_html( $schedule ); ?></p>
                            <p class="text-[11px] text-slate-400 mt-0.5">Atención continuada presencial y remota</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-4">
                        <div class="w-11 h-11 rounded-2xl bg-[#1B3A6B]/10 flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5 text-[#1B3A6B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                        </div>
                        <div>
                            <h4 class="font-serif-prestige font-bold text-sm text-[#0D2240] dark:text-white">Sede Básica &amp; Sede Media</h4>
                            <p class="text-sm text-slate-600 dark:text-gray-300 font-medium"><?php echo esc_html( $addr_main ); ?></p>
                            <p class="text-xs text-slate-500 dark:text-gray-400 mt-0.5"><?php echo esc_html( $addr_med ); ?></p>
                        </div>
                    </div>
                </div>

                <!-- WhatsApp CTA -->
                <a
                    href="https://wa.me/<?php echo esc_attr( $whatsapp ); ?>"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-3xl p-5 sm:p-6 transition-all group whatsapp-btn shadow-lg shadow-green-900/10 hover:shadow-xl hover:scale-[1.02]"
                >
                    <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                        </svg>
                    </div>
                    <div class="flex-1">
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-sm sm:text-base">WhatsApp Institucional</span>
                            <span class="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        </div>
                        <div class="text-xs text-white/90 font-light">Asistencia rápida para postulaciones y consultas</div>
                    </div>
                </a>

                <!-- Map -->
                <div class="rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 h-52 map-box shadow-sm">
                    <iframe
                        src="<?php echo esc_url( $map_url ); ?>"
                        width="100%"
                        height="100%"
                        style="border: 0;"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        title="Ubicación London College"
                    ></iframe>
                </div>
            </div>

            <!-- Contact Form -->
            <div class="lg:col-span-3 bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-2xl p-8 contact-form-card">
                <div id="lc-contact-success" class="hidden h-full flex-col items-center justify-center text-center py-12">
                    <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <svg class="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </div>
                    <h3 class="text-xl font-bold mb-2 text-[#0D2240] dark:text-white">¡Mensaje Enviado!</h3>
                    <p class="text-slate-600 dark:text-gray-300">Te contactaremos pronto. Gracias por tu interés.</p>
                </div>

                <?php
                $input_class = 'w-full px-4 py-3.5 rounded-xl border text-base sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#C41E24]/30 focus:border-[#C41E24] contact-input bg-slate-50 dark:bg-[#0A192F] border-gray-200 dark:border-white/10 text-slate-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:bg-white';
                ?>
                <form id="lc-contact-form" class="space-y-5">
                    <div class="grid sm:grid-cols-2 gap-5">
                        <div>
                            <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Nombre</label>
                            <input type="text" name="nombre" placeholder="Tu nombre" class="<?php echo esc_attr( $input_class ); ?>" required />
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Apellido</label>
                            <input type="text" name="apellido" placeholder="Tu apellido" class="<?php echo esc_attr( $input_class ); ?>" required />
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Email</label>
                        <input type="email" name="email" placeholder="tu@email.com" class="<?php echo esc_attr( $input_class ); ?>" required />
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Teléfono</label>
                        <input type="tel" name="telefono" placeholder="+56 9 1234 5678" class="<?php echo esc_attr( $input_class ); ?>" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Asunto</label>
                        <select name="asunto" class="<?php echo esc_attr( $input_class ); ?>" required>
                            <option value="">Selecciona un asunto</option>
                            <option value="admision">Admisión <?php echo esc_html( $admission_year ); ?></option>
                            <option value="informacion">Información general</option>
                            <option value="visita">Agendar visita</option>
                            <option value="otro">Otro</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1.5 text-[#0D2240] dark:text-white">Mensaje</label>
                        <textarea name="mensaje" rows="4" placeholder="Escribe tu mensaje aquí..." class="<?php echo esc_attr( $input_class ); ?> resize-none" required></textarea>
                    </div>
                    <button
                        type="submit"
                        class="w-full bg-[#C41E24] hover:bg-[#a81920] text-white px-6 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md submit-btn cursor-pointer"
                    >
                        <span>Enviar Mensaje</span>
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>
