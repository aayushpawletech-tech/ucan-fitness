// ================= FITNESS GOAL CONFIGURATION =================

const FITNESS_GOALS = {

    "weight-loss": {
        title: "Weight Loss",
        description:
            "Explore cardio training, strength exercises and diet counselling to discuss a suitable approach to your fitness goals.",
        link: "pages/facilities.html#services"
    },

    "weight-gain": {
        title: "Weight Gain",
        description:
            "Explore strength training and nutritional guidance to discuss your individual fitness requirements.",
        link: "pages/facilities.html#services"
    },

    "strength": {
        title: "Build Strength",
        description:
            "Discover strength training equipment and fitness guidance to support your strength-building journey.",
        link: "pages/facilities.html#machinery"
    },

    "fitness": {
        title: "General Fitness",
        description:
            "Explore a combination of cardio, strength training and regular physical activity.",
        link: "pages/facilities.html"
    },

    "flexibility": {
        title: "Improve Flexibility",
        description:
            "Explore available stretching equipment and discuss suitable mobility exercises with the fitness team.",
        link: "pages/facilities.html#machinery"
    },

    "personal-training": {
        title: "Personal Training",
        description:
            "Contact our fitness team to discuss personal training availability and your individual goals.",
        link: "pages/contact.html"
    }

};


// ================= FITNESS GOAL SELECTION =================

function initializeFitnessGoals() {

    const buttons = document.querySelectorAll("[data-goal]");

    const result = document.getElementById("goalResult");

    const title = document.getElementById("goalTitle");

    const description = document.getElementById("goalDescription");

    const link = document.getElementById("goalLink");

    if (!result || !title || !description || !link) return;


    buttons.forEach(button => {

        button.addEventListener("click", function () {

            const selectedGoal = this.dataset.goal;

            const goal = FITNESS_GOALS[selectedGoal];

            if (!goal) return;


            // Clear Previous Selection

            buttons.forEach(item => {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            // Activate Selected Goal

            this.classList.add("active");

            this.setAttribute("aria-pressed", "true");


            // Display Information

            title.textContent = goal.title;

            description.textContent = goal.description;

            link.href = goal.link;

            link.textContent =
                selectedGoal === "personal-training"
                    ? "Contact Us"
                    : "Explore Facilities";

            result.classList.remove("d-none");

        });

    });

}


// ================= BMI CALCULATOR =================

function initializeBMICalculator() {

    const form = document.getElementById("bmiForm");

    if (!form) return;


    const heightUnit = document.getElementById("heightUnit");

    const cmGroup = document.getElementById("cmGroup");

    const feetGroup = document.getElementById("feetGroup");

    const height = document.getElementById("height");

    const feet = document.getElementById("feet");

    const inches = document.getElementById("inches");

    const weight = document.getElementById("weight");

    const result = document.getElementById("bmiResult");

    const bmiValue = document.getElementById("bmiValue");

    const bmiCategory = document.getElementById("bmiCategory");

    const bmiMessage = document.getElementById("bmiMessage");


    // Required Element Check

    if (
        !heightUnit || !cmGroup || !feetGroup ||
        !height || !feet || !inches || !weight ||
        !result || !bmiValue || !bmiCategory || !bmiMessage
    ) {

        console.warn("BMI calculator elements are missing.");

        return;

    }


    // ================= DISPLAY VALIDATION ERROR =================

    function showError(input, message) {

        input.classList.add("is-invalid");

        input.setAttribute("aria-invalid", "true");

        const error = document.getElementById(
            input.id + "Error"
        );

        if (error) {

            error.textContent = message;

        }

    }


    // ================= CLEAR VALIDATION ERROR =================

    function clearError(input) {

        input.classList.remove("is-invalid");

        input.removeAttribute("aria-invalid");

        const error = document.getElementById(
            input.id + "Error"
        );

        if (error) {

            error.textContent = "";

        }

    }


    // ================= CLEAR BMI RESULT =================

    function clearResult() {

        result.classList.add("d-none");

        bmiValue.textContent = "";

        bmiCategory.textContent = "";

        bmiMessage.textContent = "";

    }


    // ================= HEIGHT UNIT SWITCH =================

    function updateHeightUnit() {

        const isCentimetres = heightUnit.value === "cm";

        cmGroup.classList.toggle(
            "d-none",
            !isCentimetres
        );

        feetGroup.classList.toggle(
            "d-none",
            isCentimetres
        );

        height.disabled = !isCentimetres;

        height.required = isCentimetres;

        feet.disabled = isCentimetres;

        feet.required = !isCentimetres;

        inches.disabled = isCentimetres;

        inches.required = !isCentimetres;


        [height, feet, inches].forEach(clearError);

        clearResult();

    }


    heightUnit.addEventListener(
        "change",
        updateHeightUnit
    );


    // ================= CLEAR ERRORS ON EDIT =================

    [height, feet, inches, weight].forEach(input => {

        input.addEventListener("input", function () {

            clearError(this);

            clearResult();

        });

    });


    // ================= CALCULATE BMI =================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        clearResult();

        [height, feet, inches, weight].forEach(clearError);


        let valid = true;

        let heightInCm = 0;


        // ================= CENTIMETRES VALIDATION =================

        if (heightUnit.value === "cm") {

            heightInCm = Number(height.value);

            if (
                height.value.trim() === "" ||
                !Number.isFinite(heightInCm) ||
                heightInCm < 50 ||
                heightInCm > 250
            ) {

                showError(
                    height,
                    "Enter a height between 50 and 250 cm."
                );

                valid = false;

            }

        }


        // ================= FEET & INCHES VALIDATION =================

        else if (heightUnit.value === "ft") {

            const feetValue = Number(feet.value);

            const inchesValue = Number(inches.value);

            let feetValid = true;

            let inchesValid = true;


            if (
                feet.value.trim() === "" ||
                !Number.isInteger(feetValue) ||
                feetValue < 1 ||
                feetValue > 8
            ) {

                showError(
                    feet,
                    "Enter a whole number from 1 to 8."
                );

                feetValid = false;

                valid = false;

            }


            if (
                inches.value.trim() === "" ||
                !Number.isFinite(inchesValue) ||
                inchesValue < 0 ||
                inchesValue >= 12
            ) {

                showError(
                    inches,
                    "Enter inches from 0 to less than 12."
                );

                inchesValid = false;

                valid = false;

            }


            if (feetValid && inchesValid) {

                heightInCm =
                    (feetValue * 30.48) +
                    (inchesValue * 2.54);


                if (heightInCm < 50 || heightInCm > 250) {

                    showError(
                        feet,
                        "Combined height must be between 50 and 250 cm."
                    );

                    valid = false;

                }

            }

        } else {

            return;

        }


        // ================= WEIGHT VALIDATION =================

        const weightValue = Number(weight.value);

        if (
            weight.value.trim() === "" ||
            !Number.isFinite(weightValue) ||
            weightValue < 20 ||
            weightValue > 350
        ) {

            showError(
                weight,
                "Enter a weight between 20 and 350 kg."
            );

            valid = false;

        }


        // ================= STOP INVALID SUBMISSION =================

        if (!valid) {

            const firstInvalid =
                form.querySelector(".is-invalid");

            firstInvalid?.focus();

            return;

        }


        // ================= BMI FORMULA =================

        const heightInMetres = heightInCm / 100;

        const bmi = weightValue / (heightInMetres ** 2);


        if (!Number.isFinite(bmi) || bmi <= 0) {

            showError(
                weight,
                "Unable to calculate BMI. Please check your inputs."
            );

            weight.focus();

            return;

        }


        // ================= ADULT BMI CATEGORY =================

        let category = "";

        let message = "";


        if (bmi < 18.5) {

            category = "Underweight Range";

            message =
                "Your BMI falls below the standard adult healthy weight range.";

        } else if (bmi < 25) {

            category = "Healthy Weight Range";

            message =
                "Your BMI falls within the standard adult healthy weight range.";

        } else if (bmi < 30) {

            category = "Overweight Range";

            message =
                "Your BMI falls above the standard adult healthy weight range.";

        } else {

            category = "Obesity Range";

            message =
                "Your BMI falls within the standard adult obesity screening range.";

        }


        // ================= DISPLAY RESULT =================

        bmiValue.textContent = bmi.toFixed(1);

        bmiCategory.textContent = category;

        bmiMessage.textContent =
            message +
            " BMI is a screening measure, not a medical diagnosis.";

        result.classList.remove("d-none");

    });


    // ================= RESET FORM =================

    form.addEventListener("reset", function () {

        setTimeout(function () {

            [height, feet, inches, weight].forEach(clearError);

            updateHeightUnit();

            clearResult();

        }, 0);

    });


    updateHeightUnit();

}


// ================= DISPLAY GYM TIMINGS =================

function initializeGymTimings() {

    if (typeof BRAND === "undefined" || !BRAND.timings) {

        return;

    }

    const weekday = document.getElementById("weekdayTiming");

    const sunday = document.getElementById("sundayTiming");

    const holiday = document.getElementById("holidayTiming");


    if (weekday && BRAND.timings.weekdays) {

        weekday.textContent = BRAND.timings.weekdays;

    }

    if (sunday && BRAND.timings.sunday) {

        sunday.textContent = BRAND.timings.sunday;

    }

    if (holiday && BRAND.timings.holiday) {

        holiday.textContent = BRAND.timings.holiday;

    }

}


// ================= LIVE GYM STATUS =================

function updateGymStatus() {

    const status = document.getElementById("gymStatus");

    const statusText = document.getElementById("gymStatusText");

    if (!status || !statusText) return;


    try {

        // Always Use Indian Standard Time

        const formatter = new Intl.DateTimeFormat("en-GB", {

            timeZone: "Asia/Kolkata",

            year: "numeric",

            month: "numeric",

            day: "numeric",

            hour: "numeric",

            minute: "numeric",

            hourCycle: "h23"

        });


        const parts = formatter.formatToParts(new Date());

        const dateParts = {};

        parts.forEach(part => {

            if (part.type !== "literal") {

                dateParts[part.type] = Number(part.value);

            }

        });


        const year = dateParts.year;

        const month = dateParts.month;

        const day = dateParts.day;

        const hour = dateParts.hour;

        const minute = dateParts.minute;


        // Identify Day of Week

        const calendarDate = new Date(
            Date.UTC(year, month - 1, day)
        );

        const dayOfWeek = calendarDate.getUTCDay();


        // Find Number of Days in Current Month

        const daysInMonth = new Date(
            Date.UTC(year, month, 0)
        ).getUTCDate();


        // Check Last Sunday

        const isSunday = dayOfWeek === 0;

        const isLastSunday =
            isSunday && day + 7 > daysInMonth;


        const currentMinutes = hour * 60 + minute;


        // Reset Status Classes

        status.classList.remove("is-open", "is-closed");


        // Monthly Holiday

        if (isLastSunday) {

            status.classList.add("is-closed");

            statusText.textContent =
                "Closed Today — Monthly Holiday";

            return;

        }


        // Regular Opening Hours

        const openingTime = isSunday
            ? 8 * 60
            : 6 * 60;

        const closingTime = isSunday
            ? 13 * 60
            : 22 * 60;


        // Check Whether Gym Is Open

        if (
            currentMinutes >= openingTime &&
            currentMinutes < closingTime
        ) {

            status.classList.add("is-open");

            statusText.textContent = "Open Now";

        } else {

            status.classList.add("is-closed");

            if (currentMinutes < openingTime) {

                statusText.textContent = isSunday
                    ? "Closed — Opens at 8 AM"
                    : "Closed — Opens at 6 AM";

            } else {

                statusText.textContent = "Closed for Today";

            }

        }

    } catch (error) {

        status.classList.remove("is-open", "is-closed");

        statusText.textContent =
            "Please check our regular gym timings.";

        console.warn("Gym status unavailable.", error);

    }

}


// ================= INITIALIZE HOMEPAGE =================

function initializeHomePage() {

    initializeFitnessGoals();

    initializeBMICalculator();

    initializeGymTimings();

    updateGymStatus();


    // Refresh Gym Status Every Minute

    setInterval(updateGymStatus, 60000);


    // Refresh When User Returns to Website

    document.addEventListener("visibilitychange", function () {

        if (!document.hidden) {

            updateGymStatus();

        }

    });

}


// ================= START APPLICATION =================

document.addEventListener(
    "DOMContentLoaded",
    initializeHomePage
);