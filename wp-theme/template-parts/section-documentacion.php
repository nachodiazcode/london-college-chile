<?php
/**
 * Documentación, diseño y desarrollo del sitio.
 */
$guide   = 'https://london-college-chile.netlify.app/docs/colegio-london.md';
$sitemap = 'https://london-college-chile.netlify.app/sitemap.xml';
?>
<section class="bg-[#F7F8FA] py-16 sm:py-20 dark:bg-[#0B1624]">
    <div class="mx-auto max-w-3xl space-y-6 px-6">
        <article id="guia" class="scroll-mt-28 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200/70 sm:p-8 dark:bg-[#132238] dark:ring-white/10">
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Documentación</p>
            <h2 class="mt-2 font-serif-prestige text-2xl font-bold text-[#0D2240] dark:text-white">Guía del sitio</h2>
            <div class="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <p>El sitio reúne las páginas del colegio: inicio, corporación, admisión, sellos, PIE, comunidad, galería y contacto. Esta página deja por escrito cómo está documentado, diseñado y desarrollado.</p>
                <p>La guía larga cuenta los beneficios para las familias, para quien administra el colegio y para la búsqueda, y explica cómo probar el HTML de cada página.</p>
            </div>
            <p class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <a href="<?php echo esc_url( $guide ); ?>" class="text-[#1B3A6B] underline-offset-4 hover:underline dark:text-amber-200">Guía completa</a>
                <a href="<?php echo esc_url( $sitemap ); ?>" class="text-[#1B3A6B] underline-offset-4 hover:underline dark:text-amber-200">Mapa del sitio</a>
            </p>
        </article>

        <article id="diseno" class="scroll-mt-28 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200/70 sm:p-8 dark:bg-[#132238] dark:ring-white/10">
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Diseño</p>
            <h2 class="mt-2 font-serif-prestige text-2xl font-bold text-[#0D2240] dark:text-white">Identidad visual</h2>
            <div class="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <p>El nombre visible es Colegio London, Centro Educacional. El azul profundo sostiene la barra y el pie, el rojo marca la admisión y el oro señala el año elegido y los detalles finos.</p>
                <p>Los títulos van en serif y el texto corrido en sans. El escudo permanece en la barra y en el pie. En la galería, cada fotografía es una tarjeta redondeada con sombra suave, y los cursos del año siguen el mismo criterio.</p>
                <p>La guía completa de la plantilla queda en el acceso de edición, separada de las páginas que ven las familias.</p>
            </div>
        </article>

        <article id="desarrollo" class="scroll-mt-28 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200/70 sm:p-8 dark:bg-[#132238] dark:ring-white/10">
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Desarrollo</p>
            <h2 class="mt-2 font-serif-prestige text-2xl font-bold text-[#0D2240] dark:text-white">Cómo está armado</h2>
            <div class="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <p>El sitio público está hecho con React y Vite, y se publica en Netlify. El contenido se edita en el tema de WordPress, en Apariencia → Personalizar, sin reemplazar esa base por Gatsby.</p>
                <p>Cada página pública sale con su propio título, su descripción y su ficha del colegio. El mapa del sitio nombra esas ocho páginas. El tutorial para instalar el tema también queda en el acceso de edición.</p>
                <p>El sitio fue realizado por <a href="https://braintech.lat" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#1B3A6B] underline-offset-4 hover:underline dark:text-amber-200">BrainTech</a>.</p>
            </div>
        </article>

        <article id="beneficios" class="scroll-mt-28 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200/70 sm:p-8 dark:bg-[#132238] dark:ring-white/10">
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Beneficios</p>
            <h2 class="mt-2 font-serif-prestige text-2xl font-bold text-[#0D2240] dark:text-white">Para quién sirve</h2>
            <div class="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <p>Una familia encuentra admisión, contacto, PIE y la galería en páginas distintas, con los nombres del colegio: Pre Básica, modalidades técnico-profesionales y la sede de La Florida.</p>
                <p>Quien administra el colegio cambia textos, fotos, sellos y cursos por año desde el panel. Una búsqueda ve ocho páginas con título propio. El primer puesto también depende de un dominio del colegio, de Search Console y del tiempo.</p>
            </div>
        </article>
    </div>
</section>
