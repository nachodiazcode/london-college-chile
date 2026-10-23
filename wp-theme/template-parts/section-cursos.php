<?php
/**
 * Fotografías por curso y año. Editable en Apariencia > Personalizar, sección 11.
 */
$heading = lc_option( 'lc_cursos_heading', 'Fotografías cursos' );
$label   = lc_option( 'lc_cursos_label', 'Ver años anteriores' );
$years   = lc_course_years();
if ( empty( $years ) ) {
    return;
}
$first = $years[0]['year'];
?>
<section id="fotografias-cursos" class="pb-20 bg-[#F7F8FA] dark:bg-[#0B1624]">
    <div class="max-w-7xl mx-auto px-6 mt-4 border-t border-slate-200/80 pt-14 dark:border-white/10">
        <div class="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 class="font-serif-prestige text-3xl font-bold tracking-tight text-[#0D2240] dark:text-white"><?php echo esc_html( $heading ); ?></h2>
            <div class="sm:max-w-sm sm:text-right">
                <button type="button" id="lc-years-toggle" aria-expanded="true" class="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 hover:text-[#0D2240] dark:hover:text-white">
                    <span><?php echo esc_html( $label ); ?></span>
                    <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
                </button>
                <div id="lc-years-grid" class="flex flex-wrap gap-x-4 gap-y-1 sm:justify-end">
                    <?php foreach ( $years as $year ) : ?>
                        <?php $current = $year['year'] === $first; ?>
                        <button
                            type="button"
                            class="lc-year-btn border-b-2 px-0.5 py-1 text-sm <?php echo $current ? 'border-[#D4A843] font-semibold text-[#0D2240] dark:text-white' : 'border-transparent font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white'; ?>"
                            data-year="<?php echo esc_attr( $year['year'] ); ?>"
                            aria-pressed="<?php echo $current ? 'true' : 'false'; ?>"
                        ><?php echo esc_html( $year['year'] ); ?></button>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
        <?php foreach ( $years as $year ) : ?>
            <?php $hidden = $year['year'] === $first ? '' : ' hidden'; ?>
            <ul class="lc-year-panel border-t border-slate-200 dark:border-white/10<?php echo esc_attr( $hidden ); ?>" data-year-panel="<?php echo esc_attr( $year['year'] ); ?>">
                <?php if ( empty( $year['courses'] ) ) : ?>
                    <li class="py-8 text-sm text-slate-500">Este año todavía no tiene cursos.</li>
                <?php else : ?>
                    <?php foreach ( $year['courses'] as $course ) : ?>
                        <li class="flex flex-col gap-0.5 border-b border-slate-200/80 py-3.5 dark:border-white/10 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                            <span class="text-[15px] font-medium text-[#1B3A6B] dark:text-slate-100"><?php echo esc_html( $course['name'] ); ?></span>
                            <?php if ( '' !== $course['tutor'] ) : ?>
                                <span class="text-sm text-slate-500 dark:text-slate-400">Prof. Tutor: <?php echo esc_html( $course['tutor'] ); ?></span>
                            <?php endif; ?>
                        </li>
                    <?php endforeach; ?>
                <?php endif; ?>
            </ul>
        <?php endforeach; ?>
    </div>
</section>
<script>
document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('lc-years-grid');
    var toggle = document.getElementById('lc-years-toggle');
    if (toggle && grid) {
        toggle.addEventListener('click', function () {
            var open = grid.classList.toggle('hidden');
            toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        });
    }
    document.querySelectorAll('.lc-year-btn').forEach(function (button) {
        button.addEventListener('click', function () {
            var year = button.getAttribute('data-year');
            document.querySelectorAll('.lc-year-btn').forEach(function (item) {
                var on = item.getAttribute('data-year') === year;
                item.setAttribute('aria-pressed', on ? 'true' : 'false');
                item.className = 'lc-year-btn border-b-2 px-0.5 py-1 text-sm ' + (on
                    ? 'border-[#D4A843] font-semibold text-[#0D2240] dark:text-white'
                    : 'border-transparent font-medium text-slate-500 hover:text-[#0D2240] dark:text-slate-400 dark:hover:text-white');
            });
            document.querySelectorAll('.lc-year-panel').forEach(function (panel) {
                panel.classList.toggle('hidden', panel.getAttribute('data-year-panel') !== year);
            });
        });
    });
});
</script>
