
   
   const profilesInfo = {
  academia: {
    label: "Academia e Investigación",
    title: "Perfil Explorador Científico (Academia)",
    desc: "Tu motor principal es la comprensión profunda y la autonomía intelectual. Te sientes más pleno haciéndote preguntas fundamentales sin la presión inmediata de un calendario comercial. En biotecnología, este perfil brilla en institutos de investigación, doctorados y grupos de ciencia básica o aplicada de largo aliento."
  },
  industria: {
    label: "Industria y Operaciones",
    title: "Perfil Constructor de Sistemas (Industria)",
    desc: "Valoras el orden, la previsibilidad y la excelencia operativa. Tu fortaleza está en transformar conocimiento complejo en procesos seguros, escalables y confiables. En el ecosistema biotech, encajas de forma natural en áreas de I+D corporativo, bioprocesos, aseguramiento de calidad (GMP/GLP) y asuntos regulatorios."
  },
  emprendedor: {
    label: "Emprendedurismo Científico",
    title: "Perfil Pionero y Creador (Startup)",
    desc: "Tienes alta tolerancia a la incertidumbre, buscas soberanía sobre tus decisiones y priorizas el impacto rápido en el mundo real. En biotecnología, este temperamento es clave para fundar startups científicas, liderar transferencia tecnológica o sumarte como primer talento técnico en equipos tempranos."
  }
};

let currentShareText = "";

function shuffleOptions() {
  document.querySelectorAll(".options").forEach(function (group) {
    const labels = Array.from(group.children);
    labels.sort(function () { return Math.random() - 0.5; });
    labels.forEach(function (label) { group.appendChild(label); });
  });
}

shuffleOptions();

const form = document.getElementById("quiz-form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const checkedInputs = form.querySelectorAll("input:checked");
  const errorMsg = document.getElementById("error-msg");

  if (checkedInputs.length < 5) {
    errorMsg.style.display = "block";
    return;
  }
  errorMsg.style.display = "none";

  const scores = { academia: 0, industria: 0, emprendedor: 0 };
  checkedInputs.forEach(function (input) {
    scores[input.value] += parseFloat(input.dataset.weight);
  });

  const ranking = Array.of(
    { key: "academia", val: scores.academia },
    { key: "industria", val: scores.industria },
    { key: "emprendedor", val: scores.emprendedor }
  ).sort(function (a, b) {
    return b.val - a.val;
  });

  const winnerKey = ranking.at(0).key;
  const totalScore = scores.academia + scores.industria + scores.emprendedor;

  document.getElementById("result-title").textContent = profilesInfo[winnerKey].title;
  document.getElementById("result-desc").textContent = profilesInfo[winnerKey].desc;

  const barsContainer = document.getElementById("result-bars");
  barsContainer.replaceChildren();
  const summaryParts = new Array();

  ranking.forEach(function (item) {
    const pct = Math.round((item.val / totalScore) * 100);
    summaryParts.push(profilesInfo[item.key].label + ": " + pct + "%");

    const barRow = document.createElement("div");
    barRow.className = "bar-row";

    const barHeader = document.createElement("div");
    barHeader.className = "bar-header";

    const labelSpan = document.createElement("span");
    labelSpan.textContent = profilesInfo[item.key].label;

    const pctSpan = document.createElement("span");
    pctSpan.textContent = pct + "%";

    barHeader.appendChild(labelSpan);
    barHeader.appendChild(pctSpan);

    const barTrack = document.createElement("div");
    barTrack.className = "bar-track";

    const barFill = document.createElement("div");
    barFill.className = "bar-fill";
    barFill.style.width = pct + "%";

    barTrack.appendChild(barFill);
    barRow.appendChild(barHeader);
    barRow.appendChild(barTrack);
    barsContainer.appendChild(barRow);
  });

  currentShareText =
    "Hice el test Brújula Profesional Biotech y mi resultado fue:\n\n" +
    profilesInfo[winnerKey].title + "\n" +
    "(" + summaryParts.join(" | ") + ")\n\n" +
    "Descubrí tu inclinación entre Academia, Industria o Emprendedurismo acá: " + window.location.href;

 // document.getElementById("linkedin-share-btn").href =
 //   "https://linkedin.com" + encodeURIComponent(currentShareText);

  document.getElementById("quiz-section").style.display = "none";
  document.getElementById("result-section").style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//const copyBtn = document.getElementById("copy-btn");
/*copyBtn.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText(currentShareText);
    copyBtn.textContent = "¡Texto copiado!";
    setTimeout(function () { copyBtn.textContent = "Copiar texto del resultado"; }, 2000);
  } catch (err) {
    copyBtn.textContent = "No se pudo copiar automáticamente";
  }
});*/

document.getElementById("reset-btn").addEventListener("click", function () {
  form.reset();
  shuffleOptions();
  document.getElementById("result-section").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";
});    


