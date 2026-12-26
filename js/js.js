/* =========================================================
   RoadEasy - Fichier JavaScript principal
   Fonctionnalités : C1 (Menu), C2 (Validation), Comparateur, C10 (Prix)
   ========================================================= */

// ---------------------------------------------------------
// 1. MENU NAVIGATION RESPONSIVE - C1
// ---------------------------------------------------------
let menuBtn = document.getElementById("menu-btn");
let navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}


// ---------------------------------------------------------
// 2. COMPARATEUR DE 2 VOITURES (voitures.html)
// ---------------------------------------------------------
let checkboxes = document.querySelectorAll(".compare-checkbox");
let infoComparateur = document.getElementById("info-comparateur");
let btnViderComparateur = document.getElementById("btn-vider-comparateur");

if (checkboxes.length > 0 && infoComparateur) {
    let selection = [];

    function mettreAJourComparateur() {
        infoComparateur.textContent = selection.length + " / 2 voitures sélectionnées";

        let c1 = selection[0] || null;
        let c2 = selection[1] || null;

        document.getElementById("comp-nom-1").textContent = c1 ? c1.getAttribute("data-nom") : "Voiture 1";
        document.getElementById("comp-cat-1").textContent = c1 ? c1.getAttribute("data-categorie") : "-";
        document.getElementById("comp-prix-1").textContent = c1 ? c1.getAttribute("data-prix") : "-";
        document.getElementById("comp-boite-1").textContent = c1 ? c1.getAttribute("data-boite") : "-";
        document.getElementById("comp-places-1").textContent = c1 ? c1.getAttribute("data-places") : "-";
        document.getElementById("comp-carburant-1").textContent = c1 ? c1.getAttribute("data-carburant") : "-";
        document.getElementById("comp-clim-1").textContent = c1 ? c1.getAttribute("data-clim") : "-";

        document.getElementById("comp-nom-2").textContent = c2 ? c2.getAttribute("data-nom") : "Voiture 2";
        document.getElementById("comp-cat-2").textContent = c2 ? c2.getAttribute("data-categorie") : "-";
        document.getElementById("comp-prix-2").textContent = c2 ? c2.getAttribute("data-prix") : "-";
        document.getElementById("comp-boite-2").textContent = c2 ? c2.getAttribute("data-boite") : "-";
        document.getElementById("comp-places-2").textContent = c2 ? c2.getAttribute("data-places") : "-";
        document.getElementById("comp-carburant-2").textContent = c2 ? c2.getAttribute("data-carburant") : "-";
        document.getElementById("comp-clim-2").textContent = c2 ? c2.getAttribute("data-clim") : "-";
    }

    for (let i = 0; i < checkboxes.length; i++) {
        checkboxes[i].addEventListener("change", function () {
            let cochee = this;

            if (cochee.checked) {
                if (selection.length >= 2) {
                    cochee.checked = false;
                    alert("Vous pouvez comparer 2 voitures maximum.");
                    return;
                }
                selection.push(cochee);
            } else {
                selection = selection.filter(function (item) {
                    return item !== cochee;
                });
            }

            mettreAJourComparateur();
        });
    }

    if (btnViderComparateur) {
        btnViderComparateur.addEventListener("click", function () {
            selection = [];
            for (let i = 0; i < checkboxes.length; i++) {
                checkboxes[i].checked = false;
            }
            mettreAJourComparateur();
        });
    }
}


// ---------------------------------------------------------
// 3. RESERVATION : VALIDATION (C2) & CALCUL DU PRIX (C10)
// ---------------------------------------------------------
let reservationForm = document.getElementById("reservation-form");

if (reservationForm) {
    let resNom = document.getElementById("res-nom");
    let resPrenom = document.getElementById("res-prenom");
    let resTel = document.getElementById("res-tel");
    let resEmail = document.getElementById("res-email");
    let resAge = document.getElementById("res-age");
    let resVoiture = document.getElementById("res-voiture");
    let resDebut = document.getElementById("res-debut");
    let resFin = document.getElementById("res-fin");

    let optGps = document.getElementById("opt-gps");
    let optBebe = document.getElementById("opt-bebe");
    let optAssurance = document.getElementById("opt-assurance");

    // Calcul du nombre de jours (Date et différence en millisecondes)
    function calculerJours() {
        if (!resDebut.value || !resFin.value) {
            return 0;
        }
        let d1 = new Date(resDebut.value + "T00:00:00");
        let d2 = new Date(resFin.value + "T00:00:00");
        let diffMs = d2 - d1;
        let jours = Math.round(diffMs / (1000 * 60 * 60 * 24));
        return jours > 0 ? jours : 0;
    }

    // Calcul en direct du prix total (C10)
    function calculerPrixTotal() {
        let optionChoisie = resVoiture.options[resVoiture.selectedIndex];
        let prixJour = optionChoisie && optionChoisie.getAttribute("data-prix")
            ? Number(optionChoisie.getAttribute("data-prix"))
            : 0;
        let nomVoiture = resVoiture.value ? resVoiture.value : "Aucune";

        let jours = calculerJours();
        let sousTotal = jours * prixJour;

        let optionsParJour = 0;
        if (optGps && optGps.checked) {
            optionsParJour += Number(optGps.value);
        }
        if (optBebe && optBebe.checked) {
            optionsParJour += Number(optBebe.value);
        }
        if (optAssurance && optAssurance.checked) {
            optionsParJour += Number(optAssurance.value);
        }

        let totalOptions = jours * optionsParJour;
        let montantBrut = sousTotal + totalOptions;
        let remise = (jours >= 7) ? montantBrut * 0.10 : 0;
        let total = montantBrut - remise;

        document.getElementById("recap-voiture").textContent = nomVoiture;
        document.getElementById("recap-jours").textContent = jours + (jours > 1 ? " jours" : " jour");
        document.getElementById("recap-sous-total").textContent = sousTotal.toFixed(2) + " DH";
        document.getElementById("recap-options").textContent = totalOptions.toFixed(2) + " DH";
        document.getElementById("recap-remise").textContent = "-" + remise.toFixed(2) + " DH";
        document.getElementById("recap-total").textContent = total.toFixed(2) + " DH";

        return total;
    }

    function validerReservation() {
        let valide = true;

        // Vérifier le nom
        if (resNom.value.trim().length < 2) {
            document.getElementById("err-nom").textContent = "Veuillez entrer votre nom.";
            valide = false;
        } else {
            document.getElementById("err-nom").textContent = "";
        }

        // Vérifier le prénom
        if (resPrenom.value.trim().length < 2) {
            document.getElementById("err-prenom").textContent = "Veuillez entrer votre prénom.";
            valide = false;
        } else {
            document.getElementById("err-prenom").textContent = "";
        }

        // Vérifier le téléphone (au moins 10 chiffres)
        let telRegex = /^[0-9+\s()-]{10,16}$/;
        if (!telRegex.test(resTel.value.trim())) {
            document.getElementById("err-tel").textContent = "Téléphone invalide (ex : 06 12 34 56 78).";
            valide = false;
        } else {
            document.getElementById("err-tel").textContent = "";
        }

        // Vérifier l'e-mail
        if (!resEmail.value.includes("@") || !resEmail.value.includes(".")) {
            document.getElementById("err-email").textContent = "Adresse e-mail invalide.";
            valide = false;
        } else {
            document.getElementById("err-email").textContent = "";
        }

        // Vérifier l'âge minimum (21 ans)
        let age = Number(resAge.value);
        if (!resAge.value || age < 21) {
            document.getElementById("err-age").textContent = "Âge minimum requis : 21 ans.";
            valide = false;
        } else {
            document.getElementById("err-age").textContent = "";
        }

        // Vérifier la voiture choisie
        if (resVoiture.value === "") {
            document.getElementById("err-voiture").textContent = "Veuillez choisir une voiture.";
            valide = false;
        } else {
            document.getElementById("err-voiture").textContent = "";
        }

        // Vérifier les dates (début non passé, fin après début)
        let aujourdHui = new Date();
        aujourdHui.setHours(0, 0, 0, 0);

        if (!resDebut.value) {
            document.getElementById("err-debut").textContent = "Choisissez une date de début.";
            valide = false;
        } else if (new Date(resDebut.value + "T00:00:00") < aujourdHui) {
            document.getElementById("err-debut").textContent = "La date de début ne peut pas être passée.";
            valide = false;
        } else {
            document.getElementById("err-debut").textContent = "";
        }

        if (!resFin.value) {
            document.getElementById("err-fin").textContent = "Choisissez une date de fin.";
            valide = false;
        } else if (resDebut.value && new Date(resFin.value + "T00:00:00") <= new Date(resDebut.value + "T00:00:00")) {
            document.getElementById("err-fin").textContent = "La date de fin doit être après la date de début.";
            valide = false;
        } else {
            document.getElementById("err-fin").textContent = "";
        }

        return valide;
    }

    // Recalcul automatique du prix (input et change)
    let champsCalcul = [resVoiture, resDebut, resFin, optGps, optBebe, optAssurance];
    for (let i = 0; i < champsCalcul.length; i++) {
        if (champsCalcul[i]) {
            champsCalcul[i].addEventListener("change", calculerPrixTotal);
            champsCalcul[i].addEventListener("input", calculerPrixTotal);
        }
    }

    // Validation en temps réel (événement input)
    let champsRes = [resNom, resPrenom, resTel, resEmail, resAge, resVoiture, resDebut, resFin];
    for (let i = 0; i < champsRes.length; i++) {
        champsRes[i].addEventListener("input", validerReservation);
    }

    // Validation à l'envoi du formulaire
    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        let total = calculerPrixTotal();

        if (validerReservation()) {
            let box = document.getElementById("confirmation-box");
            let texte = document.getElementById("confirmation-texte");
            let lieu = document.getElementById("res-lieu").value;

            texte.textContent =
                "Merci " + resPrenom.value + " " + resNom.value +
                " ! Votre réservation pour la " + resVoiture.value +
                " à " + lieu + " du " + resDebut.value + " au " + resFin.value +
                " est confirmée pour un total de " + total.toFixed(2) + " DH.";
            box.hidden = false;
        }
    });

    calculerPrixTotal();
}


// ---------------------------------------------------------
// 4. VALIDATION DU FORMULAIRE DE CONTACT - C2
// ---------------------------------------------------------
let contactForm = document.getElementById("contact-form");

if (contactForm) {
    let cNom = document.getElementById("contact-nom");
    let cEmail = document.getElementById("contact-email");
    let cSujet = document.getElementById("contact-sujet");
    let cMessage = document.getElementById("contact-message");

    function validerContact() {
        let valide = true;

        if (cNom.value.trim().length < 2) {
            document.getElementById("err-contact-nom").textContent = "Veuillez saisir votre nom.";
            valide = false;
        } else {
            document.getElementById("err-contact-nom").textContent = "";
        }

        if (!cEmail.value.includes("@") || !cEmail.value.includes(".")) {
            document.getElementById("err-contact-email").textContent = "Veuillez saisir un e-mail valide.";
            valide = false;
        } else {
            document.getElementById("err-contact-email").textContent = "";
        }

        if (cSujet.value.trim().length < 3) {
            document.getElementById("err-contact-sujet").textContent = "Veuillez indiquer un sujet.";
            valide = false;
        } else {
            document.getElementById("err-contact-sujet").textContent = "";
        }

        if (cMessage.value.trim().length < 10) {
            document.getElementById("err-contact-message").textContent = "Le message doit contenir au moins 10 caractères.";
            valide = false;
        } else {
            document.getElementById("err-contact-message").textContent = "";
        }

        return valide;
    }

    // Validation en temps réel (événement input)
    let champsContact = [cNom, cEmail, cSujet, cMessage];
    for (let i = 0; i < champsContact.length; i++) {
        champsContact[i].addEventListener("input", validerContact);
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (validerContact()) {
            document.getElementById("contact-confirmation").hidden = false;
            contactForm.reset();
        }
    });
}
