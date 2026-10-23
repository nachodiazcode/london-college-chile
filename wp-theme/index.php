<?php
/**
 * Plantilla principal de respaldo (index.php) — Colegio London
 * Si se visita la portada del sitio, carga la plantilla completa front-page.php.
 * Para el blog o listados de entradas, muestra el listado con el diseño del colegio.
 */

if ( is_front_page() && is_home() ) {
    require get_template_directory() . '/front-page.php';
    return;
}

get_header();
?>

<main class="py-16 md:py-24 bg-[#F7F8FA] dark:bg-[#0D1B2A] min-h-[60vh]">
    <div class="max-w-5xl mx-auto px-6">
        <div class="mb-12 text-center">
            <p class="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-3 text-[#C41E24]">
                Comunidad &amp; Actualidad
            </p>
            <h1 class="font-serif-prestige text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2240] dark:text-white">
                <?php
                if ( is_archive() ) {
                    the_archive_title();
                } elseif ( is_search() ) {
                    printf( esc_html__( 'Resultados para: %s', 'london-college' ), get_search_query() );
                } else {
                    bloginfo( 'name' );
                }
                ?>
            </h1>
            <div class="w-20 h-1 bg-gradient-to-r from-[#C41E24] via-amber-400 to-[#1B3A6B] mx-auto mt-4 rounded-full"></div>
        </div>

        <?php if ( have_posts() ) : ?>
            <div class="grid md:grid-cols-2 gap-8">
                <?php
                while ( have_posts() ) :
                    the_post();
                    ?>
                    <article <?php post_class( 'bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between' ); ?>>
                        <div>
                            <?php if ( has_post_thumbnail() ) : ?>
                                <a href="<?php the_permalink(); ?>" class="block h-52 overflow-hidden">
                                    <?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-full object-cover hover:scale-105 transition-transform duration-500' ) ); ?>
                                </a>
                            <?php endif; ?>
                            <div class="p-6">
                                <div class="text-xs text-[#C41E24] font-semibold uppercase tracking-wider mb-2">
                                    <?php echo esc_html( get_the_date() ); ?>
                                </div>
                                <h2 class="font-serif-prestige text-xl font-bold text-[#0D2240] dark:text-white mb-3">
                                    <a href="<?php the_permalink(); ?>" class="hover:text-[#C41E24] transition-colors">
                                        <?php the_title(); ?>
                                    </a>
                                </h2>
                                <div class="text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                                    <?php the_excerpt(); ?>
                                </div>
                            </div>
                        </div>
                        <div class="px-6 pb-6">
                            <a href="<?php the_permalink(); ?>" class="inline-flex items-center gap-2 text-xs font-bold text-[#1B3A6B] dark:text-amber-400 hover:text-[#C41E24] transition-colors">
                                <span>Leer comunicado completo</span>
                                <span>→</span>
                            </a>
                        </div>
                    </article>
                <?php endwhile; ?>
            </div>

            <div class="mt-12 flex justify-center">
                <?php the_posts_pagination(); ?>
            </div>
        <?php else : ?>
            <div class="bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-3xl p-10 text-center">
                <p class="text-slate-600 dark:text-gray-300">No hay publicaciones disponibles en este momento.</p>
            </div>
        <?php endif; ?>
    </div>
</main>

<?php
get_footer();
