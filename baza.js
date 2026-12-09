const list = document.getElementById("list");
const q = document.getElementById("q");
const onlyAnswers = document.getElementById("only-answers");
const none = document.getElementById("none");
document.getElementById("count").textContent = `${questions.length} pytań.`;

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

const items = questions.map((item) => {
  const card = el("article", "panel bank-item");
  const h = el("h2");
  h.append(el("span", "num", `#${item.id}`), item.prompt);
  card.append(h, el("p", "pg", `Strona w PDF: ${item.page}`));
  const ul = el("ul");
  item.options.forEach((text, i) => {
    const letter = String.fromCharCode(97 + i);
    const li = el("li", item.answer.includes(letter) ? "ok" : "");
    li.append(el("b", "", letter + ")"), el("span", "", text));
    ul.append(li);
  });
  card.append(ul);
  if (item.explanation) card.append(el("p", "why", item.explanation));
  if (item.audit) card.append(el("p", "warn", "Uwaga: odpowiedź w kluczu z PDF jest niepewna, patrz wyjaśnienie."));
  list.append(card);
  const hay = (item.prompt + " " + item.options.join(" ") + " " + (item.explanation || "") + " #" + item.id).toLowerCase();
  return { card, hay, lis: [...ul.children] };
});

function apply() {
  const term = q.value.trim().toLowerCase();
  let shown = 0;
  for (const it of items) {
    const match = !term || it.hay.includes(term);
    it.card.hidden = !match;
    if (match) shown++;
    it.lis.forEach((li) => { li.hidden = onlyAnswers.checked && !li.classList.contains("ok"); });
  }
  none.hidden = shown > 0;
}
q.addEventListener("input", apply);
onlyAnswers.addEventListener("change", apply);
