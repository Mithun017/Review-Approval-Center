import {
    auth,
    db,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    doc,
    setDoc,
    getDoc,
    Timestamp
} from './firebase-config.js';

class AuthManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthState();
    }

    setupEventListeners() {
        // Toggle Forms
        const showRegister = document.getElementById('showRegister');
        const showLogin = document.getElementById('showLogin');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        if (showRegister) {
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                loginForm.classList.add('hidden');
                registerForm.classList.remove('hidden');
            });
        }

        if (showLogin) {
            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                registerForm.classList.add('hidden');
                loginForm.classList.remove('hidden');
            });
        }

        // Login Submit
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Register Submit
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleLogout();
            });
        }
    }

    async handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            this.showMessage('Signing in...', 'info');
            await signInWithEmailAndPassword(auth, email, password);
            // Redirect handled by onAuthStateChanged
        } catch (error) {
            this.showMessage(error.message, 'error');
        }
    }

    async handleRegister() {
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const dept = document.getElementById('regDept').value;
        const role = document.getElementById('regRole').value;
        const password = document.getElementById('regPassword').value;

        try {
            this.showMessage('Creating account...', 'info');
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Create User Profile in Firestore
            await setDoc(doc(db, 'users', user.uid), {
                uid: user.uid,
                displayName: name,
                email: email,
                department: dept,
                role: role,
                createdAt: Timestamp.now(),
                status: 'active'
            });

            // If Approver, add to Approvers Directory (Simplified logic)
            if (role === 'Approver') {
                await setDoc(doc(db, 'approvers', user.uid), {
                    userId: user.uid,
                    displayName: name,
                    department: dept,
                    role: 'Manager', // Default
                    approvalLimit: 5000, // Default limit
                    isActive: true
                });
            }

            this.showMessage('Account created! Redirecting...', 'success');
            // Redirect handled by onAuthStateChanged

        } catch (error) {
            this.showMessage(error.message, 'error');
        }
    }

    async handleLogout() {
        try {
            await signOut(auth);
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Logout error:', error);
        }
    }

    checkAuthState() {
        onAuthStateChanged(auth, async (user) => {
            const currentPage = window.location.pathname.split('/').pop();
            const isAuthPage = currentPage === 'index.html' || currentPage === '';

            if (user) {
                if (isAuthPage) {
                    window.location.href = 'dashboard.html';
                }
            } else {
                if (!isAuthPage) {
                    window.location.href = 'index.html';
                }
            }
        });
    }

    showMessage(msg, type) {
        const msgDiv = document.getElementById('authMessage');
        if (msgDiv) {
            msgDiv.textContent = msg;
            msgDiv.className = `mt-4 text-center status-${type === 'error' ? 'rejected' : 'approved'}`;
            msgDiv.classList.remove('hidden');
        } else {
            console.log(`[${type}] ${msg}`);
        }
    }
}

const authManager = new AuthManager();
export { authManager };
