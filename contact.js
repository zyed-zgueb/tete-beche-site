// L'adresse de contact n'est pas écrite dans le HTML : les robots qui ramassent les adresses
// lisent le code de la page sans exécuter de script. Elle est rangée à l'envers, en deux
// morceaux, et remise à l'endroit dans la page au chargement (lien mailto compris).
document.querySelectorAll(".contact-email").forEach(function (el) {
  var flip = function (s) { return s.split("").reverse().join(""); };
  var address = flip(el.dataset.u) + "@" + flip(el.dataset.d);
  var link = document.createElement("a");
  link.href = "mailto:" + address;
  link.textContent = address;
  el.replaceChildren(link);
});
