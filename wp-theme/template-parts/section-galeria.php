<?php
/**
 * Sección Galería de Imágenes Institucional — Thumbnails Custom Redondeados + Comentarios
 */
$kicker     = lc_option( 'lc_galeria_kicker', 'Memoria Visual & Comunidad' );
$heading    = lc_option( 'lc_galeria_heading', 'Galería de Imágenes Institucional' );
$subheading = lc_option( 'lc_galeria_subheading', 'Recorre los mejores momentos de nuestra vida escolar, laboratorios técnico-profesionales y actividades culturales. Haz clic en cada fotografía para verla en pantalla completa o comentar su descripción.' );

$default_items = array(
    1 => array(
        'title'       => 'Campus y Patio Central Sede Básica',
        'category'    => 'Infraestructura',
        'description' => 'Espacios amplios, seguros y áreas de recreación diseñadas para la sana convivencia de nuestros estudiantes de 1° a 8° Básico en La Florida.',
        'date'        => 'Marzo 2026',
        'img'         => 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000&q=80',
        'author'      => 'Marcela Soto (Apoderada 5° Básico)',
        'comment'     => 'Un colegio muy acogedor y limpio, mi hijo va feliz todos los días.',
    ),
    2 => array(
        'title'       => 'Taller Práctico de Gastronomía TP',
        'category'    => 'Especialidades TP',
        'description' => 'Estudiantes de III y IV Medio desarrollando técnicas de alta cocina y pastelería en cocinas equipadas con estándar profesional.',
        'date'        => 'Abril 2026',
        'img'         => 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80',
        'author'      => 'Chef Instructor Rodrigo M.',
        'comment'     => 'Orgulloso del nivel técnico alcanzado por la generación de Gastronomía.',
    ),
    3 => array(
        'title'       => 'Aula Colaborativa y Humanista',
        'category'    => 'Vida Escolar',
        'description' => 'Metodologías participativas y acompañamiento docente cercano para potenciar las habilidades académicas y socioemocionales.',
        'date'        => 'Mayo 2026',
        'img'         => 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000&q=80',
        'author'      => 'Coordinación UTP',
        'comment'     => 'Aprendizaje activo y trabajo en equipo en cada jornada.',
    ),
    4 => array(
        'title'       => 'Laboratorio de Contabilidad y Gestión RRHH',
        'category'    => 'Especialidades TP',
        'description' => 'Práctica en software ERP, gestión tributaria y legislación laboral para una inserción laboral y continuidad de estudios exitosa.',
        'date'        => 'Junio 2026',
        'img'         => 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1000&q=80',
        'author'      => 'Camila Rojas (Exalumna TP)',
        'comment'     => 'Lo aprendido en este laboratorio me sirvió muchísimo en mi práctica profesional.',
    ),
    5 => array(
        'title'       => 'Feria Científica, Arte y Cultura',
        'category'    => 'Deporte & Cultura',
        'description' => 'Exposición anual de proyectos de ciencias, robótica, artes visuales y muestras musicales abierta a todas las familias de La Florida.',
        'date'        => 'Agosto 2026',
        'img'         => 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000&q=80',
        'author'      => 'Centro de Padres y Apoderados',
        'comment'     => 'Hermosa jornada familiar, felicitaciones a todos los profesores y alumnos.',
    ),
    6 => array(
        'title'       => 'Ceremonia de Licenciatura y Titulación',
        'category'    => 'Vida Escolar',
        'description' => 'Reconocimiento al esfuerzo y perseverancia de nuestros graduados de Enseñanza Media y Educación Vespertina de Adultos.',
        'date'        => 'Diciembre 2025',
        'img'         => 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1000&q=80',
        'author'      => 'Héctor Valenzuela B. (Rectoría)',
        'comment'     => 'Cada generación que egresa lleva consigo el sello valórico de London College.',
    ),
);

$gallery_items = array();
foreach ( $default_items as $i => $def ) {
    $gallery_items[] = array(
        'id'          => 'g' . $i,
        'title'       => lc_option( "lc_galeria_{$i}_title", $def['title'] ),
        'category'    => lc_option( "lc_galeria_{$i}_category", $def['category'] ),
        'description' => lc_option( "lc_galeria_{$i}_desc", $def['description'] ),
        'date'        => $def['date'],
        'img'         => lc_option( "lc_galeria_{$i}_img", $def['img'] ),
        'comments'    => array(
            array(
                'id'     => 'c' . $i,
                'author' => $def['author'],
                'role'   => 'Comunidad London College',
                'text'   => $def['comment'],
                'date'   => $def['date'],
            ),
        ),
    );
}
?>
<section id="galeria" class="py-20 transition-colors duration-300 bg-[#F7F8FA] dark:bg-[#0B1624]">
    <div class="max-w-7xl mx-auto px-6">
        <!-- Encabezado -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C41E24]/10 border border-[#C41E24]/20 text-[#C41E24] text-xs font-bold uppercase tracking-widest mb-3">
                    <span>✨ <?php echo esc_html( $kicker ); ?></span>
                </div>
                <h2 class="font-serif-prestige text-3xl sm:text-4xl font-extrabold text-[#0D2240] dark:text-white">
                    <?php echo esc_html( $heading ); ?>
                </h2>
                <p class="mt-3 text-sm sm:text-base max-w-2xl font-light leading-relaxed text-slate-600 dark:text-gray-300">
                    <?php echo esc_html( $subheading ); ?>
                </p>
            </div>

            <!-- Filtros de Categoría -->
            <div class="flex flex-wrap items-center gap-2" id="lc-gallery-filters">
                <?php
                $cats = array( 'Todas', 'Vida Escolar', 'Especialidades TP', 'Infraestructura', 'Deporte & Cultura' );
                foreach ( $cats as $idx => $cat ) :
                    $active_cls = 0 === $idx
                        ? 'bg-[#C41E24] text-white shadow-md shadow-[#C41E24]/25'
                        : 'bg-white dark:bg-white/5 text-slate-600 dark:text-gray-300 hover:bg-slate-100 border border-slate-200 dark:border-white/10';
                    ?>
                    <button
                        type="button"
                        data-filter="<?php echo esc_attr( $cat ); ?>"
                        class="lc-filter-btn px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer <?php echo esc_attr( $active_cls ); ?>"
                    >
                        <?php echo esc_html( $cat ); ?>
                    </button>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Grid de Thumbnails Custom con Bordes Redondeados -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" id="lc-gallery-grid">
            <?php foreach ( $gallery_items as $idx => $item ) : ?>
                <article
                    data-category="<?php echo esc_attr( $item['category'] ); ?>"
                    data-id="<?php echo esc_attr( $item['id'] ); ?>"
                    class="lc-gallery-card group rounded-[32px] p-3.5 border transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between bg-white dark:bg-[#132238] border-slate-200/90 dark:border-white/10 shadow-lg shadow-slate-900/5"
                >
                    <div>
                        <!-- Custom Rounded Thumbnail Frame -->
                        <div class="relative h-60 sm:h-64 rounded-[24px] overflow-hidden bg-slate-900 ring-4 ring-slate-100 dark:ring-white/5 shadow-inner">
                            <img
                                src="<?php echo esc_url( $item['img'] ); ?>"
                                alt="<?php echo esc_attr( $item['title'] ); ?>"
                                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            />
                            <div class="absolute inset-0 bg-gradient-to-t from-[#0D2240]/85 via-[#0D2240]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                            <!-- Badge Categoría -->
                            <div class="absolute top-3.5 left-3.5">
                                <span class="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 text-[#0D2240] shadow-md backdrop-blur-md">
                                    <?php echo esc_html( $item['category'] ); ?>
                                </span>
                            </div>

                            <!-- Fecha -->
                            <div class="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                                <span class="text-[11px] font-medium text-amber-300">
                                    📅 <?php echo esc_html( $item['date'] ); ?>
                                </span>
                                <span class="text-[11px] font-semibold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/25">
                                    Thumbnail #0<?php echo esc_html( $idx + 1 ); ?>
                                </span>
                            </div>
                        </div>

                        <!-- Contenido y Descripción Comentable -->
                        <div class="px-3 pt-5 pb-2">
                            <h3 class="font-serif-prestige text-lg font-bold leading-snug text-[#0D2240] dark:text-white group-hover:text-[#C41E24] transition-colors">
                                <?php echo esc_html( $item['title'] ); ?>
                            </h3>

                            <div class="mt-2.5">
                                <div class="flex items-center justify-between mb-1">
                                    <span class="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                        Descripción de la Fotografía
                                    </span>
                                    <button
                                        type="button"
                                        class="lc-edit-desc-btn text-[11px] font-semibold text-[#2271b1] hover:underline cursor-pointer"
                                        data-target="desc-<?php echo esc_attr( $item['id'] ); ?>"
                                    >
                                        ✏️ Editar descripción
                                    </button>
                                </div>
                                <p id="desc-text-<?php echo esc_attr( $item['id'] ); ?>" class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                                    <?php echo esc_html( $item['description'] ); ?>
                                </p>
                                <div id="desc-form-<?php echo esc_attr( $item['id'] ); ?>" class="hidden mt-2 space-y-2">
                                    <textarea
                                        rows="3"
                                        class="w-full px-3 py-2 rounded-xl text-xs border border-[#C41E24] bg-slate-50 dark:bg-[#0D1B2A] text-slate-800 dark:text-white focus:outline-none"
                                    ><?php echo esc_textarea( $item['description'] ); ?></textarea>
                                    <button
                                        type="button"
                                        class="lc-save-desc-btn px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                                        data-id="<?php echo esc_attr( $item['id'] ); ?>"
                                    >
                                        Guardar descripción
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Barra de Comentarios de la Comunidad -->
                    <div class="px-3 pt-3 pb-1 border-t border-slate-100 dark:border-white/10 mt-2">
                        <div class="space-y-2 mb-3 lc-comments-list" id="comments-<?php echo esc_attr( $item['id'] ); ?>">
                            <?php foreach ( $item['comments'] as $c ) : ?>
                                <div class="p-3 rounded-2xl text-xs bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                                    <div class="flex items-center justify-between mb-1">
                                        <span class="font-bold text-[#0D2240] dark:text-amber-300"><?php echo esc_html( $c['author'] ); ?></span>
                                        <span class="text-[10px] text-slate-400"><?php echo esc_html( $c['date'] ); ?></span>
                                    </div>
                                    <p class="leading-relaxed text-slate-600 dark:text-gray-300"><?php echo esc_html( $c['text'] ); ?></p>
                                </div>
                            <?php endforeach; ?>
                        </div>

                        <!-- Formulario rápido para comentar la descripción -->
                        <form class="lc-comment-form space-y-2" data-id="<?php echo esc_attr( $item['id'] ); ?>">
                            <input
                                type="text"
                                name="author"
                                placeholder="Tu nombre (ej: Apoderado / Estudiante)"
                                class="w-full px-3 py-2 rounded-xl text-xs border bg-white dark:bg-[#0D1B2A] border-slate-200 dark:border-white/15 text-slate-800 dark:text-white focus:outline-none focus:border-[#C41E24]"
                            />
                            <div class="flex gap-2">
                                <input
                                    type="text"
                                    name="comment"
                                    required
                                    placeholder="Comentar una descripción sobre esta foto..."
                                    class="flex-1 px-3 py-2 rounded-xl text-xs border bg-white dark:bg-[#0D1B2A] border-slate-200 dark:border-white/15 text-slate-800 dark:text-white focus:outline-none focus:border-[#C41E24]"
                                />
                                <button
                                    type="submit"
                                    class="px-3.5 py-2 rounded-xl bg-[#C41E24] hover:bg-[#a81920] text-white text-xs font-bold transition-all cursor-pointer shrink-0"
                                >
                                    Comentar
                                </button>
                            </div>
                        </form>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<script>
document.addEventListener('DOMContentLoaded', function () {
    // Filtro por categoría
    var filterBtns = document.querySelectorAll('.lc-filter-btn');
    var cards = document.querySelectorAll('.lc-gallery-card');
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var cat = btn.getAttribute('data-filter');
            filterBtns.forEach(function (b) {
                b.className = 'lc-filter-btn px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer bg-white dark:bg-white/5 text-slate-600 dark:text-gray-300 hover:bg-slate-100 border border-slate-200 dark:border-white/10';
            });
            btn.className = 'lc-filter-btn px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer bg-[#C41E24] text-white shadow-md shadow-[#C41E24]/25';
            cards.forEach(function (card) {
                if (cat === 'Todas' || card.getAttribute('data-category') === cat) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Editar descripción inline
    document.querySelectorAll('.lc-edit-desc-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-target').replace('desc-', '');
            var form = document.getElementById('desc-form-' + id);
            if (form) form.classList.toggle('hidden');
        });
    });

    document.querySelectorAll('.lc-save-desc-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-id');
            var form = document.getElementById('desc-form-' + id);
            var textEl = document.getElementById('desc-text-' + id);
            if (form && textEl) {
                var textarea = form.querySelector('textarea');
                if (textarea && textarea.value.trim()) {
                    textEl.textContent = textarea.value.trim();
                    localStorage.setItem('lc_wp_desc_' + id, textarea.value.trim());
                }
                form.classList.add('hidden');
            }
        });
    });

    // Comentar descripción
    document.querySelectorAll('.lc-comment-form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var id = form.getAttribute('data-id');
            var authorInput = form.querySelector('input[name="author"]');
            var commentInput = form.querySelector('input[name="comment"]');
            var list = document.getElementById('comments-' + id);
            if (!commentInput || !commentInput.value.trim() || !list) return;

            var author = (authorInput && authorInput.value.trim()) ? authorInput.value.trim() : 'Comunidad London College';
            var text = commentInput.value.trim();
            var item = document.createElement('div');
            item.className = 'p-3 rounded-2xl text-xs bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10';
            item.innerHTML = '<div class="flex items-center justify-between mb-1"><span class="font-bold text-[#0D2240] dark:text-amber-300"></span><span class="text-[10px] text-slate-400">Ahora</span></div><p class="leading-relaxed text-slate-600 dark:text-gray-300"></p>';
            item.querySelector('span').textContent = author;
            item.querySelector('p').textContent = text;
            list.appendChild(item);
            commentInput.value = '';
        });
    });
});
</script>
