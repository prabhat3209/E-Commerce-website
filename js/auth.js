// ===================================
// AUTH MODULE - User Authentication
// ===================================

const AuthService = {
    currentUser: null,

    // Initialize auth state from localStorage
    init() {
        const sessionUser = localStorage.getItem('currentUser');
        if (sessionUser) {
            this.currentUser = JSON.parse(sessionUser);
        }
    },

    // Register new user
    register(userData) {
        const users = DataService.getUsers();

        // Check if email already exists
        if (users.find(u => u.email === userData.email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Create new user
        const newUser = {
            id: `user_${Date.now()}`,
            name: userData.name,
            email: userData.email,
            password: userData.password, // In production, hash this
            phone: userData.phone || '',
            createdAt: new Date()
        };

        DataService.addUser(newUser);

        // Auto-login after registration
        this.currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        return { success: true, user: newUser };
    },

    // Login user
    login(email, password) {
        const users = DataService.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user };
        }

        return { success: false, message: 'Invalid email or password' };
    },

    // Logout user
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    },

    // Check if user is logged in
    isAuthenticated() {
        return this.currentUser !== null;
    },

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    },

    // Update user profile
    updateProfile(updates) {
        if (!this.currentUser) return { success: false, message: 'Not authenticated' };

        const users = DataService.getUsers();
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);

        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            this.currentUser = users[userIndex];
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            return { success: true, user: this.currentUser };
        }

        return { success: false, message: 'User not found' };
    }
};

// Export
window.AuthService = AuthService;
