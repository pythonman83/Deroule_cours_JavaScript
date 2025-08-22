// Toggle day content
        function toggleDay(dayNumber) {
            const content = document.getElementById(`content-${dayNumber}`);
            const icon = document.getElementById(`icon-${dayNumber}`);
            
            if (content.style.display === 'none' || content.style.display === '') {
                content.style.display = 'block';
                icon.classList.add('rotated');
            } else {
                content.style.display = 'none';
                icon.classList.remove('rotated');
            }
        }

        // Scroll progress indicator
        window.addEventListener('scroll', () => {
            const scrollProgress = document.getElementById('scrollProgress');
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.pageYOffset;
            const scrollPercentage = (currentScroll / totalHeight) * 100;
            scrollProgress.style.width = scrollPercentage + '%';
        });

        // Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
                particlesContainer.appendChild(particle);
            }
        }

        // Create progress indicator dots
        function createProgressDots() {
            const progressIndicator = document.getElementById('progressIndicator');
            
            for (let i = 1; i <= 10; i++) {
                const dot = document.createElement('div');
                dot.className = 'progress-dot';
                dot.title = `Jour ${i}`;
                dot.onclick = () => {
                    document.querySelector(`[data-day="${i}"]`).scrollIntoView({
                        behavior: 'smooth'
                    });
                };
                progressIndicator.appendChild(dot);
            }
        }

        // Update active progress dot on scroll
        function updateProgressDots() {
            const dots = document.querySelectorAll('.progress-dot');
            const dayCards = document.querySelectorAll('.day-card');
            
            window.addEventListener('scroll', () => {
                let current = '';
                
                dayCards.forEach(card => {
                    const rect = card.getBoundingClientRect();
                    if (rect.top <= window.innerHeight / 2) {
                        current = card.getAttribute('data-day');
                    }
                });
                
                dots.forEach((dot, index) => {
                    dot.classList.remove('active');
                    if (index + 1 == current) {
                        dot.classList.add('active');
                    }
                });
            });
        }

        // Smooth scroll animation for day cards
        function addScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.day-card').forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        }

        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                const dayCards = document.querySelectorAll('.day-card');
                let currentIndex = -1;
                
                dayCards.forEach((card, index) => {
                    const rect = card.getBoundingClientRect();
                    if (rect.top <= window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
                        currentIndex = index;
                    }
                });
                
                if (e.key === 'ArrowDown' && currentIndex < dayCards.length - 1) {
                    dayCards[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
                } else if (e.key === 'ArrowUp' && currentIndex > 0) {
                    dayCards[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
                }
            }
        });

        // Initialize everything when page loads
        document.addEventListener('DOMContentLoaded', () => {
            createParticles();
            createProgressDots();
            updateProgressDots();
            addScrollAnimations();
            
            // Add entrance animation to hero
            const hero = document.querySelector('.hero-section');
            hero.style.opacity = '0';
            hero.style.transform = 'translateY(30px)';
            hero.style.transition = 'opacity 1s ease, transform 1s ease';
            
            setTimeout(() => {
                hero.style.opacity = '1';
                hero.style.transform = 'translateY(0)';
            }, 100);
        });

        // Add hover effects to day cards
        document.querySelectorAll('.day-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // ===== Bouton retour en haut =====
const backToTop = document.getElementById("backToTop");

// Afficher/Masquer selon le scroll
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});

// Scroll fluide vers le haut
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
