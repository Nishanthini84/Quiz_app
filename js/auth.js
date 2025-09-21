// Authentication System for QuizMaster
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.users = this.loadUsers();
        this.init();
    }

    init() {
        // Check if user is already logged in
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        } else {
            this.showAuthModal();
        }

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Modal controls
        document.getElementById('closeModal')?.addEventListener('click', () => {
            if (this.currentUser) {
                this.hideAuthModal();
            }
        });

        // Form switching
        document.getElementById('showSignup')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showSignupForm();
        });

        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });

        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('signupForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup();
        });

        // Logout
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // User profile click
        document.getElementById('userProfile')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showUserProfile();
        });
    }

    loadUsers() {
        const users = localStorage.getItem('quizUsers');
        return users ? JSON.parse(users) : [];
    }

    saveUsers() {
        localStorage.setItem('quizUsers', JSON.stringify(this.users));
    }

    showAuthModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    hideAuthModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    showLoginForm() {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('signupForm').style.display = 'none';
        document.getElementById('modalTitle').textContent = 'Welcome Back!';
    }

    showSignupForm() {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('signupForm').style.display = 'block';
        document.getElementById('modalTitle').textContent = 'Join QuizMaster';
    }

    handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.updateUI();
            this.hideAuthModal();
            this.showMessage(`Welcome back, ${user.name}!`, 'success');
        } else {
            this.showMessage('Invalid email or password', 'error');
        }
    }

    handleSignup() {
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const userType = document.getElementById('userType').value;

        if (!name || !email || !password || !userType) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        if (password.length < 6) {
            this.showMessage('Password must be at least 6 characters long', 'error');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            this.showMessage('Email already exists', 'error');
            return;
        }

        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password,
            userType,
            joinDate: new Date().toISOString(),
            quizHistory: [],
            totalScore: 0,
            quizzesCompleted: 0
        };

        this.users.push(newUser);
        this.saveUsers();
        this.currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        this.updateUI();
        this.hideAuthModal();
        this.showMessage(`Welcome to QuizMaster, ${newUser.name}!`, 'success');
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        this.showAuthModal();
        this.showMessage('Logged out successfully', 'info');
    }

    updateUI() {
        const userNameElement = document.getElementById('userName');
        const logoutBtn = document.getElementById('logoutBtn');
        const userProfile = document.getElementById('userProfile');

        if (this.currentUser) {
            if (userNameElement) {
                userNameElement.textContent = this.currentUser.name;
            }
            if (logoutBtn) {
                logoutBtn.style.display = 'block';
            }
            if (userProfile) {
                userProfile.style.display = 'flex';
            }
        } else {
            if (userNameElement) {
                userNameElement.textContent = 'Guest';
            }
            if (logoutBtn) {
                logoutBtn.style.display = 'none';
            }
        }
    }

    showUserProfile() {
        if (!this.currentUser) return;

        const profileInfo = `
            <div class="user-profile-modal">
                <div class="profile-content">
                    <h3>User Profile</h3>
                    <div class="profile-details">
                        <p><strong>Name:</strong> ${this.currentUser.name}</p>
                        <p><strong>Email:</strong> ${this.currentUser.email}</p>
                        <p><strong>Type:</strong> ${this.currentUser.userType}</p>
                        <p><strong>Join Date:</strong> ${new Date(this.currentUser.joinDate).toLocaleDateString()}</p>
                        <p><strong>Quizzes Completed:</strong> ${this.currentUser.quizzesCompleted}</p>
                        <p><strong>Total Score:</strong> ${this.currentUser.totalScore}</p>
                    </div>
                    <button onclick="authManager.closeProfileModal()" class="close-profile-btn">Close</button>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', profileInfo);
    }

    closeProfileModal() {
        const modal = document.querySelector('.user-profile-modal');
        if (modal) {
            modal.remove();
        }
    }

    showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.auth-message');
        existingMessages.forEach(msg => msg.remove());

        const messageElement = document.createElement('div');
        messageElement.className = `auth-message ${type}`;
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

    getCurrentUser() {
        return this.currentUser;
    }

    updateUserStats(category, score, totalQuestions, timeTaken) {
        if (!this.currentUser) return;

        const quizRecord = {
            id: Date.now().toString(),
            category,
            score,
            totalQuestions,
            percentage: Math.round((score / totalQuestions) * 100),
            timeTaken,
            date: new Date().toISOString()
        };

        this.currentUser.quizHistory.push(quizRecord);
        this.currentUser.totalScore += score;
        this.currentUser.quizzesCompleted++;

        // Update in users array
        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex !== -1) {
            this.users[userIndex] = this.currentUser;
        }

        // Save to localStorage
        this.saveUsers();
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }

    getLeaderboard() {
        return this.users
            .filter(user => user.quizzesCompleted > 0)
            .map(user => ({
                name: user.name,
                userType: user.userType,
                totalScore: user.totalScore,
                quizzesCompleted: user.quizzesCompleted,
                averageScore: Math.round(user.totalScore / user.quizzesCompleted),
                bestQuiz: user.quizHistory.reduce((best, current) => 
                    current.percentage > (best?.percentage || 0) ? current : best, null)
            }))
            .sort((a, b) => b.totalScore - a.totalScore)
            .slice(0, 10); // Top 10
    }
}

// Initialize authentication manager
const authManager = new AuthManager();