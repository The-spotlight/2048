
var testResults = [];
var passed = 0;
var failed = 0;

function assert(condition, testName) {
    if (condition) {
        passed++;
        testResults.push("✓ PASS: " + testName);
        console.log("✓ PASS: " + testName);
    } else {
        failed++;
        testResults.push("✗ FAIL: " + testName);
        console.log("✗ FAIL: " + testName);
    }
}

function runBugFixTests() {
    console.log("=== Running 2048 Bug Fix Verification Tests ===\n");

    console.log("Testing Bug 1: Script filename case consistency");
    var scripts = document.querySelectorAll('script[src*="2048"]');
    var showAnimationFound = false;
    for (var i = 0; i < scripts.length; i++) {
        if (scripts[i].src.indexOf("showAnimation2048.js") > -1) {
            showAnimationFound = true;
        }
    }
    assert(showAnimationFound, "Bug 1: showAnimation2048.js uses correct camelCase in script tag");

    console.log("\nTesting Bug 2: jQuery HTTPS protocol");
    var jqueryScript = document.querySelector('script[src*="jquery"]');
    var isHttps = jqueryScript && jqueryScript.src.indexOf("https://") === 0;
    assert(isHttps, "Bug 2: jQuery CDN uses HTTPS protocol");

    console.log("\nTesting Bug 3: No duplicate var declaration in generateOneNumber");
    var functionStr = generateOneNumber.toString();
    var hasDuplicateVar = functionStr.match(/while\s*\([^)]+\)\s*\{[\s\S]*var\s+(randx|randy)/) !== null;
    assert(!hasDuplicateVar, "Bug 3: No duplicate var declaration for randx/randy in while loop");

    console.log("\nTesting Bug 4: Number background color mapping");
    var has3192 = getNumberBackgroundColor.toString().indexOf("3192") > -1;
    assert(!has3192, "Bug 4a: 3192 removed from color mapping");
    
    var has8192 = getNumberBackgroundColor.toString().indexOf("8192") > -1;
    assert(has8192, "Bug 4b: 8192 present in color mapping");
    
    var color256 = getNumberBackgroundColor(256);
    var color512 = getNumberBackgroundColor(512);
    var color1024 = getNumberBackgroundColor(1024);
    var color2048 = getNumberBackgroundColor(2048);
    var hasDifferentColors = color256 !== color512 || color512 !== color1024 || color1024 !== color2048;
    assert(hasDifferentColors, "Bug 4c: High numbers have progressive different colors");

    console.log("\nTesting Bug 5: Touch event support");
    var touchStartListeners = getEventListeners(document).touchstart;
    var touchEndListeners = getEventListeners(document).touchend;
    assert(touchStartListeners && touchStartListeners.length > 0, "Bug 5a: touchstart event listener registered");
    assert(touchEndListeners && touchEndListeners.length > 0, "Bug 5b: touchend event listener registered");

    console.log("\nTesting Bug 6: Game over mask positioning");
    var gameOverStyle = window.getComputedStyle(document.getElementById('gameOver'));
    var usesTop0 = gameOverStyle.top === "0px" || gameOverStyle.top === "0";
    var usesLeft0 = gameOverStyle.left === "0px" || gameOverStyle.left === "0";
    var hasTransform = gameOverStyle.transform !== "none";
    assert(usesTop0 && usesLeft0, "Bug 6a: #gameOver uses top:0 and left:0 for positioning");
    assert(!hasTransform, "Bug 6b: No extra transform property used");

    console.log("\n=== Test Summary ===");
    console.log("Total: " + (passed + failed) + " tests");
    console.log("Passed: " + passed);
    console.log("Failed: " + failed);
    
    return {
        passed: passed,
        failed: failed,
        total: passed + failed,
        results: testResults
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runBugFixTests: runBugFixTests };
} else {
    window.addEventListener('load', function() {
        setTimeout(function() {
            runBugFixTests();
        }, 1000);
    });
}
