<?php
/**
 * Template Name: Página Admisión y Niveles
 * Plantilla para la página /admision
 */
get_header();
$admission_year = lc_option( 'lc_admission_yr', '2027' );
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Admisión ' . $admission_year . ' & Niveles',
        'badge'      => 'Proceso de Admisión ' . $admission_year . ' Abierto · 100% Gratuito',
        'title'      => 'Oferta Formativa & Admisión Escolar',
        'subtitle'   => 'Enseñanza Básica, Enseñanza Media Técnico-Profesional (Gastronomía, RRHH y Contabilidad) y Formación de Adultos adscrita a gratuidad MINEDUC.',
    ) );
    get_template_part( 'template-parts/section', 'niveles' );
    ?>

    <!-- Especialidades Técnico-Profesionales y Requisitos SAE -->
    <section class="py-20 transition-colors duration-300 bg-white dark:bg-[#0F2133]">
        <div class="max-w-7xl mx-auto px-6 space-y-16">
            <div>
                <div class="text-center mb-12">
                    <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">Enseñanza Media Técnico-Profesional</p>
                    <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">Nuestras 3 Especialidades Técnico-Profesionales</h2>
                    <p class="mt-3 text-sm sm:text-base max-w-2xl mx-auto font-light text-slate-600 dark:text-gray-300">
                        En III° y IV° Medio nuestros estudiantes pueden optar por formación Técnico-Profesional reconocida por el MINEDUC con prácticas profesionales garantizadas.
                    </p>
                </div>

                <div class="grid md:grid-cols-3 gap-7">
                    <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] flex flex-col justify-between">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-[#C41E24]">Mención Cocina Internacional y Pastelería</span>
                            <h3 class="font-serif-prestige text-xl font-bold mt-1 mb-3 text-[#0D2240] dark:text-white">Gastronomía</h3>
                            <p class="text-sm leading-relaxed mb-5 text-slate-600 dark:text-gray-300">Formación práctica en talleres gastronómicos equipados, higiene e inocuidad alimentaria, producción culinaria y gestión de servicios de alimentación.</p>
                        </div>
                        <div class="pt-4 border-t border-slate-100 dark:border-white/10 text-xs text-slate-500 dark:text-gray-400">
                            <strong>Campo Laboral:</strong> Hoteles, restaurantes, casinos corporativos, banquetería y emprendimiento gastronómico.
                        </div>
                    </div>

                    <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] flex flex-col justify-between">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-[#C41E24]">Mención Recursos Humanos</span>
                            <h3 class="font-serif-prestige text-xl font-bold mt-1 mb-3 text-[#0D2240] dark:text-white">Administración (RRHH)</h3>
                            <p class="text-sm leading-relaxed mb-5 text-slate-600 dark:text-gray-300">Desarrollo de competencias en legislación laboral, cálculo de remuneraciones, selección y bienestar de personal, y herramientas digitales de gestión empresarial.</p>
                        </div>
                        <div class="pt-4 border-t border-slate-100 dark:border-white/10 text-xs text-slate-500 dark:text-gray-400">
                            <strong>Campo Laboral:</strong> Departamentos de personas, empresas públicas y privadas, consultoras y gestión administrativa.
                        </div>
                    </div>

                    <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238] flex flex-col justify-between">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-[#C41E24]">Especialidad Financiera y Tributaria</span>
                            <h3 class="font-serif-prestige text-xl font-bold mt-1 mb-3 text-[#0D2240] dark:text-white">Contabilidad</h3>
                            <p class="text-sm leading-relaxed mb-5 text-slate-600 dark:text-gray-300">Dominio de procesos contables, normativa tributaria chilena, estados financieros, facturación electrónica y software ERP de gestión contable.</p>
                        </div>
                        <div class="pt-4 border-t border-slate-100 dark:border-white/10 text-xs text-slate-500 dark:text-gray-400">
                            <strong>Campo Laboral:</strong> Estudios contables, áreas de finanzas, auditoría, banca e instituciones comerciales.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <?php get_template_part( 'template-parts/section', 'cta' ); ?>
</main>

<?php
get_footer();
