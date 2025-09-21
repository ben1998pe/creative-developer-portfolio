// Main JavaScript functionality
class ArkonHero {
    constructor() {
        this.init();
    }

    init() {
        this.setupLocalTime();
        this.setupParallax();
        this.setupHoverEffects();
        this.setupReducedMotion();
    }

    // Local time functionality
    setupLocalTime() {
        const timeElement = document.getElementById('local-time');
        if (!timeElement) return;

        const updateTime = () => {
            const now = new Date();
            const hktTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Hong_Kong"}));
            
            const hours = hktTime.getHours();
            const minutes = hktTime.getMinutes();
            const ampm = hours >= 12 ? 'p.m.' : 'a.m.';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, '0');
            
            timeElement.textContent = `HKT ${displayHours}:${displayMinutes} ${ampm}`;
        };

        // Update immediately and then every minute
        updateTime();
        setInterval(updateTime, 60000);
    }

    // Subtle micro-parallax effect
    setupParallax() {
        const hero3d = document.getElementById('hero-3d');
        const reflection = document.querySelector('.reflection');
        
        if (!hero3d || !reflection) return;

        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        const handleMouseMove = (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        };

        const animate = () => {
            targetX += (mouseX - targetX) * 0.1;
            targetY += (mouseY - targetY) * 0.1;

            const parallaxX = targetX * 10;
            const parallaxY = targetY * 10;

            hero3d.style.transform = `translate(${parallaxX}px, ${parallaxY}px)`;
            reflection.style.transform = `translateX(-50%) scaleY(-1) translate(${parallaxX * 0.5}px, ${parallaxY * 0.3}px)`;

            requestAnimationFrame(animate);
        };

        // Only add parallax if user hasn't requested reduced motion
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.addEventListener('mousemove', handleMouseMove);
            animate();
        }
    }

    // Enhanced hover effects
    setupHoverEffects() {
        const links = document.querySelectorAll('a');
        
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                document.body.style.cursor = 'pointer';
            });
            
            link.addEventListener('mouseleave', () => {
                document.body.style.cursor = 'default';
            });
        });

        // Hero 3D hover effect
        const hero3d = document.getElementById('hero-3d');
        if (hero3d) {
            hero3d.addEventListener('mouseenter', () => {
                document.body.style.cursor = 'crosshair';
            });
            
            hero3d.addEventListener('mouseleave', () => {
                document.body.style.cursor = 'default';
            });
        }
    }

    // Handle reduced motion preferences
    setupReducedMotion() {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        const handleReducedMotion = (e) => {
            if (e.matches) {
                // Disable parallax and animations
                document.removeEventListener('mousemove', this.handleMouseMove);
                const hero3d = document.getElementById('hero-3d');
                if (hero3d) {
                    hero3d.style.transform = 'none';
                }
                const reflection = document.querySelector('.reflection');
                if (reflection) {
                    reflection.style.transform = 'translateX(-50%) scaleY(-1)';
                }
            }
        };

        mediaQuery.addEventListener('change', handleReducedMotion);
        handleReducedMotion(mediaQuery);
    }

    // Utility function for future Three.js integration
    formatLocalTime() {
        const now = new Date();
        const hktTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Hong_Kong"}));
        
        const hours = hktTime.getHours();
        const minutes = hktTime.getMinutes();
        const ampm = hours >= 12 ? 'p.m.' : 'a.m.';
        const displayHours = hours % 12 || 12;
        const displayMinutes = minutes.toString().padStart(2, '0');
        
        return `HKT ${displayHours}:${displayMinutes} ${ampm}`;
    }

    // Method to prepare for Three.js integration
    prepareWebGL() {
        const hero3d = document.getElementById('hero-3d');
        if (hero3d) {
            hero3d.classList.add('webgl-ready');
            // This method will be called when Three.js is integrated
            console.log('WebGL container ready for Three.js integration');
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ArkonHero();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ArkonHero;
}
