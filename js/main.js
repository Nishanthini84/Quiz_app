// Main Application JavaScript for QuizMaster
class QuizMasterApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadLeaderboard();
        this.setupDarkMode();
    }

    setupEventListeners() {
        // Category selection
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            const startBtn = card.querySelector('.start-quiz-btn');
            startBtn?.addEventListener('click', (e) => {
                e.stopPropagation();
                const category = card.dataset.category;
                this.startQuiz(category);
            });
        });

        // Dark mode toggle
        document.getElementById('darkModeToggle')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleDarkMode();
        });
    }

    startQuiz(category) {
        // Check if user is logged in
        const currentUser = authManager.getCurrentUser();
        if (!currentUser) {
            authManager.showMessage('Please log in to start a quiz', 'error');
            authManager.showAuthModal();
            return;
        }

        // Save selected category and redirect to quiz page
        sessionStorage.setItem('selectedCategory', category);
        window.location.href = 'quiz.html';
    }

    loadLeaderboard() {
        const leaderboardList = document.getElementById('leaderboardList');
        if (!leaderboardList) return;

        const leaderboard = authManager.getLeaderboard();
        
        if (leaderboard.length === 0) {
            leaderboardList.innerHTML = `
                <div class="empty-leaderboard">
                    <i class="fas fa-trophy"></i>
                    <p>No scores yet. Be the first to complete a quiz!</p>
                </div>
            `;
            return;
        }

        leaderboardList.innerHTML = leaderboard.map((entry, index) => {
            const rank = index + 1;
            const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
            
            return `
                <div class="leaderboard-entry ${rank <= 3 ? 'top-three' : ''}">
                    <span class="rank">${medal}</span>
                    <span class="player-info">
                        <span class="player-name">${entry.name}</span>
                        <small class="player-type">${entry.userType}</small>
                    </span>
                    <span class="category-info">
                        ${entry.bestQuiz ? entry.bestQuiz.category : 'Mixed'}
                    </span>
                    <span class="score-info">
                        <span class="total-score">${entry.totalScore}</span>
                        <small class="avg-score">Avg: ${entry.averageScore}</small>
                    </span>
                </div>
            `;
        }).join('');
    }

    setupDarkMode() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            document.body.classList.add('dark-theme');
            this.updateDarkModeIcon(true);
        }
    }

    toggleDarkMode() {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        this.updateDarkModeIcon(isDark);
    }

    updateDarkModeIcon(isDark) {
        const darkModeToggle = document.getElementById('darkModeToggle');
        const icon = darkModeToggle?.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    // Utility method to get category display name
    getCategoryDisplayName(category) {
        const categoryNames = {
            'aptitude': 'Aptitude',
            'coding': 'Coding',
            'communication': 'Communication',
            'general': 'General Knowledge'
        };
        return categoryNames[category] || category;
    }

    // Refresh leaderboard (can be called after quiz completion)
    refreshLeaderboard() {
        this.loadLeaderboard();
    }
}

// Category information
const categoryInfo = {
    aptitude: {
        name: 'Aptitude',
        description: 'Math, Logic & Puzzles',
        icon: 'fas fa-calculator',
        questionCount: 40,
        difficulty: 'Mixed Difficulty',
        topics: ['Mathematics', 'Logical Reasoning', 'Numerical Ability', 'Problem Solving']
    },
    coding: {
        name: 'Coding',
        description: 'Algorithms & Data Structures',
        icon: 'fas fa-code',
        questionCount: 35,
        difficulty: 'Intermediate',
        topics: ['Data Structures', 'Algorithms', 'Programming Logic', 'Code Output']
    },
    communication: {
        name: 'Communication',
        description: 'English Grammar & Vocabulary',
        icon: 'fas fa-comments',
        questionCount: 30,
        difficulty: 'All Levels',
        topics: ['Grammar', 'Vocabulary', 'Sentence Formation', 'Reading Comprehension']
    },
    general: {
        name: 'General Knowledge',
        description: 'History, Science & Current Affairs',
        icon: 'fas fa-globe',
        questionCount: 45,
        difficulty: 'Mixed',
        topics: ['History', 'Geography', 'Science', 'Current Affairs']
    }
};

// Animation utilities
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.category-card, .stat-item').forEach(el => {
        observer.observe(el);
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const app = new QuizMasterApp();
    animateOnScroll();
    
    // Add some interactive effects
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});