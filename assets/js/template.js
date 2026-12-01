; (async function () {
    // Global variables
    let currentTemplate = null;
    let currentSize = 'desktop';

    // Load templates on page load
    document.addEventListener('DOMContentLoaded', function () {
        const btn_closeModal = document.getElementById("closeModal");
        const btn_previewSize = document.querySelectorAll("#setPreviewSize");
        const btn_previewTemplate = document.getElementById("previewTemplate");

        if (btn_closeModal) btn_closeModal.onclick = _ => closeModal();
        if (btn_previewTemplate) btn_previewTemplate.onclick = _ => previewTemplate();
        btn_previewSize.forEach(ele => ele.onclick = _ => setPreviewSize(ele.dataset.size))

        // Close modal when clicking outside
        document.getElementById('previewModal').addEventListener('click', function (e) {
            if (e.target === this) closeModal();
        });

        // Close modal with Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeModal();
        });
    });

    // Open preview modal
    function openModal(template) {
        currentTemplate = template;
        currentSize = 'desktop';

        document.getElementById('modalTitle').textContent = template.name;
        document.getElementById('previewFrame').src = template.url;

        // Reset size buttons
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('.size-btn[data-size="desktop"]').classList.add('active');

        // Reset preview frame size
        const previewFrame = document.getElementById('previewFrame');
        previewFrame.className = 'preview-frame desktop';

        document.getElementById('previewModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close preview modal
    function closeModal() {
        document.getElementById('previewModal').classList.remove('active');
        document.body.style.overflow = 'auto';
        currentTemplate = null;
    }

    // Set preview size
    function setPreviewSize(size) {
        currentSize = size;

        // Update active button
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`.size-btn[data-size="${size}"]`).classList.add('active');

        // Update preview frame size
        const previewFrame = document.getElementById('previewFrame');
        previewFrame.className = `preview-frame ${size}`;
    }

    // Preview template in a new tab
    async function previewTemplate() {
        if (!currentTemplate) return;

        try {
            let htmlContent = await SiteForge.getTemplateCode(currentTemplate.url);

            const previewInjection = `<script src="${window.location.origin}/assets/js/templateMain.js"></script></body>`;

            if (htmlContent.includes('</body>')) {
                htmlContent = htmlContent.replace('</body>', previewInjection);
            } else {
                htmlContent += previewInjection; // Fallback if no explicit body tag
            }

            const blob = new Blob([htmlContent], { type: 'text/html' });
            const blobUrl = URL.createObjectURL(blob);

            const newTab = window.open(blobUrl, '_blank', 'noopener,noreferrer');

            if (newTab) {
                setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
            }

        } catch (err) {
            console.error('Failed to open preview in new tab:', err);
            SiteForge.showToast('Could not load the template preview.', true);
        }
    }

    window.SiteForge.openModal = openModal;
})()