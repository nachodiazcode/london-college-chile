<?php
/**
 * Plantilla para entradas o noticias individuales (single.php) — Colegio London
 */
get_header();
?>

<main class="py-16 md:py-24 bg-[#F7F8FA] dark:bg-[#0D1B2A] min-h-[60vh]">
    <div class="max-w-4xl mx-auto px-6">
        <?php
        while ( have_posts() ) :
            the_post();
            ?>
            <article <?php post_class( 'bg-white dark:bg-[#132238] border border-slate-200 dark:border-white/10 rounded-3xl p-8 sm:p-12 shadow-sm' ); ?>>
                <header class="mb-8 pb-6 border-b border-slate-100 dark:border-white/10">
                    <div class="text-xs font-bold tracking-wider uppercase mb-2 text-[#C41E24]">
                        <?php echo esc_html( get_the_date() ); ?>
                    </div>
                    <h1 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">
                        <?php the_title(); ?>
                    </h1>
                </header>

                <?php if ( has_post_thumbnail() ) : ?>
                    <div class="mb-8 rounded-2xl overflow-hidden">
                        <?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-auto object-cover' ) ); ?>
                    </div>
                <?php endif; ?>

                <div class="prose max-w-none text-slate-600 dark:text-gray-300 leading-relaxed space-y-4">
                    <?php the_content(); ?>
                </div>

                <div class="mt-10 pt-6 border-t border-slate-100 dark:border-white/10">
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="inline-flex items-center gap-2 text-sm font-bold text-[#1B3A6B] dark:text-amber-400 hover:text-[#C41E24] transition-colors">
                        <span>← Volver al inicio</span>
                    </a>
                </div>
            </article>
        <?php endwhile; ?>
    </div>
</main>

<?php
get_footer();
