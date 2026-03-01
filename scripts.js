document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Fade-in-up animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust scroll position to account for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Parallax effect for the hero bottle (subtle movement on mouse move)
    const heroSection = document.querySelector('.hero');
    const bottle = document.querySelector('.hero-bottle');
    const glowCircle = document.querySelector('.glow-circle');

    if (heroSection && bottle && glowCircle) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            bottle.style.transform = `translateY(${yAxis}px) translateX(${xAxis}px) rotate(${xAxis * 0.1}deg)`;
            glowCircle.style.transform = `translateY(${yAxis * 0.5}px) translateX(${xAxis * 0.5}px)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            bottle.style.transform = `translateY(0px) translateX(0px) rotate(0deg)`;
            glowCircle.style.transform = `translateY(0px) translateX(0px)`;
        });
    }

    // 5. Form submission mock
    const form = document.querySelector('.subscribe-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Unlocked! 🌴';
            btn.style.background = 'var(--clr-green-primary)';
            btn.style.color = 'white';
            
            setTimeout(() => {
                form.reset();
                btn.innerText = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }
});
