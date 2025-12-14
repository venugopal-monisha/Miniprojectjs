/*********************************************************
  SMART FUTURE SCHOOL – JAVASCRIPT ENHANCEMENT
**********************************************************/

/* ======================================================
   1. JavaScript Fundamentals + Data Types
====================================================== */

// Data types
let schoolName = "Smart Future School";       // string
let totalClasses = 12;                        // number
let admissionOpen = true;                    // boolean
let facilities = ["Library", "Computer Lab", "Playground"]; // array
let schoolInfo = {                            // object
  name: schoolName,
  medium: "English",
  board: "State Board"
};
let emptyValue = null;                       // null
let notDefined;                              // undefined

// Utility function
function greetUser() {
  console.log("Welcome to " + schoolName);
}
greetUser();

/* ======================================================
   2. DOM SELECTION
====================================================== */

const body = document.body;
const navLinks = document.querySelectorAll("nav a");
const main = document.querySelector("main");

/* ======================================================
   3. DOM MANIPULATION – Highlight Active Page
====================================================== */

navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.style.color = "#ffb703";
    link.style.textDecoration = "underline";
  }
});

/* ======================================================
   4. Dynamic Notice (Create + Remove Elements)
====================================================== */

const noticeBox = document.createElement("div");
noticeBox.innerHTML = `
  <strong>📢 Notice:</strong> Admissions are open for 2025–2026.
  <button id="closeNotice">❌</button>
`;
noticeBox.style.background = "#e7f0ff";
noticeBox.style.padding = "10px";
noticeBox.style.borderRadius = "8px";
noticeBox.style.marginBottom = "15px";

if (main) {
  main.prepend(noticeBox);
}

document.getElementById("closeNotice")?.addEventListener("click", () => {
  noticeBox.remove();
});

/* ======================================================
   5. FAQ Toggle (DOM Traversal + Events)
====================================================== */

const questions = document.querySelectorAll("article h3");

questions.forEach(q => {
  q.style.cursor = "pointer";
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    answer.style.display =
      answer.style.display === "none" ? "block" : "none";
  });
});

/* ======================================================
   6. BOM – Browser Object Model
====================================================== */

// Online / Offline detection
window.addEventListener("load", () => {
  if (!navigator.onLine) {
    alert("⚠️ You are currently offline!");
  }
});

// Screen size info
console.log("Screen Width:", screen.width);
console.log("Screen Height:", screen.height);

// Back & Forward (example function)
function goBack() {
  history.back();
}

/* ======================================================
   7. LocalStorage – Save Theme Preference
====================================================== */

const themeBtn = document.createElement("button");
themeBtn.textContent = "Toggle Dark Mode";
themeBtn.style.margin = "10px";

body.prepend(themeBtn);

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    body.classList.contains("dark-mode") ? "dark" : "light"
  );
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
}

/* ======================================================
   8. Timers API – Show Current Time
====================================================== */

const clock = document.createElement("p");
clock.style.textAlign = "center";
clock.style.fontWeight = "bold";
document.querySelector("footer")?.appendChild(clock);

setInterval(() => {
  clock.textContent = "⏰ Current Time: " + new Date().toLocaleTimeString();
}, 1000);

/* ======================================================
   9. Fetch API + Async/Await (Dynamic Courses)
====================================================== */

async function loadCourses() {
  try {
    // Simulated API using local JSON
    const response = await fetch("courses.json");
    const data = await response.json();

    const courseList = document.createElement("ul");
    data.forEach(course => {
      const li = document.createElement("li");
      li.textContent = course;
      courseList.appendChild(li);
    });

    main?.appendChild(courseList);
  } catch (error) {
    console.error("Error loading courses", error);
  }
}

// Load only on courses page
if (window.location.href.includes("courses.html")) {
  loadCourses();
}

/* ======================================================
   10. Clipboard API
====================================================== */

function copyText(text) {
  navigator.clipboard.writeText(text);
  alert("Copied to clipboard!");
}

/* ======================================================
   11. MatchMedia API – Device Detection
====================================================== */

const mediaQuery = window.matchMedia("(max-width: 600px)");

if (mediaQuery.matches) {
  console.log("Mobile view detected");
}

/* ======================================================
   12. Callback + Promise + Async Example
====================================================== */

// Callback
function stepOne(callback) {
  setTimeout(() => {
    console.log("Step 1 completed");
    callback();
  }, 1000);
}

function stepTwo() {
  console.log("Step 2 completed");
}

stepOne(stepTwo);

// Promise
const admissionPromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Admission Process Loaded");
  }, 1500);
});

admissionPromise.then(msg => console.log(msg));

/* ======================================================
   13. Dark Mode CSS Injection (No HTML change)
====================================================== */

const style = document.createElement("style");
style.textContent = `
  .dark-mode {
    background: #121212;
    color: white;
  }
  .dark-mode main {
    background: #1e1e1e;
  }
`;
document.head.appendChild(style);
