// Slide Navigation System
class PresentationController {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = document.querySelectorAll('.slide').length;
        this.slides = document.querySelectorAll('.slide');
        this.progressBar = document.querySelector('.progress-fill');
        this.slideCounter = document.querySelector('.slide-counter');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.exampleCards = document.querySelectorAll('.example-card');
        this.currentExample = 0;
        
        this.init();
    }
    
    init() {
        // Set up event listeners
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Touch/swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
        
        // Update initial state
        this.updateSlide();
        
        // Add some entrance animation
        setTimeout(() => {
            document.querySelector('.slide.active').classList.add('animated');
        }, 100);
        
        // Initialize example carousel if exists
        if (this.exampleCards.length > 0) {
            this.initExampleCarousel();
        }
    }
    
    handleKeyboard(e) {
        switch(e.key) {
            case 'ArrowLeft':
                this.previousSlide();
                break;
            case 'ArrowRight':
            case ' ':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'Home':
                this.goToSlide(1);
                break;
            case 'End':
                this.goToSlide(this.totalSlides);
                break;
            case 'f':
            case 'F':
                this.toggleFullscreen();
                break;
        }
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        if (endX < startX - swipeThreshold) {
            this.nextSlide();
        } else if (endX > startX + swipeThreshold) {
            this.previousSlide();
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlide();
        }
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlide();
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateSlide();
        }
    }
    
    updateSlide() {
        // Update active slide
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev', 'animated');
            if (index + 1 === this.currentSlide) {
                slide.classList.add('active');
                // Add entrance animation
                setTimeout(() => {
                    slide.classList.add('animated');
                }, 50);
            } else if (index + 1 < this.currentSlide) {
                slide.classList.add('prev');
            }
        });
        
        // Update progress bar
        const progress = (this.currentSlide / this.totalSlides) * 100;
        this.progressBar.style.width = `${progress}%`;
        
        // Update slide counter
        this.slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
        
        // Update button states
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
        
        // Add AI tool indicator animation
        this.updateAIToolIndicator();
        
        // Special animations for specific slides
        this.triggerSlideAnimations();
    }
    
    updateAIToolIndicator() {
        const currentSlideElement = this.slides[this.currentSlide - 1];
        const aiTool = currentSlideElement.dataset.aiTool;
        
        // Add a subtle color theme based on which AI tool was used
        document.body.className = '';
        if (aiTool) {
            document.body.classList.add(`ai-theme-${aiTool}`);
        }
    }
    
    triggerSlideAnimations() {
        const currentSlideElement = this.slides[this.currentSlide - 1];
        
        // Trigger specific animations based on slide content
        if (currentSlideElement.querySelector('.emoji-burst')) {
            const emoji = currentSlideElement.querySelector('.emoji-burst');
            emoji.style.animation = 'none';
            setTimeout(() => {
                emoji.style.animation = 'emojiBurst 1s ease-out';
            }, 100);
        }
        
        // Animate timeline items
        if (currentSlideElement.querySelector('.timeline')) {
            const timelineItems = currentSlideElement.querySelectorAll('.timeline-item');
            timelineItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.transition = 'all 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }
        
        // Animate promise cards
        if (currentSlideElement.querySelector('.promise-grid')) {
            const cards = currentSlideElement.querySelectorAll('.promise-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    card.style.transition = 'all 0.5s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, index * 150);
            });
        }
        
        // Animate percentage counter
        if (currentSlideElement.querySelector('.percentage')) {
            const percentage = currentSlideElement.querySelector('.percentage');
            animateValue(percentage, 0, 30, 1500);
        }
        
        // Animate journey steps
        if (currentSlideElement.querySelector('.journey-steps')) {
            const steps = currentSlideElement.querySelectorAll('.step-card');
            steps.forEach((step, index) => {
                step.style.opacity = '0';
                step.style.transform = 'translateX(-30px)';
                setTimeout(() => {
                    step.style.transition = 'all 0.6s ease';
                    step.style.opacity = '1';
                    step.style.transform = 'translateX(0)';
                }, index * 200);
            });
        }
    }
    
    initExampleCarousel() {
        // Set up automatic rotation for example cards
        setInterval(() => {
            this.nextExample();
        }, 5000);
    }
    
    nextExample() {
        this.exampleCards[this.currentExample].classList.remove('active-example');
        this.currentExample = (this.currentExample + 1) % this.exampleCards.length;
        this.exampleCards[this.currentExample].classList.add('active-example');
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }
}

// Helper function to animate numbers
function animateValue(element, start, end, duration) {
    const startTimestamp = Date.now();
    const step = () => {
        const timestamp = Date.now();
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '%';
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Global function for carousel button (referenced in HTML)
function nextExample() {
    const cards = document.querySelectorAll('.example-card');
    let currentActive = 0;
    cards.forEach((card, index) => {
        if (card.classList.contains('active-example')) {
            currentActive = index;
            card.classList.remove('active-example');
        }
    });
    const nextIndex = (currentActive + 1) % cards.length;
    cards[nextIndex].classList.add('active-example');
}

// Add custom styles for AI themes
const style = document.createElement('style');
style.textContent = `
    body.ai-theme-chatgpt {
        background: linear-gradient(135deg, #10a37f, #0d7a5f);
    }
    
    body.ai-theme-claude {
        background: linear-gradient(135deg, #ff7b00, #cc6200);
    }
    
    body.ai-theme-gemini {
        background: linear-gradient(135deg, #4285f4, #1a73e8);
    }
    
    body.ai-theme-meta {
        background: linear-gradient(135deg, #8b5cf6, #7c3aed);
    }
    
    body.ai-theme-all {
        background: linear-gradient(135deg, #a8322d, #7a241f, #4285f4);
    }
    
    .slide.animated {
        animation: slideIn 0.5s ease-out;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`;
document.head.appendChild(style);

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new PresentationController();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Add interactive hover effects
    const toolCards = document.querySelectorAll('.ai-tool-card');
    toolCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.05)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click-to-copy for code blocks
    const codeBlocks = document.querySelectorAll('code');
    codeBlocks.forEach(code => {
        code.style.cursor = 'pointer';
        code.title = 'Click to copy';
        code.addEventListener('click', () => {
            navigator.clipboard.writeText(code.textContent);
            
            // Show copy feedback
            const originalText = code.textContent;
            code.textContent = '✓ Copied!';
            code.style.background = '#22c55e';
            setTimeout(() => {
                code.textContent = originalText;
                code.style.background = '';
            }, 1500);
        });
    });
    
    // Print slide number for debugging
    console.log('Presentation loaded with', presentation.totalSlides, 'slides');
    console.log('Use arrow keys or spacebar to navigate');
    console.log('Press F for fullscreen');
});

// Add print styles for handouts
const printStyles = document.createElement('style');
printStyles.textContent = `
    @media print {
        .slide {
            page-break-after: always;
            position: relative !important;
            opacity: 1 !important;
            transform: none !important;
            margin-bottom: 20px;
        }
        
        .slide-nav, .progress-bar, .keyboard-hint {
            display: none;
        }
        
        body {
            background: white !important;
        }
    }
`;
document.head.appendChild(printStyles);