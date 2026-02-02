document.addEventListener("DOMContentLoaded", () => {

  /* ================== SAFE BIND ================== */
function bind(inputId, previewId, fallback) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input || !preview) return;

  input.addEventListener("input", () => {
    const value = input.value.trim();
    preview.textContent = value || fallback;
  });
}


  /* ================== BASIC INFO ================== */
  bind("nameInput", "previewName", "Your Name");
  bind("titleInput", "previewTitle", "Professional Title");
  bind("summaryInput", "previewSummary", "Professional summary will appear here.");
  bind("projectTitleInput", "previewProjectTitle", "Project Title");
  bind("projectDescriptionInput", "previewProjectDescription", "Project description will appear here.");
  bind("projectToolsInput", "previewProjectTools", "Tools / Technologies");

  /* ================== CONTACT ================== */
  const emailInput = document.getElementById("emailInput");
  const phoneInput = document.getElementById("phoneInput");
  const locationInput = document.getElementById("locationInput");
  const previewContact = document.getElementById("previewContact");

  [emailInput, phoneInput, locationInput].forEach(el => {
    if (!el) return;
    el.addEventListener("input", () => {
      previewContact.textContent =
        [emailInput.value, phoneInput.value, locationInput.value]
          .filter(Boolean)
          .join(" | ") || "Email | Phone | Location";
    });
  });

  /* ================== LINKEDIN ================== */
  const linkedinInput = document.getElementById("linkedinInput");
  const previewLinkedIn = document.getElementById("previewLinkedIn");

  if (linkedinInput && previewLinkedIn) {
    linkedinInput.addEventListener("input", () => {
      if (linkedinInput.value.trim()) {
        previewLinkedIn.innerHTML = `<strong>LinkedIn:</strong> ${linkedinInput.value.trim()}`;
        previewLinkedIn.style.display = "block";
      } else {
        previewLinkedIn.style.display = "none";
      }
    });
  }

  /* ================== SKILLS ================== */
  const skillsInput = document.getElementById("skillsInput");
  const previewSkills = document.getElementById("previewSkills");

  if (skillsInput && previewSkills) {
    skillsInput.addEventListener("input", () => {
      previewSkills.innerHTML = "";
      if (!skillsInput.value.trim()) {
        previewSkills.innerHTML = "<li>Skills will appear here</li>";
        return;
      }
      skillsInput.value.split(/\r?\n/).forEach(line => {
        if (line.trim()) {
          const li = document.createElement("li");
          li.textContent = line.trim();
          previewSkills.appendChild(li);
        }
      });
    });
  }

  /* ================== DECLARATION ================== */
  const declarationToggle = document.getElementById("declarationToggle");
  const declarationInput = document.getElementById("declarationInput");
  const previewDeclaration = document.getElementById("previewDeclaration");
  const previewDeclarationText = document.getElementById("previewDeclarationText");

  if (declarationToggle && declarationInput && previewDeclaration) {
    declarationToggle.addEventListener("change", () => {
      if (declarationToggle.checked) {
        declarationInput.style.display = "block";
        previewDeclaration.style.display = "block";
      } else {
        declarationInput.style.display = "none";
        previewDeclaration.style.display = "none";
        previewDeclarationText.textContent = "";
        declarationInput.value = "";
      }
    });

    declarationInput.addEventListener("input", () => {
      previewDeclarationText.textContent = declarationInput.value.trim();
    });
  }

  /* ================== EXPERIENCE ================== */
  const experienceContainer = document.getElementById("experience-container");
  const previewExperience = document.getElementById("previewExperience");
  const addExperienceBtn = document.getElementById("addExperience");

  function renderExperience() {
    previewExperience.innerHTML = "";
    document.querySelectorAll(".experience-block").forEach(block => {
      const title = block.querySelector(".jobTitle")?.value.trim();
      const org = block.querySelector(".company")?.value.trim();
      const dur = block.querySelector(".duration")?.value.trim();
      const resp = block.querySelector(".responsibilities")?.value.trim();
      if (!title && !org && !dur && !resp) return;

      previewExperience.innerHTML += `
        <h3>${title || ""}</h3>
        <p>${org || ""}</p>
        <p>${dur || ""}</p>
        <ul>${(resp || "").split("\n").filter(r=>r.trim()).map(r => `<li>${r}</li>`).join("")}</ul>
      `;
    });
  }

  if (experienceContainer && addExperienceBtn) {
    addExperienceBtn.addEventListener("click", () => {
      const block = experienceContainer.children[0].cloneNode(true);
      block.querySelectorAll("input, textarea").forEach(el => el.value = "");
      experienceContainer.insertBefore(block, experienceContainer.firstChild);
      renderExperience();
      toggleDeleteButtons();
    });

    experienceContainer.addEventListener("input", renderExperience);
    renderExperience();
  }

  /* ================== EDUCATION ================== */
  const educationContainer = document.getElementById("education-container");
  const previewEducation = document.getElementById("previewEducation");
  const addEducationBtn = document.getElementById("addEducation");

  function renderEducation() {
    previewEducation.innerHTML = "";
    document.querySelectorAll(".education-block").forEach(block => {
      const degree = block.querySelector(".degree")?.value.trim();
      const inst = block.querySelector(".institution")?.value.trim();
      const dur = block.querySelector(".eduDuration")?.value.trim();
      const det = block.querySelector(".eduDetails")?.value.trim();
      if (!degree && !inst && !dur && !det) return;

      previewEducation.innerHTML += `
        <h3>${degree || ""}</h3>
        <p>${inst || ""}</p>
        <p>${dur || ""}</p>
        <p>${det || ""}</p>
      `;
    });
  }

  if (educationContainer && addEducationBtn) {
    addEducationBtn.addEventListener("click", () => {
      const block = educationContainer.children[0].cloneNode(true);
      block.querySelectorAll("input, textarea").forEach(el => el.value = "");
      educationContainer.insertBefore(block, educationContainer.firstChild);
      renderEducation();
      toggleDeleteButtons();
    });

    educationContainer.addEventListener("input", renderEducation);
    renderEducation();
  }

  /* ================== DELETE HANDLERS ================== */
  document.addEventListener("click", (e) => {

    if (e.target.classList.contains("delete-exp")) {
      const blocks = document.querySelectorAll(".experience-block");
      if (blocks.length === 1) return;
      e.target.closest(".experience-block").remove();
      renderExperience();
      toggleDeleteButtons();
    }

    if (e.target.classList.contains("delete-edu")) {
      const blocks = document.querySelectorAll(".education-block");
      if (blocks.length === 1) return;
      e.target.closest(".education-block").remove();
      renderEducation();
      toggleDeleteButtons();
    }

  });

  function toggleDeleteButtons() {
    document.querySelectorAll(".delete-exp").forEach(btn => {
      btn.style.display =
        document.querySelectorAll(".experience-block").length === 1 ? "none" : "inline";
    });

    document.querySelectorAll(".delete-edu").forEach(btn => {
      btn.style.display =
        document.querySelectorAll(".education-block").length === 1 ? "none" : "inline";
    });
  }

  toggleDeleteButtons();

});

/* ================== GLOBAL ================== */
function goToPreview() {
  window.location.href = "preview.html";
}
function saveResumeData() {
  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : "";
  };

  const resumeData = {
    name: getValue("nameInput"),
    title: getValue("titleInput"),
    summary: getValue("summaryInput"),
    skills: getValue("skillsInput"),
    email: getValue("emailInput"),
    phone: getValue("phoneInput"),
    location: getValue("locationInput")
  };

  localStorage.setItem("resumeData", JSON.stringify(resumeData));
}

async function renderFinalResume() {
 

  const app = document.getElementById("app");
  if (!app) return; // 👈 prevents editor page issues

  const resumeData = JSON.parse(localStorage.getItem("resumeData"));
   console.log("resumeData:", resumeData);
  if (!resumeData) {
    app.innerHTML = "<p>No resume data found.</p>";
    return;
  }

  try {
    // ✅ correct paths
    const baseLayout = await fetch("/layout.html").then(r => r.text());
const layoutA = await fetch("/backend/layouts/layout-a.html").then(r => r.text());


    let content = layoutA
      .replace("{{name}}", resumeData.name || "")
      .replace("{{email}}", resumeData.email || "")
      .replace("{{phone}}", resumeData.phone || "")
      .replace("{{location}}", resumeData.location || "")
      .replace("{{title}}", resumeData.title || "")
      .replace("{{summary}}", resumeData.summary || "");

    // ✅ skills stored as TEXTAREA string
    const skillsList = (resumeData.skills || "")
      .split(/\r?\n/)
      .filter(s => s.trim())
      .map(s => `<li>${s.trim()}</li>`)
      .join("");

    content = content.replace("{{skills}}", skillsList);

    const finalHTML = baseLayout
      .replace("{{title}}", "Final Resume Preview")
      .replace("{{content}}", content);

    app.innerHTML = finalHTML;

  } catch (err) {
    app.innerHTML = "<p>Error loading resume.</p>";
    console.error(err);
  }
}

renderFinalResume();
function saveAndGoToLayout() {
  saveResumeData();          // save resume first
  window.location.href = "layout-select.html"; // then navigate
}
