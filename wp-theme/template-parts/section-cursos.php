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
<section id="fotografias-cursos" class="bg-[#F7F8FA] pb-24 dark:bg-[#0B1624]">
    <div class="mx-auto max-w-7xl px-6">
        <div class="border-t border-slate-200/80 pt-14 dark:border-white/10">
            <h2 class="font-serif-prestige text-3xl font-bold tracking-tight text-[#0D2240] dark:text-white"><?php echo esc_html( $heading ); ?></h2>
            <button type="button" id="lc-years-toggle" aria-expanded="true" class="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 hover:text-[#0D2240] dark:hover:text-white">
                <span><?php echo esc_html( $label ); ?></span>
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
            </button>
            <div id="lc-years-grid" class="mt-3 flex flex-wrap gap-x-5 gap-y-2">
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

            <div class="mt-8 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200/70 dark:bg-[#132238] dark:shadow-black/40 dark:ring-white/10">
                <?php foreach ( $years as $year ) : ?>
                    <?php
                    $hidden  = $year['year'] === $first ? '' : ' hidden';
                    $count   = count( $year['courses'] );
                    $count_label = 1 === $count ? '1 curso' : $count . ' cursos';
                    ?>
                    <div class="lc-year-panel<?php echo esc_attr( $hidden ); ?>" data-year-panel="<?php echo esc_attr( $year['year'] ); ?>">
                        <div class="px-6 pb-1 pt-8 sm:px-10 sm:pt-10">
                            <div class="border-l-2 border-[#D4A843] pl-5">
                                <p class="font-serif-prestige text-4xl font-bold tracking-tight text-[#0D2240] sm:text-5xl dark:text-white"><?php echo esc_html( $year['year'] ); ?></p>
                                <?php if ( $count > 0 ) : ?>
                                    <p class="mt-2 text-sm text-slate-500 dark:text-slate-400"><?php echo esc_html( $count_label ); ?></p>
                                <?php endif; ?>
                            </div>
                        </div>
                        <?php if ( empty( $year['courses'] ) ) : ?>
                            <p class="px-6 pb-8 pt-6 text-sm text-slate-500 sm:px-10 sm:pb-10">Este año todavía no tiene cursos.</p>
                        <?php else : ?>
                            <div class="space-y-9 px-6 pb-8 pt-7 sm:px-10 sm:pb-10">
                            <?php foreach ( lc_course_groups( $year['courses'] ) as $group ) : ?>
                                <?php
                                $tutors = array();
                                foreach ( $group['courses'] as $course ) {
                                    $tutors[] = trim( $course['tutor'] );
                                }
                                $unique       = array_values( array_unique( $tutors ) );
                                $shared_tutor = 1 === count( $unique ) && '' !== $unique[0] ? $unique[0] : '';
                                $has_heading  = '' !== $group['label'] || '' !== $shared_tutor;
                                ?>
                                <div>
                                    <?php if ( $has_heading ) : ?>
                                        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                            <?php if ( '' !== $group['label'] ) : ?>
                                                <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400"><?php echo esc_html( $group['label'] ); ?></h3>
                                            <?php endif; ?>
                                            <?php if ( '' !== $shared_tutor ) : ?>
                                                <p class="text-sm text-slate-500 dark:text-slate-400">
                                                    <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">Prof. Tutor</span>
                                                    <span class="px-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                                                    <?php echo esc_html( $shared_tutor ); ?>
                                                </p>
                                            <?php endif; ?>
                                        </div>
                                    <?php endif; ?>
                                    <ul class="<?php echo $has_heading ? 'mt-4 ' : ''; ?>grid gap-3 sm:grid-cols-2">
                                        <?php foreach ( $group['courses'] as $course ) : ?>
                                            <li class="rounded-2xl bg-[#F4F6F8] px-4 py-3.5 ring-1 ring-slate-200/80 dark:bg-white/[0.04] dark:ring-white/10">
                                                <p class="text-[15px] font-medium text-[#0D2240] dark:text-slate-100"><?php echo esc_html( $course['name'] ); ?></p>
                                                <?php if ( '' === $shared_tutor && '' !== trim( $course['tutor'] ) ) : ?>
                                                    <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                        <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">Prof. Tutor</span>
                                                        <span class="px-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                                                        <?php echo esc_html( $course['tutor'] ); ?>
                                                    </p>
                                                <?php endif; ?>
                                            </li>
                                        <?php endforeach; ?>
                                    </ul>
                                </div>
                            <?php endforeach; ?>
                            </div>
                        <?php endif; ?>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
</section>
<script>
document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('lc-years-grid');
    var toggle = document.getElementById('lc-years-toggle');
    if (toggle && grid) {
        toggle.addEventListener('click', function () {
            var closed = grid.classList.toggle('hidden');
            toggle.setAttribute('aria-expanded', closed ? 'false' : 'true');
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
