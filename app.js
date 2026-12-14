/* Aura XDR Interactive Experience & Checkout Controller */

document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Drawer Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.toggle('open');
            mobileMenuBtn.classList.toggle('active');
        });

        // Close drawer on link click
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
            });
        });
    }

    // Interactive Product Showcase Angle Switcher
    window.switchAngle = function(angle) {
        const chips = document.querySelectorAll('.control-chip');
        chips.forEach(chip => chip.classList.remove('active'));
        event.target.classList.add('active');

        const screen = document.querySelector('.display-screen');
        if (angle === 'front') {
            screen.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        } else if (angle === 'profile') {
            screen.style.transform = 'perspective(1000px) rotateX(10deg) rotateY(-25deg)';
        } else if (angle === 'quantum') {
            screen.style.transform = 'perspective(1000px) rotateX(-15deg) rotateY(15deg)';
        }
    };

    // Technical Specifications Tab Switcher
    window.switchTab = function(evt, tabName) {
        const panes = document.querySelectorAll('.spec-pane');
        panes.forEach(pane => pane.classList.remove('active'));

        const tabs = document.querySelectorAll('.spec-tab');
        tabs.forEach(tab => tab.classList.remove('active'));

        document.getElementById(tabName).classList.add('active');
        evt.currentTarget.classList.add('active');
    };

    // Checkout Modal Controllers
    window.openCheckout = function(productName, price) {
        const modal = document.getElementById('checkoutModal');
        const nameEl = document.getElementById('modalProductName');
        const priceEl = document.getElementById('modalProductPrice');

        if (nameEl) nameEl.innerText = productName;
        if (priceEl) priceEl.innerText = `$${price.toLocaleString()}.00`;

        if (modal) {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeCheckout = function() {
        const modal = document.getElementById('checkoutModal');
        if (modal) {
            modal.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    };

    // Copy Crypto Address Helper
    window.copyCrypto = function() {
        const address = "TQPudrD33v3Fn6aZKR29YjgujyPDEKFiuu";
        navigator.clipboard.writeText(address).then(() => {
            const btn = document.querySelector('.btn-copy');
            btn.innerText = 'Copied Successfully!';
            setTimeout(() => {
                btn.innerText = 'Copy Address';
            }, 2000);
        });
    };

    // Close modal on backdrop click
    const modalBackdrop = document.getElementById('checkoutModal');
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
                closeCheckout();
            }
        });
    }

    // GSAP Scroll Animations Setup
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray('.bento-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: 'power3.out',
                delay: i * 0.1
            });
        });
    }

});
