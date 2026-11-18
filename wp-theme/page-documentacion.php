<?php
/**
 * Template Name: Página Documentación del sitio
 * Plantilla para la página /documentacion
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Documentación del sitio',
        'badge'      => 'Diseño, desarrollo y guía',
        'title'      => 'Documentación del sitio',
        'subtitle'   => 'Cómo está escrito, diseñado y desarrollado el sitio del Colegio London.',
    ) );
    get_template_part( 'template-parts/section', 'documentacion' );
    ?>
</main>

<?php
get_footer();
