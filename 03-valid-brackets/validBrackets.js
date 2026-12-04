function validBrackets(str) {
    const stack = [];

    const pairs = {
        ")": "(",
        "]": "[",
        "}": "{"
    };

    for (const char of str) {
        if (char === "(" || char === "[" || char === "{") {
            stack.push(char);
        } else if (Object.hasOwn(pairs, char)) {
            if (stack.pop() !== pairs[char]) {
                return false;
            }
        } else {
            return false;
        }
    }

    return stack.length === 0;
}

module.exports = validBrackets;
