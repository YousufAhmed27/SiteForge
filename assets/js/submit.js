; (function () {
    const DRAFT_KEY = 'siteforge_submit_draft_v2';
    const loadedAt = Date.now();

    const form = document.getElementById('submitWorkForm');
    const alertBox = document.getElementById('submitAlert');
    const trapField = document.getElementById('companyTrap');

    const categorySelect = document.getElementById('componentCategory');
    const externalSelect = document.getElementById('hasExternalDeps');
    const externalBox = document.getElementById('externalDetailsBox');
    const externalInput = document.getElementById('externalDepsList');

    const codeUrlInput = document.getElementById('codeSourceUrl');
    const publicLinkCheck = document.getElementById('publicLinkCheck');
    const draftStatus = document.getElementById('draftStatus');

    if (!form || !alertBox || !codeUrlInput) return;

    function syncExternalVisibility() {
        const needsDetails = externalSelect.value === 'yes';
        externalBox.classList.toggle('is-visible', needsDetails);
        externalInput.required = needsDetails;
    }

    externalSelect.addEventListener('change', syncExternalVisibility);

    let saveTimer = null;
    const draftFieldIds = [
        'authorName',
        'authorEmail',
        'authorProfileUrl',
        'altContact',
        'reviewFollowUp',
        'creditPreference',
        'componentTitle',
        'componentCategory',
        'hasExternalDeps',
        'responsiveReady',
        'externalDepsList',
        'componentSummary',
        'codeSourceUrl'
    ];

    function saveDraft() {
        try {
            const payload = {};
            draftFieldIds.forEach((id) => {
                const el = document.getElementById(id);
                if (el) payload[id] = el.value;
            });
            localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
            if (draftStatus) draftStatus.textContent = 'Draft saved locally.';
        } catch (e) {
            // Ignore storage quota errors
        }
    }

    function restoreDraft() {
        try {
            const saved = localStorage.getItem(DRAFT_KEY);
            if (!saved) return;
            const payload = JSON.parse(saved);
            draftFieldIds.forEach((id) => {
                const el = document.getElementById(id);
                if (el && typeof payload[id] === 'string') {
                    el.value = payload[id];
                }
            });
            syncExternalVisibility();
            if (draftStatus) draftStatus.textContent = 'Restored saved draft from browser.';
        } catch (e) {
            // Ignore malformed draft data
        }
    }

    form.addEventListener('input', () => {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveDraft, 450);
    });

    function showAlert(type, messageText, refId) {
        alertBox.className = 'form-alert is-visible form-alert--' + type;
        alertBox.textContent = '';

        const msgNode = document.createElement('div');
        msgNode.textContent = messageText;
        alertBox.appendChild(msgNode);

        if (refId) {
            const badge = document.createElement('span');
            badge.className = 'ref-badge';
            badge.textContent = 'Submission ID: ' + refId;
            alertBox.appendChild(badge);
        }

        alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function isValidCodeLink(rawUrl) {
        let parsed;
        try {
            parsed = new URL(rawUrl);
        } catch (err) {
            return false;
        }

        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
            return false;
        }

        const host = parsed.hostname.toLowerCase();
        const isGitHub = host === 'github.com' || host === 'gist.github.com' || host === 'raw.githubusercontent.com';
        const isDrive = host === 'drive.google.com' || host === 'docs.google.com';

        return isGitHub || isDrive;
    }

    let IsSubmitting = false;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (IsSubmitting) return;
        IsSubmitting = true;

        if (trapField && trapField.value.trim() !== '') {
            showAlert('error', 'Submission blocked by automated anti-spam verification.');
            IsSubmitting = false;
            return;
        }

        if ((Date.now() - loadedAt) / 1000 < 3) {
            showAlert('error', 'Please review your submission details before sending.');
            IsSubmitting = false;
            return;
        }

        const authorName = document.getElementById('authorName').value.trim();
        const authorEmail = document.getElementById('authorEmail').value.trim();
        const title = document.getElementById('componentTitle').value.trim();
        const category = categorySelect.value;
        const summary = document.getElementById('componentSummary').value.trim();
        const codeUrl = codeUrlInput.value.trim();

        const originalChecked = document.getElementById('originalWorkCheck').checked;
        const mitChecked = document.getElementById('mitReleaseCheck').checked;
        const contactChecked = document.getElementById('contactPermissionCheck').checked;

        if (authorName.length < 2) {
            showAlert('error', 'Please enter your name or creator handle (at least 2 characters).');
            IsSubmitting = false;
            return;
        }

        if (!authorEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authorEmail)) {
            showAlert('error', 'Please enter a valid contact email address so we can follow up.');
            IsSubmitting = false;
            return;
        }

        if (title.length < 3) {
            showAlert('error', 'Please provide a descriptive title for your component or template.');
            IsSubmitting = false;
            return;
        }

        if (!category) {
            showAlert('error', 'Please select a SiteForge category for your submission.');
            IsSubmitting = false;
            return;
        }

        if (externalSelect.value === 'yes' && externalInput.value.trim().length < 3) {
            showAlert('error', 'Please list the external libraries/fonts used and their respective licenses.');
            IsSubmitting = false;
            return;
        }

        if (summary.length < 20) {
            showAlert('error', 'Please write a short description (at least 20 characters) explaining your work.');
            IsSubmitting = false;
            return;
        }

        if (!isValidCodeLink(codeUrl)) {
            showAlert('error', 'Please enter a valid GitHub (repo, Gist, or raw) or Google Drive link to your file.');
            IsSubmitting = false;
            return;
        }

        if (!publicLinkCheck || !publicLinkCheck.checked) {
            showAlert('error', 'Please confirm that your link is publicly accessible before submitting.');
            IsSubmitting = false;
            return;
        }

        if (!originalChecked || !mitChecked || !contactChecked) {
            showAlert('error', 'Please confirm all three originality, MIT license, and contact checkboxes.');
            IsSubmitting = false;
            return;
        }

        const refId = 'SUB-' + Math.floor(100000 + Math.random() * 900000);
        const payload = Object.fromEntries(new FormData(form).entries());
        payload.refID = refId;

        fetch("https://formspree.io/f/mqpqjrjn", {
            "method": "POST",
            "headers": {
                "Accept": "application/json",
                "content-type": "application/json"
            },
            "body": JSON.stringify(payload)
        }).then(r => r.json()).then(d => {
            if (d.ok) {
                showAlert(
                    'success',
                    'Thank you, ' + authorName + '! Your submission "' + title + '" (' + category + ') has been queued for review. We will contact you at ' + authorEmail + ' if we have questions or once it goes live.',
                    refId
                );

                try {
                    localStorage.removeItem(DRAFT_KEY);
                } catch (e) { }

                form.reset();
                syncExternalVisibility();
                if (draftStatus) draftStatus.textContent = 'Auto-saves draft locally in your browser.';
            }
            else {
                showAlert("failed", "An error ocurred, try again later.");
            }

            IsSubmitting = false;
        });
    });

    restoreDraft();
    syncExternalVisibility();
})();