// Quiz Engine for QuizMaster
class QuizEngine {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.questions = [];
        this.userAnswers = [];
        this.score = 0;
        this.timer = null;
        this.timeLeft = 30; // seconds per question
        this.quizStartTime = null;
        this.usedQuestionIds = this.getUsedQuestionIds();
        this.init();
    }

    init() {
        // Get category from session storage or set a default for testing
        let category = sessionStorage.getItem('selectedCategory');
        
        if (!category) {
            // For testing, set a default category
            category = 'aptitude';
            sessionStorage.setItem('selectedCategory', category);
            console.log('No category found in sessionStorage, using default: aptitude');
        }

        console.log('Initializing quiz for category:', category);

        this.currentQuiz = {
            category: category,
            categoryName: this.getCategoryDisplayName(category),
            questionCount: 20,
            timePerQuestion: 30
        };

        this.setupEventListeners();
        this.loadQuiz();
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('backBtn')?.addEventListener('click', () => {
            this.confirmExit();
        });

        document.getElementById('prevBtn')?.addEventListener('click', () => {
            this.previousQuestion();
        });

        document.getElementById('nextBtn')?.addEventListener('click', () => {
            this.nextQuestion();
        });

        document.getElementById('submitBtn')?.addEventListener('click', () => {
            this.submitQuiz();
        });

        // Prevent page refresh during quiz
        window.addEventListener('beforeunload', (e) => {
            if (this.currentQuiz && this.currentQuestionIndex < this.questions.length) {
                e.preventDefault();
                e.returnValue = 'Are you sure you want to leave? Your progress will be lost.';
            }
        });
    }

    getCategoryDisplayName(category) {
        const categoryNames = {
            'aptitude': 'Aptitude',
            'coding': 'Coding',
            'communication': 'Communication', 
            'general': 'General Knowledge'
        };
        return categoryNames[category] || category;
    }

    getUsedQuestionIds() {
        const used = localStorage.getItem(`usedQuestions_${sessionStorage.getItem('selectedCategory')}`);
        return used ? JSON.parse(used) : [];
    }

    saveUsedQuestionIds() {
        const questionIds = this.questions.map(q => q.id);
        localStorage.setItem(`usedQuestions_${this.currentQuiz.category}`, JSON.stringify(questionIds));
    }

    async loadQuiz() {
        try {
            console.log('Loading quiz for category:', this.currentQuiz.category);
            
            // Show loading, hide content
            const loadingElement = document.getElementById('loadingState');
            const contentElement = document.getElementById('quizContent');
            
            if (loadingElement) loadingElement.style.display = 'block';
            if (contentElement) contentElement.style.display = 'none';

            // Debug: Check if functions exist
            console.log('getRandomQuestions type:', typeof getRandomQuestions);
            console.log('questionDatabase type:', typeof questionDatabase);
            
            if (typeof getRandomQuestions === 'undefined') {
                throw new Error('getRandomQuestions function not available');
            }

            if (typeof questionDatabase === 'undefined') {
                throw new Error('questionDatabase not available');
            }

            console.log('Getting questions for category:', this.currentQuiz.category);
            
            // Get random questions
            this.questions = getRandomQuestions(
                this.currentQuiz.category, 
                this.currentQuiz.questionCount,
                this.usedQuestionIds
            );

            console.log('Retrieved questions:', this.questions.length);

            if (this.questions.length === 0) {
                this.showMessage('No questions available for this category.', 'error');
                return;
            }

            // Initialize user answers array
            this.userAnswers = new Array(this.questions.length).fill(null);

            // Update UI
            const categoryNameElement = document.getElementById('categoryName');
            if (categoryNameElement) {
                categoryNameElement.textContent = this.currentQuiz.categoryName;
            }
            
            // Hide loading, show content
            if (loadingElement) loadingElement.style.display = 'none';
            if (contentElement) contentElement.style.display = 'block';

            // Start quiz
            this.quizStartTime = Date.now();
            this.displayQuestion();
            this.startTimer();

        } catch (error) {
            console.error('Error loading quiz:', error);
            
            // Hide loading
            const loadingElement = document.getElementById('loadingState');
            if (loadingElement) loadingElement.style.display = 'none';
            
            // Show error in content area
            const contentElement = document.getElementById('quizContent');
            if (contentElement) {
                contentElement.style.display = 'block';
                contentElement.innerHTML = `
                    <div style="text-align: center; padding: 2rem; color: #e74c3c;">
                        <h3>Quiz Loading Error</h3>
                        <p>${error.message}</p>
                        <p>Please try refreshing the page or go back to home.</p>
                        <button onclick="window.location.href='index.html'" style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                            Back to Home
                        </button>
                    </div>
                `;
            }
        }
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) return;

        // Update question info
        document.getElementById('questionText').textContent = question.question;
        document.getElementById('questionType').textContent = 'Multiple Choice';
        document.getElementById('questionDifficulty').textContent = question.difficulty || 'Medium';

        // Update progress
        document.getElementById('questionCounter').textContent = 
            `${this.currentQuestionIndex + 1} / ${this.questions.length}`;
        
        const progressPercent = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progressPercent}%`;

        // Display options
        this.displayOptions(question);

        // Update navigation buttons
        this.updateNavigationButtons();

        // Reset timer
        this.resetTimer();
    }

    displayOptions(question) {
        const optionsSection = document.getElementById('optionsSection');
        optionsSection.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionElement = document.createElement('button');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <span class="option-label">${String.fromCharCode(65 + index)}.</span>
                ${option}
            `;

            // Check if this option was previously selected
            if (this.userAnswers[this.currentQuestionIndex] === index) {
                optionElement.classList.add('selected');
            }

            optionElement.addEventListener('click', () => {
                this.selectOption(index);
            });

            optionsSection.appendChild(optionElement);
        });
    }

    selectOption(optionIndex) {
        // Remove selection from all options
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Select current option
        document.querySelectorAll('.option')[optionIndex].classList.add('selected');

        // Save answer
        this.userAnswers[this.currentQuestionIndex] = optionIndex;

        // Enable next button
        document.getElementById('nextBtn').disabled = false;

        // Show feedback immediately
        this.showQuestionFeedback(optionIndex);
    }

    showQuestionFeedback(selectedIndex) {
        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedIndex === question.correct;
        
        // Mark options as correct/incorrect
        document.querySelectorAll('.option').forEach((opt, index) => {
            if (index === question.correct) {
                opt.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                opt.classList.add('incorrect');
            }
        });

        // Show feedback modal
        const feedbackModal = document.getElementById('feedbackModal');
        const feedbackIcon = document.getElementById('feedbackIcon');
        const feedbackText = document.getElementById('feedbackText');
        const correctAnswer = document.getElementById('correctAnswer');
        const correctAnswerText = document.getElementById('correctAnswerText');
        const explanation = document.getElementById('explanation');

        if (isCorrect) {
            feedbackIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
            feedbackIcon.className = 'feedback-icon correct';
            feedbackText.textContent = 'Correct!';
            correctAnswer.style.display = 'none';
        } else {
            feedbackIcon.innerHTML = '<i class="fas fa-times-circle"></i>';
            feedbackIcon.className = 'feedback-icon incorrect';
            feedbackText.textContent = 'Incorrect!';
            correctAnswer.style.display = 'block';
            correctAnswerText.textContent = question.options[question.correct];
        }

        if (question.explanation) {
            explanation.style.display = 'block';
            explanation.textContent = question.explanation;
        } else {
            explanation.style.display = 'none';
        }

        feedbackModal.style.display = 'block';

        // Auto-hide feedback after 3 seconds
        setTimeout(() => {
            feedbackModal.style.display = 'none';
        }, 3000);
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        // Previous button
        prevBtn.disabled = this.currentQuestionIndex === 0;

        // Next/Submit button
        const isLastQuestion = this.currentQuestionIndex === this.questions.length - 1;
        const hasAnswer = this.userAnswers[this.currentQuestionIndex] !== null;

        if (isLastQuestion) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'flex';
            submitBtn.disabled = !hasAnswer;
        } else {
            nextBtn.style.display = 'flex';
            submitBtn.style.display = 'none';
            nextBtn.disabled = !hasAnswer;
        }
    }

    startTimer() {
        this.timeLeft = this.currentQuiz.timePerQuestion;
        this.updateTimerDisplay();

        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();

            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    resetTimer() {
        if (this.timer) {
            clearInterval(this.timer);
        }
        this.startTimer();
    }

    updateTimerDisplay() {
        const timerElement = document.getElementById('timer');
        const timeLeftElement = document.getElementById('timeLeft');
        
        timeLeftElement.textContent = this.timeLeft;

        // Change timer color based on time left
        timerElement.className = 'timer';
        if (this.timeLeft <= 10) {
            timerElement.classList.add('danger');
        } else if (this.timeLeft <= 20) {
            timerElement.classList.add('warning');
        }
    }

    timeUp() {
        clearInterval(this.timer);
        
        // If no answer selected, move to next question
        if (this.userAnswers[this.currentQuestionIndex] === null) {
            this.showMessage('Time\'s up! Moving to next question.', 'warning');
            setTimeout(() => {
                this.nextQuestion();
            }, 1500);
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }

    calculateScore() {
        this.score = 0;
        this.userAnswers.forEach((answer, index) => {
            if (answer === this.questions[index].correct) {
                this.score++;
            }
        });
        return this.score;
    }

    submitQuiz() {
        if (confirm('Are you sure you want to submit the quiz?')) {
            clearInterval(this.timer);
            this.finishQuiz();
        }
    }

    finishQuiz() {
        const finalScore = this.calculateScore();
        const totalQuestions = this.questions.length;
        const percentage = Math.round((finalScore / totalQuestions) * 100);
        const timeTaken = Math.round((Date.now() - this.quizStartTime) / 1000 / 60); // minutes

        // Save used question IDs
        this.saveUsedQuestionIds();

        // Update user stats
        const currentUser = authManager?.getCurrentUser();
        if (currentUser) {
            authManager.updateUserStats(
                this.currentQuiz.category,
                finalScore,
                totalQuestions,
                timeTaken
            );
        }

        // Store quiz results
        const quizResults = {
            category: this.currentQuiz.category,
            categoryName: this.currentQuiz.categoryName,
            score: finalScore,
            totalQuestions: totalQuestions,
            percentage: percentage,
            timeTaken: timeTaken,
            questions: this.questions,
            userAnswers: this.userAnswers,
            date: new Date().toISOString()
        };

        sessionStorage.setItem('lastQuizResults', JSON.stringify(quizResults));

        // Show summary
        this.showQuizSummary(quizResults);
    }

    showQuizSummary(results) {
        const summaryElement = document.getElementById('quizSummary');
        
        // Update summary content
        document.getElementById('finalScore').textContent = results.score;
        document.getElementById('totalQuestions').textContent = results.totalQuestions;
        document.getElementById('scorePercentage').textContent = `${results.percentage}%`;
        document.getElementById('correctAnswers').textContent = results.score;
        document.getElementById('incorrectAnswers').textContent = results.totalQuestions - results.score;
        document.getElementById('timeTaken').textContent = results.timeTaken;
        document.getElementById('accuracy').textContent = `${results.percentage}%`;

        // Performance message
        const performanceMessage = document.getElementById('performanceMessage');
        if (results.percentage >= 90) {
            performanceMessage.innerHTML = '<h4>🏆 Excellent!</h4><p>Outstanding performance! You\'ve mastered this topic.</p>';
        } else if (results.percentage >= 70) {
            performanceMessage.innerHTML = '<h4>👍 Good Job!</h4><p>Well done! You have a solid understanding of the material.</p>';
        } else if (results.percentage >= 50) {
            performanceMessage.innerHTML = '<h4>📚 Keep Learning!</h4><p>You\'re on the right track. Review the topics and try again.</p>';
        } else {
            performanceMessage.innerHTML = '<h4>💪 Practice More!</h4><p>Don\'t give up! Review the material and practice more.</p>';
        }

        // Setup summary buttons
        document.getElementById('reviewAnswers').onclick = () => this.reviewAnswers();
        document.getElementById('retakeQuiz').onclick = () => this.retakeQuiz();
        document.getElementById('backToCategories').onclick = () => this.backToHome();

        summaryElement.style.display = 'flex';
    }

    reviewAnswers() {
        // Store current results and redirect to results page
        window.location.href = 'results.html';
    }

    retakeQuiz() {
        // Reset quiz state
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        
        // Hide summary
        document.getElementById('quizSummary').style.display = 'none';
        
        // Reload quiz with new questions
        this.loadQuiz();
    }

    backToHome() {
        sessionStorage.removeItem('selectedCategory');
        window.location.href = 'index.html';
    }

    confirmExit() {
        if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
            this.backToHome();
        }
    }

    showMessage(message, type = 'info') {
        // Create message element
        const messageElement = document.createElement('div');
        messageElement.className = `quiz-message ${type}`;
        messageElement.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(messageElement);

        // Auto remove after 3 seconds
        setTimeout(() => {
            messageElement.remove();
        }, 3000);
    }
}

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure all scripts are loaded
    setTimeout(() => {
        // Check if required functions exist
        if (typeof getRandomQuestions === 'undefined') {
            console.error('getRandomQuestions function not found. Please ensure questions.js is loaded.');
            alert('Error: Question database not loaded. Please refresh the page.');
            return;
        }

        // Check if user is logged in (if authManager is available)
        if (typeof authManager !== 'undefined') {
            const currentUser = authManager.getCurrentUser();
            if (!currentUser) {
                alert('Please log in to take a quiz.');
                window.location.href = 'index.html';
                return;
            }
        }

        // Initialize quiz engine
        try {
            new QuizEngine();
        } catch (error) {
            console.error('Error initializing quiz:', error);
            alert('Error loading quiz. Please try refreshing the page.');
        }
    }, 100); // Small delay to ensure scripts are loaded
});

// Add CSS for quiz messages
const quizMessageCSS = `
.quiz-message {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    color: white;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    z-index: 1001;
    animation: slideInRight 0.3s ease-out;
    max-width: 300px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.quiz-message.success {
    background-color: #10b981;
}

.quiz-message.error {
    background-color: #ef4444;
}

.quiz-message.warning {
    background-color: #f97316;
}

.quiz-message.info {
    background-color: #2563eb;
}
`;

// Add styles to head
const style = document.createElement('style');
style.textContent = quizMessageCSS;
document.head.appendChild(style);