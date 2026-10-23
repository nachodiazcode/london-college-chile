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
    <div class="max-w-7xl mx-auto px-6 border-t border-slate-200 pt-12 dark:border-white/10">
        <h2 class="mb-6 text-2xl font-semibold text-slate-700 dark:text-white"><?php echo esc_html( $heading ); ?></h2>
        <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
            <div class="order-2 lg:order-1">
                <?php foreach ( $years as $year ) : ?>
                    <?php $hidden = $year['year'] === $first ? '' : ' hidden'; ?>
                    <ul class="lc-year-panel overflow-hidden<?php echo esc_attr( $hidden ); ?>" data-year-panel="<?php echo esc_attr( $year['year'] ); ?>">
                        <?php if ( empty( $year['courses'] ) ) : ?>
                            <li class="bg-slate-100 px-4 py-4 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-300">Este año todavía no tiene cursos.</li>
                        <?php else : ?>
                            <?php foreach ( $year['courses'] as $index => $course ) : ?>
                                <li class="flex flex-col gap-1 px-4 py-3.5 text-sm text-slate-700 dark:text-slate-100 sm:flex-row sm:items-center sm:gap-4 <?php echo 0 === $index % 2 ? 'bg-[#e7e7e7] dark:bg-white/10' : 'bg-[#f4f4f4] dark:bg-white/5'; ?>">
                                    <span class="flex min-w-0 items-center gap-3 sm:w-72 sm:shrink-0 sm:gap-4">
                                        <svg class="h-4 w-4 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                                        <span class="font-medium"><?php echo esc_html( $course['name'] ); ?></span>
                                    </span>
                                    <?php if ( '' !== $course['tutor'] ) : ?>
                                        <span class="pl-7 text-slate-600 dark:text-slate-300 sm:pl-0">Prof. Tutor: <?php echo esc_html( $course['tutor'] ); ?></span>
                                    <?php endif; ?>
                                </li>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </ul>
                <?php endforeach; ?>
            </div>
            <aside class="order-1 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:bg-[#132238] lg:order-2">
                <button type="button" id="lc-years-toggle" aria-expanded="true" class="flex w-full items-center justify-between text-left text-base font-medium text-slate-800 dark:text-white">
                    <span><?php echo esc_html( $label ); ?></span>
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
                </button>
                <div id="lc-years-grid" class="mt-4 grid grid-cols-3 gap-2">
                    <?php foreach ( $years as $year ) : ?>
                        <?php $current = $year['year'] === $first; ?>
                        <button
                            type="button"
                            class="lc-year-btn px-2 py-2.5 text-sm font-semibold <?php echo $current ? 'bg-[#E4B423] text-slate-900' : 'bg-[#e5e5e5] text-slate-700 hover:bg-[#d7d7d7] dark:bg-white/10 dark:text-slate-100'; ?>"
                            data-year="<?php echo esc_attr( $year['year'] ); ?>"
                            aria-pressed="<?php echo $current ? 'true' : 'false'; ?>"
                        ><?php echo esc_html( $year['year'] ); ?></button>
                    <?php endforeach; ?>
                </div>
            </aside>
        </div>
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
                item.className = 'lc-year-btn px-2 py-2.5 text-sm font-semibold ' + (on
                    ? 'bg-[#E4B423] text-slate-900'
                    : 'bg-[#e5e5e5] text-slate-700 hover:bg-[#d7d7d7] dark:bg-white/10 dark:text-slate-100');
            });
            document.querySelectorAll('.lc-year-panel').forEach(function (panel) {
                panel.classList.toggle('hidden', panel.getAttribute('data-year-panel') !== year);
            });
        });
    });
});
</script>
