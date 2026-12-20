// Дублює виведення console.log / console.error у блок #output на сторінці,
// щоб результати було видно не лише у вкладці Console інструментів розробника.
(function () {
    const out = document.getElementById('output');
    const format = (v) => {
        if (typeof v === 'string') return v;
        if (v === null || typeof v !== 'object') return String(v); // числа, NaN, undefined, symbol, bigint
        try { return JSON.stringify(v); } catch (e) { return String(v); }
    };
    ['log', 'error', 'warn'].forEach(function (method) {
        const original = console[method].bind(console);
        console[method] = function (...args) {
            original(...args);
            const line = document.createElement('div');
            line.className = 'line line--' + method;
            line.textContent = args.map(format).join(' ');
            out.appendChild(line);
        };
    });
})();
