// Remplace par ton adresse Formspree (https://formspree.io)
const ENDPOINT = "https://formspree.io/f/TON_ID";
const form = document.querySelector("#form"),
  statusBox = document.querySelector("#status");

function check(field) {
  const v = field.value.trim();
  let msg = v ? "" : "Ce champ est obligatoire.";
  if (v && field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
    msg = "Saisis un email valide.";
  field.nextElementSibling.textContent = msg;
  return !msg;
}
form.addEventListener("input", (e) => check(e.target));
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (![...form.querySelectorAll("input,textarea")].map(check).every(Boolean))
    return;
  if (ENDPOINT.includes("TON_ID"))
    return (statusBox.textContent =
      "Formulaire pas encore configuré : aucun message envoyé.");
  const button = form.querySelector("button");
  button.disabled = true;
  statusBox.textContent = "Envoi en cours…";
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    statusBox.textContent = "Message envoyé. Merci !";
  } catch {
    statusBox.textContent =
      "L'envoi a échoué. Réessaie ou écris à krayvannathan@gmail.com.";
  }
  button.disabled = false;
});
