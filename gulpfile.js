const { src, dest, series, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const concat = require("gulp-concat");
const terser = require("gulp-terser");
const cleanCSS = require("gulp-clean-css");
const postcss = require("gulp-postcss");
const autoprefixer = require("autoprefixer");
const browserSync = require("browser-sync").create();

function styles() {
  return src(["node_modules/animate.css/animate.css", "node_modules/bootstrap/scss/bootstrap.scss", "node_modules/font-awesome/scss/font-awesome.scss", "src/scss/main.scss"])
    .pipe(sass({ outputStyle: "compressed", quietDeps: true, silenceDeprecations: ["import", "global-builtin", "color-functions", "mixed-decls"] }).on("error", sass.logError))
    .pipe(concat("main.css"))
    .pipe(postcss([autoprefixer()]))
    .pipe(cleanCSS({ level: { 1: { specialComments: 0 } } }))
    .pipe(dest("assets/css"))
    .pipe(browserSync.stream());
}

function scripts() {
  return src([
    "node_modules/jquery/dist/jquery.min.js",
    "node_modules/popper.js/dist/umd/popper.min.js",
    "node_modules/bootstrap/dist/js/bootstrap.min.js",
    "src/js/wow.min.js",
    "src/js/app.js",
  ])
    .pipe(concat("main.js"))
    .pipe(terser())
    .pipe(dest("assets/js"))
    .pipe(browserSync.stream());
}

function fonts() {
  return src("src/fonts/**/*", { encoding: false }).pipe(dest("assets/fonts"));
}

function serve() {
  browserSync.init({ server: "./" });
  watch("src/scss/**/*.scss", styles);
  watch("src/js/app.js", scripts);
  watch("*.html").on("change", browserSync.reload);
}

const build = parallel(styles, scripts, fonts);
exports.build = build;
exports.default = series(build, serve);
