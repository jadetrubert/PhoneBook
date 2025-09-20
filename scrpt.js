const form = document.getElementById("form-book");
let linhas = "";

function escapeHTML(str) {
  return String(str).replace(
    /[&<>"']/g,
    (s) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[s])
  );
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome");
  const telefone = document.getElementById("telefone");

  let linha = "<tr>";
  linha += `<td>${escapeHTML(nome.value)}</td>`;
  linha += `<td>${escapeHTML(telefone.value)}</td>`;
  linha += "</tr>";

  linhas += linha;

  const corpoTabela = document.querySelector("tbody");
  corpoTabela.innerHTML = linhas;

  // limpa inputs e foca no nome
  nome.value = "";
  telefone.value = "";
  nome.focus();
});
