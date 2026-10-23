<?php
/**
 * Template Name: Página Galería de Imágenes
 * Página dedicada a la Galería Fotográfica Institucional con Thumbnails Redondeados y Comentarios
 */
get_header();
?>

<main>
    <?php
    get_template_part( 'template-parts/page-banner', null, array(
        'kicker'      => lc_option( 'lc_galeria_kicker', 'Memoria Visual & Comunidad' ),
        'title'       => lc_option( 'lc_galeria_heading', 'Galería de Imágenes Institucional' ),
        'subtitle'    => lc_option( 'lc_galeria_subheading', 'Recorre los mejores momentos de nuestra vida escolar, laboratorios técnico-profesionales y actividades culturales con thumbnails de bordes redondeados y descripciones comentables.' ),
        'badge'       => '📸 Thumbnails Redondeados & Comentarios',
        'primary_cta' => array(
            'label' => 'Postular a Admisión',
            'url'   => lc_page_url( 'admision' ),
        ),
    ) );

    get_template_part( 'template-parts/section', 'galeria' );
    get_template_part( 'template-parts/section', 'cursos' );
    get_template_part( 'template-parts/section', 'cta' );
    ?>
</main>

<?php
get_footer();
