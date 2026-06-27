/* ==========================================================================
   BingeKE Interactive UI Animation Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Select all interactive cinema cards
    const movieCards = document.querySelectorAll('.cinema-card');
    const globalNavbar = document.querySelector('.navbar');

    /* --- Feature 1: Navigation Glass Morphism Scroll Effect --- */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            globalNavbar.style.backgroundColor = 'rgba(6, 6, 6, 0.96)';
            globalNavbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            globalNavbar.style.backgroundColor = 'rgba(10, 10, 10, 0.92)';
            globalNavbar.style.boxShadow = 'none';
        }
    });

    /* --- Feature 2: 3D Ambient Light Parallax System --- */
    movieCards.forEach((card) => {
        const frame = card.querySelector('.movie-image');
        
        if (frame) {
            frame.addEventListener('mousemove', (e) => {
                const width = frame.offsetWidth;
                const height = frame.offsetHeight;
                
                // Track cursor coordinates relative to card frame boundaries
                const mouseX = e.offsetX;
                const mouseY = e.offsetY;
                
                // Calculate dynamic structural light displacement offsets
                const shadowX = ((mouseX / width) * 2 - 1) * 12;
                const shadowY = ((mouseY / height) * 2 - 1) * 12;
                
                // Apply dynamic ambient lighting glow style rules in real-time
                frame.style.boxShadow = `
                    ${shadowX}px ${shadowY}px 28px rgba(229, 169, 59, 0.25)
                `;
            });
            
            // Return to original styles smoothly when user moves cursor away
            frame.addEventListener('mouseleave', () => {
                frame.style.boxShadow = 'none';
            });
        }
    });
    
});