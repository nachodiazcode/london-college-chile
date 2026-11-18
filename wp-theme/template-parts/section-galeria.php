<?php
/**
 * Galería institucional: grilla de fotografías y visor.
 */
$default_items = array(
    1 => array(
        'title'       => 'Campus y Patio Central',
        'category'    => 'Infraestructura',
        'description' => 'Espacios amplios, seguros y áreas de recreación diseñadas para la sana convivencia de nuestros estudiantes de 1° a 8° Básico en La Florida.',
        'date'        => 'Marzo 2026',
        'img'         => 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000&q=80',
        'author'      => 'Marcela Soto (Apoderada 5° Básico)',
        'comment'     => 'Un colegio muy acogedor y limpio, mi hijo va feliz todos los días.',
    ),
    2 => array(
        'title'       => 'Taller Práctico de Gastronomía TP',
        'category'    => 'Modalidades TP',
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
        'category'    => 'Modalidades TP',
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
        'author'      => 'Héctor Valenzuela B. (Dirección)',
        'comment'     => 'Cada generación que egresa lleva consigo el sello valórico de Colegio London.',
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
                'author' => $def['author'],
                'text'   => $def['comment'],
                'date'   => $def['date'],
            ),
        ),
    );
}

$filter_idle = 'lc-filter-btn border-b-2 border-transparent px-0.5 py-1 text-sm font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white';
$filter_on   = 'lc-filter-btn border-b-2 border-[#D4A843] px-0.5 py-1 text-sm font-semibold text-[#0D2240] dark:text-white';
$filters     = array( 'Todas', 'Vida Escolar', 'Modalidades TP', 'Infraestructura', 'Deporte & Cultura' );
?>
<section id="galeria" class="bg-[#F7F8FA] py-12 dark:bg-[#0B1624] sm:py-16">
    <div class="mx-auto max-w-7xl px-6">
        <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p id="lc-gallery-count" class="text-sm text-slate-500 dark:text-slate-400" aria-live="polite"><?php echo esc_html( count( $gallery_items ) . ' fotografías' ); ?></p>
            <div class="flex flex-wrap gap-x-5 gap-y-2" id="lc-gallery-filters" role="group" aria-label="Filtrar fotografías">
                <?php foreach ( $filters as $idx => $cat ) : ?>
                    <button
                        type="button"
                        data-filter="<?php echo esc_attr( $cat ); ?>"
                        aria-pressed="<?php echo 0 === $idx ? 'true' : 'false'; ?>"
                        class="<?php echo esc_attr( 0 === $idx ? $filter_on : $filter_idle ); ?>"
                    ><?php echo esc_html( $cat ); ?></button>
                <?php endforeach; ?>
            </div>
        </div>

        <?php
        $pin_frames = array( 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[1/1]', 'aspect-[5/4]', 'aspect-[3/5]', 'aspect-[4/3]' );
        ?>
        <div class="columns-2 gap-4 md:columns-3 xl:columns-4" id="lc-gallery-grid">
            <?php foreach ( $gallery_items as $pin_index => $item ) : ?>
                <?php $frame = $pin_frames[ $pin_index % 6 ]; ?>
                <div
                    class="lc-gallery-card mb-1 break-inside-avoid px-1.5 pt-1.5 pb-4"
                    data-category="<?php echo esc_attr( $item['category'] ); ?>"
                    data-id="<?php echo esc_attr( $item['id'] ); ?>"
                >
                <button
                    type="button"
                    class="group block w-full overflow-hidden rounded-2xl bg-white text-left shadow-lg ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A6B] dark:bg-[#132238] dark:shadow-black/40 dark:ring-white/10"
                    aria-label="<?php echo esc_attr( 'Ver ' . $item['title'] ); ?>"
                >
                    <span class="block overflow-hidden rounded-t-2xl bg-slate-200 dark:bg-slate-800 <?php echo esc_attr( $frame ); ?>">
                        <img
                            src="<?php echo esc_url( $item['img'] ); ?>"
                            alt=""
                            class="h-full w-full rounded-t-2xl object-cover transition duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                        />
                    </span>
                    <span class="block px-3.5 pb-4 pt-3">
                        <span class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400"><?php echo esc_html( $item['category'] ); ?></span>
                        <span class="mt-1 block font-serif-prestige text-[15px] font-semibold leading-snug text-[#0D2240] sm:text-lg dark:text-white"><?php echo esc_html( $item['title'] ); ?></span>
                        <span class="mt-1 block text-sm text-slate-500 dark:text-slate-400"><?php echo esc_html( $item['date'] ); ?></span>
                    </span>
                </button>
                </div>
            <?php endforeach; ?>
        </div>
        <p id="lc-gallery-empty" class="py-16 text-sm text-slate-500" hidden>No hay fotografías en esta categoría.</p>
    </div>

    <dialog id="lc-lightbox" class="m-auto w-[min(68rem,calc(100%-2rem))] max-h-[calc(100%-2rem)] border-0 bg-transparent p-0 backdrop:bg-[#0A192F]/80" aria-labelledby="lc-lb-title">
        <div class="grid max-h-[calc(100vh-2rem)] overflow-hidden bg-[#0D1B2A] text-white lg:grid-cols-5">
            <div class="relative min-h-56 bg-black lg:col-span-3">
                <img id="lc-lb-img" alt="" class="h-64 w-full object-cover lg:absolute lg:inset-0 lg:h-full" />
                <button type="button" id="lc-lb-prev" class="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white" aria-label="Fotografía anterior">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <button type="button" id="lc-lb-next" class="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white" aria-label="Fotografía siguiente">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                </button>
            </div>
            <div class="flex max-h-[42vh] flex-col overflow-y-auto p-5 lg:col-span-2 lg:max-h-[78vh]">
                <div class="mb-4 flex items-start justify-between gap-3">
                    <p id="lc-lb-meta" class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4A843]"></p>
                    <button type="button" id="lc-lb-close" class="shrink-0 text-sm text-slate-300 hover:text-white" aria-label="Cerrar">Cerrar</button>
                </div>
                <h2 id="lc-lb-title" class="font-serif-prestige text-2xl font-semibold leading-snug"></h2>
                <p id="lc-lb-desc" class="mt-3 text-sm leading-relaxed text-slate-300"></p>
                <h3 class="mb-1 mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Comentarios</h3>
                <div id="lc-lb-comments" class="mb-4"></div>
                <form id="lc-lb-form" class="mt-auto space-y-2 border-t border-white/10 pt-4">
                    <input id="lc-lb-author" type="text" name="author" placeholder="Tu nombre" class="w-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400" />
                    <div class="flex gap-2">
                        <input id="lc-lb-text" type="text" name="comment" required placeholder="Escribe un comentario" class="min-w-0 flex-1 border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400" />
                        <button type="submit" class="shrink-0 bg-[#C41E24] px-3 py-2 text-sm font-semibold text-white">Publicar</button>
                    </div>
                </form>
            </div>
        </div>
    </dialog>
</section>
<script type="application/json" id="lc-gallery-data"><?php echo wp_json_encode( $gallery_items ); ?></script>
<script>
document.addEventListener('DOMContentLoaded', function () {
    var dataNode = document.getElementById('lc-gallery-data');
    var dialog = document.getElementById('lc-lightbox');
    if (!dataNode || !dialog) return;
    var photos = JSON.parse(dataNode.textContent || '[]');
    var cards = Array.prototype.slice.call(document.querySelectorAll('.lc-gallery-card'));
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.lc-filter-btn'));
    var count = document.getElementById('lc-gallery-count');
    var empty = document.getElementById('lc-gallery-empty');
    var idle = 'lc-filter-btn border-b-2 border-transparent px-0.5 py-1 text-sm font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white';
    var on = 'lc-filter-btn border-b-2 border-[#D4A843] px-0.5 py-1 text-sm font-semibold text-[#0D2240] dark:text-white';
    var current = 'Todas';
    var index = 0;

    function visible() {
        return photos.filter(function (photo) {
            return current === 'Todas' || photo.category === current;
        });
    }

    function paintCount(list) {
        if (!count) return;
        var n = list.length;
        count.textContent = n === 1 ? '1 fotografía' : n + ' fotografías';
    }

    function applyFilter(cat) {
        current = cat;
        filterButtons.forEach(function (button) {
            var active = button.getAttribute('data-filter') === cat;
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
            button.className = active ? on : idle;
        });
        var shown = 0;
        cards.forEach(function (card) {
            var match = cat === 'Todas' || card.getAttribute('data-category') === cat;
            card.hidden = !match;
            if (match) shown += 1;
        });
        if (empty) empty.hidden = shown !== 0;
        paintCount(visible());
    }

    function fillComments(photo) {
        var list = document.getElementById('lc-lb-comments');
        list.replaceChildren();
        if (!photo.comments.length) {
            var note = document.createElement('p');
            note.className = 'py-3 text-sm text-slate-400';
            note.textContent = 'Todavía no hay comentarios.';
            list.appendChild(note);
            return;
        }
        photo.comments.forEach(function (comment) {
            var block = document.createElement('div');
            block.className = 'border-b border-white/10 py-3';
            var who = document.createElement('p');
            who.className = 'text-sm font-semibold';
            who.textContent = comment.author;
            var when = document.createElement('p');
            when.className = 'text-[11px] text-slate-400';
            when.textContent = comment.date;
            var body = document.createElement('p');
            body.className = 'mt-1 text-sm leading-relaxed text-slate-300';
            body.textContent = comment.text;
            block.append(who, when, body);
            list.appendChild(block);
        });
    }

    function show(at) {
        var list = visible();
        if (!list.length) return;
        index = (at + list.length) % list.length;
        var photo = list[index];
        var image = document.getElementById('lc-lb-img');
        image.src = photo.img;
        image.alt = photo.title;
        document.getElementById('lc-lb-meta').textContent = photo.category + ' · ' + photo.date;
        document.getElementById('lc-lb-title').textContent = photo.title;
        document.getElementById('lc-lb-desc').textContent = photo.description;
        fillComments(photo);
        if (!dialog.open) dialog.showModal();
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            applyFilter(button.getAttribute('data-filter'));
        });
    });
    cards.forEach(function (card) {
        card.addEventListener('click', function () {
            var id = card.getAttribute('data-id');
            var at = visible().findIndex(function (photo) { return photo.id === id; });
            show(at < 0 ? 0 : at);
        });
    });
    document.getElementById('lc-lb-prev').addEventListener('click', function () { show(index - 1); });
    document.getElementById('lc-lb-next').addEventListener('click', function () { show(index + 1); });
    document.getElementById('lc-lb-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('cancel', function () { dialog.close(); });
    document.getElementById('lc-lb-form').addEventListener('submit', function (event) {
        event.preventDefault();
        var list = visible();
        var photo = list[index];
        var authorInput = document.getElementById('lc-lb-author');
        var textInput = document.getElementById('lc-lb-text');
        if (!photo || !textInput.value.trim()) return;
        photo.comments.push({
            author: authorInput.value.trim() || 'Comunidad Colegio London',
            text: textInput.value.trim(),
            date: 'Ahora'
        });
        textInput.value = '';
        fillComments(photo);
    });
    document.addEventListener('keydown', function (event) {
        if (!dialog.open) return;
        if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) return;
        if (event.key === 'ArrowRight') show(index + 1);
        if (event.key === 'ArrowLeft') show(index - 1);
    });
});
</script>
