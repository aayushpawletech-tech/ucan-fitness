/* ==================================================
   U-CAN FITNESS | FITNESS FOR HER
   ABOUT US PAGE
================================================== */


/* ================= ESTABLISHMENT YEAR ================= */

function initializeEstablishmentYear() {

    const establishedYear = BRAND.establishedYear;

    if (!establishedYear) return;

    document.querySelectorAll("[data-established-year]")
        .forEach(element => {

            element.textContent = establishedYear;

        });

}


/* ================= INITIALIZE ABOUT PAGE ================= */

function initializeAboutPage() {

    initializeEstablishmentYear();

}


/* ================= START APPLICATION ================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeAboutPage
);