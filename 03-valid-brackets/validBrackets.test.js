const assert = require("node:assert/strict");
const validBrackets = require("./validBrackets");

const tests = [
    ["()", true],
    ["()[]{}", true],
    ["(]", false],
    ["([)]", false],
    ["{[]}", true],
    ["", true],
    ["(", false],
    [")", false],
    ["((()))", true],
    ["((()", false],
    ["())", false],
    ["{[()]}", true],
    ["}{", false],
    ["abc", false],
    ["(".repeat(5000) + ")".repeat(5000), true],
    ["(".repeat(10000), false]
];

for (const [input, expected] of tests) {
    assert.equal(
        validBrackets(input),
        expected,
        `Failed for input: ${input.slice(0, 50)}`
    );
}

console.log(`All ${tests.length} validBrackets tests passed!`);