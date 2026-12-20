// ================= ROOT URL =================

const ROOT_URL = new URL(
    "../../",
    document.currentScript.src
);


// ================= CURRENT PAGE =================

function getCurrentPage() {

    return window.location.pathname
        .split("/")
        .pop() || "index.html";

}


// ================= LOAD COMPONENT =================

async function loadComponent(elementId, filePath) {

    const element = document.getElementById(elementId);

    if (!element) return;

    try {

        const response = await fetch(
            new URL(filePath, ROOT_URL),
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {

            throw new Error(
                `Component not found: ${filePath}`
            );

        }

        element.innerHTML = await response.text();

    } catch (error) {

        console.error(
            "Component loading error:",
            error
        );

    }

}


// ================= IMAGE PATHS =================

function initializeAssets() {

    document.querySelectorAll("[data-asset]")
        .forEach(element => {

            element.src = new URL(
                element.dataset.asset,
                ROOT_URL
            ).href;

        });

}


// ================= PAGE LINKS =================

function initializePageLinks() {

    function normalizePath(path) {

        return path.replace(/\/index\.html$/, "/");

    }

    const currentPath = normalizePath(
        window.location.pathname
    );

    const currentHash = window.location.hash;

    document.querySelectorAll("[data-page]")
        .forEach(link => {

            const url = new URL(
                link.dataset.page,
                ROOT_URL
            );

            link.href = url.href;

            const samePage =
                normalizePath(url.pathname) === currentPath;

            const sameSection =
                url.hash === currentHash;

            const isActive = samePage && sameSection;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    url.hash ? "location" : "page"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });


    // Facilities Dropdown Active State

    const facilitiesDropdown = document.querySelector(
        ".gym-navbar .dropdown-toggle"
    );

    if (facilitiesDropdown) {

        facilitiesDropdown.classList.toggle(
            "active",
            getCurrentPage() === "facilities.html"
        );

    }

}


// ================= HASH CHANGE =================

window.addEventListener(
    "hashchange",
    initializePageLinks
);


// ================= SOCIAL MEDIA =================

function initializeSocialLinks() {

    if (typeof BRAND === "undefined") {

        console.warn("BRAND configuration is missing.");

        return;

    }

    document.querySelectorAll("[data-social]")
        .forEach(link => {

            const platform = link.dataset.social;

            const url = BRAND.social?.[platform];

            if (typeof url === "string" && url.trim()) {

                link.href = url.trim();

                link.hidden = false;

                link.classList.remove("d-none");

                link.target = "_blank";

                link.rel = "noopener noreferrer";

            } else {

                link.removeAttribute("href");

                link.hidden = true;

                link.classList.add("d-none");

            }

        });

}


// ================= CONTACT INFORMATION =================

function initializeContactInformation() {

    if (typeof BRAND === "undefined") return;


    // Phone Number

    const phone = String(BRAND.phone || "").trim();

    const phoneDigits = phone.replace(/\D/g, "");

    const validPhone =
        /^\d{10}$/.test(phoneDigits) ||
        /^91\d{10}$/.test(phoneDigits);

    const localPhone = validPhone
        ? phoneDigits.slice(-10)
        : "";

    document.querySelectorAll('[data-contact="phone"]')
        .forEach(element => {

            if (validPhone) {

                element.textContent = `+91 ${localPhone}`;

                if (element.tagName === "A") {

                    element.href = `tel:+91${localPhone}`;

                }

                element.hidden = false;

                element.classList.remove("d-none");

            } else {

                element.removeAttribute("href");

                element.hidden = true;

                element.classList.add("d-none");

            }

        });


    // Email Address

    const email = String(BRAND.email || "").trim();

    const validEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    document.querySelectorAll('[data-contact="email"]')
        .forEach(element => {

            if (validEmail) {

                element.textContent = email;

                if (element.tagName === "A") {

                    element.href = `mailto:${email}`;

                }

                element.hidden = false;

                element.classList.remove("d-none");

            } else {

                element.removeAttribute("href");

                element.hidden = true;

                element.classList.add("d-none");

            }

        });


    // Gym Address

    const address = String(BRAND.address || "").trim();

    document.querySelectorAll('[data-contact="address"]')
        .forEach(element => {

            if (address) {

                element.textContent = address;

                element.hidden = false;

                element.classList.remove("d-none");

            } else {

                element.hidden = true;

                element.classList.add("d-none");

            }

        });

}


// ================= BREADCRUMB =================

function initializeBreadcrumb() {

    const breadcrumbList =
        document.getElementById("breadcrumbList");

    if (!breadcrumbList) return;


    const pageNames = {

        "about.html": "About Us",

        "facilities.html": "Facilities",

        "membership.html": "Membership",

        "trainers.html": "Our Team",

        "programs.html": "Programs",

        "gallery.html": "Gallery",

        "contact.html": "Contact Us",

        "login.html": "Login",

        "register.html": "Register"

    };


    const pageName = pageNames[getCurrentPage()];

    if (!pageName) {

        document.getElementById("breadcrumb")
            ?.classList.add("d-none");

        return;

    }


    breadcrumbList.innerHTML = `

        <li class="breadcrumb-item">

            <a href="${new URL("index.html", ROOT_URL).href}">

                <i class="bi bi-house-door me-1"></i>

                Home

            </a>

        </li>

        <li class="breadcrumb-item active"
            aria-current="page">

            ${pageName}

        </li>

    `;

}


// ================= PAGE HERO BANNER =================

function initializePageBanner() {

    const banner = document.getElementById(
        "pageBanner"
    );

    if (!banner) return;


    // Check Banner Configuration

    if (typeof PAGE_BANNERS === "undefined") {

        banner.classList.add("d-none");

        return;

    }


    const page = PAGE_BANNERS[getCurrentPage()];


    // Hide Banner If Configuration Is Missing

    if (!page) {

        banner.classList.add("d-none");

        return;

    }


    const label = document.getElementById(
        "bannerLabel"
    );

    const title = document.getElementById(
        "bannerTitle"
    );

    const description = document.getElementById(
        "bannerDescription"
    );


    // Banner Label

    if (label) {

        label.textContent = page.label || "";

    }


    // Banner Title

    if (title) {

        title.textContent = page.title || "";

    }


    // Banner Description

    if (description) {

        description.textContent =
            page.description || "";

    }


    // Load Background Image

    if (page.image) {

        const imageURL = new URL(
            page.image,
            ROOT_URL
        ).href;

        const image = new Image();


        // Image Loaded Successfully

        image.onload = function () {

            banner.style.setProperty(
                "--banner-image",
                `url("${imageURL}")`
            );

        };


        // Fallback When Image Is Missing

        image.onerror = function () {

            console.warn(
                "Banner image unavailable:",
                imageURL
            );

            banner.style.setProperty(
                "--banner-image",
                "none"
            );

        };


        image.src = imageURL;

    } else {

        banner.style.setProperty(
            "--banner-image",
            "none"
        );

    }

}


// ================= CURRENT YEAR =================

function initializeCurrentYear() {

    const year = document.getElementById(
        "currentYear"
    );

    if (year) {

        year.textContent = new Date().getFullYear();

    }

}


// ================= WHATSAPP CONTAINER =================

function createWhatsAppContainer() {

    if (document.getElementById("whatsapp")) {

        return;

    }

    const whatsappContainer =
        document.createElement("div");

    whatsappContainer.id = "whatsapp";

    document.body.appendChild(
        whatsappContainer
    );

}


// ================= INITIALIZE COMPONENTS =================

async function initializeComponents() {

    // Create WhatsApp Container Automatically

    createWhatsAppContainer();


    // Load All Reusable Components

    await Promise.all([

        loadComponent(
            "navbar",
            "components/navbar.html"
        ),

        loadComponent(
            "footer",
            "components/footer.html"
        ),

        loadComponent(
            "breadcrumb",
            "components/breadcrumb.html"
        ),

        loadComponent(
            "page-banner",
            "components/page-banner.html"
        ),

        loadComponent(
            "whatsapp",
            "components/whatsapp.html"
        )

    ]);


    // Initialize Component Functionality

    initializeAssets();

    initializePageLinks();

    initializeSocialLinks();

    initializeContactInformation();

    initializeBreadcrumb();

    initializePageBanner();

    initializeCurrentYear();

}


// ================= START APPLICATION =================

document.addEventListener(
    "DOMContentLoaded",
    initializeComponents
);