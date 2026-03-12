// DOM ELEMENTS
const start_screen = document.getElementById("start-screen");
const quiz_screen = document.getElementById("quiz-screen");
const start_btn = document.getElementById("start-btn");

const skill_dropdown = document.getElementById('skill-level');

const level_title = document.getElementById("level-title");
const instruction_text = document.getElementById("instruction-text");

const html_btn = document.getElementById("html-btn");
const css_btn = document.getElementById("css-btn");
const js_btn = document.getElementById("js-btn");

const html_code = document.getElementById("html-code");
const css_code = document.getElementById("css-code");
const js_code = document.getElementById("js-code");
const result = document.getElementById("output");

const submit_btn = document.getElementById("submit");

const msg_box = document.getElementById("msg");
const msg_text = document.getElementById("msg-text");

const challenges = [
  {
    title: "Level 1: The Shape Shifter",
    instructions: "We have a square, but it's a bit too sharp. Use CSS to turn it into a perfect circle!",
    startHTML: '<div class="shape"></div>',
    startCSS: '.shape {\n  width: 100px;\n  height: 100px;\n  background: #ff4757;\n}',
    startJS: '',
    check: (html, css, js) => css.includes("border-radius: 50%") || css.includes("border-radius: 100px") || css.includes("border-radius: 100%")
  },
  {
    title: "Level 2: The Click Shadow",
    instructions: "The button works, but it has no 'active' state. Add a CSS rule so it moves down 4px when it is clicked (active)!",
    startHTML: '<button class="push">Push Me</button>',
    startCSS: '.push {\n  padding: 10px 20px;\n  background: #2ed573;\n  border: none;\n  transition: 0.1s;\n}',
    startJS: '',
    check: (html, css, js) => css.includes(".push:active") && css.includes("transform: translateY(4px)")
  },
  {
    title: "Level 3: The Missing Ingredient",
    instructions: "The JavaScript is trying to log a message, but the console is silent because the function is never called. Add the call at the bottom!",
    startHTML: '<h1>Check the Console</h1>',
    startCSS: '',
    startJS: 'function launch() {\n  console.log("System Online");\n}\n\n// Call the function below',
    check: (html, css, js) => js.replace(/\s/g, '').includes("launch();")
  },
  {
    title: "Level 4: Mirror Mirror",
    instructions: "Update the paragraph text to match what's typed in the input. Use 'oninput' in the HTML to call the sync function!",
    startHTML: '<input type="text" id="userInput">\n<p id="output">...</p>',
    startCSS: '',
    startJS: 'function sync() {\n  const val = document.getElementById("userInput").value;\n  document.getElementById("output").innerText = val;\n}',
    check: (html, css, js) => html.includes('oninput="sync()"')
  },
  {
    title: "Level 5: Neon Glow",
    instructions: "Give the text a 'Neon' look by adding a text-shadow in CSS. Use a bright cyan color!",
    startHTML: '<h2 class="neon">GLOW</h2>',
    startCSS: '.neon {\n  color: white;\n  background: black;\n  padding: 20px;\n}',
    startJS: '',
    check: (html, css, js) => css.includes("text-shadow") && (css.includes("cyan") || css.includes("#00ffff"))
  },
  {
    title: "Level 6: The Ghost in the Machine",
    instructions: "The JavaScript wants to hide the image when the 'Poof' button is clicked. Add the missing CSS property to the JS string!",
    startHTML: '<img id="ghost" src="https://via.placeholder.com/100">\n<button onclick="poof()">Poof!</button>',
    startCSS: '',
    startJS: 'function poof() {\n  document.getElementById("ghost").style.display = ""; // What goes in the quotes?\n}',
    check: (html, css, js) => js.includes('"none"') || js.includes("'none'")
  },
  {
    title: "Level 7: The Array Builder",
    instructions: "The list is empty! In the JS, push the string 'Coffee' into the drinks array so the screen updates.",
    startHTML: '<ul id="list"></ul>',
    startCSS: '',
    startJS: 'const drinks = [];\n// Push "Coffee" here\n\ndocument.getElementById("list").innerHTML = drinks.map(d => `<li>${d}</li>`).join("");',
    check: (html, css, js) => js.includes('.push(') && (js.includes('"Coffee"') || js.includes("'Coffee'"))
  },
  {
    title: "Level 8: Z-Axis Mystery",
    instructions: "The 'Green Box' is hidden. Change the opacity of the 'Red Overlay' to 0.5 so we can see through it!",
    startHTML: '<div class="green"></div>\n<div class="red-overlay"></div>',
    startCSS: '.green { width: 100px; height: 100px; background: green; position: absolute; }\n.red-overlay { width: 100px; height: 100px; background: red; position: absolute; }',
    startJS: '',
    check: (html, css, js) => css.includes("opacity: 0.5") || css.includes("opacity: .5")
  },
  {
    title: "Level 9: The Forbidden Placeholder",
    instructions: "Inputs are boring without hints. Add a placeholder attribute that says 'Enter Password' to the input tag.",
    startHTML: '<input type="password">',
    startCSS: 'input { padding: 10px; border-radius: 5px; }',
    startJS: '',
    check: (html, css, js) => html.toLowerCase().includes('placeholder="enter password"')
  },
  {
    title: "Level 10: Logic Loop",
    instructions: "This loop is supposed to run 5 times, but the condition is wrong. Fix it so the loop counts from 0 to 4!",
    startHTML: '<div id="box"></div>',
    startCSS: '',
    startJS: 'let result = "";\nfor (let i = 0; i > 5; i++) {\n  result += i + " ";\n}\ndocument.getElementById("box").innerText = result;',
    check: (html, css, js) => js.includes("i < 5")
  },
  {
    title: "Level 11: The Ghost Input",
    instructions: "We need to capture the user's name. Add an input field with the id 'user-name' so the JavaScript can find it!",
    startHTML: '<div id="welcome">Welcome, Guest!</div>',
    startCSS: '#welcome { font-weight: bold; color: #333; }',
    startJS: 'const input = document.getElementById("user-name");\n// Logic to update welcome text goes here',
    check: (html, css, js) => html.includes('id="user-name"') && html.toLowerCase().includes('<input')
  },
  {
    title: "Level 12: Hover Transformation",
    instructions: "Make the magic happen! When the user hovers over the .box, it should turn into a circle using border-radius.",
    startHTML: '<div class="box"></div>',
    startCSS: '.box {\n  width: 100px;\n  height: 100px;\n  background: blue;\n  transition: 0.3s;\n}\n/* Add hover state here */',
    startJS: '',
    check: (html, css, js) => css.includes(".box:hover") && css.includes("border-radius")
  },
  {
    title: "Level 13: The Color Picker Logic",
    instructions: "The button is supposed to change the background to 'red', but the string is missing in the JS function call!",
    startHTML: '<button onclick="changeColor()">Make it Red</button>',
    startCSS: 'body { transition: background 0.5s; }',
    startJS: 'function changeColor() {\n  document.body.style.background = ;\n}',
    check: (html, css, js) => js.includes('"red"') || js.includes("'red'")
  },
  {
    title: "Level 14: Flexbox Alignment",
    instructions: "The three items are bunched up on the left. Use Flexbox on the .container to spread them out evenly across the row.",
    startHTML: '<div class="container">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>',
    startCSS: '.container {\n  display: flex;\n  background: #eee;\n}\n.container div { padding: 20px; background: white; border: 1px solid black; }',
    startJS: '',
    check: (html, css, js) => css.includes("justify-content") && (css.includes("space-between") || css.includes("space-around") || css.includes("space-evenly"))
  },
  {
    title: "Level 15: The Silent Counter",
    instructions: "The button is clicked, but the number doesn't go up! Fix the logic so 'count' increases by 1 each time.",
    startHTML: '<button onclick="update()">Count: <span id="num">0</span></button>',
    startCSS: '',
    startJS: 'let count = 0;\nfunction update() {\n  // Something is missing here\n  document.getElementById("num").innerText = count;\n}',
    check: (html, css, js) => js.includes("count++") || js.includes("count += 1") || js.includes("count = count + 1")
  }
];

let currentLevel = 0;

start_btn.addEventListener("click", startQuiz);
html_btn.addEventListener("click", displayHtml);
css_btn.addEventListener("click", displayCss);
js_btn.addEventListener("click", displayJs);
submit_btn.addEventListener("click", handleSubmit)

function startQuiz() {
    start_screen.classList.remove("active");
    quiz_screen.classList.add("active");
    loadLevel(currentLevel);
}

function displayHtml() {
    html_code.classList.add("editor-active");
    css_code.classList.remove("editor-active");
    js_code.classList.remove("editor-active");

    html_btn.classList.add("button-active");
    css_btn.classList.remove("button-active");
    js_btn.classList.remove("button-active");
}
function displayCss() {
    html_code.classList.remove("editor-active");
    css_code.classList.add("editor-active");
    js_code.classList.remove("editor-active");

    html_btn.classList.remove("button-active");
    css_btn.classList.add("button-active");
    js_btn.classList.remove("button-active");
}
function displayJs() {
    html_code.classList.remove("editor-active");
    css_code.classList.remove("editor-active");
    js_code.classList.add("editor-active");

    html_btn.classList.remove("button-active");
    css_btn.classList.remove("button-active");
    js_btn.classList.add("button-active");
}

function loadLevel(index) {
    const level = challenges[index];

    level_title.innerHTML = level.title;
    instruction_text.innerHTML = level.instructions;


    html_code.value = level.startHTML;
    css_code.value = level.startCSS;
    js_code.value = level.startJS;

    run();
}

function handleSubmit() {
    const html_value = html_code.value;
    const css_value = css_code.value;
    const js_value = js_code.value;

    const isCorrect = challenges[currentLevel].check(html_value, css_value, js_value);

    if (isCorrect) {
        msg_box.classList.add("success");
        msg_text.innerHTML = "Bug Fixed! Moving to next level...";

        setTimeout(() => {
            msg_box.classList.remove("success");
        }, 3000);

        currentLevel++;

        if (currentLevel < challenges.length) {
            loadLevel(currentLevel);
        } else {
            msg_box.classList.add("success");
            msg_text.innerHTML = "Ohw waw... You know your stuff";

            setTimeout(() => {
                msg_box.classList.remove("success");
            }, 3000);
        }
    } else {
        msg_box.classList.add("error");
        msg_text.innerHTML = "Still broken! Try again.";

        setTimeout(() => {
            msg_box.classList.remove("error");
        }, 3000);
    }
}

function run() {
    localStorage.setItem('html_code', html_code.value);
    localStorage.setItem('css_code', css_code.value);
    localStorage.setItem('js_code', js_code.value);

    result.contentDocument.body.innerHTML = `<style>${localStorage.css_code}</style>` + localStorage.html_code;
    result.contentWindow.eval(localStorage.js_code);
}

html_code.onkeyup = () => run();
css_code.onkeyup = () => run();
js_code.onkeyup = () => run();