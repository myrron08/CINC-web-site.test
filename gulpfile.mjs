import gulp from 'gulp'
import browserSync from 'browser-sync'
import rename from 'gulp-rename'
import * as dartSass from 'sass'
import gulpSass from 'gulp-sass'
const sass = gulpSass(dartSass)
const browser = browserSync.create()

const paths = {
    styles: {
        entry: ['app/scss/*.scss', '!app/scss/_*.scss'],
        watch: 'app/scss/**/*.scss',
        dest: 'public/css'
    },
    html: 'public/**/*.html'
}

const sassToCSS = async () => {
    return gulp.src(paths.styles.entry)
        .pipe(sass(
            { outputStyle: 'compressed' }
        ).on('error', sass.logError))
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(paths.styles.dest))
        .pipe(browser.stream())
}

const server = async () => {
    browser.init({
        server: 'public'
    })
}

const reload = async done => {
    browser.reload()
    done()
}

const watchFiles = async () => {
    gulp.watch(paths.styles.watch, gulp.series(sassToCSS))
    gulp.watch(paths.html, reload)
}

const build = gulp.series(sassToCSS, gulp.parallel(watchFiles, server))

export {
    sassToCSS,
    server,
    build as default
}
