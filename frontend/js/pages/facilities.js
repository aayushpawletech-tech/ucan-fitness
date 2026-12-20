// ================= EQUIPMENT DATABASE =================

const EQUIPMENT = [

    // ================= CARDIO EQUIPMENT =================

    {
        id: 1,
        name: "Treadmill",
        category: "cardio",
        quantity: 5,
        image: "treadmill.png",
        description: "Used for walking, jogging and running exercises."
    },

    {
        id: 2,
        name: "Elliptical",
        category: "cardio",
        quantity: 3,
        image: "elliptical.png",
        description: "Supports low-impact cardiovascular exercise."
    },

    {
        id: 3,
        name: "Exercise Cycle",
        category: "cardio",
        quantity: 2,
        image: "exercise-cycle.png",
        description: "Stationary cycling equipment for cardiovascular training."
    },

    {
        id: 4,
        name: "Air Bike",
        category: "cardio",
        quantity: 1,
        image: "air-bike.png",
        description: "Combines upper and lower body cycling movements."
    },

    {
        id: 5,
        name: "Air Rower",
        category: "cardio",
        quantity: 1,
        image: "air-rower.png",
        description: "Rowing equipment for cardiovascular and full-body exercise."
    },

    {
        id: 6,
        name: "Ski Machine",
        category: "cardio",
        quantity: 1,
        image: "ski-machine.png",
        description: "Simulates skiing movements for cardiovascular training."
    },

    {
        id: 7,
        name: "Vibration Machine",
        category: "functional",
        quantity: 1,
        image: "vibration-machine.png",
        description: "A vibrating platform used during selected exercises."
    },

    // ================= STRENGTH EQUIPMENT =================

    {
        id: 8,
        name: "Smith Machine with Power Cage",
        category: "strength",
        image: "smith-machine.png",
        description: "Supports guided barbell movements and strength exercises."
    },

    {
        id: 9,
        name: "Cable Crossover",
        category: "strength",
        image: "cable-crossover.png",
        description: "Cable-based equipment for various resistance exercises."
    },

    {
        id: 10,
        name: "45 Degree Leg Press",
        category: "strength",
        image: "leg-press.png",
        description: "Designed for lower-body resistance training."
    },

    {
        id: 11,
        name: "Adductor and Abductor Machine",
        category: "strength",
        image: "adductor-abductor.png",
        description: "Used for inner and outer thigh exercises."
    },

    {
        id: 12,
        name: "Leg Extension",
        category: "strength",
        image: "leg-extension.png",
        description: "Targets the quadriceps muscles."
    },

    {
        id: 13,
        name: "Leg Curl",
        category: "strength",
        image: "leg-curl.png",
        description: "Used for hamstring resistance exercises."
    },

    {
        id: 14,
        name: "Seated Calf Machine",
        category: "strength",
        image: "seated-calf.png",
        description: "Designed for calf muscle training."
    },

    {
        id: 15,
        name: "Lat Pulldown and Seated Row",
        category: "strength",
        image: "lat-pulldown-row.png",
        description: "Supports back and upper-body pulling exercises."
    },

    {
        id: 16,
        name: "Chest Press",
        category: "strength",
        image: "chest-press.png",
        description: "Used for chest and upper-body resistance training."
    },

    {
        id: 17,
        name: "Pec Deck Fly",
        category: "strength",
        image: "pec-deck.png",
        description: "Supports chest muscle isolation exercises."
    },

    {
        id: 18,
        name: "Bumper Plates",
        category: "strength",
        image: "bumper-plates.png",
        description: "Weight plates used for compatible barbell exercises."
    },

    {
        id: 19,
        name: "Dumbbells",
        category: "strength",
        image: "dumbbells.png",
        description: "Free weights used for various resistance exercises."
    },

    {
        id: 20,
        name: "Barbells",
        category: "strength",
        image: "barbells.png",
        description: "Used for weightlifting and strength training."
    },

    {
        id: 21,
        name: "3D Hip Thrust Machine",
        category: "strength",
        image: "hip-thrust.png",
        description: "Designed for hip thrust and glute-focused exercises."
    },

    {
        id: 22,
        name: "Belt Squat Machine",
        category: "strength",
        image: "belt-squat.png",
        description: "Supports lower-body squat exercises using a belt."
    },

    {
        id: 23,
        name: "Overhead Press",
        category: "strength",
        image: "overhead-press.png",
        description: "Used for shoulder pressing exercises."
    },

    {
        id: 24,
        name: "Plate Loaded Hyperextension",
        category: "strength",
        image: "hyperextension.png",
        description: "Supports controlled posterior-chain exercises."
    },

    {
        id: 25,
        name: "Sissy Squat",
        category: "strength",
        image: "sissy-squat.png",
        description: "Equipment used for quadriceps-focused exercises."
    },

    {
        id: 26,
        name: "Assisted Dip and Chin Machine",
        category: "strength",
        image: "assisted-dip-chin.png",
        description: "Provides assistance during dip and chin-up exercises."
    },

    {
        id: 27,
        name: "Power Squat",
        category: "strength",
        image: "power-squat.png",
        description: "Supports lower-body strength exercises."
    },

    {
        id: 28,
        name: "Glute Machine",
        category: "strength",
        image: "glute-machine.png",
        description: "Designed for glute-focused resistance exercises."
    },

    {
        id: 29,
        name: "Extreme Row Machine",
        category: "strength",
        image: "extreme-row.png",
        description: "Used for rowing and back muscle exercises."
    },

    {
        id: 30,
        name: "Deadlift Platform",
        category: "strength",
        image: "deadlift-platform.png",
        description: "A dedicated platform for deadlift exercises."
    },

    {
        id: 31,
        name: "Super Bench",
        category: "strength",
        image: "super-bench.png",
        description: "Supports various bench-based strength exercises."
    },

    {
        id: 32,
        name: "Utility Bench",
        category: "strength",
        image: "utility-bench.png",
        description: "A bench used for different resistance exercises."
    },

    {
        id: 33,
        name: "Fixed Straight Bar",
        category: "strength",
        image: "fixed-straight-bar.png",
        description: "Used for compatible strength training exercises."
    },

    // ================= FUNCTIONAL EQUIPMENT =================

    {
        id: 34,
        name: "Kettlebells",
        category: "functional",
        image: "kettlebells.png",
        description: "Used for resistance and functional movement exercises."
    },

    {
        id: 35,
        name: "Medicine Balls",
        category: "functional",
        image: "medicine-balls.png",
        description: "Weighted balls used for functional training."
    },

    {
        id: 36,
        name: "Resistance Bands",
        category: "functional",
        image: "resistance-bands.png",
        description: "Elastic bands used for resistance and mobility exercises."
    },

    {
        id: 37,
        name: "Skipping Ropes",
        category: "functional",
        image: "skipping-rope.png",
        description: "Used for skipping and coordination exercises."
    },

    {
        id: 38,
        name: "Aerobics Step-Up Boards",
        category: "functional",
        image: "step-up-board.png",
        description: "Platforms used for step-based aerobic exercises."
    },

    {
        id: 39,
        name: "Jumping Boxes",
        category: "functional",
        image: "jumping-box.png",
        description: "Used for step-up and jumping exercises."
    },

    {
        id: 40,
        name: "Punching Bag",
        category: "functional",
        image: "punching-bag.png",
        description: "Used for punching and conditioning exercises."
    },

    {
        id: 41,
        name: "Super Strength Bag",
        category: "functional",
        image: "strength-bag.png",
        description: "A weighted training bag used for functional exercises."
    },

    {
        id: 42,
        name: "Yoga Mats",
        category: "functional",
        image: "yoga-mat.png",
        description: "Provides a surface for floor-based exercises and stretching."
    },

    {
        id: 43,
        name: "Abs Board",
        category: "functional",
        image: "abs-board.png",
        description: "Supports abdominal exercises."
    },

    {
        id: 44,
        name: "Tyre Flip",
        category: "functional",
        image: "tyre-flip.png",
        description: "Used for functional strength and conditioning exercises."
    },

    {
        id: 45,
        name: "Stretch Trainer",
        category: "functional",
        image: "stretch-trainer.png",
        description: "Supports controlled stretching exercises."
    }

];


// ================= CATEGORY CONFIGURATION =================

const EQUIPMENT_CATEGORIES = {

    cardio: {
        label: "Cardio",
        icon: "bi-heart-pulse"
    },

    strength: {
        label: "Strength",
        icon: "bi-lightning-charge"
    },

    functional: {
        label: "Functional Training",
        icon: "bi-activity"
    }

};


// ================= IMAGE DIRECTORY =================

const EQUIPMENT_IMAGE_DIRECTORY = new URL(
    "../assets/images/equipment/",
    window.location.href
);


// ================= APPLICATION STATE =================

let selectedCategory = "all";


// ================= CREATE EQUIPMENT CARD =================

function createEquipmentCard(equipment) {

    const category =
        EQUIPMENT_CATEGORIES[equipment.category];

    const column = document.createElement("div");

    column.className = "col-xl-3 col-lg-4 col-md-6";


    // ================= QUANTITY BADGE =================

    const quantityBadge =

        Number.isInteger(equipment.quantity) &&
        equipment.quantity > 0

            ? `<span class="equipment-quantity">
                   Qty: ${equipment.quantity}
               </span>`

            : "";


    // ================= CARD HTML =================

    column.innerHTML = `

        <article class="equipment-card">

            <div class="equipment-image-wrapper">

                <div class="equipment-placeholder">

                    <i class="bi ${category.icon}"></i>

                    <span>Equipment photo unavailable</span>

                </div>

                ${quantityBadge}

            </div>

            <div class="equipment-content">

                <span class="equipment-category">

                    ${category.label}

                </span>

                <h3>${equipment.name}</h3>

                <p>${equipment.description}</p>

            </div>

        </article>

    `;


    // ================= LOAD EQUIPMENT IMAGE =================

    const wrapper = column.querySelector(
        ".equipment-image-wrapper"
    );

    const placeholder = wrapper.querySelector(
        ".equipment-placeholder"
    );


    if (equipment.image) {

        const image = document.createElement("img");

        image.className = "equipment-image";

        image.alt = equipment.name;

        image.loading = "eager";

        image.decoding = "async";

        image.hidden = true;


        // Image Successfully Loaded

        image.addEventListener("load", function () {

            placeholder.classList.add("d-none");

            image.hidden = false;

        });


        // Image Loading Failed

        image.addEventListener("error", function () {

            console.error(
                "Equipment image failed:",
                image.src
            );

            image.remove();

            placeholder.classList.remove("d-none");

        });


        // Add Image to Card

        wrapper.prepend(image);


        // Set Image URL

        image.src = new URL(
            equipment.image,
            EQUIPMENT_IMAGE_DIRECTORY
        ).href;

    }


    return column;

}


// ================= SEARCH NORMALIZATION =================

function normalizeSearch(value) {

    return value

        .toLowerCase()

        .trim()

        .replace(/[-_]/g, " ")

        .replace(/\s+/g, " ");

}


// ================= RENDER EQUIPMENT =================

function renderEquipment() {

    const grid = document.getElementById(
        "equipmentGrid"
    );

    const searchInput = document.getElementById(
        "equipmentSearch"
    );

    const equipmentCount = document.getElementById(
        "equipmentCount"
    );

    const noResults = document.getElementById(
        "noEquipmentResults"
    );

    const clearSearch = document.getElementById(
        "clearSearch"
    );


    // Check Required Elements

    if (
        !grid ||
        !searchInput ||
        !equipmentCount ||
        !noResults
    ) {

        return;

    }


    // Get Search Value

    const searchValue = normalizeSearch(
        searchInput.value
    );


    // Filter Equipment

    const filteredEquipment = EQUIPMENT.filter(

        equipment => {

            const matchesCategory =

                selectedCategory === "all" ||

                equipment.category === selectedCategory;


            const searchableText = normalizeSearch(

                `${equipment.name}
                 ${equipment.description}
                 ${EQUIPMENT_CATEGORIES[equipment.category].label}`

            );


            const matchesSearch = searchValue

                .split(" ")

                .every(
                    word => searchableText.includes(word)
                );


            return matchesCategory && matchesSearch;

        }

    );


    // Clear Existing Cards

    grid.replaceChildren();


    // Display Equipment Count

    equipmentCount.textContent =

        `Showing ${filteredEquipment.length} of ` +
        `${EQUIPMENT.length} equipment types`;


    // Clear Search Button State

    if (clearSearch) {

        clearSearch.disabled =
            searchInput.value.length === 0;

    }


    // Handle Empty Results

    if (filteredEquipment.length === 0) {

        noResults.classList.remove("d-none");

        return;

    }


    noResults.classList.add("d-none");


    // Render Equipment Cards

    const fragment = document.createDocumentFragment();


    filteredEquipment.forEach(equipment => {

        fragment.appendChild(
            createEquipmentCard(equipment)
        );

    });


    grid.appendChild(fragment);

}


// ================= UPDATE CATEGORY BUTTONS =================

function updateCategoryButtons() {

    document.querySelectorAll(".equipment-filter")

        .forEach(button => {

            const isActive =

                button.dataset.category === selectedCategory;


            button.classList.toggle(
                "active",
                isActive
            );


            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

}


// ================= INITIALIZE CATEGORY FILTERS =================

function initializeEquipmentFilters() {

    const filterContainer = document.getElementById(
        "equipmentFilters"
    );


    if (!filterContainer) return;


    filterContainer.addEventListener(

        "click",

        function (event) {

            const button = event.target.closest(
                "[data-category]"
            );


            if (!button) return;


            const category = button.dataset.category;


            if (

                category !== "all" &&

                !Object.hasOwn(
                    EQUIPMENT_CATEGORIES,
                    category
                )

            ) {

                return;

            }


            selectedCategory = category;


            updateCategoryButtons();

            renderEquipment();

        }

    );

}


// ================= EQUIPMENT SEARCH =================

function initializeEquipmentSearch() {

    const searchInput = document.getElementById(
        "equipmentSearch"
    );

    const clearButton = document.getElementById(
        "clearSearch"
    );


    if (!searchInput) return;


    // Live Search

    searchInput.addEventListener(

        "input",

        renderEquipment

    );


    // Clear Search Button

    clearButton?.addEventListener(

        "click",

        function () {

            searchInput.value = "";

            renderEquipment();

            searchInput.focus();

        }

    );


    // Escape Key Support

    searchInput.addEventListener(

        "keydown",

        function (event) {

            if (event.key === "Escape") {

                searchInput.value = "";

                renderEquipment();

            }

        }

    );

}


// ================= RESET FILTERS =================

function initializeResetFilters() {

    const resetButton = document.getElementById(
        "resetEquipmentFilters"
    );

    const searchInput = document.getElementById(
        "equipmentSearch"
    );


    resetButton?.addEventListener(

        "click",

        function () {

            selectedCategory = "all";


            if (searchInput) {

                searchInput.value = "";

            }


            updateCategoryButtons();

            renderEquipment();

            searchInput?.focus();

        }

    );

}


// ================= INITIALIZE FACILITIES PAGE =================

function initializeFacilitiesPage() {

    initializeEquipmentFilters();

    initializeEquipmentSearch();

    initializeResetFilters();

    updateCategoryButtons();

    renderEquipment();

}


// ================= START APPLICATION =================

document.addEventListener(

    "DOMContentLoaded",

    initializeFacilitiesPage

);