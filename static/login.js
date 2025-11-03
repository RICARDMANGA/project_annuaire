
    document.addEventListener('DOMContentLoaded', function() {
        const form = document.querySelector('form');
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const submitButton = document.querySelector('button[type="submit"]');

        const createErrorElement = (message) => {
            const errorElement = document.createElement('div');
            errorElement.className = 'alert alert-danger mt-2';
            errorElement.textContent = message;
            return errorElement;
        };

        const clearErrors = () => {
            const existingErrors = form.querySelectorAll('.alert-danger');
            existingErrors.forEach(error => error.remove());
        };

        form.addEventListener('submit', function(event) {
            clearErrors();
            let hasError = false;

            if (usernameInput.value.trim() === '') {
                const error = createErrorElement('Le nom d\'utilisateur ne peut pas être vide.');
                usernameInput.parentNode.insertBefore(error, usernameInput.nextSibling);
                hasError = true;
            }

            if (passwordInput.value.trim() === '') {
                const error = createErrorElement('Le mot de passe ne peut pas être vide.');
                passwordInput.parentNode.insertBefore(error, passwordInput.nextSibling);
                hasError = true;
            }

            if (hasError) {
                event.preventDefault(); // Empêche l'envoi du formulaire si des erreurs sont présentes
            }

            // Remarque : Aucune validation complexe côté client pour la sécurité.
            // La validation serveur est la seule à laquelle on doit faire confiance.
        });
    });

