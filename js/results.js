// Results Page JavaScript for QuizMaster
class QuizResults {
    constructor() {
        this.results = null;
        this.init();
    }

    init() {
        this.loadResults();
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('backToHome')?.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    loadResults() {
        // Get results from session storage
        const resultsData = sessionStorage.getItem('lastQuizResults');
        
        if (!resultsData) {
            this.showNoResults();
            return;
        }

        this.results = JSON.parse(resultsData);
        this.displayResults();
    }

    showNoResults() {
        const container = document.getElementById('resultsContent');
        container.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">
                    <i class="fas fa-question-circle"></i>
                </div>
                <h2>No Quiz Results Found</h2>
                <p>It looks like you haven't completed a quiz yet.</p>
                <a href="index.html" class="btn-primary">
                    <i class="fas fa-home"></i>
                    Go to Home
                </a>
            </div>
        `;
    }

    displayResults() {
        const container = document.getElementById('resultsContent');
        
        container.innerHTML = `
            <div class="results-header-section">
                <div class="category-badge">
                    <i class="fas fa-${this.getCategoryIcon(this.results.category)}"></i>
                    ${this.results.categoryName}
                </div>
                <h1>Quiz Results</h1>
                <div class="results-summary">
                    <div class="score-display">
                        <span class="score-number">${this.results.score}</span>
                        <span class="score-divider">/</span>
                        <span class="total-number">${this.results.totalQuestions}</span>
                    </div>
                    <div class="percentage-display ${this.getPerformanceClass(this.results.percentage)}">
                        ${this.results.percentage}%
                    </div>
                </div>
            </div>

            <div class="results-stats">
                <div class="stat-card correct">
                    <div class="stat-icon">
                        <i class="fas fa-check"></i>
                    </div>
                    <div class="stat-content">
                        <span class="stat-number">${this.results.score}</span>
                        <span class="stat-label">Correct Answers</span>
                    </div>
                </div>
                
                <div class="stat-card incorrect">
                    <div class="stat-icon">
                        <i class="fas fa-times"></i>
                    </div>
                    <div class="stat-content">
                        <span class="stat-number">${this.results.totalQuestions - this.results.score}</span>
                        <span class="stat-label">Incorrect Answers</span>
                    </div>
                </div>
                
                <div class="stat-card time">
                    <div class="stat-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="stat-content">
                        <span class="stat-number">${this.results.timeTaken}</span>
                        <span class="stat-label">Minutes Taken</span>
                    </div>
                </div>
                
                <div class="stat-card accuracy">
                    <div class="stat-icon">
                        <i class="fas fa-target"></i>
                    </div>
                    <div class="stat-content">
                        <span class="stat-number">${this.results.percentage}%</span>
                        <span class="stat-label">Accuracy</span>
                    </div>
                </div>
            </div>

            <div class="performance-analysis">
                <h3>Performance Analysis</h3>
                <div class="performance-content">
                    ${this.getPerformanceAnalysis()}
                </div>
            </div>

            <div class="detailed-results">
                <h3>Detailed Review</h3>
                <div class="questions-review">
                    ${this.generateDetailedReview()}
                </div>
            </div>

            <div class="results-actions">
                <button class="action-btn secondary" onclick="window.print()">
                    <i class="fas fa-print"></i>
                    Print Results
                </button>
                <button class="action-btn primary" onclick="this.retakeQuiz()">
                    <i class="fas fa-redo"></i>
                    Retake Quiz
                </button>
                <button class="action-btn success" onclick="window.location.href='index.html'">
                    <i class="fas fa-home"></i>
                    Back to Home
                </button>
            </div>
        `;
    }

    getCategoryIcon(category) {
        const icons = {
            'aptitude': 'calculator',
            'coding': 'code',
            'communication': 'comments',
            'general': 'globe'
        };
        return icons[category] || 'question';
    }

    getPerformanceClass(percentage) {
        if (percentage >= 90) return 'excellent';
        if (percentage >= 70) return 'good';
        if (percentage >= 50) return 'average';
        return 'needs-improvement';
    }

    getPerformanceAnalysis() {
        const percentage = this.results.percentage;
        const timeTaken = this.results.timeTaken;
        const avgTimePerQuestion = timeTaken / this.results.totalQuestions;

        let analysis = '';
        
        // Performance level analysis
        if (percentage >= 90) {
            analysis += '<div class="analysis-item excellent"><i class="fas fa-trophy"></i><strong>Excellent Performance!</strong> You have demonstrated mastery of this subject.</div>';
        } else if (percentage >= 70) {
            analysis += '<div class="analysis-item good"><i class="fas fa-thumbs-up"></i><strong>Good Performance!</strong> You have a solid understanding with room for minor improvements.</div>';
        } else if (percentage >= 50) {
            analysis += '<div class="analysis-item average"><i class="fas fa-chart-line"></i><strong>Average Performance.</strong> Focus on weak areas and practice more questions.</div>';
        } else {
            analysis += '<div class="analysis-item needs-improvement"><i class="fas fa-exclamation-triangle"></i><strong>Needs Improvement.</strong> Consider reviewing the fundamentals and practicing more.</div>';
        }

        // Time analysis
        if (avgTimePerQuestion < 1) {
            analysis += '<div class="analysis-item time-fast"><i class="fas fa-tachometer-alt"></i><strong>Quick Thinking!</strong> You answered questions efficiently.</div>';
        } else if (avgTimePerQuestion > 2) {
            analysis += '<div class="analysis-item time-slow"><i class="fas fa-clock"></i><strong>Take Your Time.</strong> Consider practicing to improve speed while maintaining accuracy.</div>';
        }

        // Category-specific tips
        analysis += this.getCategorySpecificTips();

        return analysis;
    }

    getCategorySpecificTips() {
        const category = this.results.category;
        const percentage = this.results.percentage;

        const tips = {
            'aptitude': {
                high: 'Great logical thinking! Consider exploring advanced mathematical concepts.',
                medium: 'Practice more numerical problems and logical reasoning puzzles.',
                low: 'Focus on basic arithmetic, algebra, and logical reasoning fundamentals.'
            },
            'coding': {
                high: 'Excellent programming knowledge! Consider contributing to open source projects.',
                medium: 'Practice data structures and algorithms on coding platforms.',
                low: 'Start with basic programming concepts and simple coding exercises.'
            },
            'communication': {
                high: 'Outstanding language skills! Consider writing or teaching opportunities.',
                medium: 'Expand vocabulary and practice grammar rules regularly.',
                low: 'Focus on basic grammar, reading comprehension, and vocabulary building.'
            },
            'general': {
                high: 'Impressive general knowledge! Stay updated with current affairs.',
                medium: 'Read newspapers, magazines, and educational content regularly.',
                low: 'Start with basic facts about history, science, and current events.'
            }
        };

        const level = percentage >= 70 ? 'high' : percentage >= 50 ? 'medium' : 'low';
        const tip = tips[category]?.[level] || 'Keep practicing and learning!';

        return `<div class="analysis-item tips"><i class="fas fa-lightbulb"></i><strong>Tip:</strong> ${tip}</div>`;
    }

    generateDetailedReview() {
        let reviewHTML = '';

        this.results.questions.forEach((question, index) => {
            const userAnswer = this.results.userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            const userAnswerText = userAnswer !== null ? question.options[userAnswer] : 'No answer';
            const correctAnswerText = question.options[question.correct];

            reviewHTML += `
                <div class="question-review ${isCorrect ? 'correct' : userAnswer !== null ? 'incorrect' : 'unanswered'}">
                    <div class="question-header">
                        <span class="question-number">Question ${index + 1}</span>
                        <span class="question-status">
                            <i class="fas fa-${isCorrect ? 'check-circle' : userAnswer !== null ? 'times-circle' : 'minus-circle'}"></i>
                            ${isCorrect ? 'Correct' : userAnswer !== null ? 'Incorrect' : 'Unanswered'}
                        </span>
                    </div>
                    
                    <div class="question-content">
                        <div class="question-text">${question.question}</div>
                        
                        <div class="answer-section">
                            <div class="user-answer">
                                <strong>Your Answer:</strong> 
                                <span class="${isCorrect ? 'correct-answer' : 'incorrect-answer'}">${userAnswerText}</span>
                            </div>
                            
                            ${!isCorrect ? `
                                <div class="correct-answer-display">
                                    <strong>Correct Answer:</strong> 
                                    <span class="correct-answer">${correctAnswerText}</span>
                                </div>
                            ` : ''}
                            
                            ${question.explanation ? `
                                <div class="explanation">
                                    <strong>Explanation:</strong> ${question.explanation}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;
        });

        return reviewHTML;
    }

    retakeQuiz() {
        if (confirm('Are you sure you want to retake this quiz?')) {
            sessionStorage.setItem('selectedCategory', this.results.category);
            window.location.href = 'quiz.html';
        }
    }
}

// Initialize results page
document.addEventListener('DOMContentLoaded', () => {
    new QuizResults();
});

// Add styles for results page
const resultsCSS = `
.results-container {
    min-height: 100vh;
    background-color: var(--bg-primary);
}

.results-header {
    background-color: var(--bg-card);
    border-bottom: 1px solid var(--border-color);
    padding: 1rem 2rem;
    display: flex;
    align-items: center;
    gap: 1rem;
}

.results-main {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
}

.no-results {
    text-align: center;
    padding: 4rem 2rem;
    color: var(--text-muted);
}

.no-results-icon {
    font-size: 4rem;
    margin-bottom: 2rem;
    color: var(--text-muted);
}

.results-header-section {
    text-align: center;
    margin-bottom: 3rem;
    padding: 2rem;
    background-color: var(--bg-card);
    border-radius: 1rem;
    border: 1px solid var(--border-color);
}

.category-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background-color: var(--primary-color);
    color: white;
    border-radius: 2rem;
    font-weight: 600;
    margin-bottom: 1rem;
}

.results-summary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    margin-top: 2rem;
}

.score-display {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
}

.score-number {
    font-size: 4rem;
    font-weight: 700;
    color: var(--primary-color);
}

.score-divider {
    font-size: 2rem;
    color: var(--text-muted);
}

.total-number {
    font-size: 2rem;
    color: var(--text-muted);
}

.percentage-display {
    font-size: 3rem;
    font-weight: 700;
    padding: 1rem 2rem;
    border-radius: 1rem;
}

.percentage-display.excellent {
    background-color: var(--secondary-color);
    color: white;
}

.percentage-display.good {
    background-color: var(--primary-color);
    color: white;
}

.percentage-display.average {
    background-color: var(--accent-color);
    color: white;
}

.percentage-display.needs-improvement {
    background-color: var(--danger-color);
    color: white;
}

.results-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3rem;
}

.stat-card {
    background-color: var(--bg-card);
    border-radius: 1rem;
    padding: 1.5rem;
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    gap: 1rem;
}

.stat-icon {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.25rem;
}

.stat-card.correct .stat-icon {
    background-color: var(--secondary-color);
}

.stat-card.incorrect .stat-icon {
    background-color: var(--danger-color);
}

.stat-card.time .stat-icon {
    background-color: var(--accent-color);
}

.stat-card.accuracy .stat-icon {
    background-color: var(--primary-color);
}

.stat-content {
    display: flex;
    flex-direction: column;
}

.stat-number {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
}

.stat-label {
    color: var(--text-muted);
    font-size: 0.875rem;
}

.performance-analysis,
.detailed-results {
    margin-bottom: 3rem;
}

.performance-analysis h3,
.detailed-results h3 {
    margin-bottom: 1.5rem;
    color: var(--text-primary);
}

.performance-content {
    background-color: var(--bg-card);
    border-radius: 1rem;
    padding: 1.5rem;
    border: 1px solid var(--border-color);
}

.analysis-item {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    margin-bottom: 1rem;
    padding: 1rem;
    border-radius: 0.5rem;
    background-color: var(--bg-secondary);
}

.analysis-item:last-child {
    margin-bottom: 0;
}

.analysis-item i {
    margin-top: 0.125rem;
    flex-shrink: 0;
}

.analysis-item.excellent i {
    color: var(--secondary-color);
}

.analysis-item.good i {
    color: var(--primary-color);
}

.analysis-item.average i {
    color: var(--accent-color);
}

.analysis-item.needs-improvement i {
    color: var(--danger-color);
}

.questions-review {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.question-review {
    background-color: var(--bg-card);
    border-radius: 1rem;
    border: 1px solid var(--border-color);
    overflow: hidden;
}

.question-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
    background-color: var(--bg-secondary);
    border-bottom: 1px solid var(--border-color);
}

.question-number {
    font-weight: 600;
    color: var(--text-primary);
}

.question-status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
}

.question-review.correct .question-status {
    color: var(--secondary-color);
}

.question-review.incorrect .question-status {
    color: var(--danger-color);
}

.question-review.unanswered .question-status {
    color: var(--text-muted);
}

.question-content {
    padding: 1.5rem;
}

.question-text {
    font-size: 1.125rem;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
    line-height: 1.6;
}

.answer-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.user-answer,
.correct-answer-display {
    padding: 0.75rem;
    border-radius: 0.5rem;
    background-color: var(--bg-secondary);
}

.correct-answer {
    color: var(--secondary-color);
    font-weight: 600;
}

.incorrect-answer {
    color: var(--danger-color);
    font-weight: 600;
}

.explanation {
    padding: 1rem;
    background-color: var(--bg-tertiary);
    border-radius: 0.5rem;
    border-left: 4px solid var(--primary-color);
    font-style: italic;
    color: var(--text-secondary);
}

.results-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-top: 3rem;
}

.action-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    min-width: 150px;
    justify-content: center;
}

.action-btn.primary {
    background-color: var(--primary-color);
    color: white;
}

.action-btn.secondary {
    background-color: var(--bg-secondary);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
}

.action-btn.success {
    background-color: var(--secondary-color);
    color: white;
}

.action-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background-color: var(--primary-color);
    color: white;
    text-decoration: none;
    border-radius: 0.5rem;
    font-weight: 600;
    transition: all 0.2s;
}

.btn-primary:hover {
    background-color: var(--primary-dark);
    transform: translateY(-2px);
}

@media (max-width: 768px) {
    .results-main {
        padding: 1rem;
    }
    
    .results-summary {
        flex-direction: column;
        gap: 1rem;
    }
    
    .score-number {
        font-size: 3rem;
    }
    
    .percentage-display {
        font-size: 2rem;
    }
    
    .results-stats {
        grid-template-columns: 1fr;
    }
    
    .question-header {
        flex-direction: column;
        gap: 0.5rem;
        text-align: center;
    }
    
    .results-actions {
        flex-direction: column;
        align-items: center;
    }
    
    .action-btn {
        width: 100%;
        max-width: 300px;
    }
}

@media print {
    .results-actions {
        display: none;
    }
    
    .results-header {
        background: white !important;
        border: none !important;
    }
    
    body {
        background: white !important;
    }
}
`;

// Add styles to document
const style = document.createElement('style');
style.textContent = resultsCSS;
document.head.appendChild(style);