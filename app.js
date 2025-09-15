// Dice roller application JavaScript

class DiceRoller {
    constructor() {
        this.dice = document.getElementById('dice');
        this.rollButton = document.getElementById('rollButton');
        this.resultText = document.getElementById('resultText');
        this.resultNumber = document.getElementById('resultNumber');
        
        this.isRolling = false;
        this.currentResult = 1;
        
        this.init();
    }
    
    init() {
        // Add event listener to roll button
        this.rollButton.addEventListener('click', () => this.rollDice());
        
        // Set initial dice position to show face 1
        this.showFace(1);
        
        // Add hover effect sound (optional enhancement)
        this.rollButton.addEventListener('mouseenter', () => {
            if (!this.isRolling) {
                this.rollButton.style.transform = 'translateY(-2px) scale(1.02)';
            }
        });
        
        this.rollButton.addEventListener('mouseleave', () => {
            if (!this.isRolling) {
                this.rollButton.style.transform = '';
            }
        });
    }
    
    rollDice() {
        if (this.isRolling) return;
        
        this.isRolling = true;
        this.rollButton.disabled = true;
        
        // Update UI to show rolling state
        this.resultText.textContent = 'Rolling...';
        this.resultNumber.classList.remove('show', 'animate');
        this.rollButton.textContent = '🎲 Rolling...';
        
        // Generate random result
        this.currentResult = Math.floor(Math.random() * 6) + 1;
        
        // Start rolling animation
        this.startRollingAnimation();
        
        // After animation duration, show result
        setTimeout(() => {
            this.showResult();
        }, 1500); // Match animation duration
    }
    
    startRollingAnimation() {
        // Add rolling class to trigger CSS animation
        this.dice.className = 'dice rolling';
        
        // Add some random intermediate rotations for more realistic effect
        const randomRotations = [
            'rotateX(180deg) rotateY(90deg)',
            'rotateX(360deg) rotateY(180deg)',
            'rotateX(540deg) rotateY(270deg)',
            'rotateX(720deg) rotateY(360deg)'
        ];
        
        let rotationIndex = 0;
        const rotationInterval = setInterval(() => {
            if (rotationIndex < randomRotations.length && this.isRolling) {
                rotationIndex++;
            } else {
                clearInterval(rotationInterval);
            }
        }, 300);
    }
    
    showResult() {
        // Remove rolling animation
        this.dice.classList.remove('rolling');
        
        // Show the correct face
        this.showFace(this.currentResult);
        
        // Update result display with animation
        setTimeout(() => {
            this.resultText.textContent = `You rolled a ${this.currentResult}!`;
            this.resultNumber.textContent = this.currentResult;
            this.resultNumber.classList.add('show', 'animate');
            
            // Add celebration effect for lucky numbers
            if (this.currentResult === 6) {
                this.celebrateResult();
            }
        }, 200);
        
        // Reset button state
        setTimeout(() => {
            this.isRolling = false;
            this.rollButton.disabled = false;
            this.rollButton.textContent = '🎲 Roll Again';
            this.rollButton.style.transform = '';
        }, 800);
    }
    
    showFace(number) {
        // Remove all face classes
        this.dice.className = 'dice';
        
        // Add the specific face class
        this.dice.classList.add(`show-${number}`);
        
        // Add a subtle settle animation
        setTimeout(() => {
            this.dice.style.transform += ' scale(1.05)';
            setTimeout(() => {
                this.dice.style.transform = this.dice.style.transform.replace(' scale(1.05)', '');
            }, 150);
        }, 100);
    }
    
    celebrateResult() {
        // Add celebration effect for rolling a 6
        this.resultNumber.style.color = 'var(--color-warning)';
        this.resultText.textContent = '🎉 Lucky six! 🎉';
        
        // Create confetti effect
        this.createConfetti();
        
        // Reset color after celebration
        setTimeout(() => {
            this.resultNumber.style.color = 'var(--color-primary)';
        }, 2000);
    }
    
    createConfetti() {
        // Simple confetti effect
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545'];
        const confettiContainer = document.createElement('div');
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(confettiContainer);
        
        // Create multiple confetti pieces
        for (let i = 0; i < 30; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: 50%;
                left: 50%;
                border-radius: 50%;
                animation: confettiFall ${1 + Math.random() * 2}s ease-out forwards;
                animation-delay: ${Math.random() * 0.5}s;
            `;
            confettiContainer.appendChild(confetti);
        }
        
        // Add confetti animation styles
        if (!document.querySelector('#confetti-styles')) {
            const style = document.createElement('style');
            style.id = 'confetti-styles';
            style.textContent = `
                @keyframes confettiFall {
                    0% {
                        transform: translate(-50%, -50%) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(${-200 + Math.random() * 400}px, 300px) rotate(720deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Clean up confetti after animation
        setTimeout(() => {
            document.body.removeChild(confettiContainer);
        }, 3000);
    }
    
    // Add keyboard support
    handleKeyPress(event) {
        if (event.code === 'Space' || event.code === 'Enter') {
            event.preventDefault();
            this.rollDice();
        }
    }
}

// Initialize the dice roller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const diceRoller = new DiceRoller();
    
    // Add keyboard support
    document.addEventListener('keydown', (event) => {
        diceRoller.handleKeyPress(event);
    });
    
    // Add some visual enhancements
    const addVisualEnhancements = () => {
        // Add subtle background animation
        let hue = 0;
        setInterval(() => {
            hue = (hue + 0.5) % 360;
            document.body.style.filter = `hue-rotate(${hue}deg)`;
        }, 100);
    };
    
    // Optional: Uncomment to add background color cycling
    // addVisualEnhancements();
});

// Add some additional utility functions
const utils = {
    // Generate random number between min and max (inclusive)
    randomBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // Add shake effect to an element
    shakeElement(element, duration = 500) {
        element.style.animation = `shake ${duration}ms ease-in-out`;
        setTimeout(() => {
            element.style.animation = '';
        }, duration);
    },
    
    // Create CSS animation for shake effect
    addShakeAnimation() {
        if (!document.querySelector('#shake-styles')) {
            const style = document.createElement('style');
            style.id = 'shake-styles';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
                    20%, 40%, 60%, 80% { transform: translateX(2px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
};

// Initialize shake animation styles
utils.addShakeAnimation();

// Export for potential future use
window.DiceRoller = DiceRoller;
window.diceUtils = utils;