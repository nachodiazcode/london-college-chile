<?php
/**
 * Template Name: Página Comunidad y Portales
 * Plantilla para la página /comunidad
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Comunidad & Portales',
        'badge'      => 'Plataformas & Normativa Escolar',
        'title'      => 'Comunidad Colegio London & Accesos',
        'subtitle'   => 'Portales de gestión académica para estudiantes, apoderados y docentes, junto con nuestros reglamentos oficiales.',
    ) );
    get_template_part( 'template-parts/section', 'accesos' );
    get_template_part( 'template-parts/section', 'cta' );
    ?>
</main>

<?php
get_footer();
