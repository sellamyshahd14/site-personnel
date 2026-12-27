/* ==========================================================================
   Script commun : Menu mobile, formulaire de contact et année dynamique
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    // 1. Menu responsive sur mobile
    var boutonMenu = document.getElementById("menu");
    var navigation = document.getElementById("navigation");

    if (boutonMenu && navigation) {
        boutonMenu.addEventListener("click", function () {
            var ouvert = navigation.classList.toggle("ouvert");
            boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
        });
    }

    // 2. Année dynamique dans le pied de page
    var blocAnnee = document.getElementById("annee");
    if (blocAnnee) {
        blocAnnee.textContent = new Date().getFullYear();
    }

    // 3. Validation du formulaire de contact (contact.html)
    var formulaire = document.getElementById("formulaire");
    if (formulaire) {
        formulaire.addEventListener("submit", function (event) {
            event.preventDefault();

            var nom = document.getElementById("nom").value.trim();
            var email = document.getElementById("email").value.trim();
            var sujet = document.getElementById("sujet").value;
            var message = document.getElementById("texte").value.trim();
            var retour = document.getElementById("retour");

            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nom || !email || !sujet || !message) {
                retour.className = "message visible erreur";
                retour.innerHTML = "<strong>Champs incomplets :</strong> merci de renseigner votre nom, votre adresse e-mail, l'objet et votre message.";
                return;
            }

            if (!emailRegex.test(email)) {
                retour.className = "message visible erreur";
                retour.innerHTML = "<strong>Adresse e-mail invalide :</strong> veuillez vérifier le format de votre adresse (ex. nom@domaine.com).";
                return;
            }

            var objetMail = encodeURIComponent("[Site Web] " + sujet + " - " + nom);
            var corpsMail = encodeURIComponent(
                "Bonjour Shahd,\n\n" +
                message + "\n\n---\nExpéditeur : " + nom + " (" + email + ")"
            );
            var lienMail = "mailto:sellamyshahd@gmail.com?subject=" + objetMail + "&body=" + corpsMail;

            retour.className = "message visible succes";
            retour.innerHTML =
                "<strong>Message prêt à être envoyé !</strong><br>" +
                "Merci " + echapperHtml(nom) + ". Votre messagerie par défaut va s'ouvrir. " +
                "Si rien ne se passe, <a href=\"" + lienMail + "\">cliquez ici pour ouvrir votre client e-mail</a>.";

            window.location.href = lienMail;
        });
    }
});

function echapperHtml(texte) {
    var div = document.createElement("div");
    div.textContent = texte;
    return div.innerHTML;
}
