// CONTACT FORM HANDLING
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);

            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'SENDING...';
            submitButton.disabled = true;

            try {
                // Using Formspree for form handling
                // Replace YOUR_FORM_ID with your actual Formspree form ID
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Success
                    formStatus.textContent = 'MESSAGE SENT SUCCESSFULLY!';
                    formStatus.className = 'success';
                    form.reset();
                } else {
                    // Error
                    formStatus.textContent = 'ERROR SENDING MESSAGE. PLEASE TRY AGAIN.';
                    formStatus.className = 'error';
                }
            } catch (error) {
                // Network error
                formStatus.textContent = 'NETWORK ERROR. PLEASE CHECK YOUR CONNECTION.';
                formStatus.className = 'error';
            } finally {
                // Reset button
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;

                // Hide status message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                    formStatus.className = '';
                }, 5000);
            }
        });
    }

    // Smooth scroll for anchor links (if you want to add navigation)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add keyboard navigation accessibility
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );

    focusableElements.forEach(element => {
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && this.tagName === 'A') {
                this.click();
            }
        });
    });

    // Console easter egg for fellow developers
    console.log('%c/// BRUTALIST WEB DESIGN ///', 'font-family: monospace; font-size: 20px; font-weight: bold; border: 4px solid black; padding: 20px; background: black; color: white;');
    console.log('%cForm + Function. No Bullshit.', 'font-family: monospace; font-size: 14px; margin-top: 10px;');
});
