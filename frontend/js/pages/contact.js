/* ==================================================
   U-CAN FITNESS
   CONTACT PAGE JAVASCRIPT
================================================== */

(() => {

    "use strict";


    /* ================= CONTACT CONFIGURATION ================= */

    const ENQUIRY_TYPES = [

        "Membership",
        "Personal Training",
        "General Training",
        "Weight Loss",
        "Weight Gain",
        "Diet Counselling",
        "Gym Facilities",
        "General Enquiry",
        "Other"

    ];


    const GYM_HOURS = {

        weekdays: {
            opening: 6 * 60,
            closing: 22 * 60
        },

        sunday: {
            opening: 8 * 60,
            closing: 13 * 60
        }

    };


    /* ================= INITIALIZE CONTACT PAGE ================= */

    document.addEventListener("DOMContentLoaded", function () {

        initializeContactTimings();

        initializeContactForm();

        initializeMessageCounter();

        initializeWhatsAppNumber();

    });


    /* ==================================================
       GYM TIMINGS
    ================================================== */

    function initializeContactTimings() {

        if (typeof BRAND !== "undefined" && BRAND.timings) {

            const weekdayTiming = document.getElementById(
                "contactWeekdayTiming"
            );

            const sundayTiming = document.getElementById(
                "contactSundayTiming"
            );

            const holidayTiming = document.getElementById(
                "contactHoliday"
            );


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


        updateContactGymStatus();


        // Update status every 60 seconds

        setInterval(updateContactGymStatus, 60000);


        // Update when visitor returns to the page

        document.addEventListener(
            "visibilitychange",
            function () {

                if (!document.hidden) {

                    updateContactGymStatus();

                }

            }
        );

    }


    /* ==================================================
       GET CURRENT INDIAN DATE AND TIME
    ================================================== */

    function getIndianDateTime() {

        const formatter = new Intl.DateTimeFormat("en-IN", {

            timeZone: "Asia/Kolkata",

            year: "numeric",

            month: "numeric",

            day: "numeric",

            weekday: "long",

            hour: "numeric",

            minute: "numeric",

            hourCycle: "h23"

        });


        const parts = formatter.formatToParts(new Date());


        const values = {};


        parts.forEach(function (part) {

            if (part.type !== "literal") {

                values[part.type] = part.value;

            }

        });


        return {

            year: Number(values.year),

            month: Number(values.month),

            day: Number(values.day),

            weekday: values.weekday,

            hour: Number(values.hour),

            minute: Number(values.minute)

        };

    }


    /* ==================================================
       CHECK LAST SUNDAY OF THE MONTH
    ================================================== */

    function isLastSunday(date) {

        if (date.weekday !== "Sunday") {

            return false;

        }


        const lastDayOfMonth = new Date(

            Date.UTC(date.year, date.month, 0)

        ).getUTCDate();


        return date.day + 7 > lastDayOfMonth;

    }


    /* ==================================================
       LIVE GYM OPEN / CLOSED STATUS
    ================================================== */

    function updateContactGymStatus() {

        const status = document.getElementById(
            "contactGymStatus"
        );

        const statusText = document.getElementById(
            "contactGymStatusText"
        );


        if (!status || !statusText) return;


        try {

            const date = getIndianDateTime();


            const currentMinutes =

                date.hour * 60 + date.minute;


            status.classList.remove(

                "is-open",

                "is-closed"

            );


            /* LAST SUNDAY HOLIDAY */

            if (isLastSunday(date)) {

                status.classList.add("is-closed");

                statusText.textContent =

                    "Closed Today — Last Sunday Holiday";

                return;

            }


            /* SELECT REGULAR OR SUNDAY HOURS */

            const isSunday = date.weekday === "Sunday";


            const hours = isSunday

                ? GYM_HOURS.sunday

                : GYM_HOURS.weekdays;


            const openingTime = isSunday

                ? "8 AM"

                : "6 AM";


            const closingTime = isSunday

                ? "1 PM"

                : "10 PM";


            /* GYM OPEN */

            if (

                currentMinutes >= hours.opening &&

                currentMinutes < hours.closing

            ) {

                status.classList.add("is-open");

                statusText.textContent =

                    `Open Now — Closes at ${closingTime}`;

            }


            /* BEFORE OPENING */

            else if (currentMinutes < hours.opening) {

                status.classList.add("is-closed");

                statusText.textContent =

                    `Closed Now — Opens at ${openingTime}`;

            }


            /* AFTER CLOSING */

            else {

                status.classList.add("is-closed");

                statusText.textContent =

                    "Closed Now — Gym Hours Completed";

            }

        } catch (error) {

            status.classList.remove(

                "is-open",

                "is-closed"

            );

            statusText.textContent =

                "Please contact us to confirm gym timings.";

            console.error("Gym timing error:", error);

        }

    }


    /* ==================================================
       MESSAGE CHARACTER COUNTER
    ================================================== */

    function initializeMessageCounter() {

        const messageInput = document.getElementById(
            "message"
        );

        const messageCount = document.getElementById(
            "messageCount"
        );


        if (!messageInput || !messageCount) return;


        function updateCounter() {

            const maxLength = 500;

            const currentLength = messageInput.value.length;


            messageCount.textContent =

                `${currentLength} / ${maxLength}`;


            messageCount.classList.toggle(

                "text-danger",

                currentLength >= maxLength

            );


            messageCount.classList.toggle(

                "text-secondary",

                currentLength < maxLength

            );

        }


        messageInput.addEventListener(

            "input",

            updateCounter

        );


        updateCounter();

    }


    /* ==================================================
       WHATSAPP URL CONFIGURATION
    ================================================== */

    function getContactWhatsAppURL() {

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

                !allowedHosts.includes(whatsappURL.hostname)

            ) {

                return null;

            }


            const phoneNumber =

                whatsappURL.hostname === "wa.me"

                    ? whatsappURL.pathname.replace(/^\/|\/$/g, "")

                    : whatsappURL.searchParams.get("phone");


            if (!phoneNumber || !/^[1-9]\d{7,14}$/.test(phoneNumber)) {

                return null;

            }


            return whatsappURL;

        } catch (error) {

            console.error(

                "Invalid WhatsApp configuration:",

                error

            );

            return null;

        }

    }


    /* ==================================================
       DISPLAY WHATSAPP NUMBER
    ================================================== */

    function initializeWhatsAppNumber() {

        const whatsappNumber = document.getElementById(
            "contactWhatsAppNumber"
        );


        if (!whatsappNumber) return;


        const whatsappURL = getContactWhatsAppURL();


        if (!whatsappURL) {

            whatsappNumber.textContent =

                "Contact our team";

            return;

        }


        const number = whatsappURL.hostname === "wa.me"

            ? whatsappURL.pathname.replace(/\D/g, "")

            : whatsappURL.searchParams.get("phone");


        if (/^91\d{10}$/.test(number)) {

            whatsappNumber.textContent =

                `+91 ${number.slice(2)}`;

        } else {

            whatsappNumber.textContent = `+${number}`;

        }

    }


    /* ==================================================
       CONTACT FORM INITIALIZATION
    ================================================== */

    function initializeContactForm() {

        const form = document.getElementById(
            "contactForm"
        );


        if (!form) return;


        const fullName = document.getElementById(
            "fullName"
        );

        const phone = document.getElementById(
            "phone"
        );

        const email = document.getElementById(
            "email"
        );

        const enquiryType = document.getElementById(
            "enquiryType"
        );

        const message = document.getElementById(
            "message"
        );

        const consent = document.getElementById(
            "contactConsent"
        );


        const fields = [

            fullName,

            phone,

            email,

            enquiryType,

            message,

            consent

        ];


        if (fields.some(field => !field)) {

            console.error(

                "Contact form fields are missing."

            );

            return;

        }


        /* ================= MOBILE NUMBER INPUT ================= */

        phone.addEventListener("input", function () {

            phone.value = phone.value

                .replace(/\D/g, "")

                .slice(0, 10);

        });


        /* ================= CLEAR FIELD ERRORS ================= */

        fields.forEach(function (field) {

            field.addEventListener("input", function () {

                clearContactFieldError(field);

                hideContactStatus();

            });


            field.addEventListener("change", function () {

                clearContactFieldError(field);

                hideContactStatus();

            });

        });


        /* ================= FORM SUBMISSION ================= */

        form.addEventListener("submit", function (event) {

            event.preventDefault();


            hideContactStatus();


            fields.forEach(clearContactFieldError);


            const contactData = {

                name: fullName.value.trim(),

                phone: phone.value.trim(),

                email: email.value.trim(),

                enquiryType: enquiryType.value,

                message: message.value.trim(),

                consent: consent.checked

            };


            let isValid = true;


            /* ================= NAME VALIDATION ================= */

            if (

                contactData.name.length < 2 ||

                contactData.name.length > 80 ||

                !/\p{L}/u.test(contactData.name)

            ) {

                showContactFieldError(

                    fullName,

                    "Please enter a valid full name."

                );

                isValid = false;

            }


            /* ================= PHONE VALIDATION ================= */

            if (!/^[6-9]\d{9}$/.test(contactData.phone)) {

                showContactFieldError(

                    phone,

                    "Enter a valid 10-digit mobile number."

                );

                isValid = false;

            }


            /* ================= EMAIL VALIDATION ================= */

            if (

                contactData.email &&

                (

                    !email.validity.valid ||

                    contactData.email.length > 120

                )

            ) {

                showContactFieldError(

                    email,

                    "Please enter a valid email address."

                );

                isValid = false;

            }


            /* ================= ENQUIRY TYPE VALIDATION ================= */

            if (!ENQUIRY_TYPES.includes(contactData.enquiryType)) {

                showContactFieldError(

                    enquiryType,

                    "Please select an enquiry type."

                );

                isValid = false;

            }


            /* ================= MESSAGE VALIDATION ================= */

            if (

                contactData.message.length < 10 ||

                contactData.message.length > 500

            ) {

                showContactFieldError(

                    message,

                    "Message must contain 10 to 500 characters."

                );

                isValid = false;

            }


            /* ================= CONSENT VALIDATION ================= */

            if (!contactData.consent) {

                showContactFieldError(

                    consent,

                    "Please confirm your consent."

                );

                isValid = false;

            }


            /* ================= INVALID FORM ================= */

            if (!isValid) {

                showContactStatus(

                    "Please check the highlighted fields.",

                    "danger"

                );


                const firstInvalidField = form.querySelector(

                    ".is-invalid"

                );


                if (firstInvalidField) {

                    firstInvalidField.focus();

                }

                return;

            }


            /* ================= CONTINUE TO WHATSAPP ================= */

            sendContactEnquiry(contactData);

        });

    }


    /* ==================================================
       FIELD VALIDATION HELPERS
    ================================================== */

    function showContactFieldError(field, message) {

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


        feedback.id = `${field.id}Error`;

        feedback.textContent = message;

        field.setAttribute(

            "aria-describedby",

            feedback.id

        );

    }


    function clearContactFieldError(field) {

        if (!field) return;


        field.classList.remove(

            "is-invalid",

            "is-valid"

        );


        field.removeAttribute("aria-invalid");

        field.removeAttribute("aria-describedby");

    }


    /* ==================================================
       CONTACT FORM STATUS
    ================================================== */

    function showContactStatus(message, type) {

        const status = document.getElementById(
            "formStatus"
        );


        if (!status) return;


        status.className = `alert alert-${type}`;

        status.textContent = message;

    }


    function hideContactStatus() {

        const status = document.getElementById(
            "formStatus"
        );


        if (!status) return;


        status.className = "alert d-none";

        status.textContent = "";

    }


    /* ==================================================
       SEND CONTACT ENQUIRY TO WHATSAPP
    ================================================== */

    function sendContactEnquiry(data) {

        const whatsappURL = getContactWhatsAppURL();


        if (!whatsappURL) {

            showContactStatus(

                "WhatsApp is currently unavailable. Please call or email our gym.",

                "warning"

            );

            return;

        }


        const whatsappMessage = [

            "Hello U-CAN FITNESS!",

            "",

            "I would like to enquire about your gym.",

            "",

            "*CONTACT ENQUIRY*",

            "",

            `*Name:* ${data.name}`,

            `*Mobile Number:* ${data.phone}`,

            `*Email:* ${data.email || "Not provided"}`,

            `*Enquiry Type:* ${data.enquiryType}`,

            "",

            "*Message:*",

            data.message,

            "",

            "Please share further details.",

            "",

            "Thank you!"

        ].join("\n");


        whatsappURL.searchParams.set(

            "text",

            whatsappMessage

        );


        showContactStatus(

            "Continue in WhatsApp to review and send your enquiry.",

            "info"

        );


        /* OPEN WHATSAPP */

        window.location.assign(

            whatsappURL.toString()

        );

    }

})();