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

window.addEventListener(
    "hashchange",
    initializePageLinks
);

// ================= SOCIAL MEDIA =================

// ================= SOCIAL MEDIA =================

function initializeSocialLinks() {

    document.querySelectorAll("[data-social]")
        .forEach(link => {

            const platform = link.dataset.social;

            const url = BRAND.social[platform];

            if (url && url.trim()) {

                link.href = url;

                link.hidden = false;

                link.classList.remove("d-none");

                link.target = "_blank";

                link.rel = "noopener noreferrer";

            } else {

                link.hidden = true;

                link.classList.add("d-none");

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

        "trainers.html": "Expert Trainers",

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


    if (label) {

        label.textContent = page.label || "";

    }

    if (title) {

        title.textContent = page.title || "";

    }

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


// ================= INITIALIZE COMPONENTS =================

async function initializeComponents() {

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
        )

    ]);


    initializeAssets();

    initializePageLinks();

    initializeSocialLinks();

    initializeBreadcrumb();

    initializePageBanner();

    initializeCurrentYear();

}


// ================= START APPLICATION =================

document.addEventListener(
    "DOMContentLoaded",
    initializeComponents
);