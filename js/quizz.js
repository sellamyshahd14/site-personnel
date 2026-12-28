/* ==========================================================================
   Logique du Quizz interactif (12 questions : Web, SQL & Business Intelligence)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    var quizForm = document.getElementById("quizz");
    var resetBtn = document.getElementById("reinitialiser");
    var alertBox = document.getElementById("alerte");
    var resultSection = document.getElementById("resultat");
    var scoreValueEl = document.getElementById("note");
    var scoreMessageEl = document.getElementById("appreciation");
    var correctionListEl = document.getElementById("reponses");

    if (!quizForm) {
        return;
    }

    // Dictionnaire des réponses correctes et explications pédagogiques
    var answers = {
        q1: {
            correct: "b",
            label: "b) <nav>",
            explanation: "La balise sémantique <nav> est dédiée aux blocs de liens de navigation principaux du site."
        },
        q2: {
            correct: "c",
            label: "c) <link rel=\"stylesheet\" href=\"style.css\">",
            explanation: "La balise <link> placée dans <head> permet de lier une feuille de style CSS externe."
        },
        q3: {
            correct: "a",
            label: "a) border-collapse: collapse;",
            explanation: "Cette propriété CSS fusionne les bordures adjacentes des cellules d'un tableau HTML."
        },
        q4: {
            correct: "b",
            label: "b) document.getElementById()",
            explanation: "getElementById() retourne l'élément du DOM correspondant à l'attribut id spécifié."
        },
        q5: {
            correct: "c",
            label: "c) GROUP BY",
            explanation: "En SQL, GROUP BY regroupe les lignes ayant les mêmes valeurs afin d'appliquer des fonctions d'agrégation (SUM, COUNT, AVG...)."
        },
        q6: {
            correct: "a",
            label: "a) Extract, Transform, Load",
            explanation: "ETL désigne le processus d'extraction des données sources, leur transformation/nettoyage puis leur chargement vers un entrepôt ou modèle."
        },
        q7: {
            correct: "b",
            label: "b) DAX (Data Analysis Expressions)",
            explanation: "Power BI utilise le langage DAX pour créer des mesures calculées et des indicateurs dynamiques (KPI)."
        },
        q8: {
            correct: "d",
            label: "d) <figcaption>",
            explanation: "La balise <figcaption> fournit une légende sémantique directement associée à un élément <figure>."
        },
        q9: {
            correct: "b",
            label: "b) INNER JOIN",
            explanation: "INNER JOIN ne conserve que les lignes possédant une correspondance dans les deux tables jointes."
        },
        q10: {
            correct: "b",
            label: "b) color",
            explanation: "La propriété CSS color permet de définir et de modifier la couleur du texte d'un élément HTML."
        },
        q11: {
            correct: "a",
            label: "a) git status",
            explanation: "La commande git status affiche l'état du répertoire de travail et des fichiers suivis ou modifiés."
        },
        q12: {
            correct: "c",
            label: "c) Identifier des valeurs manquantes, doublons et incohérences",
            explanation: "Le nettoyage des données (data cleaning) garantit la fiabilité des analyses et des tableaux de bord."
        }
    };

    var questionKeys = Object.keys(answers);

    quizForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Nettoyage des états précédents
        alertBox.className = "message";
        alertBox.textContent = "";

        var unanswered = [];
        var score = 0;

        questionKeys.forEach(function (qKey) {
            var fieldset = document.getElementById(qKey);
            fieldset.classList.remove("juste", "faux", "manquant");

            var selected = quizForm.querySelector('input[name="' + qKey + '"]:checked');
            if (!selected) {
                unanswered.push(qKey.toUpperCase());
                fieldset.classList.add("manquant");
            }
        });

        // Exiger une réponse à toutes les questions avant d'afficher la note
        if (unanswered.length > 0) {
            alertBox.className = "message visible erreur";
            alertBox.innerHTML =
                "<strong>Réponses manquantes :</strong> veuillez répondre à toutes les questions avant de valider (" +
                unanswered.length + " question(s) restante(s) : " + unanswered.join(", ") + ").";
            resultSection.hidden = true;

            var firstUnanswered = document.getElementById(unanswered[0].toLowerCase());
            if (firstUnanswered) {
                firstUnanswered.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            return;
        }

        // Calcul de la note et construction de la liste des réponses correctes
        correctionListEl.innerHTML = "";

        questionKeys.forEach(function (qKey, index) {
            var fieldset = document.getElementById(qKey);
            var selected = quizForm.querySelector('input[name="' + qKey + '"]:checked');
            var info = answers[qKey];
            var isCorrect = selected.value === info.correct;

            if (isCorrect) {
                score += 1;
                fieldset.classList.add("juste");
            } else {
                fieldset.classList.add("faux");
            }

            var li = document.createElement("li");

            var titreQ = document.createElement("strong");
            titreQ.textContent = "Question " + (index + 1) + " : ";
            li.appendChild(titreQ);

            var badge = document.createElement("span");
            badge.className = isCorrect ? "etiquette" : "etiquette accent";
            badge.textContent = isCorrect ? "Correct" : "À revoir";
            li.appendChild(badge);

            li.appendChild(document.createTextNode(" — Réponse attendue : "));

            var bonneRep = document.createElement("strong");
            bonneRep.textContent = info.label;
            li.appendChild(bonneRep);

            li.appendChild(document.createElement("br"));

            var explication = document.createElement("span");
            explication.textContent = info.explanation;
            li.appendChild(explication);

            correctionListEl.appendChild(li);
        });

        var total = questionKeys.length;
        var percentage = Math.round((score / total) * 100);
        scoreValueEl.textContent = "Votre note : " + score + " / " + total + " (" + percentage + " %)";

        if (score >= 10) {
            scoreMessageEl.textContent = "Excellent résultat ! Vous maîtrisez très bien les fondamentaux du Web, du SQL et de la Business Intelligence.";
        } else if (score >= 7) {
            scoreMessageEl.textContent = "Bon travail ! Les bases sont solides, quelques révisions sur les points ci-dessous permettront de viser 12/12.";
        } else {
            scoreMessageEl.textContent = "C'est un bon début. Prenez le temps de parcourir le corrigé détaillé ci-dessous pour consolider vos acquis.";
        }

        resultSection.hidden = false;
        resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            quizForm.reset();
            alertBox.className = "message";
            alertBox.textContent = "";
            resultSection.hidden = true;
            correctionListEl.innerHTML = "";

            questionKeys.forEach(function (qKey) {
                var fieldset = document.getElementById(qKey);
                if (fieldset) {
                    fieldset.classList.remove("juste", "faux", "manquant");
                }
            });
        });
    }
});
