<?php
/**
 * Plantilla de Página de Inicio (Front Page) — Multipágina & 100% Personalizable
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/section', 'hero' );
    get_template_part( 'template-parts/section', 'stats' );
    get_template_part( 'template-parts/section', 'hub' );
    get_template_part( 'template-parts/section', 'niveles' );
    get_template_part( 'template-parts/section', 'cta' );
    ?>
</main>

<?php
get_footer();
