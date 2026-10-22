<?php
/**
 * Template Name: Página Corporación y Dirección
 * Plantilla para la página /corporacion
 */
get_header();
$college_name = lc_option( 'lc_college_name', 'London College' );
?>

<main>
    <?php
    get_template_part( 'template-parts/page', 'banner', array(
        'breadcrumb' => 'Corporación & Dirección',
        'badge'      => 'Liderazgo e Identidad Institucional',
        'title'      => 'Corporación Educacional ' . $college_name,
        'subtitle'   => 'Más de tres décadas de vocación pública, humanista y laica formando personas íntegras con valores en la comuna de La Florida.',
    ) );
    get_template_part( 'template-parts/section', 'director' );
    get_template_part( 'template-parts/section', 'stats' );
    get_template_part( 'template-parts/section', 'cta' );
    ?>
</main>

<?php
get_footer();
