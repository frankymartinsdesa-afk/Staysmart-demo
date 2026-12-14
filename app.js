const details = {
  bath: {eyebrow:"MOMENT DÉTENTE",title:"Le bain nordique",html:"<p>Avant votre séance, prenez connaissance des consignes propres à l’équipement et vérifiez les conditions d’utilisation indiquées par votre hôte.</p><ul><li>Respectez la capacité maximale du bain.</li><li>Surveillez toujours les enfants.</li><li>Ne laissez jamais l’équipement sans surveillance pendant son utilisation.</li><li>Après votre moment détente, suivez les consignes de fermeture.</li></ul>"},
  plancha:{eyebrow:"CUISINE EN EXTÉRIEUR",title:"La plancha",html:"<p>Un repas au grand air, c’est encore mieux quand tout est prêt.</p><ul><li>Installez-vous sur une surface stable et dégagée.</li><li>Suivez les consignes du fabricant et de votre hôte.</li><li>Laissez refroidir l’appareil avant son nettoyage.</li><li>Nettoyez et rangez le matériel après utilisation.</li></ul>"},
  equipment:{eyebrow:"VOTRE CONFORT",title:"Les équipements",html:"<p>Cette démonstration présente une cuisine équipée, une terrasse, un espace détente et une plancha. La liste définitive sera propre à chaque établissement.</p>"},
  schedule:{eyebrow:"ORGANISER SON ARRIVÉE",title:"Arrivée & départ",html:"<p>Les horaires, modalités d’accès et consignes de départ seront renseignés par le propriétaire dans l’espace de gestion de sa future plateforme.</p>"}
};
const dialog = document.querySelector("#detail-dialog");
document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
  const item = details[button.dataset.open];
  if (!item) return;
  document.querySelector("#dialog-eyebrow").textContent = item.eyebrow;
  document.querySelector("#dialog-title").textContent = item.title;
  document.querySelector("#dialog-copy").innerHTML = item.html;
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
