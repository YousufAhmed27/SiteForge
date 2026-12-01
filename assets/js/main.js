; (function () {
    const navbar = document.createElement("nav");
    navbar.classList.add("navbar");
    navbar.id = "Navbar";
    const loc = document.body.dataset.nav;
    const isCat = document.body.dataset.error ? "/SiteForge" : (document.body.dataset.page ? ".." : ".");
    navbar.innerHTML = `
        <div class="nav-container">
            <a href="${isCat}/" class="logo">
                <img src="${isCat}/assets/icons/icon-192.webp" width="50">
                <span>SiteForge</span>
            </a>
            
            <ul class="nav-menu" id="SITEFORGE">
                <li><a href="${isCat}/" class="${loc === "" ? "active" : ""}">Home</a></li>
                <li><a href="${isCat}/about.html" class="${loc === "about" ? "active" : ""}">About us</a></li>
                <li><a href="${isCat}/getting-started.html" class="${loc === "getting-started" ? "active" : ""}">Getting Started</a></li>
                <li><a href="${isCat}/contact.html" class="${loc === "contact" ? "active" : ""}">Contact us</a></li>
                <li><a href="${isCat}/submit.html" class="${loc === "submit" ? "active" : ""}">Submit Work</a></li>
                <li><a href="${isCat}/changelog.html" class="${loc === "changelog" ? "active" : ""}">Change Log</a></li>
            </ul>
        </div>
    `;

    const footer = document.createElement("footer");
    footer.id = "Footer";
    footer.innerHTML = `
        <div class="footer-container">
            <div class="footer-grid">    
                <!-- Brand Column -->
                <div class="footer-brand-col">
                    <a href="${isCat}/" data-sf-path="${isCat}/index.html" class="footer-brand">
                    
                        <img src="${isCat}/assets/icons/icon-192.webp" width="50">
                        <span>SiteForge</span>
                    </a>

                    <p class="footer-tagline">
                        Self-contained, 100% vanilla HTML, CSS, and JavaScript website templates and UI components built for speed and complete ownership.
                    </p>

                    <span class="footer-badge">MIT Licensed &bull; Zero Dependencies</span>
                </div>

                <!-- Column 1: Core Components -->
                <div class="footer-col">
                    <h3>Components</h3>
                    <ul>
                        <li><a href="${isCat}/categories/templates.html" data-sf-path="${isCat}/categories/templates.html">Website Templates</a></li>
                        <li><a href="${isCat}/categories/navigations.html" data-sf-path="${isCat}/categories/navigations.html">Navigations</a></li>
                        <li><a href="${isCat}/categories/footers.html" data-sf-path="${isCat}/categories/footers.html">Footers</a></li>
                        <li><a href="${isCat}/categories/sections.html" data-sf-path="${isCat}/categories/sections.html">Page Sections</a></li>
                        <li><a href="${isCat}/categories/cards.html" data-sf-path="${isCat}/categories/cards.html">Cards &amp; UI Blocks</a></li>
                    </ul>
                </div>

                <!-- Column 2: Interactive UI -->
                <div class="footer-col">
                    <h3>Interactive UI</h3>
                    <ul>
                        <li><a href="${isCat}/categories/forms.html" data-sf-path="${isCat}/categories/forms.html">Forms &amp; Inputs</a></li>
                        <li><a href="${isCat}/categories/notifications.html" data-sf-path="${isCat}/categories/notifications.html">Notifications</a></li>
                        <li><a href="${isCat}/categories/paginations.html" data-sf-path="${isCat}/categories/paginations.html">Pagination</a></li>
                        <li><a href="${isCat}/categories/loadings.html" data-sf-path="${isCat}/categories/loadings.html">Loading</a></li>
                    </ul>
                </div>

                <!-- Column 3: Resources & Community -->
                <div class="footer-col">
                    <h3>Resources</h3>
                    <ul>
                        <li><a href="${isCat}/getting-started.html" data-sf-path="${isCat}/getting-started.html">Getting Started</a></li>
                        <li><a href="${isCat}/about.html" data-sf-path="${isCat}/about.html">About SiteForge</a></li>
                        <li><a href="${isCat}/changelog.html" data-sf-path="${isCat}/changelog.html">Changelog</a></li>
                        <li><a href="${isCat}/submit.html" data-sf-path="${isCat}/submit.html">Submit Work</a></li>
                        <li><a href="${isCat}/contact.html" data-sf-path="${isCat}/contact.html">Contact &amp; Support</a></li>
                    </ul>
                </div>

                <!-- Column 4: Legal -->
                <div class="footer-col">
                    <h3>Legal</h3>
                    <ul>
                        <li><a href="${isCat}/license.html" data-sf-path="${isCat}/license.html">MIT License</a></li>
                        <li><a href="${isCat}/privacy.html" data-sf-path="${isCat}/privacy.html">Privacy Policy</a></li>
                        <li><a href="${isCat}/terms.html" data-sf-path="${isCat}/terms.html">Terms of Service</a></li>
                    </ul>
                </div>
            </div>

            <!-- Bottom Bar -->
            <div class="footer-bottom">
                <p>&copy; <span id="sfFooterYear">2026</span> SiteForge. Built for developers and creators.</p>
                <div class="footer-bottom-meta">
                    <a href="${isCat}/getting-started.html" data-sf-path="${isCat}/getting-started.html">Docs</a>
            
                    <span>&bull;</span>
            
                    <a href="${isCat}/submit.html" data-sf-path="${isCat}/submit.html">Contribute</a>
            
                    <span>&bull;</span>
            
                    <a href="${isCat}/contact.html" data-sf-path="${isCat}/contact.html">Report an Issue</a>
                </div>
            </div>
        </div>
    `;


    // Set Main Site For Component Preview
    const TYPE = document.body.dataset.page;
    if (TYPE) {
        function getClass(Type) {
            switch (Type) {
                case "templates":
                    return "";
                case "cards":
                    return "navigation sp-2";
                case "loadings":
                    return "navigation";
                default:
                    return "navigation sp-1";
            }
        }
        const main = document.createElement("main");
        main.classList.add("catalog-main");
        main.innerHTML = `
            <div class="container">
                <!-- Search, Filter & Reset -->
                <div class="controls-panel">

                    <div class="search-wrapper">
                        <i class="fas fa-search search-icon"></i>
                        <input type="search" id="templateSearch" class="search-input"
                            placeholder="Search templates by name or tag..." aria-label="Search templates">
                        <button type="button" class="search-clear" id="clearSearchBtn" aria-label="Clear search">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>

                    <div class="filter-row">
                        <div class="filter-group" id="filterGroup"></div>

                        <button type="button" class="reset-btn" id="resetBtn">
                            <i class="fas fa-rotate-left"></i>
                            <span>Reset</span>
                        </button>
                    </div>
                </div>

                <div class="template-grid ${getClass(TYPE)}" id="templateGrid">
                    <!-- Templates will be loaded dynamically -->
                </div>

                <!-- Pagination -->
                <nav class="pagination" id="pagination" aria-label="Pagination"></nav>
            </div>
        `;
        document.body.append(main);
    }

    // Notification System
    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.id = "toast";
    toast.innerHTML = `
        <i class="fas" id="toastMark"></i>
        <span id="toastMessage"></span>
    `;

    document.body.prepend(navbar);
    document.body.append(footer, toast);
    function showToast(message = "Copied to clipboard!", isError = false) {
        const toastMessage = document.getElementById('toastMessage');
        const toastMark = document.getElementById("toastMark");

        toastMessage.textContent = message;
        toast.style.backgroundColor = isError ? '#ef4444' : '#10b981';
        toastMark.className = "fas " + (isError ? "fa-times-circle" : "fa-check-circle");

        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Section categories
    const categoryGrid = document.getElementById("categoryGrid");
    const Categories = [
        {
            "logo": "fa-layer-group",
            "name": "Website Template",
            "url": "./categories/templates.html",
            "description": "Full-page layout and landing pages ready to customize."
        },
        {
            "logo": "fa-bars",
            "name": "Navigations",
            "url": "./categories/navigations.html",
            "description": "Headers, navbars, sidebars, and mobile menus."
        },
        {
            "logo": "fa-shoe-prints",
            "name": "Footers",
            "url": "./categories/footers.html",
            "description": "Multi-column, minimal, and newsletter footer layouts."
        },
        {
            "logo": "fa-bell",
            "name": "Notifications",
            "url": "./categories/notifications.html",
            "description": "Toasts, banners, alerts, and status callouts."
        },
        {
            "logo": "fa-th-large",
            "name": "Page Sections",
            "url": "./categories/sections.html",
            "description": "Hero blocks, feature grid, pricing, and FAQs."
        },
        {
            "logo": "fa-id-card",
            "name": "Cards &amp; UI Blocks",
            "url": "./categories/cards.html",
            "description": "Product cards, profile blocks, and content container."
        },
        {
            "logo": "fa-square-check",
            "name": "Forms &amp; Inputs",
            "url": "./categories/forms.html",
            "description": "Text fields, selects, checkboxes, and validation states."
        },
        {
            "logo": "fa-angles-right",
            "name": "Pagination",
            "url": "./categories/paginations.html",
            "description": "Page numbers, next and previous arrows, and step controls."
        },
        {
            "logo": "fa-spinner",
            "name": "Loading",
            "url": "./categories/loadings.html",
            "description": "Spinners, skeleton placeholders, progress bars, and loading indicators."
        }
    ];

    if (categoryGrid) {
        Categories.forEach(cat => {
            let a = document.createElement("a");
            a.href = cat.url;
            a.classList.add("category-card");
            a.innerHTML = `
            <i class="fas ${cat.logo}"></i>
            <h3>${cat.name}</h3>
            <p>${cat.description}</p>
        `;

            categoryGrid.append(a);
        })
    }

    window.SiteForge = window.SiteForge || {};
    window.SiteForge.showToast = showToast;
})()
