<?php
/**
 * Template Name: Página Contacto y Ubicación
 * Plantilla para la página /contacto
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Contacto & Ubicación',
        'badge'      => 'Atención a Familias y Postulantes',
        'title'      => 'Canales de Contacto & Ubicación',
        'subtitle'   => 'Escríbenos directamente a Secretaría Académica, contáctanos por WhatsApp o visítanos en San José de la Estrella #603, La Florida.',
    ) );
    get_template_part( 'template-parts/section', 'contacto' );
    ?>
</main>

<?php
get_footer();
