<?php
/**
 * Template Name: Página Programa de Integración Escolar (PIE)
 * Página dedicada al PIE: necesidades educativas especiales, equipo y forma de trabajo
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page-banner', null, array(
        'kicker'      => lc_option( 'lc_pie_kicker', 'Educación Inclusiva · Decreto 170' ),
        'title'       => lc_option( 'lc_pie_heading', 'Programa de Integración Escolar' ),
        'subtitle'    => lc_option( 'lc_pie_subheading', 'Apoyos especializados para estudiantes con Necesidades Educativas Especiales, desde Pre Básica hasta IV° Medio, dentro y fuera del aula.' ),
        'badge'       => '🤝 Programa de Integración Escolar (PIE)',
        'primary_cta' => array(
            'label' => 'Contactar Coordinación PIE',
            'url'   => lc_page_url( 'contacto' ),
        ),
    ) );

    get_template_part( 'template-parts/section', 'pie' );
    get_template_part( 'template-parts/section', 'cta' );
    ?>
</main>

<?php
get_footer();
