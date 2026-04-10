var fs = require('fs');

console.log("=== 2048 Bug Fix Static Code Analysis Tests ===\n");

var passed = 0;
var failed = 0;

function assert(condition, testName) {
    if (condition) {
        passed++;
        console.log("✓ PASS: " + testName);
    } else {
        failed++;
        console.log("✗ FAIL: " + testName);
    }
}

var indexHtml = fs.readFileSync('index.html', 'utf8');
var mainJs = fs.readFileSync('main2048.js', 'utf8');
var supportJs = fs.readFileSync('support2048.js', 'utf8');
var cssFile = fs.readFileSync('2048.css', 'utf8');

console.log("Bug 1: Script filename case consistency");
assert(
    indexHtml.indexOf('showAnimation2048.js') > -1,
    "index.html references showAnimation2048.js with correct camelCase"
);

console.log("\nBug 2: jQuery HTTPS protocol");
assert(
    indexHtml.indexOf('https://libs.baidu.com/jquery') > -1,
    "jQuery uses HTTPS protocol"
);

console.log("\nBug 3: No duplicate var declaration");
var match = mainJs.match(/while\s*\(times\s*<\s*50\)\s*\{([\s\S]*?times\+\+)/);
var noDuplicateVar = true;
if (match && match[1]) {
    noDuplicateVar = match[1].indexOf('var randx') === -1 && match[1].indexOf('var randy') === -1;
}
assert(noDuplicateVar, "No 'var randx' or 'var randy' inside while loop body");

console.log("\nBug 4: Color mapping corrections");
assert(supportJs.indexOf('3192') === -1, "3192 is NOT present in color mapping");
assert(supportJs.indexOf('8192') > -1, "8192 IS present in color mapping");
var colorsDiffer = 
    supportJs.indexOf('case 256:\n      return "#eee4da"') === -1 ||
    supportJs.indexOf('case 512:\n      return "#eee4da"') === -1;
assert(colorsDiffer, "High numbers do NOT all return same #eee4da color");

console.log("\nBug 5: Touch event support");
assert(
    mainJs.indexOf('touchstart') > -1 && mainJs.indexOf('touchend') > -1,
    "touchstart and touchend event listeners are implemented"
);

console.log("\nBug 6: Game over mask positioning");
var gameOverMatch = cssFile.match(/#gameOver\s*\{([\s\S]*?)\}/);
var positioningOk = false;
var noTransform = true;
if (gameOverMatch && gameOverMatch[1]) {
    var css = gameOverMatch[1];
    positioningOk = css.indexOf('top: 0') > -1 && css.indexOf('left: 0') > -1;
    noTransform = css.indexOf('transform') === -1;
}
assert(positioningOk, "Uses top: 0 and left: 0 for accurate positioning");
assert(noTransform, "Does NOT use transform property");

console.log("\n=== Summary ===");
console.log("Total:  " + (passed + failed) + " tests");
console.log("Passed: " + passed);
console.log("Failed: " + failed);
console.log("\nAll tests can be manually verified by opening test_runner.html in a browser");
process.exit(failed > 0 ? 1 : 0);
