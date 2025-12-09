// ============================================
// 🚀 JavaScript Closures - The Ultimate Mega File
// ============================================

// --------------------------------------------
// 1️. Simple Closure
function greet(name) {
    return function () {
        console.log(`Hello, ${name}!`);
    };
}
greet("Amrutha")();       // () calls the returned inner function

// --------------------------------------------
// 2️. Closure with Parameters
function multiplier(factor) {
    return function (num) {
        return num * factor;
    };
}
console.log(multiplier(2)(10)); // 20

// --------------------------------------------
// 3️. Closure with Private Primitive
function counter() {
    let count = 0;
    return () => ++count;
}
const inc = counter();
console.log(inc(), inc()); // 1, 2

// --------------------------------------------
// 4️. Closure with Object
function createCounter() {
    let count = 0;
    return {
        inc() { count++; },
        dec() { count--; },
        value() { return count; }
    };
}
const c1 = createCounter();
c1.inc(); c1.inc();
console.log(c1.inc()); // undefined because inc() function isnt returning anything but it increases count value
console.log(c1.value()); // 2

// --------------------------------------------
// 5️. Nested Closures
function outer(a) {
    return b => c => a + b + c;
}
console.log(outer(1)(2)(3)); // 6

// --------------------------------------------
// 6️. Closure Real Life Object
function createPet(name) {
    let sex;
    return {
        getName() { return name; },
        setName(n) { name = n; },
        setSex(s) { if (["male", "female"].includes(s)) sex = s; },
        getSex() { return sex; }
    };
}
const pet = createPet("Vivie");
pet.setSex("female");

// --------------------------------------------
// 7️. More Nested Closures
function nestedOuter(a) {
    let x = 10;
    return function (b) {
        let y = 20;
        return c => a + b + c + x + y;
    };
}
console.log(nestedOuter(1)(2)(3)); // 36

// --------------------------------------------
// 8️. Object Returning Function (User)
function createUser(name) {
    let age = 0;
    return {
        getName() { return name; },
        setName(n) { name = n; },
        birthday() { age++; },
        getAge() { return age; }
    };
}

const u1 = createUser("Amrutha");

console.log(u1.getName()); // "Amrutha"

u1.birthday();
u1.birthday();

console.log(u1.getAge());  // 2

u1.setName("Asha");
console.log(u1.getName()); // "Asha"


// --------------------------------------------
// 9️. Arrays of Closures
function createCounters(n) {
    return Array.from({ length: n }, (_, i) => () => i * i);
}
console.log(createCounters(5).map(f => f())); // [0,1,4,9,16]

// --------------------------------------------
// 10️. Object-inside-object closures
function createLibrary() {
    let books = [];
    return {
        addBook(b) { books.push(b); },
        listBooks() { return [...books]; },
        authors: {
            greet(name) { console.log(`Hello ${name}`); }
        }
    };
}

const lib = createLibrary();

lib.addBook("JS Basics");        // books = ["JS Basics"]
lib.addBook("Advanced JS");      // books = ["JS Basics", "Advanced JS"]

console.log(lib.listBooks());    // ["JS Basics", "Advanced JS"]

lib.authors.greet("Amrutha");    // Hello Amrutha


// --------------------------------------------
// 11. Mega Closure (objects + arrays + nested)
function megaClosure() {
    let secret = "JS Rocks";
    let history = [];
    return {
        addEntry(e) { history.push(e); },
        getHistory() { return [...history]; },
        nestedFunc(x) {
            return y => `Secret: ${secret}, Sum: ${x + y}`;
        },
        nestedArray: [1, 2, 3].map(n => () => n * 2)         // creates function for each element.
    };
}

const mega = megaClosure();
mega.addEntry("Rani Laxmibai")
mega.addEntry("Netaji Shubhash Chandra Bose");
console.log(mega.getHistory());
console.log(mega.nestedFunc(10)(5))
console.log(mega.nestedArray.map(f => f()));        // calls each stored function.


// --------------------------------------------
// 12️. Closure Loop Pitfall (var vs let)
for (var i = 1; i <= 3; i++) {
    setTimeout(() => console.log("var:", i), 1000);
}
// That function forms a closure over the variables in its scope — in this case, i.
// But var i is function-scoped, so there is only one i for the entire loop.
// After the loop finishes, i = 4.
// When the setTimeout executes, the closure accesses the current value of i, which is 4.
// So all three functions share the same i, hence print 4.


for (let j = 1; j <= 3; j++) {
    setTimeout(() => console.log("let:", j), 1000);
}

// --------------------------------------------
// 13️. Async Closure (cached data)
function fetchData(url) {
    let cached = null;
    return function (callback) {
        if (cached) return callback(cached);
        setTimeout(() => {
            cached = `Data from ${url}`;
            callback(cached);
        }, 1000);
    };
}

const getData = fetchData("api/users");
// Call getData and pass `console.log` as the callback
// console.log is a function reference, so it can be used directly
getData(console.log); // waits 1s -> prints: "Data from api/users"

// OR equivalently, pass an arrow function that calls console.log
getData(data => console.log(data)); // waits 1s -> prints: "Data from api/users"

// --------------------------------------------
// 14️. IIFE Closure (Instantly Executed)
const counterIIFE = (function () {
    let x = 0;
    return {
        inc() { x++; },
        get() { return x; }
    };
})();
counterIIFE.inc();
console.log(counterIIFE.get()); // 1

// --------------------------------------------
// 15️. Private Helper Function Closure
function secretCounter() {
    let count = 0;
    function log() { console.log("Count:", count); }
    return {
        inc() { count++; log(); },
        dec() { count--; log(); }
    };
}

const sc = secretCounter();
sc.inc(); // Count: 1
sc.inc(); // Count: 2
sc.dec(); // Count: 1

// --------------------------------------------
// 16️. Chainable Closure
function chainableAdder(initial) {
    let sum = initial;
    function add(n) {
        sum += n;
        return add;
    }
    add.value = () => sum;      // add.value is a function assigned as a property of add.
    return add;
}
console.log(chainableAdder(5)(2)(3)(10).value()); // 20

// --------------------------------------------
// 17️. Closure + Object + Array (Game Tracker)
function gameTracker(player) {
    let score = 0, history = [];
    return {
        play(round) {
            score += round;
            history.push(round);
            return bonus => {
                score += bonus;
                history.push(`Bonus: ${bonus}`);
                return { player, score, history: [...history] };
            };
        }
    };
}

const game = gameTracker(4);
console.log(game.play(3)(2));

// --------------------------------------------
// 18️. ES6 Class with Private Fields (Closure-like)
class CounterClass {
    #count = 0;
    inc() { this.#count++; }
    get() { return this.#count; }
}

// --------------------------------------------
// 19️. MODULE PATTERN (Classic JS Closure)
const MyModule = (function () {
    let secret = 0;
    return {
        inc() { secret++; },
        get() { return secret; }
    };
})();

MyModule.inc();       
console.log(MyModule.get());  

MyModule.inc();
console.log(MyModule.get());

// --------------------------------------------
// 20️. Recursion Inside Closure
function factorial(n) {
    return (function inner(x) {
        if (x === 0) return 1;
        return x * inner(x - 1);
    })(n);
}
console.log(factorial(5)); // 120

// --------------------------------------------
// 21️. DOM Event Listener Closure Example
// (Commented because DOM not available here)
// function setupButtons() {
//   const names = ["A", "B", "C"];
//   names.forEach(name => {
//     const btn = document.createElement("button");
//     btn.textContent = name;
//     btn.onclick = () => console.log("Clicked:", name);
//     document.body.appendChild(btn);
//   });
// }

// --------------------------------------------
// 22️. Currying / Partial Application
const addCurried = a => b => c => a + b + c;
console.log(addCurried(1)(2)(3)); // 6

// --------------------------------------------
// 23️. Shared-State Closures
function bankAccount(balance) {
    return {
        deposit(x) { balance += x; },
        withdraw(x) { balance -= x; },
        getBalance() { return balance; }
    };
}

// --------------------------------------------
// 24️. Closure in Iterators / Generators
function makeCounterIterator() {
    let count = 0;
    return {
        next() {
            return { value: count++, done: false };
        }
    };
}
const iter = makeCounterIterator();
console.log(iter.next().value); // 0

// ============================================
// End — The ULTIMATE Closure File
// ============================================
