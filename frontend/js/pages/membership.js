/* ==================================================
   U-CAN FITNESS
   MEMBERSHIP PAGE JAVASCRIPT
================================================== */


/* ================= MEMBERSHIP CONFIGURATION ================= */

const MEMBERSHIP_PLANS = [
    "3 Months",
    "6 Months",
    "12 Months",
    "Need Guidance"
];


const TRAINING_OPTIONS = [
    "General Training",
    "Personal Training",
    "Need Guidance"
];


const MEMBERSHIP_GOALS = [
    "Weight Loss",
    "Weight Gain",
    "Strength Training",
    "Body Toning",
    "General Fitness",
    "Flexibility",
    "Other"
];


/* ================= INITIALIZE MEMBERSHIP PAGE ================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeMembershipSelection();

    initializeTrainingSelection();

    initializeMembershipForm();

    initializeMembershipFromURL();

});


/* ==================================================
   MEMBERSHIP PLAN SELECTION
================================================== */

function initializeMembershipSelection() {

    const planButtons = document.querySelectorAll(
        ".membership-select"
    );

    const planSelect = document.getElementById(
        "selectedPlan"
    );

    if (!planSelect) return;


    planButtons.forEach(function (button) {

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", function () {

            const selectedPlan = button.dataset.plan;

            selectMembershipPlan(selectedPlan);

            scrollToMembershipForm();

        });

    });


    planSelect.addEventListener("change", function () {

        updateSelectedPlanCard(planSelect.value);

        clearMembershipFieldError(planSelect);

    });

}


/* ================= SELECT MEMBERSHIP ================= */

function selectMembershipPlan(plan) {

    if (!MEMBERSHIP_PLANS.includes(plan)) return;

    const planSelect = document.getElementById(
        "selectedPlan"
    );

    if (!planSelect) return;


    planSelect.value = plan;

    clearMembershipFieldError(planSelect);

    updateSelectedPlanCard(plan);

}


/* ================= HIGHLIGHT SELECTED CARD ================= */

function updateSelectedPlanCard(plan) {

    const planButtons = document.querySelectorAll(
        ".membership-select"
    );


    planButtons.forEach(function (button) {

        const card = button.closest(
            ".membership-plan-card"
        );

        const isSelected = button.dataset.plan === plan;


        if (card) {

            card.classList.toggle(
                "is-selected",
                isSelected
            );

        }


        button.setAttribute(
            "aria-pressed",
            String(isSelected)
        );


        if (isSelected) {

            button.innerHTML = `
                <i class="bi bi-check-circle-fill me-2"></i>
                Membership Selected
            `;

        } else {

            button.innerHTML = `
                Select Membership
                <i class="bi bi-arrow-right ms-2"></i>
            `;

        }

    });

}


/* ==================================================
   TRAINING SELECTION
================================================== */

function initializeTrainingSelection() {

    const trainingButtons = document.querySelectorAll(
        ".training-select"
    );

    const trainingSelect = document.getElementById(
        "selectedTraining"
    );

    if (!trainingSelect) return;


    trainingButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedTraining =
                button.dataset.training;


            if (
                !TRAINING_OPTIONS.includes(
                    selectedTraining
                )
            ) {
                return;
            }


            trainingSelect.value = selectedTraining;

            scrollToMembershipForm();

        });

    });

}


/* ================= SCROLL TO ENQUIRY FORM ================= */

function scrollToMembershipForm() {

    const enquirySection = document.getElementById(
        "membership-enquiry"
    );

    const nameInput = document.getElementById(
        "memberName"
    );


    if (!enquirySection) return;


    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    enquirySection.scrollIntoView({

        behavior: reduceMotion ? "instant" : "smooth",

        block: "start"

    });


    if (nameInput) {

        nameInput.focus({

            preventScroll: true

        });

    }

}


/* ==================================================
   MEMBERSHIP SELECTION FROM URL
================================================== */

function initializeMembershipFromURL() {

    const membershipHash = window.location.hash;


    const planMapping = {

        "#plan-3-months": "3 Months",

        "#plan-6-months": "6 Months",

        "#plan-12-months": "12 Months"

    };


    const selectedPlan = planMapping[membershipHash];


    if (selectedPlan) {

        selectMembershipPlan(selectedPlan);

    }

}


/* ==================================================
   MEMBERSHIP FORM
================================================== */

function initializeMembershipForm() {

    const form = document.getElementById(
        "membershipForm"
    );

    if (!form) return;


    const nameInput = document.getElementById(
        "memberName"
    );

    const phoneInput = document.getElementById(
        "memberPhone"
    );

    const planInput = document.getElementById(
        "selectedPlan"
    );

    const trainingInput = document.getElementById(
        "selectedTraining"
    );

    const goalInput = document.getElementById(
        "memberGoal"
    );

    const messageInput = document.getElementById(
        "memberMessage"
    );

    const consentInput = document.getElementById(
        "membershipConsent"
    );


    const fields = [

        nameInput,

        phoneInput,

        planInput,

        trainingInput,

        goalInput,

        messageInput,

        consentInput

    ];


    if (fields.some(field => !field)) {

        console.error(
            "Membership form fields are missing."
        );

        return;

    }


    /* ================= MOBILE NUMBER INPUT ================= */

    phoneInput.addEventListener("input", function () {

        phoneInput.value = phoneInput.value

            .replace(/\D/g, "")

            .slice(0, 10);

    });


    /* ================= CLEAR VALIDATION ERRORS ================= */

    fields.forEach(function (field) {

        field.addEventListener("input", function () {

            clearMembershipFieldError(field);

            hideMembershipStatus();

        });


        field.addEventListener("change", function () {

            clearMembershipFieldError(field);

            hideMembershipStatus();

        });

    });


    /* ================= FORM SUBMISSION ================= */

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        hideMembershipStatus();


        const membershipData = {

            name: nameInput.value.trim(),

            phone: phoneInput.value.trim(),

            plan: planInput.value,

            training: trainingInput.value,

            goal: goalInput.value,

            message: messageInput.value.trim(),

            consent: consentInput.checked

        };


        let isValid = true;


        /* ================= NAME VALIDATION ================= */

        if (
            membershipData.name.length < 2 ||
            membershipData.name.length > 80
        ) {

            showMembershipFieldError(

                nameInput,

                "Please enter a valid full name."

            );

            isValid = false;

        }


        /* ================= PHONE VALIDATION ================= */

        if (
            !/^[6-9]\d{9}$/.test(
                membershipData.phone
            )
        ) {

            showMembershipFieldError(

                phoneInput,

                "Enter a valid 10-digit mobile number."

            );

            isValid = false;

        }


        /* ================= PLAN VALIDATION ================= */

        if (
            !MEMBERSHIP_PLANS.includes(
                membershipData.plan
            )
        ) {

            showMembershipFieldError(

                planInput,

                "Please select a membership plan."

            );

            isValid = false;

        }


        /* ================= TRAINING VALIDATION ================= */

        if (
            !TRAINING_OPTIONS.includes(
                membershipData.training
            )
        ) {

            showMembershipFieldError(

                trainingInput,

                "Please select a valid training option."

            );

            isValid = false;

        }


        /* ================= GOAL VALIDATION ================= */

        if (
            !MEMBERSHIP_GOALS.includes(
                membershipData.goal
            )
        ) {

            showMembershipFieldError(

                goalInput,

                "Please select your fitness goal."

            );

            isValid = false;

        }


        /* ================= MESSAGE VALIDATION ================= */

        if (membershipData.message.length > 500) {

            showMembershipFieldError(

                messageInput,

                "Message cannot exceed 500 characters."

            );

            isValid = false;

        }


        /* ================= CONSENT VALIDATION ================= */

        if (!membershipData.consent) {

            showMembershipFieldError(

                consentInput,

                "Please confirm your consent."

            );

            isValid = false;

        }


        /* ================= STOP INVALID SUBMISSION ================= */

        if (!isValid) {

            showMembershipStatus(

                "Please check the highlighted fields.",

                "danger"

            );


            const firstInvalidField =
                form.querySelector(".is-invalid");


            if (firstInvalidField) {

                firstInvalidField.focus();

            }

            return;

        }


        /* ================= GENERATE WHATSAPP MESSAGE ================= */

        sendMembershipEnquiry(membershipData);

    });

}


/* ==================================================
   VALIDATION HELPERS
================================================== */

function showMembershipFieldError(field, message) {

    if (!field) return;


    field.classList.add("is-invalid");

    field.classList.remove("is-valid");

    field.setAttribute("aria-invalid", "true");


    let feedback = field.parentElement.querySelector(
        ".invalid-feedback"
    );


    if (!feedback) {

        feedback = document.createElement("div");

        feedback.className = "invalid-feedback";

        field.parentElement.appendChild(feedback);

    }


    feedback.textContent = message;

}


function clearMembershipFieldError(field) {

    if (!field) return;


    field.classList.remove(

        "is-invalid",

        "is-valid"

    );


    field.removeAttribute("aria-invalid");

}


/* ==================================================
   FORM STATUS MESSAGES
================================================== */

function showMembershipStatus(message, type) {

    const status = document.getElementById(
        "membershipFormStatus"
    );

    if (!status) return;


    status.className = `alert alert-${type}`;

    status.textContent = message;

}


function hideMembershipStatus() {

    const status = document.getElementById(
        "membershipFormStatus"
    );

    if (!status) return;


    status.className = "alert d-none";

    status.textContent = "";

}


/* ==================================================
   WHATSAPP CONFIGURATION
================================================== */

function getMembershipWhatsAppURL() {

    if (
        typeof BRAND === "undefined" ||
        !BRAND.social ||
        !BRAND.social.whatsapp
    ) {

        return null;

    }


    try {

        const whatsappURL = new URL(
            BRAND.social.whatsapp
        );


        const allowedHosts = [

            "wa.me",

            "api.whatsapp.com"

        ];


        if (
            whatsappURL.protocol !== "https:" ||
            !allowedHosts.includes(
                whatsappURL.hostname
            )
        ) {

            return null;

        }


        return whatsappURL;

    } catch (error) {

        console.error(
            "Invalid WhatsApp configuration.",
            error
        );

        return null;

    }

}


/* ==================================================
   SEND MEMBERSHIP ENQUIRY
================================================== */

function sendMembershipEnquiry(data) {

    const whatsappURL = getMembershipWhatsAppURL();


    if (!whatsappURL) {

        showMembershipStatus(

            "WhatsApp is currently unavailable. Please contact our gym directly.",

            "warning"

        );

        return;

    }


    const whatsappMessage = [

        "Hello U-CAN FITNESS!",

        "",

        "I am interested in joining your gym.",

        "",

        "*MEMBERSHIP ENQUIRY*",

        "",

        `*Name:* ${data.name}`,

        `*Mobile Number:* ${data.phone}`,

        `*Membership Plan:* ${data.plan}`,

        `*Training Preference:* ${data.training}`,

        `*Fitness Goal:* ${data.goal}`,

        "",

        "*Additional Message:*",

        data.message || "No additional message.",

        "",

        "Please share the membership pricing, facilities and further joining details.",

        "",

        "Thank you!"

    ].join("\n");


    whatsappURL.searchParams.set(

        "text",

        whatsappMessage

    );


    showMembershipStatus(

        "Continue in WhatsApp to review and send your membership enquiry.",

        "success"

    );


    window.open(

        whatsappURL.toString(),

        "_blank",

        "noopener,noreferrer"

    );

}