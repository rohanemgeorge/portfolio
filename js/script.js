/* ===== EDIT YOUR DETAILS HERE ===== */

// Delete any skill you have not learned yet
const skills = {
  "Programming languages": ["C", "Python", "Java", "JavaScript"],
  "Web development": ["HTML", "CSS", "JavaScript"],
  "CS fundamentals": ["Data Structures and Algorithms", "OOP", "DBMS", "Computer Networks", "Operating Systems"],
  "Tools and platforms": ["Git and GitHub", "VS Code", "MySQL", "Linux basics"]
};

// [category, title, description, date, link, image path]
const achievements = [
  ["Academic", "Sample: Semester result", "Add a real grade, subject rank or department recognition."],
  ["Programming", "Sample: Coding practice", "Add your HackerRank progress, a challenge or a contest you joined."],
  ["Projects", "Sample: First completed project", "Describe something you built, such as this portfolio or a calculator."],
  ["Technical events", "Sample: Workshop or hackathon", "Name the event and what you did or presented."],
  ["Learning", "Sample: Online course", "Add an NPTEL or other course you actually completed."],
  ["Leadership", "Sample: Volunteering", "Describe a club, peer-learning session or event you helped with."]
];

// [title, description, technologies, GitHub link, live demo link]
const projects = [
  ["Personal Portfolio Website", "A responsive site to showcase my work.", "HTML, CSS, JavaScript", "", ""],
  ["Simple Calculator", "Basic arithmetic with a clean keypad.", "HTML, CSS, JavaScript", "", ""],
  ["Student Record Management", "Add, search and update student records.", "Python", "", ""],
  ["To-Do List", "Add, complete and delete daily tasks.", "JavaScript", "", ""],
  ["Library Management System", "Track books, members and issue dates.", "Python, MySQL", "", ""],
  ["Number Guessing Game", "Guess a random number using hints.", "Python", "", ""],
  ["Tic-Tac-Toe", "A two-player browser game.", "HTML, CSS, JavaScript", "", ""]
];

// [title, organisation, date, image path]
const certificates = ["Programming", "Python", "Web Development", "Database", "Technical Workshop", "Online Course Completion"]
  .map(name => [name + " Certificate (placeholder)", "[Issuing organisation]", "[Month Year]", ""]);

const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"];

/* ===== PAGE CODE ===== */
const $ = id => document.getElementById(id);

$("skillList").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3>${list.map(s => `<span class="tag">${s}</span>`).join("")}<p>Level: beginner / developing</p></article>`).join("");

function showAchievements(filter) {
  $("achList").innerHTML = achievements.filter(a => filter === "All" || a[0] === filter)
    .map(([cat, title, text, date, link, image]) => `<article class="card"><span class="tag">${cat}</span><h3>${title}</h3><p>${text}</p><p>${date || "[Date or academic year]"}</p>${image ? `<img src="${image}" alt="Proof of ${title}">` : '<div class="proof" role="img" aria-label="Proof image placeholder">Proof image</div>'}${link ? `<a href="${link}" target="_blank" rel="noopener">View link</a>` : ""}</article>`).join("");
}
["All", ...achievements.map(a => a[0])].filter((v, i, all) => all.indexOf(v) === i).forEach(cat => {
  const b = document.createElement("button");
  b.className = "btn ghost";
  b.textContent = cat;
  b.onclick = () => showAchievements(cat);
  $("filters").append(b);
});
showAchievements("All");

const projectButton = (url, label) => url
  ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<button class="btn" onclick="alert('${label} link not added yet. Add it in js/script.js.')">${label}</button>`;
$("projectList").innerHTML = projects.map(([title, text, tech, git, demo]) =>
  `<article class="card"><div class="proof" role="img" aria-label="Preview placeholder for ${title}">Project preview</div><h3>${title}</h3><p>${text}</p><p><b>${tech}</b></p><div class="row">${projectButton(git, "GitHub")}${projectButton(demo, "Live Demo")}</div></article>`).join("");

$("certList").innerHTML = certificates.map(([title, org, date], i) =>
  `<article class="card"><h3>${title}</h3><p>${org}<br>${date}</p><button class="btn" data-cert="${i}">View Certificate</button></article>`).join("");
$("certList").onclick = e => {
  const i = e.target.dataset.cert;
  if (i === undefined) return;
  const [title, , , image] = certificates[i];
  $("modalTitle").textContent = title;
  $("modalImg").hidden = !image;
  $("modal").querySelector(".proof").hidden = !!image;
  if (image) { $("modalImg").src = image; $("modalImg").alt = title; }
  $("modal").showModal();
};
$("closeBtn").onclick = () => $("modal").close();

$("actList").innerHTML = activities.map(a => `<li><h3>${a}</h3><p>[Date]. Add your real participation, or remove this entry.</p></li>`).join("");

// Mobile menu
$("menuBtn").onclick = () => $("menuBtn").setAttribute("aria-expanded", $("menu").classList.toggle("open"));
$("menu").querySelectorAll("a").forEach(a => a.onclick = () => $("menu").classList.remove("open"));

// Dark / light mode
$("themeBtn").onclick = () => {
  const light = document.body.classList.toggle("light");
  $("themeBtn").textContent = light ? "Dark mode" : "Light mode";
};

// Active link and back-to-top
window.addEventListener("scroll", () => {
  let current = "home";
  document.querySelectorAll("section").forEach(s => { if (s.getBoundingClientRect().top < 150) current = s.id; });
  document.querySelectorAll("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("topBtn").style.display = scrollY > 500 ? "block" : "none";
});
$("topBtn").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// Reveal on scroll
const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); }));
document.querySelectorAll(".reveal").forEach(s => observer.observe(s));

// Typing animation
const words = ["C programming.", "Python.", "web development.", "problem-solving."];
let word = 0, letter = 0, step = 1;
function type() {
  $("typed").textContent = words[word].slice(0, letter += step);
  let wait = step > 0 ? 100 : 50;
  if (letter === words[word].length) { step = -1; wait = 1400; }
  if (letter === 0) { step = 1; word = (word + 1) % words.length; }
  setTimeout(type, wait);
}
type();

// Resume: replace this text, or link to your own PDF
$("resumeBtn").onclick = () => {
  const text = "Rohan M George\nBCA 1st-Year Student, Jain University\n\nEmail: your.email@example.com\nSkills: [add yours]\nProjects: [add yours]";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = "Rohan-Resume.txt";
  a.click();
};

// Contact form: validates, then opens the visitor's email app (no server)
$("form").onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  let error = "";
  if (Object.values(d).some(v => !v.trim())) error = "Please fill in all fields.";
  else if (!/^\S+@\S+\.\S+$/.test(d.email)) error = "Please enter a valid email address.";
  $("status").textContent = error || "Opening your email app. The message is not sent until you send it there.";
  if (!error) location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\nFrom: " + d.name + " (" + d.email + ")")}`;
};

// Scroll progress bar
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.transform = `scaleX(${scrollY / max})`;
});

// Name letters get heavier near the pointer and thinner far away
document.querySelectorAll(".line").forEach((line, n) => {
  line.innerHTML = [...line.textContent].map((c, i) => `<b style="--i:${i + n * 5}">${c === " " ? "&nbsp;" : c}</b>`).join("");
});
const letters = document.querySelectorAll(".line b");
document.querySelector(".hero").addEventListener("pointermove", e => {
  letters.forEach(l => {
    const r = l.getBoundingClientRect();
    const distance = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2);
    const near = distance < 140;
    l.style.fontWeight = Math.max(200, 800 - distance * 1.5);
    l.style.color = near ? "var(--accent)" : "";
  });
});

// Countdown: change the date and label to your own deadline
const deadline = new Date("2027-05-01T09:00:00");
const deadlineName = "final exams (sample date)";
function tick() {
  const s = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
  $("countdown").textContent = `Doomsday, also known as ${deadlineName}: ${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s`;
}
tick();
setInterval(tick, 1000);

// Rising embers
const canvas = $("embers"), pen = canvas.getContext("2d");
const embers = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), size: 1 + Math.random() * 3 }));
function drawEmbers() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  pen.fillStyle = "#FFB070";
  embers.forEach(p => {
    p.y = (p.y - p.size / 2500 + 1) % 1;
    pen.fillRect(p.x * canvas.width, p.y * canvas.height, p.size, p.size);
  });
  requestAnimationFrame(drawEmbers);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) drawEmbers();
