<?php
/**
 * Template Name: Página Sellos Educativos (PEI)
 * Plantilla para la página /sellos
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Sellos Educativos (PEI)',
        'badge'      => 'Proyecto Educativo Institucional',
        'title'      => 'Nuestros Sellos & Pilares Formativos',
        'subtitle'   => 'Comunidad acogedora, excelencia académica, compromiso con cada trayectoria escolar y participación activa.',
    ) );
    get_template_part( 'template-parts/section', 'sellos' );
    get_template_part( 'template-parts/section', 'cta' );
    ?>
</main>

<?php
get_footer();
