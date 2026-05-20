class NavigationMenu {
    constructor(menuButtonId, navLinksId) {
        this.menuButton = document.getElementById(menuButtonId);
        this.navLinks = document.getElementById(navLinksId);
    }

    init() {
        if (!this.menuButton || !this.navLinks) return;

        this.menuButton.addEventListener('click', () => {
            this.toggleMenu();
        });

        this.navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                this.closeMenu();
            });
        });
    }

    toggleMenu() {
        this.navLinks.classList.toggle('active');
    }

    closeMenu() {
        this.navLinks.classList.remove('active');
    }
}

class ContactForm {
    constructor(formId, messageId) {
        this.form = document.getElementById(formId);
        this.messageElement = document.getElementById(messageId);
    }

    init() {
        if (!this.form || !this.messageElement) return;

        this.form.addEventListener('submit', (event) => {
            event.preventDefault();
            this.handleSubmit();
        });
    }

    handleSubmit() {
        const formData = new FormData(this.form);
        const name = formData.get('name');

        this.messageElement.textContent = `Gracias, ${name}. Tu solicitud fue registrada correctamente.`;
        this.form.reset();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const navigationMenu = new NavigationMenu('menuToggle', 'navLinks');
    navigationMenu.init();

    const contactForm = new ContactForm('contactForm', 'formMessage');
    contactForm.init();
});
