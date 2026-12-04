function deepClone(value) {
    const visited = new WeakMap();

    function clone(source) {
        // Примитивы и функции возвращаем без копирования
        if (source === null || typeof source !== "object") {
            return source;
        }

        // Обработка циклических и повторных ссылок
        if (visited.has(source)) {
            return visited.get(source);
        }

        let result;

        if (source instanceof Date) {
            result = new Date(source.getTime());
        } else if (source instanceof RegExp) {
            result = new RegExp(source.source, source.flags);
        } else if (source instanceof Map) {
            result = new Map();
        } else if (source instanceof Set) {
            result = new Set();
        } else if (Array.isArray(source)) {
            result = [];
        } else {
            result = Object.create(Object.getPrototypeOf(source));
        }

        Object.setPrototypeOf(result, Object.getPrototypeOf(source));

        // Сохраняем ссылку до рекурсивного копирования
        visited.set(source, result);

        if (source instanceof Map) {
            for (const [key, value] of source) {
                result.set(clone(key), clone(value));
            }
        }

        if (source instanceof Set) {
            for (const value of source) {
                result.add(clone(value));
            }
        }

        // Копируем собственные свойства, включая символы
        for (const key of Reflect.ownKeys(source)) {
            const descriptor = Object.getOwnPropertyDescriptor(source, key);

            if ("value" in descriptor) {
                descriptor.value = clone(descriptor.value);
            }

            Object.defineProperty(result, key, descriptor);
        }

        return result;
    }

    return clone(value);
}

module.exports = deepClone;
