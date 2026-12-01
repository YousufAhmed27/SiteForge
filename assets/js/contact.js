
(function () {
    const form = document.getElementById('contactForm');
    const alertBox = document.getElementById('formAlert');
    const msgField = document.getElementById('messageDetails');
    const charCount = document.getElementById('charCount');
    const trapField = document.getElementById('websiteTrap');
    const loadedAt = Date.now();

    if (!form || !alertBox) return;

    if (msgField && charCount) {
        msgField.addEventListener('input', () => {
            charCount.textContent = String(msgField.value.length);
        });
    }

    function showAlert(type, htmlContent) {
        alertBox.className = 'form-alert is-visible form-alert--' + type;
        alertBox.innerHTML = htmlContent;
        alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function generateTicketId() {
        const randomPart = Math.floor(100000 + Math.random() * 900000);
        return 'SF-' + randomPart;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // 1. Silent honeypot check for automated bots
        if (trapField && trapField.value.trim() !== '') {
            showAlert('error', 'Submission blocked by automated request check.');
            return;
        }

        // 2. Minimum dwell-time check (prevents instant script spam)
        const elapsedSeconds = (Date.now() - loadedAt) / 1000;
        if (elapsedSeconds < 2.5) {
            showAlert('error', 'Please take a moment to review your details before submitting.');
            return;
        }

        const nameVal = document.getElementById('senderName').value.trim();
        const emailVal = document.getElementById('senderEmail').value.trim();
        const typeVal = document.getElementById('inquiryType').value;
        const detailsVal = msgField.value.trim();
        const genuineChecked = document.getElementById('genuineCheck').checked;
        const privacyChecked = document.getElementById('privacyCheck').checked;

        if (nameVal.length < 2) {
            showAlert('error', 'Please enter your name or handle (at least 2 characters).');
            return;
        }

        if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            showAlert('error', 'Please enter a valid reply email address so we can follow up.');
            return;
        }

        if (!typeVal) {
            showAlert('error', 'Please select what you need (such as a bug report or verification request).');
            return;
        }

        if (detailsVal.length < 20) {
            showAlert('error', 'Please enter at least 20 characters explaining your issue or what you want verified.');
            return;
        }

        if (!genuineChecked || !privacyChecked) {
            showAlert('error', 'Please check both confirmation boxes before submitting.');
            return;
        }

        // Ready to connect to your backend endpoint or email/form handler (e.g., fetch('/api/contact', ...))
        const ticketId = generateTicketId();
        const payload = Object.fromEntries(new FormData(form).entries());
        payload.refID = ticketId;

        fetch("https://formspree.io/f/xqpqjrnn", {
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
                    '<strong>Message recorded!</strong> We will review your request and follow up via <strong>' +
                    emailVal +
                    '</strong> once we verify or update it.<br><span class="ticket-badge">Reference ID: ' +
                    ticketId +
                    '</span>'
                );

                SiteForge.showToast("Message Sent.");

                form.reset();
                if (charCount) charCount.textContent = '0';
            }
            else {
                SiteForge.showToast("An error occured, try again later.", true);
            }
        })
    });
})();
