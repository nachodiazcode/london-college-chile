<?php
/**
 * Programa de Integración Escolar (PIE): qué es, a quién apoya, equipo y pasos
 */
$college_name = lc_option( 'lc_college_name', 'Colegio London' );
$phone        = lc_option( 'lc_phone', '+56 2 2282 3235' );

$necesidades = array(
    array(
        'title' => 'NEE Transitorias',
        'desc'  => 'Apoyos durante una etapa de la trayectoria escolar.',
        'items' => array(
            'Trastorno Específico del Lenguaje (TEL)',
            'Dificultades Específicas del Aprendizaje (DEA)',
            'Trastorno por Déficit Atencional (TDA/TDAH)',
            'Funcionamiento Intelectual Limítrofe (FIL)',
        ),
    ),
    array(
        'title' => 'NEE Permanentes',
        'desc'  => 'Apoyos sostenidos durante toda la escolaridad.',
        'items' => array(
            'Trastorno del Espectro Autista (TEA)',
            'Discapacidad Intelectual',
            'Discapacidad Visual o Auditiva',
            'Discapacidad Motora y Multidéficit',
        ),
    ),
);

$equipo = array( 'Educadoras y Educadores Diferenciales', 'Psicología', 'Fonoaudiología', 'Coordinación PIE' );

$pasos = array(
    array( 'Detección y Evaluación', 'Evaluación integral con la familia, el equipo PIE y los profesores de aula.' ),
    array( 'Plan de Apoyo Individual', 'Objetivos y apoyos definidos para cada estudiante según sus necesidades.' ),
    array( 'Co-docencia en Aula', 'Profesor de asignatura y educador diferencial trabajan juntos en la sala común.' ),
    array( 'Aula de Recursos', 'Apoyo especializado en grupos pequeños cuando el plan lo requiere.' ),
    array( 'Trabajo con Familias', 'Reuniones periódicas, orientación y seguimiento compartido en el hogar.' ),
    array( 'Reevaluación Anual', 'Revisión de avances para ajustar los apoyos del año siguiente.' ),
);

$check = '<svg class="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
?>
<section id="pie" class="py-20 transition-colors duration-300 bg-white dark:bg-[#0F2133]">
    <div class="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center reveal-group">
        <div>
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">Educación Inclusiva</p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold mb-5 text-[#0D2240] dark:text-white">¿Qué es el PIE?</h2>
            <p class="text-sm sm:text-base leading-relaxed mb-4 text-slate-600 dark:text-gray-300">
                <?php echo esc_html( lc_option( 'lc_pie_intro_1', 'El Programa de Integración Escolar es una estrategia inclusiva del sistema escolar que entrega apoyos adicionales a estudiantes con Necesidades Educativas Especiales (NEE), para que participen y aprendan en igualdad de oportunidades junto a sus compañeros.' ) ); ?>
            </p>
            <p class="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-gray-300">
                <?php echo esc_html( lc_option( 'lc_pie_intro_2', 'En ' . $college_name . ' acompañamos a estudiantes desde Pre Básica hasta IV° Medio, trabajando en conjunto con docentes, asistentes de la educación y familias.' ) ); ?>
            </p>
        </div>
        <div class="grid sm:grid-cols-3 gap-4">
            <?php foreach ( array( array( 'Decreto 170', 'Evaluación y diagnóstico de NEE' ), array( 'Decreto 83', 'Diversificación de la enseñanza' ), array( 'NT1 a IV°', 'Pre Básica, Básica y Media' ) ) as $f ) : ?>
                <div class="rounded-3xl p-5 border text-center border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <div class="font-serif-prestige text-lg font-extrabold text-[#C41E24]"><?php echo esc_html( $f[0] ); ?></div>
                    <div class="text-xs mt-1 text-slate-600 dark:text-gray-300"><?php echo esc_html( $f[1] ); ?></div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<section class="py-20 transition-colors duration-300 bg-slate-50 dark:bg-[#0D1B2A]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">¿A Quién Apoyamos?</p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">Necesidades Educativas Especiales</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-6">
            <?php foreach ( $necesidades as $n ) : ?>
                <div class="rounded-3xl p-7 border shadow-sm border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <h3 class="font-serif-prestige text-xl font-bold mb-1 text-[#0D2240] dark:text-white"><?php echo esc_html( $n['title'] ); ?></h3>
                    <p class="text-sm mb-4 text-slate-600 dark:text-gray-300"><?php echo esc_html( $n['desc'] ); ?></p>
                    <ul class="space-y-2">
                        <?php foreach ( $n['items'] as $item ) : ?>
                            <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-gray-300"><?php echo $check; // SVG estático ?><?php echo esc_html( $item ); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="mt-16 text-center mb-10">
            <h2 class="font-serif-prestige text-2xl sm:text-3xl font-extrabold text-[#0D2240] dark:text-white">Equipo Multidisciplinario</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <?php foreach ( $equipo as $e ) : ?>
                <div class="rounded-3xl p-6 border flex items-center gap-4 border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <div class="w-11 h-11 rounded-2xl bg-[#1B3A6B] text-amber-300 flex items-center justify-center shrink-0 shadow-md">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    </div>
                    <h3 class="font-semibold text-sm text-[#0D2240] dark:text-white"><?php echo esc_html( $e ); ?></h3>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<section class="py-20 transition-colors duration-300 bg-white dark:bg-[#0F2133]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2 text-[#C41E24]">Cómo Trabajamos</p>
            <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">Acompañamiento Paso a Paso</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <?php foreach ( $pasos as $i => $p ) : ?>
                <div class="rounded-3xl p-6 border border-slate-200 dark:border-white/10 bg-white dark:bg-[#132238]">
                    <div class="text-xs font-bold text-[#C41E24] mb-2">PASO <?php echo esc_html( sprintf( '%02d', $i + 1 ) ); ?></div>
                    <h3 class="font-serif-prestige text-lg font-bold mb-1.5 text-[#0D2240] dark:text-white"><?php echo esc_html( $p[0] ); ?></h3>
                    <p class="text-sm leading-relaxed text-slate-600 dark:text-gray-300"><?php echo esc_html( $p[1] ); ?></p>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="mt-14 rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#1B3A6B] to-[#0D2240] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
                <h3 class="font-serif-prestige text-2xl font-bold">¿Tu hijo o hija necesita apoyo?</h3>
                <p class="text-sm text-white/80 mt-1">Escríbenos o llámanos al <?php echo esc_html( $phone ); ?> y la Coordinación PIE te orientará.</p>
            </div>
            <a href="<?php echo esc_url( lc_page_url( 'contacto' ) ); ?>" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C41E24] hover:bg-[#a5181d] font-semibold text-sm transition-colors self-start md:self-auto">
                Contactar Coordinación PIE <span aria-hidden="true">→</span>
            </a>
        </div>
    </div>
</section>
