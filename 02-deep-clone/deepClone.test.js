const assert = require("node:assert/strict");
const deepClone = require("./deepClone");

// Вложенные объекты и массивы
const original = {
    name: "Test",
    nested: {
        number: 42,
        array: [1, 2, { value: 3 }]
    }
};

const copy = deepClone(original);

assert.deepEqual(copy, original);
assert.notEqual(copy, original);
assert.notEqual(copy.nested, original.nested);

copy.nested.array[2].value = 100;
assert.equal(original.nested.array[2].value, 3);

// Циклические ссылки
const cyclic = {};
cyclic.self = cyclic;

const cyclicCopy = deepClone(cyclic);

assert.notEqual(cyclicCopy, cyclic);
assert.equal(cyclicCopy.self, cyclicCopy);

// Повторные ссылки
const shared = { value: 10 };
const sharedCopy = deepClone({ a: shared, b: shared });

assert.equal(sharedCopy.a, sharedCopy.b);
assert.notEqual(sharedCopy.a, shared);

// Date
const date = new Date("2026-01-01");
const dateCopy = deepClone(date);

assert.notEqual(dateCopy, date);
assert.equal(dateCopy.getTime(), date.getTime());

// Map
const key = { id: 1 };
const map = new Map([[key, { value: 42 }]]);
const mapCopy = deepClone(map);
const [copiedKey] = mapCopy.keys();

assert.notEqual(mapCopy, map);
assert.notEqual(copiedKey, key);
assert.deepEqual(mapCopy, map);

// Set
const set = new Set([{ value: 42 }]);
const setCopy = deepClone(set);

assert.notEqual(setCopy, set);
assert.notEqual([...setCopy][0], [...set][0]);
assert.deepEqual(setCopy, set);

// Symbol и функции
const symbol = Symbol("test");
const fn = () => 42;

const special = {
    [symbol]: { value: 10 },
    symbol,
    fn
};

const specialCopy = deepClone(special);

assert.equal(specialCopy.fn(), 42);
assert.equal(specialCopy.fn, fn);
assert.equal(specialCopy.symbol, symbol);
assert.deepEqual(specialCopy[symbol], special[symbol]);
assert.notEqual(specialCopy[symbol], special[symbol]);

// Прототипы
class User {
    constructor(name) {
        this.name = name;
    }

    greet() {
        return `Hello, ${this.name}`;
    }
}

const user = new User("Alex");
const userCopy = deepClone(user);

assert.notEqual(userCopy, user);
assert.ok(userCopy instanceof User);
assert.equal(userCopy.greet(), "Hello, Alex");

// Неперечисляемые свойства
const hidden = {};

Object.defineProperty(hidden, "secret", {
    value: { number: 42 },
    enumerable: false,
    writable: false
});

const hiddenCopy = deepClone(hidden);

assert.deepEqual(
    Object.getOwnPropertyDescriptor(hiddenCopy, "secret"),
    Object.getOwnPropertyDescriptor(hidden, "secret")
);
assert.notEqual(hiddenCopy.secret, hidden.secret);

// Примитивы
assert.equal(deepClone(null), null);
assert.equal(deepClone(undefined), undefined);
assert.equal(deepClone(42), 42);
assert.equal(deepClone("hello"), "hello");
assert.equal(deepClone(true), true);
assert.equal(deepClone(42n), 42n);

// RegExp
const regex = /hello/gi;
regex.lastIndex = 3;

const regexCopy = deepClone(regex);

assert.notEqual(regexCopy, regex);
assert.equal(regexCopy.source, regex.source);
assert.equal(regexCopy.flags, regex.flags);
assert.equal(regexCopy.lastIndex, 3);

console.log("All deepClone tests passed!");
