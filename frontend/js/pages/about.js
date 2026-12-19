// ================= INITIALIZE ABOUT PAGE =================

function initializeAboutPage() {

    initializeGymTimings();

}


// ================= GYM TIMINGS =================

function initializeGymTimings() {

    if (typeof BRAND === "undefined" || !BRAND.timings) {

        console.warn("Gym timings configuration unavailable.");

        return;

    }


    const weekdayTiming =
        document.getElementById("weekdayTiming");

    const sundayTiming =
        document.getElementById("sundayTiming");

    const holidayTiming =
        document.getElementById("holidayTiming");


    if (weekdayTiming && BRAND.timings.weekdays) {

        weekdayTiming.textContent =
            BRAND.timings.weekdays;

    }


    if (sundayTiming && BRAND.timings.sunday) {

        sundayTiming.textContent =
            BRAND.timings.sunday;

    }


    if (holidayTiming && BRAND.timings.holiday) {

        holidayTiming.textContent =
            BRAND.timings.holiday;

    }

}


// ================= START APPLICATION =================

document.addEventListener(
    "DOMContentLoaded",
    initializeAboutPage
);