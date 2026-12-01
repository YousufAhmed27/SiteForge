; (async function () {
    // Global variables
    let FullFilters = [];
    let FullData = {};
    let Data = [];

    const ItemPerPage = 10;
    let GcurrentPage = 1;
    let pageControl = undefined;
    let PAGE_TYPE = undefined;

    // Load templates on page load
    function SetPage(Key) {
        PAGE_TYPE = Key;

        fetch("../assets/json/tags.json").then(r => r.json()).then(d => {
            FullFilters = d[Key];
            setFilters(FullFilters);
        })

        fetch("../assets/json/" + Key + ".json").then(r => r.json()).then(d => {
            FullData = d;
            Data = FullData;

            LoadTemplateData();

            pageControl = createPagination({
                containerId: 'pagination',
                totalCount: Data.length,
                itemsPerPage: ItemPerPage,
                initialPage: GcurrentPage,
                onPageChange: (newPage) => {
                    console.log('Switched to page:', newPage);
                    GcurrentPage = newPage;
                    LoadTemplateData();
                }
            });
        })
    }

    function loadTemplates(Templates) {
        const templateGrid = document.getElementById('templateGrid');
        templateGrid.innerHTML = "";

        if (Templates.length > 0) {
            Templates.forEach(template => {
                const card = createTemplateCard(template);
                templateGrid.appendChild(card);
            });
        } else {
            templateGrid.innerHTML = '<p style="text-align: center; color: var(--gray-text);">No templates available</p>';
        }
    }

    function LoadTemplateData() {
        loadTemplates(Data.slice((GcurrentPage - 1) * ItemPerPage, ((GcurrentPage - 1) * ItemPerPage) + ItemPerPage));
    }

    // Create template card element
    function injectHtmlWithScripts(container, htmlString) {
        container.innerHTML = htmlString;

        const scripts = container.querySelectorAll('script');

        scripts.forEach((oldScript) => {
            const newScript = document.createElement('script');

            newScript.textContent = oldScript.textContent;

            oldScript.replaceWith(newScript);
        });
    }

    // Create template card element
    function createTemplateCard(template) {
        const card = document.createElement('div');
        card.className = 'template-card';

        if (PAGE_TYPE === "templates") {
            card.onclick = _ => SiteForge.openModal(template);
        }

        const VIEWPORT = ["navigations", "forms", "sections"];
        const CENTER = ["notifications", "cards", "forms", "paginations", "loadings"];

        const tags = template.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        card.innerHTML = `
            <div class="template-preview loading ${CENTER.includes(PAGE_TYPE) ? "center noti" : ""}" id="preview-${template.id}">
                <i class="fas fa-code" style="font-size: 3rem; color: var(--primary-color);"></i>

                ${PAGE_TYPE === "templates" ? `<img src="${template.img}" alt="${template.name} Preview" id="templateImg" class="template-img" loading="lazy"/>` : ""}
            </div>

            <div class="template-info">
                <h3 class="template-name">${template.name}</h3>
                
                <div class="template-tags">
                    ${tags}
                </div>

                <div class="action-buttons" style="margin-top:2rem">
                    <button class="action-btn copy-btn" id="copyTemplate">
                        <i class="fas fa-copy"></i> Copy Code
                    </button>

                    <button class="action-btn download-btn" id="downloadTemplate">
                        <i class="fas fa-download"></i> Download
                    </button>

                    ${VIEWPORT.includes(PAGE_TYPE) ? `
                        <button type="button" id="viewportToggle" class="viewport-btn" data-mode="mobile"
                            aria-label="Switch viewport">
                            <span id="viewportIcon"></span>
                            <span id="viewportText">Mobile</span>
                        </button>`: ""}
                </div>
            </div>
        `;


        // Set Copy and Download Buttons
        const btn_copyTemplate = card.querySelector("#copyTemplate");
        const btn_downloadTemplate = card.querySelector("#downloadTemplate");
        const img_template = card.querySelector("#templateImg");

        if (btn_copyTemplate) btn_copyTemplate.onclick = e => {
            e.stopPropagation();
            copyTemplateCode(btn_copyTemplate, template.url);
        }
        if (btn_downloadTemplate) btn_downloadTemplate.onclick = e => {
            e.stopPropagation();
            downloadTemplate(template.url, template.name);
        }
        if (img_template) {
            img_template.onload = _ => handleImageLoaded("preview-" + template.id);
            img_template.onerror = _ => handleImageError("preview-" + template.id);
        }

        // Set viewport button
        const toggleBtn = card.querySelector('#viewportToggle');
        const iconContainer = card.querySelector('#viewportIcon');
        const textContainer = card.querySelector('#viewportText');

        const icons = {
            mobile: `
                <svg viewBox="0 0 24 24">
                <rect x="7" y="2" width="10" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
                </svg>
            `,
            laptop: `
                <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="12" rx="2" ry="2"></rect>
                <line x1="2" y1="20" x2="22" y2="20"></line>
                </svg>
            `
        };

        function renderButton(mode) {
            toggleBtn.dataset.mode = mode;
            iconContainer.innerHTML = icons[mode];
            textContainer.textContent = mode === 'mobile' ? 'Mobile' : 'Laptop';
        }

        // Initialize in laptop state
        if (toggleBtn) renderButton('laptop');

        if (PAGE_TYPE !== "templates") {
            fetch(template.url).then(r => r.text()).then(d => {
                if (!d.includes("Cannot GET")) {
                    handleImageLoaded("preview-" + template.id);

                    templateCache[template.url] = d;

                    injectHtmlWithScripts(card.querySelector("#preview-" + template.id), d)

                    const parser = new DOMParser();
                    const doc = parser.parseFromString(d, "text/html");
                    const parentDivID = doc.querySelector("*[id]").id;

                    if (toggleBtn) {
                        toggleBtn.onclick = _ => {
                            const currentMode = toggleBtn.dataset.mode;
                            const nextMode = currentMode === 'mobile' ? 'laptop' : 'mobile';
                            const holder = card.querySelector("#" + parentDivID);

                            if (nextMode === "mobile") holder.classList.add("is_mobile");
                            else holder.classList.remove("is_mobile");

                            renderButton(nextMode);
                        };
                    }
                }
                else {
                    handleImageError("preview-" + template.id)
                }

            });
        }

        return card;
    }

    // Handle Image Load/Error
    function handleImageLoaded(previewId) {
        const previewContainer = document.getElementById(previewId);
        if (previewContainer) {
            // Remove the loading shimmer class and add loaded
            previewContainer.classList.remove('loading');
            previewContainer.classList.add('loaded');
        }
    }

    function handleImageError(previewId) {
        const previewContainer = document.getElementById(previewId);
        if (previewContainer) {
            previewContainer.classList.remove('loading');
            previewContainer.classList.add('error');

            // fallback content if thumbnail fails to load
            previewContainer.innerHTML = `<i class="fas fa-image" style="font-size: 2rem; color: var(--text-muted);"></i>`;
        }
    }


    // Set Pagination
    function createPagination({
        containerId,
        totalCount,
        itemsPerPage = 10,
        initialPage = 1,
        onPageChange = () => { }
    }) {
        const container = document.getElementById(containerId);
        const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));
        let currentPage = Math.min(Math.max(1, initialPage), totalPages);

        function getPaginationRange(currentPage, totalPages) {
            if (totalPages <= 5) {
                return Array.from({ length: totalPages }, (_, i) => i + 1);
            }

            // Determine the 3-page sliding window before the final page
            let start, end;

            if (currentPage <= 2) {
                start = 1;
                end = 3;
            } else if (currentPage >= totalPages - 2) {
                // Keeps 3 pages before the final page (e.g., total 7, current 6 -> 4, 5, 6, 7)
                start = totalPages - 3;
                end = totalPages - 1;
            } else {
                // Centered around current page (e.g., total 7, current 3 -> 2, 3, 4)
                start = currentPage - 1;
                end = currentPage + 1;
            }

            const pages = [];
            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            // Check difference between last window item and final page
            if (totalPages - end > 1) {
                pages.push('...');
            }

            // Final page is always shown
            pages.push(totalPages);

            return pages;
        }

        function render() {
            container.innerHTML = '';

            // Hide pagination if there are 0 items (optional: remove if you always want page 1 shown)
            if (totalCount === 0) return;

            const ul = document.createElement('ul');
            ul.className = 'pagination-list';

            // Previous Arrow
            const prevLi = document.createElement('li');
            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'page-btn';
            prevBtn.ariaLabel = 'Previous page';
            prevBtn.disabled = currentPage === 1;
            prevBtn.innerHTML = `
            <i class="fas fa-chevron-left"></i>
        `;
            prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
            prevLi.appendChild(prevBtn);
            ul.appendChild(prevLi);

            // Page Numbers & Ellipsis
            const range = getPaginationRange(currentPage, totalPages);
            range.forEach((item) => {
                const li = document.createElement('li');

                if (item === '...') {
                    const span = document.createElement('span');
                    span.className = 'page-ellipsis';
                    span.textContent = '...';
                    li.appendChild(span);
                } else {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = `page-btn ${item === currentPage ? 'active' : ''}`;
                    btn.textContent = item;
                    if (item === currentPage) {
                        btn.setAttribute('aria-current', 'page');
                    }
                    btn.addEventListener('click', () => goToPage(item));
                    li.appendChild(btn);
                }

                ul.appendChild(li);
            });

            // Next Arrow
            const nextLi = document.createElement('li');
            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'page-btn';
            nextBtn.ariaLabel = 'Next page';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.innerHTML = `
          <i class="fas fa-chevron-right"></i>
        `;
            nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
            nextLi.appendChild(nextBtn);
            ul.appendChild(nextLi);

            container.appendChild(ul);
        }

        function goToPage(page) {
            if (page < 1 || page > totalPages || page === currentPage) return;
            currentPage = page;
            render();
            onPageChange(currentPage);
        }

        // Initial render
        render();

        // Expose controller methods if you need to update totalCount dynamically (e.g., after filtering)
        return {
            setPage: goToPage,
            updateTotal: (newTotalCount, resetToFirst = true) => {
                totalCount = newTotalCount;
                const newTotalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));
                currentPage = resetToFirst ? 1 : Math.min(currentPage, newTotalPages);
                createPagination({
                    containerId,
                    totalCount: newTotalCount,
                    itemsPerPage,
                    initialPage: currentPage,
                    onPageChange
                });
            }
        };
    }

    // Set Filters & Search
    const filterHolder = document.getElementById("filterGroup");
    const filterButtons = [];
    const resetBtn = document.getElementById('resetBtn');

    const searchInput = document.getElementById('templateSearch');
    const clearSearchBtn = document.getElementById('clearSearchBtn');

    let activeFilter = 'All';

    function setFilters(Filters) {
        Filters.unshift("All");
        Filters.forEach(f => {
            let btn = document.createElement("button");
            btn.type = "button";
            btn.classList.add("filter-btn", f === "All" && "active");
            btn.dataset.filter = f;
            btn.innerHTML = f;
            btn.onclick = _ => setActiveFilter(f)

            filterHolder.append(btn);
            filterButtons.push(btn);
        })
    }

    function setActiveFilter(filterValue) {
        activeFilter = filterValue;
        filterButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.filter === filterValue);
        });

        Data = activeFilter === "All" ? FullData : FullData.filter(e => e.tags.includes(activeFilter));
        pageControl.updateTotal(Data.length);
        GcurrentPage = 1;
        LoadTemplateData();
    }

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        setActiveFilter('All');
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        Data = FullData;
        LoadTemplateData();
        pageControl.updateTotal(Data.length);
    });

    searchInput.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;

        Data = FullData.filter(e => e.name.toLowerCase().includes(searchInput.value.trim().toLowerCase()));
        LoadTemplateData();
        pageControl.updateTotal(Data.length);
    })



    const templateCache = {};
    async function getTemplateCode(templateUrl) {
        // If we already fetched it this session, return it instantly from RAM
        if (templateCache[templateUrl]) {
            return templateCache[templateUrl];
        }

        // Otherwise, fetch it once from the server/cache
        const response = await fetch(templateUrl);
        const htmlText = await response.text();

        // Store it for future use
        templateCache[templateUrl] = htmlText;
        return htmlText;
    }

    // Copy template code to clipboard
    async function copyTemplateCode(btnElement, url) {
        try {
            await navigator.clipboard.writeText(await getTemplateCode(url))
                .then(() => {
                    const originalText = btnElement.innerHTML;
                    btnElement.innerHTML = `<i class="fas fa-check"></i> Copied!`;
                    setTimeout(() => btnElement.innerHTML = originalText, 2000);

                    SiteForge.showToast('Code copied to clipboard!');
                });

        }
        catch (err) {
            console.error('Failed to copy:', err);
            SiteForge.showToast('Failed to copy code', true);
        }
    }

    // Download template as HTML file
    async function downloadTemplate(link, name) {
        const blob = new Blob([await getTemplateCode(link)], { type: 'text/html' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');

        // Create filename from template name
        const filename = 'SiteForge-' + PAGE_TYPE[0].toUpperCase() + PAGE_TYPE.slice(1) + '-' + name.toLowerCase().replace(/\s+/g, '-') + '.html';

        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        SiteForge.showToast(PAGE_TYPE[0].toUpperCase() + PAGE_TYPE.slice(1) + ' downloaded!');
    }


    // Initialize the page based on data-page attribute in <body>
    SetPage(document.body.dataset.page);

    if (PAGE_TYPE === "templates") {
        window.SiteForge.SetPage = SetPage;
        window.SiteForge.getTemplateCode = getTemplateCode;
    }
})()