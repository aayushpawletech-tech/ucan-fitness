/* ==================================================
   U-CAN FITNESS | FITNESS FOR HER
   OUR TEAM & TRAINERS
================================================== */


/* ==================================================
   01. TRAINER DATABASE

   Edit trainer information here.
   Keep unconfirmed information empty.
================================================== */

/* ==================================================
   01. TRAINER DATABASE
================================================== */

const TRAINERS = [

    // ================= PERSONAL TRAINERS =================

    {
        id: 1,
        name: "Prajakta Shakyawar",
        category: "personal",
        designation: "Personal Trainer",
        experience: "10+ Years",
        certification: "IFSI",
        image: "trainer-01.webp",
        description: "",
        active: true
    },

    {
        id: 2,
        name: "Priti Sagvekar",
        category: "personal",
        designation: "Personal Trainer",
        experience: "9 Years",
        certification: "IFSI",
        image: "trainer-02.webp",
        description: "",
        active: true
    },

    {
        id: 3,
        name: "Pratibha Sonawne",
        category: "personal",
        designation: "Personal Trainer",
        experience: "5+ Years",
        certification: "IFSI",
        image: "trainer-03.webp",
        description: "",
        active: true
    },


    // ================= GENERAL TRAINERS =================

    {
        id: 4,
        name: "Archana Mishra",
        category: "general",
        designation: "General Trainer",
        experience: "3+ Years",
        certification: "",
        image: "trainer-04.webp",
        description: "",
        active: true
    },

    {
        id: 5,
        name: "Gargi Rane",
        category: "general",
        designation: "General Trainer",
        experience: "2+ Years",
        certification: "",
        image: "trainer-05.webp",
        description: "",
        active: true
    },

    {
        id: 6,
        name: "Ankita Sonar",
        category: "general",
        designation: "General Trainer",
        experience: "2 Years",
        certification: "IFSI",
        image: "trainer-06.webp",
        description: "",
        active: true
    }

];


/* ==================================================
   02. OWNER CONFIGURATION

   Enable after receiving confirmed information.
================================================== */

/* ==================================================
   02. OWNER CONFIGURATION
================================================== */

const OWNER_PROFILE = {

    active: true,

    name: "Pallavi Mehrol",

    designation: "Owner, U-CAN FITNESS",

    experience: "",

    image: "owner.webp",

    description: `Pallavi Mehrol, the owner of U-CAN FITNESS,
    believes that fitness is not just about physical
    transformation but also about building confidence,
    inner strength and a healthier lifestyle.

    With a vision to empower women through fitness,
    she is committed to creating a welcoming, comfortable
    and motivating environment where every woman can
    pursue her fitness goals at her own pace.

    Her vision for U-CAN FITNESS is to build a community
    where women inspire, support and encourage one another
    to become stronger, healthier and more confident
    versions of themselves.`,

    message: `Every woman deserves to feel strong,
    confident and comfortable in her own journey.

    At U-CAN FITNESS, we believe that fitness is not
    about being better than someone else; it is about
    becoming a better version of yourself.

    No matter your age, fitness level or starting point,
    every small step you take towards your health matters.

    Believe in yourself, embrace your journey and
    never underestimate your strength.

    Because YOU CAN!`

};


/* ==================================================
   03. TRAINER CATEGORIES
================================================== */

const TRAINER_CATEGORIES = {

    personal: {
        label: "Personal Trainer",
        icon: "bi-person-check-fill"
    },

    general: {
        label: "General Trainer",
        icon: "bi-people-fill"
    }

};


/* ==================================================
   04. PAGE STATE
================================================== */

let selectedTrainerCategory = "all";

const TRAINER_IMAGE_DIRECTORY = new URL(
    "../assets/images/trainers/",
    window.location.href
);


/* ==================================================
   05. UTILITY FUNCTIONS
================================================== */

function getActiveTrainers() {

    return TRAINERS.filter(
        trainer => trainer.active === true
    );

}


function getTrainerImage(imageName) {

    return new URL(
        imageName,
        TRAINER_IMAGE_DIRECTORY
    ).href;

}


function escapeTrainerText(value) {

    const element = document.createElement("div");

    element.textContent = String(value ?? "");

    return element.innerHTML
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


/* ==================================================
   06. WHATSAPP ENQUIRY
================================================== */

function getTrainerWhatsAppLink(trainer) {

    const whatsappURL = BRAND.social?.whatsapp;

    if (!whatsappURL) {
        return null;
    }

    const message = [

        "Hello U-CAN FITNESS!",

        "",

        "I would like to enquire about training.",

        "",

        `Trainer: ${trainer.name}`,

        `Training Type: ${trainer.designation}`,

        "",

        "Please share the availability and applicable charges.",

        "",

        "Thank you!"

    ].join("\n");

    try {

        const url = new URL(whatsappURL);

        if (
            url.protocol !== "https:" ||
            !["wa.me", "api.whatsapp.com"].includes(url.hostname)
        ) {
            return null;
        }

        url.searchParams.set("text", message);

        return url.href;

    } catch {

        return null;

    }

}


/* ==================================================
   07. TRAINER INFORMATION ROW
================================================== */

function createTrainerMeta(icon, label, value) {

    if (!value || !value.trim()) {
        return "";
    }

    return `

        <div class="trainer-meta-item">

            <i class="bi ${icon}"></i>

            <div>

                <span>
                    ${escapeTrainerText(label)}
                </span>

                <strong>
                    ${escapeTrainerText(value)}
                </strong>

            </div>

        </div>

    `;

}


/* ==================================================
   08. CREATE TRAINER CARD
================================================== */

function createTrainerCard(trainer) {

    const category =
        TRAINER_CATEGORIES[trainer.category];

    const whatsappLink =
        getTrainerWhatsAppLink(trainer);

    const column = document.createElement("div");

    column.className = "col-12 col-md-6 col-lg-4";


    const experienceHTML = createTrainerMeta(

        "bi-calendar-check",

        "Experience",

        trainer.experience

    );


    const certificationHTML = createTrainerMeta(

        "bi-award",

        "Certification",

        trainer.certification

    );


    column.innerHTML = `

        <article class="trainer-card">


            <!-- Trainer Photograph -->

            <div class="trainer-image-wrapper">

                <img

                    class="trainer-image"

                    alt="${escapeTrainerText(trainer.name)}"

                    loading="lazy"

                    decoding="async">

                <div class="trainer-image-placeholder d-none">

                    <i class="bi bi-person-circle"></i>

                    <span>Photograph unavailable</span>

                </div>


                <!-- Category Badge -->

                <span class="trainer-category-badge
                             ${trainer.category}">

                    <i class="bi ${category.icon}"></i>

                    ${category.label.toUpperCase()}

                </span>

            </div>


            <!-- Trainer Information -->

            <div class="trainer-card-body">

                <h3 class="trainer-name">

                    ${escapeTrainerText(trainer.name)}

                </h3>

                <p class="trainer-designation">

                    ${escapeTrainerText(trainer.designation)}

                </p>


                ${
                    experienceHTML || certificationHTML

                    ? `

                        <div class="trainer-meta">

                            ${experienceHTML}

                            ${certificationHTML}

                        </div>

                    `

                    : ""
                }


                ${
                    trainer.description

                    ? `

                        <p class="trainer-card-description">

                            ${escapeTrainerText(
                                trainer.description
                            )}

                        </p>

                    `

                    : ""
                }


                <!-- Action Buttons -->

                <div class="trainer-card-actions">

                    <button

                        type="button"

                        class="btn btn-outline-brand"

                        data-trainer-profile="${trainer.id}">

                        <i class="bi bi-person-vcard"></i>

                        View Profile

                    </button>


                    <a

                        class="btn btn-brand trainer-enquiry-link"

                        target="_blank"

                        rel="noopener noreferrer">

                        <i class="bi bi-whatsapp"></i>

                        Enquire

                    </a>

                </div>

            </div>

        </article>

    `;


    /* ================= IMAGE HANDLING ================= */

    const image = column.querySelector(".trainer-image");

    const placeholder = column.querySelector(
        ".trainer-image-placeholder"
    );

    image.addEventListener("error", () => {

        image.classList.add("d-none");

        placeholder.classList.remove("d-none");

    }, { once: true });


    image.src = getTrainerImage(trainer.image);


    /* ================= ENQUIRY LINK ================= */

    const enquiryLink = column.querySelector(
        ".trainer-enquiry-link"
    );

    if (whatsappLink) {

        enquiryLink.href = whatsappLink;

    } else {

        enquiryLink.href = "contact.html";

        enquiryLink.removeAttribute("target");

        enquiryLink.textContent = "Contact Us";

    }


    return column;

}


/* ==================================================
   09. RENDER TRAINER PROFILES
================================================== */

function renderTrainers() {

    const trainerGrid =
        document.getElementById("trainerGrid");

    const trainerCount =
        document.getElementById("trainerCount");

    const noResults =
        document.getElementById("noTrainerResults");


    if (!trainerGrid) {
        return;
    }


    const activeTrainers = getActiveTrainers();


    const filteredTrainers =

        selectedTrainerCategory === "all"

        ? activeTrainers

        : activeTrainers.filter(

            trainer =>
                trainer.category === selectedTrainerCategory

        );


    trainerGrid.replaceChildren();


    if (trainerCount) {

        trainerCount.textContent =

            `Showing ${filteredTrainers.length} of ` +
            `${activeTrainers.length} trainers`;

    }


    if (noResults) {

        const isEmpty = filteredTrainers.length === 0;

        noResults.hidden = !isEmpty;

        noResults.classList.toggle("d-none", !isEmpty);

    }


    const fragment = document.createDocumentFragment();


    filteredTrainers.forEach(trainer => {

        fragment.appendChild(
            createTrainerCard(trainer)
        );

    });


    trainerGrid.appendChild(fragment);

}


/* ==================================================
   10. TRAINER FILTERS
================================================== */

function setTrainerCategory(category) {

    const allowedCategories = [

        "all",

        "personal",

        "general"

    ];


    if (!allowedCategories.includes(category)) {
        return;
    }


    selectedTrainerCategory = category;


    document.querySelectorAll(".trainer-filter")
        .forEach(button => {

            const isActive =
                button.dataset.category === category;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


    renderTrainers();

}


function initializeTrainerFilters() {

    document.querySelectorAll(".trainer-filter")
        .forEach(button => {

            button.addEventListener("click", () => {

                setTrainerCategory(
                    button.dataset.category
                );

            });

        });


    const resetButton = document.getElementById(
        "resetTrainerFilters"
    );


    if (resetButton) {

        resetButton.addEventListener("click", () => {

            setTrainerCategory("all");

        });

    }

}


/* ==================================================
   11. TRAINING TYPE BUTTONS
================================================== */

function initializeTrainingTypeButtons() {

    document.querySelectorAll("[data-training-filter]")
        .forEach(button => {

            button.addEventListener("click", () => {

                setTrainerCategory(
                    button.dataset.trainingFilter
                );


                const trainerSection =
                    document.getElementById("our-trainers");


                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;


                trainerSection?.scrollIntoView({

                    behavior: reducedMotion
                        ? "instant"
                        : "smooth",

                    block: "start"

                });

            });

        });

}


/* ==================================================
   12. TRAINER PROFILE MODAL
================================================== */

function openTrainerProfile(trainerId) {

    const trainer = getActiveTrainers().find(

        item => item.id === Number(trainerId)

    );


    if (!trainer) {
        return;
    }


    const modalElement = document.getElementById(
        "trainerProfileModal"
    );


    if (!modalElement) {
        return;
    }


    const category =
        TRAINER_CATEGORIES[trainer.category];


    const modalImage = document.getElementById(
        "modalTrainerImage"
    );


    modalImage.classList.remove("d-none");

    modalImage.alt = trainer.name;

    modalImage.onerror = () => {

        modalImage.classList.add("d-none");

    };

    modalImage.src = getTrainerImage(trainer.image);


    /* ================= BASIC INFORMATION ================= */

    document.getElementById(
        "trainerModalTitle"
    ).textContent = "Trainer Profile";


    document.getElementById(
        "modalTrainerName"
    ).textContent = trainer.name;


    document.getElementById(
        "modalTrainerCategory"
    ).textContent = category.label;


    document.getElementById(
        "modalTrainerDesignation"
    ).textContent = trainer.designation;


    /* ================= EXPERIENCE ================= */

    const experienceElement = document.getElementById(
        "modalTrainerExperience"
    );

    experienceElement.textContent =
        trainer.experience || "";

    experienceElement.closest(".trainer-modal-info")
        .classList.toggle(
            "d-none",
            !trainer.experience
        );


    /* ================= CERTIFICATION ================= */

    const certificationWrapper = document.getElementById(
        "modalCertificationWrapper"
    );

    certificationWrapper.classList.toggle(

        "d-none",

        !trainer.certification

    );


    document.getElementById(
        "modalTrainerCertification"
    ).textContent = trainer.certification || "";


    /* ================= DESCRIPTION ================= */

    const descriptionWrapper = document.getElementById(
        "modalTrainerAboutWrapper"
    );

    descriptionWrapper.classList.toggle(

        "d-none",

        !trainer.description

    );


    document.getElementById(
        "modalTrainerDescription"
    ).textContent = trainer.description || "";


    /* ================= WHATSAPP BUTTON ================= */

    const enquiryButton = document.getElementById(
        "modalTrainerEnquiry"
    );


    const whatsappLink =
        getTrainerWhatsAppLink(trainer);


    if (whatsappLink) {

        enquiryButton.href = whatsappLink;

        enquiryButton.target = "_blank";

        enquiryButton.innerHTML = `

            <i class="bi bi-whatsapp"></i>

            Enquire About Training

        `;

    } else {

        enquiryButton.href = "contact.html";

        enquiryButton.removeAttribute("target");

        enquiryButton.textContent = "Contact Us";

    }


    /* ================= OPEN MODAL ================= */

    const modal = bootstrap.Modal.getOrCreateInstance(
        modalElement
    );

    modal.show();

}


/* ==================================================
   13. PROFILE BUTTON EVENTS
================================================== */

function initializeTrainerProfileButtons() {

    const trainerGrid =
        document.getElementById("trainerGrid");


    if (!trainerGrid) {
        return;
    }


    trainerGrid.addEventListener("click", event => {

        const button = event.target.closest(
            "[data-trainer-profile]"
        );


        if (!button) {
            return;
        }


        openTrainerProfile(
            button.dataset.trainerProfile
        );

    });

}


/* ==================================================
   14. DYNAMIC TEAM STATISTICS
================================================== */

function initializeTrainerStatistics() {

    const activeTrainers = getActiveTrainers();


    const personalTrainers = activeTrainers.filter(

        trainer => trainer.category === "personal"

    ).length;


    const generalTrainers = activeTrainers.filter(

        trainer => trainer.category === "general"

    ).length;


    const personalCount = document.getElementById(
        "personalTrainerCount"
    );


    const generalCount = document.getElementById(
        "generalTrainerCount"
    );


    if (personalCount) {

        personalCount.textContent =
            String(personalTrainers).padStart(2, "0");

    }


    if (generalCount) {

        generalCount.textContent =
            String(generalTrainers).padStart(2, "0");

    }

}


/* ==================================================
   15. OWNER PROFILE
================================================== */

function initializeOwnerProfile() {

    const ownerSection =
        document.getElementById("ownerSection");


    if (!ownerSection) {
        return;
    }


    if (

        !OWNER_PROFILE.active ||

        !OWNER_PROFILE.name.trim() ||

        !OWNER_PROFILE.image

    ) {

        ownerSection.hidden = true;

        ownerSection.classList.add("d-none");

        return;

    }


    const ownerImage =
        document.getElementById("ownerImage");


    document.getElementById(
        "ownerName"
    ).textContent = OWNER_PROFILE.name;


    document.getElementById(
        "ownerDesignation"
    ).textContent = OWNER_PROFILE.designation;


    document.getElementById(
        "ownerExperience"
    ).textContent = OWNER_PROFILE.experience;


    document.getElementById(
        "ownerDescription"
    ).textContent = OWNER_PROFILE.description;


    const ownerMessageWrapper = document.getElementById(
        "ownerMessageWrapper"
    );


    ownerMessageWrapper.classList.toggle(

        "d-none",

        !OWNER_PROFILE.message

    );


    document.getElementById(
        "ownerMessage"
    ).textContent = OWNER_PROFILE.message;


    ownerImage.alt = OWNER_PROFILE.name;


    ownerImage.loading = "eager";


    ownerImage.onload = () => {

        ownerSection.hidden = false;

        ownerSection.classList.remove("d-none");

    };


    ownerImage.onerror = () => {

        ownerSection.hidden = true;

        ownerSection.classList.add("d-none");

    };


    ownerImage.src = getTrainerImage(
        OWNER_PROFILE.image
    );

}


/* ==================================================
   16. INITIALIZE TRAINERS PAGE
================================================== */

function initializeTrainersPage() {

    initializeTrainerStatistics();

    initializeTrainerFilters();

    initializeTrainingTypeButtons();

    initializeTrainerProfileButtons();

    initializeOwnerProfile();

    renderTrainers();

}


/* ==================================================
   17. PAGE LOAD
================================================== */

document.addEventListener(

    "DOMContentLoaded",

    initializeTrainersPage

);