// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('email');
    const prenomInput = document.getElementById('prenom');
    const nomInput = document.getElementById('nom');
    const messageContainer = document.getElementById('messageContainer');
    const alertMessage = document.getElementById('alertMessage');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    let formSubmitted = false;

    function validateField(input) {
        const value = input.value.trim();
        let isValid = true;

        // Réinitialiser les classes de validation
        input.classList.remove('is-invalid', 'is-valid');

        if (value === '') {
            input.classList.add('is-invalid');
            isValid = false;
        } 
        // Validation spécifique pour l'email
        else if (input.type === 'email') {
            if (!emailRegex.test(value)) {
                input.classList.add('is-invalid');
                document.getElementById('emailError').textContent = 'Veuillez entrer une adresse email valide.';
                isValid = false;
            } else {
                input.classList.add('is-valid');
            }
        } else {
            input.classList.add('is-valid');
        }

        return isValid;
    }

    function validateForm() {
        const isPrenomValid = validateField(prenomInput);
        const isNomValid = validateField(nomInput);
        const isEmailValid = validateField(emailInput);

        return isPrenomValid && isNomValid && isEmailValid;
    }

 
    function showMessage(message, isSuccess) {
        messageContainer.style.display = 'block';
        alertMessage.className = isSuccess ? 'alert alert-success' : 'alert alert-danger';
messageContainer.style.display = 'block';
alertMessage.className = isSuccess ? 'alert alert-success' : 'alert alert-danger';
alertMessage.textContent = message;
        
// Scroll vers le message
            ? `${message}` 
            : `${message}`;
        
        // Scroll vers le message
        messageContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }


    function hideMessage() {
        messageContainer.style.display = 'none';
    }

 
    function setButtonLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            btnText.textContent = 'Envoi en cours...';
            btnSpinner.classList.remove('d-none');
        } else {
            submitBtn.disabled = false;
            btnText.textContent = 'S\'inscrire';
            btnSpinner.classList.add('d-none');
        }
    }

  // Reset form
    function resetForm() {
        form.reset();
        emailInput.classList.remove('is-invalid', 'is-valid');
        prenomInput.classList.remove('is-invalid', 'is-valid');
        nomInput.classList.remove('is-invalid', 'is-valid');
    }

    emailInput.addEventListener('input', function() {
        if (formSubmitted) {
            if (this.value.length > 0) {
                validateField(this);
            } else {
                this.classList.remove('is-invalid', 'is-valid');
            }
        }
    });

    prenomInput.addEventListener('input', function() {
        if (formSubmitted) {
            if (this.value.length > 0) {
                validateField(this);
            } else {
                this.classList.remove('is-invalid', 'is-valid');
            }
        }
    });

    nomInput.addEventListener('input', function() {
        if (formSubmitted) {
            if (this.value.length > 0) {
                validateField(this);
            } else {
                this.classList.remove('is-invalid', 'is-valid');
            }
        }
    });

    //Now on gére la soumission du formulaire
    form.addEventListener('submit', async function(e) {
        // Don't reload the page lil bro
        e.preventDefault();
        
        formSubmitted = true;
        
        hideMessage();

        // Valider le formulaire
        if (!validateForm()) {
            showMessage('Veuillez corriger les erreurs dans le formulaire.', false);
            return;
        }

        // Prepare our payload
        const formData = {
            email: emailInput.value.trim(),
            prenom: prenomInput.value.trim(),
            nom: nomInput.value.trim()
        };

        setButtonLoading(true);

        // Handle the AJAX request ici 
        try {
            const response = await fetch('http://localhost:3000/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            setButtonLoading(false);

            // we good ?
            if (data.success) {
                showMessage('Merci, votre email a bien été ajouté.', true);
                resetForm();
            } else {
                // Hold up , on a des erreurs
                if (data.errors && data.errors.isEmailInDb) {
                    emailInput.classList.add('is-invalid');
                    document.getElementById('emailError').textContent = 'Cette adresse email est déjà inscrite.';
                    showMessage('Cette adresse email est déjà inscrite à notre newsletter.', false);
                } else if (data.errors) {
                    let errorMessage = 'Erreurs détectées :\n';
                    for (let field in data.errors) {
                        errorMessage += `- ${data.errors[field]}\n`;
                    }
                    showMessage(errorMessage.replace(/\n/g, '<br>'), false);
                } else {
                    showMessage('Attention, nous n\'avons pas été en mesure de traiter votre demande.', false);
                }
            }
        } catch (error) {
            // We're cooked
            setButtonLoading(false);
            console.error('Erreur:', error);
            showMessage('Attention, nous n\'avons pas été en mesure de traiter votre demande. Vérifiez que le serveur est démarré.', false);
        }
    });
});
