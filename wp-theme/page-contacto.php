<?php
/**
 * Template Name: Página Contacto y Sedes
 * Plantilla para la página /contacto
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Contacto & Sedes',
        'badge'      => 'Atención a Familias y Postulantes',
        'title'      => 'Canales de Contacto & Ubicación',
        'subtitle'   => 'Escríbenos directamente a Secretaría Académica, contáctanos por WhatsApp o visítanos en nuestras dos sedes en La Florida.',
    ) );
    get_template_part( 'template-parts/section', 'contacto' );
    ?>
</main>

<?php
get_footer();
