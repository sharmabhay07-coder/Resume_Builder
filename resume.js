const MAX_FIELDS = 5;

// ---------- ADD FIELD HELPER ----------
function addField(containerId, name) {
  const container = document.getElementById(containerId);
  const count = container.querySelectorAll(`input[name='${name}']`).length;

  if (count >= MAX_FIELDS) return;

  const row = document.createElement("div");
  row.className = "field-row";

  const input = document.createElement("input");
  input.type = "text";
  input.name = name;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "❌";
  removeBtn.className = "remove-btn";
  removeBtn.onclick = () => row.remove();

  row.append(input, removeBtn);
  container.appendChild(row);
}

// ---------- BUTTON EVENTS ----------
document.getElementById("added").addEventListener("click", () => {
  addField("education-container", "education");
});

document.getElementById("addex").addEventListener("click", () => {
  addField("experience-container", "experience");
});

// ---------- FORM SUBMIT ----------
document.getElementById("resumeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput("#name");
  const phone = nameInput("#phone");
  const email = nameInput("#email");
  const address = nameInput("#address");
  const desc = nameInput("#description");
  const skills = nameInput("#skill");
  const img = document.getElementById("image").files[0];

  const edu = collectValues("education");
  const exp = collectValues("experience");

  document.querySelector(".resume")?.remove();

  const resume = document.createElement("div");
  resume.className = "resume";
  document.body.appendChild(resume);

  const left = document.createElement("div");
  left.className = "left";

  const right = document.createElement("div");
  right.className = "right";

  resume.append(left, right);

  left.innerHTML = `
    <h3>About</h3>
    <p>${desc}</p>
    <h3>Skills</h3>
    <ul>${skills.split(",").map(s => `<li>${s.trim()}</li>`).join("")}</ul>
  `;

  if (img) {
    const image = document.createElement("img");
    image.src = URL.createObjectURL(img);
    image.style.width = "120px";
    image.style.borderRadius = "50%";
    left.prepend(image);
  }

  right.innerHTML = `
    <h1>${name}</h1>
    <p>${phone}</p>
    <p>${email}</p>
    <p>${address}</p>

    <h3>Experience</h3>
    ${exp.map(e => `<p>${e}</p>`).join("")}

    <h3>Education</h3>
    ${edu.map(e => `<p>${e}</p>`).join("")}
  `;
});

// ---------- HELPERS ----------
function nameInput(selector) {
  return document.querySelector(selector).value;
}

function collectValues(name) {
  return [...document.querySelectorAll(`input[name='${name}']`)]
    .map(i => i.value.trim())
    .filter(Boolean);
}
