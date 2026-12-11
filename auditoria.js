const english = document.documentElement.lang === "en";
const translations = {
  "Pipeline real": "Sales pipeline",
  "¿El pipeline refleja tu proceso de venta real, o son las etapas de fábrica que nadie tocó?": "Does your pipeline reflect how you actually sell, or does it still use the default stages?",
  "Actividad automática": "Automatic activity logging",
  "¿Las llamadas y reuniones se registran solas, o dependen de que alguien se acuerde de escribirlas?": "Are calls and meetings logged automatically, or does someone have to remember to enter them?",
  "Seguimiento inteligente": "Automated follow-up",
  "¿El sistema crea las tareas de seguimiento solo, o depende de la memoria del comercial?": "Does the system create follow-up tasks automatically, or do reps have to remember them?",
  "Venta móvil": "Mobile selling",
  "¿Tu equipo puede cerrar una venta desde el celular sin volver a la oficina?": "Can your team close a deal from a phone without going back to the office?",
  "Adopción diaria": "Daily adoption",
  "¿Tu equipo usa la plataforma Salesforce todos los días sin que se lo exijan?": "Does your team use the Salesforce platform every day without being asked?",
  "Visibilidad ejecutiva": "Executive visibility",
  "¿El dueño o CEO ve el estado real del negocio sin pedirle un reporte a nadie?": "Can the owner or CEO see how the business is doing without asking for a report?",
  "Control de duplicados": "Duplicate prevention",
  "¿Tu sistema evita que dos personas llamen al mismo lead el mismo día?": "Does your system prevent two people from calling the same lead on the same day?",
  "Seguridad bien definida": "Clear access permissions",
  "¿Sabés quién puede ver y editar qué, sin que todos sean \"medio admin\"?": "Do you know who can view and edit each record without giving everyone broad permissions?",
  "Asignación de casos": "Case assignment",
  "¿Los casos se asignan automáticamente, o alguien los reparte a mano?": "Are cases assigned automatically, or does someone distribute them manually?",
  "SLA medible": "Measurable SLA",
  "¿Tenés un tiempo de respuesta que podés medir, o es \"lo que tarde\"?": "Do you have a measurable response-time target, or does it take however long it takes?",
  "Autoservicio de clientes": "Customer self-service",
  "¿Tus clientes pueden ver pedidos, casos o facturas sin llamarte?": "Can customers see their orders, cases, or invoices without calling?",
  "ROI de campañas": "Campaign ROI",
  "¿Sabés qué campaña generó cada venta, en pesos?": "Do you know which campaign generated each sale and how much revenue it brought in?",
  "Marketing conectado": "Connected marketing",
  "¿Los leads de marketing entran solos a ventas, o alguien los pasa a mano?": "Do marketing leads reach sales automatically, or does someone transfer them by hand?",
  "Integraciones sin copy-paste": "Integrated systems",
  "¿Tu equipo evita copiar y pegar datos entre la plataforma Salesforce y otros sistemas?": "Can your team move data between the Salesforce platform and other systems without copying and pasting?",
  "¿Te ayuda a VENDER?": "Does the platform help you SELL?",
  "Lente vendedor · 10 puntos · aplica a todos": "Sales perspective · 10 points · applies to everyone",
  "¿Te da CONTROL y datos confiables?": "Does the platform give you VISIBILITY and reliable data?",
  "Lente gerencia · 6 puntos · aplica a todos": "Management perspective · 6 points · applies to everyone",
  "Servicio y post-venta": "Service and after-sales support",
  "Opcional · solo si usás Servicio · admite N/A": "Optional · if you use Service · N/A accepted",
  "Marketing y conexiones": "Marketing and integrations",
  "Opcional · admite N/A": "Optional · N/A accepted",
  "La plataforma Salesforce funciona como un archivo, no como una herramienta de venta.": "Your team mainly uses the Salesforce platform to store records.",
  "Vende, pero a ciegas: sin datos confiables arriba.": "Sales workflows work, but management lacks reliable data.",
  "Estás pagando por una plataforma que casi no usás.": "You’re paying for a platform your team barely uses.",
  "Bien construido — a afinar detalles.": "You have a solid foundation. Focus on the remaining details.",
  "Hay una contradicción clave: el objetivo declarado es vender mejor, pero la plataforma Salesforce hoy puntúa bajo como herramienta de venta.": "Your goal is to improve sales, but the Salesforce platform currently scores low as a sales tool.",
  "Hay una contradicción clave: el objetivo declarado es dar visibilidad a la gerencia, pero el bloque Controlar hoy puntúa bajo.": "Your goal is to give management visibility, but the Visibility section currently scores low.",
  "El objetivo declarado combina venta y control, pero al menos una de esas dos capacidades todavía está por debajo de lo esperado.": "Your goal is to improve sales and visibility, but at least one area is still falling short.",
  "Puntaje pendiente": "Score pending",
  "Puntaje ${score} de 100": "Score ${score} out of 100",
  "Completá la auditoría": "Complete the audit",
  "Descubrí dónde tenés dinero parado.": "Find out where you’re leaving money on the table.",
  "Respondé el perfil y los puntos visibles para medir cuánto valor real le está devolviendo la plataforma Salesforce a tu empresa.": "Complete your profile and answer the questions shown to see how much value the Salesforce platform delivers for your business.",
  "Bien construido": "Well built",
  "La base es sólida. Ahora toca afinar los detalles.": "You have a solid foundation. Now focus on the details.",
  "La plataforma Salesforce acompaña al negocio y aprovecha buena parte de su capacidad estándar. Los hallazgos parciales muestran dónde está el próximo salto.": "The Salesforce platform supports your business, and you’re using many of its standard features. Your partial answers show where to improve next.",
  "Palanca sin usar": "Untapped potential",
  "Funciona, pero todavía deja dinero arriba de la mesa.": "It works, with room to recover lost value.",
  "Hay procesos manuales y capacidades estándar sin aprovechar. Resolverlos puede acelerar ventas y mejorar el control sin desarrollo a medida.": "Manual processes and unused standard features are holding you back. Addressing them can speed up sales and improve visibility without custom development.",
  "Te cuesta plata": "It’s costing you money",
  "Tu operación comercial está frenando al equipo todos los meses.": "Your sales operations are slowing the team down every month.",
  "La fricción es estructural: se pierde tiempo comercial, información y visibilidad. La buena noticia es que gran parte puede resolverse con herramientas estándar.": "Your workflows cost the team time, information, and visibility. Standard tools can address many of these issues.",
  "Completá el perfil y las respuestas pendientes antes de guardar el resultado.": "Complete your profile and the remaining questions before saving your results.",
  "Guardando…": "Saving…",
  "Guardar resultado y contactarme →": "Save my results and contact me →",
  "No pudimos guardar el resultado. Intentá nuevamente o escribinos a hola@kriuuu.com.": "We couldn’t save your results. Try again or email us at hola@kriuuu.com."
};
const translate = text => english ? translations[text] ?? text : text;

const questions = [
  { topic: "Pipeline real", text: "¿El pipeline refleja tu proceso de venta real, o son las etapas de fábrica que nadie tocó?", category: "selling" },
  { topic: "Actividad automática", text: "¿Las llamadas y reuniones se registran solas, o dependen de que alguien se acuerde de escribirlas?", category: "selling" },
  { topic: "Seguimiento inteligente", text: "¿El sistema crea las tareas de seguimiento solo, o depende de la memoria del comercial?", category: "selling" },
  { topic: "Venta móvil", text: "¿Tu equipo puede cerrar una venta desde el celular sin volver a la oficina?", category: "selling" },
  { topic: "Adopción diaria", text: "¿Tu equipo usa la plataforma Salesforce todos los días sin que se lo exijan?", category: "selling" },
  { topic: "Visibilidad ejecutiva", text: "¿El dueño o CEO ve el estado real del negocio sin pedirle un reporte a nadie?", category: "control" },
  { topic: "Control de duplicados", text: "¿Tu sistema evita que dos personas llamen al mismo lead el mismo día?", category: "control" },
  { topic: "Seguridad bien definida", text: "¿Sabés quién puede ver y editar qué, sin que todos sean \"medio admin\"?", category: "control" },
  { topic: "Asignación de casos", text: "¿Los casos se asignan automáticamente, o alguien los reparte a mano?", category: "service", optional: true },
  { topic: "SLA medible", text: "¿Tenés un tiempo de respuesta que podés medir, o es \"lo que tarde\"?", category: "service", optional: true },
  { topic: "Autoservicio de clientes", text: "¿Tus clientes pueden ver pedidos, casos o facturas sin llamarte?", category: "service", optional: true },
  { topic: "ROI de campañas", text: "¿Sabés qué campaña generó cada venta, en pesos?", category: "marketing", optional: true },
  { topic: "Marketing conectado", text: "¿Los leads de marketing entran solos a ventas, o alguien los pasa a mano?", category: "marketing", optional: true },
  { topic: "Integraciones sin copy-paste", text: "¿Tu equipo evita copiar y pegar datos entre la plataforma Salesforce y otros sistemas?", category: "marketing", optional: true }
];

const categories = {
  selling: ["A", "¿Te ayuda a VENDER?", "Lente vendedor · 10 puntos · aplica a todos"],
  control: ["B", "¿Te da CONTROL y datos confiables?", "Lente gerencia · 6 puntos · aplica a todos"],
  service: ["C", "Servicio y post-venta", "Opcional · solo si usás Servicio · admite N/A"],
  marketing: ["D", "Marketing y conexiones", "Opcional · admite N/A"]
};

const groups = {
  selling: [0, 1, 2, 3, 4],
  control: [5, 6, 7],
  service: [8, 9, 10],
  marketing: [11, 12, 13]
};

function render(container, start, end) {
  let html = "";
  let previous = "";
  questions.slice(start, end).forEach((question, offset) => {
    const index = start + offset;
    if (question.category !== previous) {
      if (previous) html += "</div></section>";
      const category = categories[question.category];
      html += `<section class="question-category ${question.category}" data-category="${question.category}"><header><span>${category[0]}</span><b>${translate(category[1])}</b><small>(${translate(category[2])})</small></header><div>`;
      previous = question.category;
    }
    html += `<article class="question"><span aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><div><h3>${translate(question.topic)}</h3><p>${translate(question.text)}</p></div><fieldset aria-label="${translate(question.topic)}"><label><input type="radio" name="q${index}" value="2">${english ? "YES" : "SÍ"}</label><label><input type="radio" name="q${index}" value="1">${english ? "PARTIAL" : "PARCIAL"}</label><label><input type="radio" name="q${index}" value="0">NO</label>${question.optional ? `<label class="na"><input type="radio" name="q${index}" value="na">N/A</label>` : ""}</fieldset></article>`;
  });
  container.innerHTML = html + "</div></section>";
}

render(document.querySelector("#questions-one"), 0, 8);
render(document.querySelector("#questions-two"), 8, 14);
document.querySelector("#audit-result").setAttribute("aria-live", "polite");
document.querySelector("#score-ring").setAttribute("role", "img");

const productSelect = document.querySelector("#profile-products");
const profileSelects = [...document.querySelectorAll(".audit-profile select")];

function categoryApplies(category) {
  if (category === "selling" || category === "control") return true;
  if (category === "service") return ["service", "multiple"].includes(productSelect.value);
  if (category === "marketing") return ["marketing", "multiple"].includes(productSelect.value);
  return false;
}

function applyRouting() {
  ["service", "marketing"].forEach(category => {
    const section = document.querySelector(`[data-category="${category}"]`);
    const applies = categoryApplies(category);
    section.hidden = !applies;
    section.setAttribute("aria-hidden", String(!applies));
    groups[category].forEach(index => {
      if (!applies) document.querySelector(`input[name="q${index}"][value="na"]`).checked = true;
    });
  });
}

function visibleIndices() {
  return questions.map((question, index) => ({ question, index })).filter(({ question }) => categoryApplies(question.category)).map(({ index }) => index);
}

function answerValue(index) {
  return document.querySelector(`input[name="q${index}"]:checked`)?.value;
}

function groupScore(indices) {
  const values = indices.map(answerValue).filter(value => value && value !== "na").map(Number);
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / (values.length * 2) * 100) : null;
}

function profileIsComplete() {
  return profileSelects.every(select => select.value);
}

function modeVerdict(selling, control) {
  const sells = selling >= 50;
  const controls = control >= 50;
  if (!sells && controls) return "La plataforma Salesforce funciona como un archivo, no como una herramienta de venta.";
  if (sells && !controls) return "Vende, pero a ciegas: sin datos confiables arriba.";
  if (!sells && !controls) return "Estás pagando por una plataforma que casi no usás.";
  return "Bien construido — a afinar detalles.";
}

function contrastMessage(selling, control) {
  const objective = document.querySelector("#profile-objective").value;
  if (objective === "sell" && selling < 50) return "Hay una contradicción clave: el objetivo declarado es vender mejor, pero la plataforma Salesforce hoy puntúa bajo como herramienta de venta.";
  if (objective === "control" && control < 50) return "Hay una contradicción clave: el objetivo declarado es dar visibilidad a la gerencia, pero el bloque Controlar hoy puntúa bajo.";
  if (objective === "both" && (selling < 50 || control < 50)) return "El objetivo declarado combina venta y control, pero al menos una de esas dos capacidades todavía está por debajo de lo esperado.";
  return "";
}

function currentState() {
  const applicable = visibleIndices();
  const answers = applicable.map(answerValue);
  const questionsComplete = answers.every(Boolean);
  const complete = profileIsComplete() && questionsComplete;
  const scored = answers.filter(value => value && value !== "na").map(Number);
  const score = complete && scored.length ? Math.round(scored.reduce((sum, value) => sum + value, 0) / (scored.length * 2) * 100) : null;
  return { applicable, answers, complete, score };
}

function update() {
  const { applicable, answers, complete, score } = currentState();
  const findings = answers.filter(value => value === "0" || value === "1").length;
  const selling = complete ? groupScore(groups.selling) : null;
  const control = complete ? groupScore(groups.control) : null;

  document.querySelector("#no-count").textContent = findings;
  document.querySelector("#applicable-count").textContent = applicable.length;
  document.querySelector("#score-value").textContent = score === null ? "—" : score;
  document.querySelector("#score-ring").setAttribute("aria-label", score === null ? translate("Puntaje pendiente") : english ? `Score ${score} out of 100` : `Puntaje ${score} de 100`);
  document.querySelector("#score-ring").style.setProperty("--score", score === null ? "0deg" : `${score * 3.6}deg`);

  [["selling", selling], ["control", control]].forEach(([key, value]) => {
    document.querySelector(`#${key}-score`).textContent = value === null ? "—" : `${value}%`;
    document.querySelector(`#${key}-bar`).style.width = value === null ? "0%" : `${value}%`;
  });

  let status = "Completá la auditoría";
  let title = "Descubrí dónde tenés dinero parado.";
  let copy = "Respondé el perfil y los puntos visibles para medir cuánto valor real le está devolviendo la plataforma Salesforce a tu empresa.";
  let level = "pending";
  if (complete && score > 75) {
    status = "Bien construido";
    title = "La base es sólida. Ahora toca afinar los detalles.";
    copy = "La plataforma Salesforce acompaña al negocio y aprovecha buena parte de su capacidad estándar. Los hallazgos parciales muestran dónde está el próximo salto.";
    level = "excellent";
  } else if (complete && score >= 50) {
    status = "Palanca sin usar";
    title = "Funciona, pero todavía deja dinero arriba de la mesa.";
    copy = "Hay procesos manuales y capacidades estándar sin aprovechar. Resolverlos puede acelerar ventas y mejorar el control sin desarrollo a medida.";
    level = "improvable";
  } else if (complete) {
    status = "Te cuesta plata";
    title = "Tu operación comercial está frenando al equipo todos los meses.";
    copy = "La fricción es estructural: se pierde tiempo comercial, información y visibilidad. La buena noticia es que gran parte puede resolverse con herramientas estándar.";
    level = "urgent";
  }

  const result = document.querySelector("#audit-result");
  result.dataset.level = level;
  document.querySelector("#result-status").textContent = translate(status);
  document.querySelector("#result-title").textContent = translate(title);
  document.querySelector("#result-copy").textContent = translate(copy);

  const verdict = document.querySelector("#mode-verdict");
  const contrast = document.querySelector("#contrast-note");
  verdict.hidden = !complete;
  if (complete) {
    document.querySelector("#mode-verdict-text").textContent = translate(modeVerdict(selling, control));
    const contrastText = contrastMessage(selling, control);
    contrast.hidden = !contrastText;
    contrast.textContent = translate(contrastText);
  }

  const gate = document.querySelector("#result-gate");
  const preview = document.querySelector("#result-preview");
  if (!complete) {
    gate.hidden = true;
    preview.classList.remove("is-locked");
    preview.removeAttribute("aria-hidden");
  } else if (!result.classList.contains("is-revealed")) {
    gate.hidden = false;
    preview.classList.add("is-locked");
    preview.setAttribute("aria-hidden", "true");
  }
}

function updateMissing() {
  const unanswered = visibleIndices().filter(index => !answerValue(index)).length;
  const missingProfile = profileSelects.filter(select => !select.value).length;
  const notice = document.querySelector("#answers-missing");
  notice.hidden = unanswered === 0 && missingProfile === 0;
  if (english) {
    notice.textContent = notice.hidden ? "" : `Remaining: ${unanswered} audit answers and ${missingProfile} profile fields.`;
    return;
  }
  const parts = [];
  if (unanswered) parts.push(unanswered === 1 ? "1 respuesta de auditoría" : `${unanswered} respuestas de auditoría`);
  if (missingProfile) parts.push(missingProfile === 1 ? "1 dato de perfil" : `${missingProfile} datos de perfil`);
  notice.textContent = parts.length ? `Faltan ${parts.join(" y ")} para calcular tu puntaje.` : "";
}

document.addEventListener("change", event => {
  if (event.target === productSelect) applyRouting();
  update();
  updateMissing();
});

document.querySelector("#restart").addEventListener("click", () => {
  document.querySelectorAll(".question input").forEach(input => { input.checked = false; });
  profileSelects.forEach(select => { select.value = ""; });
  document.querySelector("#audit-result").classList.remove("is-revealed");
  applyRouting();
  update();
  updateMissing();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#lead-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.querySelector("#lead-message");
  const button = document.querySelector("#lead-submit");
  const state = currentState();
  if (!state.complete) {
    message.textContent = translate("Completá el perfil y las respuestas pendientes antes de guardar el resultado.");
    document.querySelector("#answers-missing").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const answers = questions.map((question, index) => ({ key: `q${index + 1}`, label: question.topic, value: answerValue(index) || "na" }));
  const data = new FormData(form);
  const optionText = select => select.options[select.selectedIndex]?.text || "";
  const selling = groupScore(groups.selling);
  const control = groupScore(groups.control);
  const payload = {
    name: data.get("name"), email: data.get("email"), company: data.get("company"), role: data.get("role"), consent: data.get("consent") === "on",
    profile: { products: optionText(productSelect), objective: optionText(document.querySelector("#profile-objective")), objectiveKey: document.querySelector("#profile-objective").value, implementationAge: document.querySelector("#profile-age").value, administration: document.querySelector("#profile-administration").value },
    answers,
    score: state.score,
    categoryScores: { selling, control, service: groupScore(groups.service), marketing: groupScore(groups.marketing), verdict: modeVerdict(selling, control) }
  };

  button.disabled = true;
  button.textContent = translate("Guardando…");
  message.textContent = "";
  try {
    const response = await fetch("/api/audits", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error("No se pudo guardar");
    form.reset();
    document.querySelector("#audit-result").classList.add("is-revealed");
    document.querySelector("#result-preview").classList.remove("is-locked");
    document.querySelector("#result-preview").removeAttribute("aria-hidden");
    document.querySelector("#result-gate").hidden = true;
    document.querySelector("#result-preview").scrollIntoView({ behavior: "smooth", block: "center" });
  } catch {
    message.textContent = translate("No pudimos guardar el resultado. Intentá nuevamente o escribinos a hola@kriuuu.com.");
  } finally {
    button.disabled = false;
    button.textContent = translate("Guardar resultado y contactarme →");
  }
});

// Carry only audit answers and organization selections across a language switch.
const languageDraftKey = "kriuuu-audit-language-draft";
const languageSwitch = document.querySelector(".language-switch");
try {
  const draft = JSON.parse(sessionStorage.getItem(languageDraftKey));
  sessionStorage.removeItem(languageDraftKey);
  if (draft?.language === document.documentElement.lang) {
    profileSelects.forEach((select, index) => { select.value = draft.profile[index] ?? ""; });
    document.querySelectorAll(".question input").forEach(input => {
      input.checked = draft.answers[input.name.slice(1)] === input.value;
    });
  }
} catch {
  // The audit is still usable when session storage is unavailable.
}
languageSwitch.addEventListener("click", event => {
  const link = event.target.closest("a[hreflang]");
  if (!link || link.hasAttribute("aria-current")) return;
  try {
    sessionStorage.setItem(languageDraftKey, JSON.stringify({
      language: link.hreflang,
      profile: profileSelects.map(select => select.value),
      answers: questions.map((_, index) => answerValue(index))
    }));
  } catch {
    // The language link still works without session storage.
  }
});

applyRouting();
update();
updateMissing();
