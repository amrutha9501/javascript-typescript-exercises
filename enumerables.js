// 1️⃣ Array Iteration Practice
const numbers = [10, 20, 30, 40, 50];
const fruits = ["apple", "banana", "cherry", "date"];
const mixed = [1, "two", true, { name: "Amrutha" }, [5, 6]];

// Questions:
// Print all values of numbers using for...of.
for (const item of numbers) {
    console.log(item);
}

// Print all indexes of fruits using for...in.
for (const index in fruits) {
    console.log(index);
}

// Print each element and its index in fruits using forEach.
fruits.forEach((fruit, index) => console.log(fruit, index));

// Print all elements of mixed. If element is an array, print its elements separately.
for (const element of mixed) {
    if (Array.isArray(element)) {
        for (const arr of element) {
            console.log(arr);
        }
    } else {
        console.log(element);
    }
}
// -----------------------------------------------------------------------------------------------

// 2️⃣ String Iteration Practice
const str1 = "Hello";
const str2 = "GIti Music";

// Questions:
// Print each character of str1 using for...of.
for (const ch of str1) {
    console.log(ch);
}

// Count the number of vowels in str2.
let count = 0;
for (const ch of str2.toLowerCase()) {
    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        count += 1;
    }
}
console.log(count);

// Print characters with their index using forEach on Array.from(str1).
Array.from(str1).forEach((ch, index) => console.log(ch, index));

// -----------------------------------------------------------------------------------------------------------------------
// 3️⃣ Object Iteration Practice
const person = {
    name: "Amrutha",
    age: 22,
    course: "MCA"
};

const scores = {
    math: 95,
    english: 88,
    science: 92
};

const user = {
    id: 1,
    profile: {
        username: "amruthaa",
        email: "amrutha@example.com",
        location: "Udupi"
    }
};


// Questions:
// Print all keys and values of person using for...in
for (const key in person) {
    // console.log(key, value);               Objects are not iterable
    console.log(`${key} ${person[key]}`); //  Object printed as string literal
}

// Print all values of scores 
for (const value of Object.values(scores)) {
    console.log(value);
}

// Print all keys of scores
for (const key of Object.keys(scores)) {
    console.log(key);
}

// Print all [key, value] pairs of person 
for (const [key, value] of Object.entries(person)) {
    console.log(key, value);
}

// Print all keys and values of nested object user.profile 
for (const [key, value] of Object.entries(user.profile)) {
    console.log(key, value);
}

// ---------------------------------------------------------------------------------------------------------------------

// 4️⃣ Array of Objects Practice
const students = [
    { name: "Asha", marks: 85 },
    { name: "Meera", marks: 92 },
    { name: "Kiran", marks: 78 }
];

const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
];


// Questions:
// Print names of all students using for...of.
for (const obj of students) {
    console.log(obj.name);
}

// Print [name, marks] of each student using forEach.
students.forEach(element => console.log(element.name, element.marks));

// Print names and prices of all products using for...of.
for (const element of products) {
    console.log(element.name, element.price)
}

// Find the total price of all products.
let total = 0;
for (const element of products) {
    total += element.price
}
console.log(total)

// ---------------------------------------------------------------------------------------------------------------------

// 5️⃣ Nested Arrays & Objects Practice
const nestedArr = [[1, 2], [3, 4], [5, 6]];
const nestedObj = {
    team: "Developers",
    members: {
        lead: "Asha",
        dev1: "Meera",
        dev2: "Kiran"
    }
};

// Questions:
// Print all elements of nestedArr using nested loops.
for (const outer of nestedArr) {
    for (const inner of outer) {
        console.log(inner);
    }
}

// Print all keys and values of nestedObj.members using for...in.
for (const index in nestedObj.members) {
    console.log(index, nestedObj.members[index])
}

// Print values of nestedObj.members using Object.values().
for (const value of Object.values(nestedObj.members)) {
    console.log(value);
}

// ------------------------------------------------------------------------------------------------------------------

// 6️⃣ Mixed Practice (Arrays + Objects + Strings)
const mixedData = [
    { type: "fruit", items: ["apple", "banana"] },
    { type: "numbers", items: [1, 2, 3] },
    { type: "person", items: { name: "Amrutha", age: 22 } }
];

// Questions:
// Print all type values.
for (const key of Object.values(mixedData)) {
    console.log(key.type);
}

// For each object, print all items.
for (const obj of mixedData) {
    console.log(obj.items);
}

// If items is an array, print each element; if object, print keys and values.
for (const obj of mixedData) {
    if (Array.isArray(obj.items)) {
        for (const element of obj.items) {
            console.log(`Array --> ${element}`)
        }
    } else {
        for (const [key, value] of Object.entries(obj.items)) {
            console.log(`Object --> ${key} : ${value}`)
        }
    }
}

// ------------------------------------------------------------------------------------------------------------------


// LEVEL 1 – Medium-Complex Nested Structures
// 1️⃣ Nested Object → Array → Object → Array
const data1 = {
    user: {
        name: "Amrutha",
        skills: [
            { type: "programming", list: ["JS", "Python", "C++"] },
            { type: "frameworks", list: ["React", "Django"] }
        ]
    }
};

// Questions
// Print all skill types (programming, frameworks).
for (const obj of data1.user.skills) {
    console.log(obj.type);
}

// Print all items inside each list.
for (const obj of data1.user.skills) {
    console.log(obj.list)
}

// Print all skills of Amrutha in one flat list:
// → ["JS", "Python", "C++", "React", "Django"]
const allSkills = data1.user.skills.flatMap(skill => skill.list);
console.log(allSkills)

// ---------------------------------------------------------------------------------------------------------------------

// 🚀 LEVEL 2 – Arrays of Objects containing Nested Arrays
// 2️⃣ Deep Array of Objects with Sub-Objects
const data2 = [
    {
        id: 1,
        personal: {
            name: "Asha",
            hobbies: ["music", "dance"],
            address: {
                city: "Udupi",
                pin: 576101
            }
        }
    },
    {
        id: 2,
        personal: {
            name: "Kiran",
            hobbies: ["cricket", "gaming", "reading"],
            address: {
                city: "Manipal",
                pin: 576104
            }
        }
    }
];

// Questions

// Print all names.
for (const person of data2) {
    console.log(person.personal.name);
}

// Print all hobbies of every person.
for (const person of data2) {
    console.log(person.personal.hobbies);
}

// Print each person's city name.
for (const person of data2) {
    console.log(person.personal.address.city);
}

// Print all hobbies in one single array.
const allHobbies = data2.flatMap(data => data.personal.hobbies)
console.log(allHobbies);

// Print the total number of hobbies.
let totalHobbies = 0;
for (const person of data2) {
    totalHobbies += person.personal.hobbies.length;
}
console.log(totalHobbies);

// ----------------------------------------------------------------------------------------------------------------

// 🚀 LEVEL 3 – Object → Array → Object → Array → Object
// 3️⃣ Highly Nested API-Style Structure
const data3 = {
    status: "success",
    result: [
        {
            category: "electronics",
            items: [
                {
                    model: "Laptop",
                    specs: {
                        ram: ["8GB", "16GB"],
                        storage: ["256GB", "512GB"]
                    }
                },
                {
                    model: "Phone",
                    specs: {
                        ram: ["4GB", "8GB"],
                        storage: ["64GB", "128GB"]
                    }
                }
            ]
        }
    ]
};

// Questions

// Print all models (Laptop, Phone).
for (const obj of data3.result) {
    for (const item of obj.items) {
        console.log(item.model);
    }
}

// Print all RAM options for each model.
for (const obj of data3.result) {
    for (const element of obj.items) {
        console.log(element.model,"->", element.specs.ram)
    }
}

// Print all storage options for each model.
for (const obj of data3.result) {
    for (const item of obj.items) {
        console.log(item.specs.storage);
    }
}

// Create a list like this:
// → ["Laptop-8GB","Laptop-16GB", "Phone-4GB","Phone-8GB"]
for (const obj of data3.result) {
    for (const elements of obj.items) {
        for (const item of elements.specs.ram) {
            console.log(`${elements.model}-${item}`)
        }
    }
}

// Print every spec (ram + storage) in readable lines like:
// Laptop: 8GB, 16GB, 256GB, 512GB
// Phone: 4GB, 8GB, 64GB, 128GB
for (const obj of data3.result) {
    for (const ele of obj.items) {
        const allSpecs = [...ele.specs.ram, ...ele.specs.storage].join(", ");
        console.log(`${ele.model}: ${allSpecs}`);
    }
}

// --------------------------------------------------------------------------------------------------------------------------------------

// 🚀 LEVEL 4 – EXTREME Nested Mixed Data (Real Backend Data)
// 4️⃣ Deep Mega-Nested Data
const data4 = {
    company: "TechCorp",
    departments: [
        {
            name: "Development",
            employees: [
                {
                    id: 1,
                    name: "Amrutha",
                    skills: {
                        programming: ["JS", "Python"],
                        tools: ["Git", "VSCode", "Docker"]
                    },
                    projects: [
                        {
                            title: "Music App",
                            tasks: [
                                { name: "UI Design", completed: true },
                                { name: "API Integration", completed: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            name: "Research",
            employees: [
                {
                    id: 2,
                    name: "Meera",
                    skills: {
                        analysis: ["ML", "AI"],
                        tools: ["Jupyter", "TensorFlow"]
                    },
                    projects: [
                        {
                            title: "AI Model",
                            tasks: [
                                { name: "Dataset Prep", completed: true },
                                { name: "Training", completed: true }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};

// Questions
// Print all department names.
for (const dept of data4.departments) {
    console.log(dept.name);
}

// Print all employee names in all departments.
for (const dept of data4.departments) {
    for (const emp of dept.employees) {
        console.log(emp.name)
    }
}

// Print all programming/analysis skills for each employee.
const programmingOrAnalysis = data4.departments.flatMap(dept =>
    dept.employees.flatMap(emp => emp.skills.programming || emp.skills.analysis)
);
console.log("Programming or analysis -> ", programmingOrAnalysis);

// Print all tools used in the entire company.
const allTools = data4.departments.flatMap(dept =>
    dept.employees.flatMap(emp => emp.skills.tools)
);
console.log("Tools -> ", allTools);

// Print all project titles.
for (const dept of data4.departments) {
    for (const emp of dept.employees) {
        for (const project of emp.projects) {
            console.log(project.title)
        }
    }
}

// Print all tasks of all projects of all employees.
for (const dept of data4.departments) {
    for (const emp of dept.employees) {
        for (const project of emp.projects) {
            console.log(project.tasks)
        }
    }
}

// Print only completed tasks.
for (const dept of data4.departments) {
    for (const emp of dept.employees) {
        for (const project of emp.projects) {
            for (const task of project.tasks) {
                if (task.completed === true) {
                    console.log(task.name);
                }
            }
        }
    }
}

// Count total number of tasks completed in whole company.
let totalTasksCompleted = 0;
for (const dept of data4.departments) {
    for (const emp of dept.employees) {
        for (const project of emp.projects) {
            for (const task of project.tasks) {
                if (task.completed === true) {
                    totalTasksCompleted += 1;
                }
            }
        }
    }
}
console.log(totalTasksCompleted);

// ----------------------------------------------------------------------------------------------------------------

// 🚀 LEVEL 5 – THE FINAL BOSS OF ITERATION
// 5️⃣ Impossible-Looking Data (but you can do it)
const data5 = [
    {
        region: "South",
        states: [
            {
                name: "Karnataka",
                cities: [
                    {
                        name: "Udupi",
                        wards: [
                            {
                                wardNo: 12,
                                people: [
                                    {
                                        name: "Amrutha",
                                        phones: [123, 456],
                                        orders: [
                                            { id: 1, items: ["Laptop", "Phone"] },
                                            { id: 2, items: ["Table", "Chair", "Lamp"] }
                                        ]
                                    },
                                    {
                                        name: "Asha",
                                        phones: [999],
                                        orders: [
                                            { id: 3, items: ["Shoes", "Bag"] }
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    }
];

// Questions

// Print all region names.
for (const element of data5) {
    console.log(element.region)
}

// Print all state names.
for (const element of data5) {
    for (const state of element.states) {
        console.log(state.name);
    }
}

// Print all city names.
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            console.log(city.name);
        }
    }
}

// Print all ward numbers.
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            for (const ward of city.wards) {
                console.log(ward.wardNo);
            }
        }
    }
}

// Print all people’s names.
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            for (const ward of city.wards) {
                for (const p of ward.people) {
                    console.log(p.name);
                }
            }
        }
    }
}

// Print all phone numbers of all people.
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            for (const ward of city.wards) {
                for (const p of ward.people) {
                    console.log(p.phones);
                }
            }
        }
    }
}

// Print every order ID.
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            for (const ward of city.wards) {
                for (const p of ward.people) {
                    for (const o of p.orders) {
                        console.log(o.id);
                    }
                }
            }
        }
    }
}

// Print every item in every order.
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            for (const ward of city.wards) {
                for (const p of ward.people) {
                    for (const o of p.orders) {
                        console.log(o.id, "->", o.items);
                    }
                }
            }
        }
    }
}

// Count total items ordered by entire region.
let countOrders = 0;
for (const element of data5) {
    for (const state of element.states) {
        for (const city of state.cities) {
            for (const ward of city.wards) {
                for (const p of ward.people) {
                    for (const o of p.orders) {
                        countOrders += o.items.length;
                    }
                }
            }
        }
    }
}
console.log(countOrders);

// Create an output like:

// Amrutha ordered Laptop, Phone, Table, Chair, Lamp
// Asha ordered Shoes, Bag
data5.flatMap(r => r.states)
    .flatMap(s => s.cities)
    .flatMap(c => c.wards)
    .flatMap(w => w.people)
    .forEach(p => {
        const allItems = p.orders.flatMap(o => o.items);
        console.log(`${p.name} ordered ${allItems.join(", ")}`);
    });

// ------------------------------------------------------------------------------------------------------------------

// ✅ LEVEL 6 — Medium–Hard Problems
// 1️⃣ Employees + Departments
// const company = {
//   departments: [
//     {
//       name: "IT",
//       employees: [
//         { name: "Amrutha", skills: ["JS", "React"] },
//         { name: "Asha", skills: ["Python"] }
//       ]
//     },
//     {
//       name: "HR",
//       employees: [
//         { name: "John", skills: ["Recruitment", "Communication"] }
//       ]
//     }
//   ]
// };


// 📌 Question:
// Print:
// Amrutha works in IT and knows JS,React

// 2️⃣ Shopping Cart Flatten
// const cart = [
//   { id: 1, items: ["Pen", "Book"] },
//   { id: 2, items: ["Shoes"] },
//   { id: 3, items: ["Bag", "Charger", "Mouse"] }
// ];


// 📌 Question:
// Flatten all items →
// ["Pen", "Book", "Shoes", "Bag", "Charger", "Mouse"]

// 3️⃣ Countries Problem
// const world = [
//   {
//     country: "India",
//     states: [
//       { name: "Karnataka", cities: ["Udupi", "Mangalore"] },
//       { name: "Kerala", cities: ["Kochi"] }
//     ]
//   },
//   {
//     country: "USA",
//     states: [{ name: "California", cities: ["San Francisco"] }]
//   }
// ];


// 📌 Question:
// Print all cities with format:
// Udupi (Karnataka, India)

// ✅ LEVEL 7 — Hard Nested JSON (FlatMap + Loops Mix)
// 4️⃣ Extract All Emails
// const network = [
//   {
//     region: "South",
//     users: [
//       { name: "Asha", contacts: { email: "asha@gmail.com" } },
//       { name: "Amrutha", contacts: { email: "amu@yahoo.com" } }
//     ]
//   },
//   {
//     region: "North",
//     users: [
//       { name: "Karan", contacts: { email: "karan@outlook.com" } }
//     ]
//   }
// ];


// 📌 Question:
// Create array of all emails →
// ["asha@gmail.com","amu@yahoo.com","karan@outlook.com"]

// 5️⃣ Flatten Deep Orders
// const customers = [
//   {
//     name: "Asha",
//     orders: [
//       { id: 1, products: ["Laptop", "Mouse"] },
//       { id: 2, products: ["Table"] }
//     ]
//   },
//   {
//     name: "Amrutha",
//     orders: [
//       { id: 3, products: ["Shoes", "Bag"] }
//     ]
//   }
// ];


// 📌 Question:
// Print:
// Asha bought Laptop, Mouse, Table
// Amrutha bought Shoes, Bag

// ✅ LEVEL 8 — Very Hard (Interviews / System JSON)

// These are like API responses from real projects.

// 6️⃣ Deep Medical Records
// const hospital = {
//   departments: [
//     {
//       name: "Cardiology",
//       doctors: [
//         {
//           name: "Dr. Ravi",
//           patients: [
//             { name: "Amrutha", diagnosis: ["BP", "Cholesterol"] },
//             { name: "Asha", diagnosis: ["Anxiety"] }
//           ]
//         }
//       ]
//     },
//     {
//       name: "Neuro",
//       doctors: [
//         {
//           name: "Dr. John",
//           patients: [{ name: "Preeti", diagnosis: ["Migrane"] }]
//         }
//       ]
//     }
//   ]
// };


// 📌 Question:
// Print each patient with department + doctor:
// Amrutha - Cardiology (Dr. Ravi) - BP, Cholesterol
// Asha - Cardiology (Dr. Ravi) - Anxiety
// Preeti - Neuro (Dr. John) - Migrane

// 7️⃣ Extract All Unique Skills
// const teams = [
//   { name: "Team A", members: [{ skills: ["JS", "React"] }, { skills: ["JS", "Node"] }] },
//   { name: "Team B", members: [{ skills: ["Python"] }, { skills: ["JS", "React"] }] }
// ];


// 📌 Question:
// Output:
// ["JS", "React", "Node", "Python"]
// (no duplicates)

// 8️⃣ Social Media Feed
// const feed = [
//   {
//     user: "Amrutha",
//     posts: [
//       {
//         id: 1,
//         comments: [
//           { user: "Asha", text: "Nice post!" },
//           { user: "Ravi", text: "Great!" }
//         ]
//       }
//     ]
//   },
//   {
//     user: "Karan",
//     posts: [
//       {
//         id: 2,
//         comments: [{ user: "Amrutha", text: "Awesome!" }]
//       }
//     ]
//   }
// ];


// 📌 Question:
// Print all comments in this format:
// Asha → Nice post! (on Amrutha's post)
// Ravi → Great! (on Amrutha's post)
// Amrutha → Awesome! (on Karan's post)