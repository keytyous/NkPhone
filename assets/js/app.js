// =============================================
// 🚀 FONCTIONS GLOBALES - NK PHONE
// =============================================

// =============================================
// 🔐 AUTHENTIFICATION
// =============================================

function isLoggedIn() {
    return !!localStorage.getItem('user_uid');
}

function isAdmin() {
    return localStorage.getItem('user_role') === 'admin';
}

function getCurrentUser() {
    return {
        uid: localStorage.getItem('user_uid'),
        email: localStorage.getItem('user_email'),
        nom: localStorage.getItem('user_nom'),
        role: localStorage.getItem('user_role')
    };
}

function logoutUser() {
    auth.signOut();
    localStorage.clear();
    window.location.href = 'login.html';
}

// =============================================
// 📋 METTRE À JOUR LA NAVIGATION
// =============================================

function updateNav() {
    const nav = document.getElementById('navUser');
    if (!nav) return;
    
    if (isLoggedIn()) {
        const user = getCurrentUser();
        const nom = user.nom || 'Compte';
        const role = user.role;
        
        let adminLink = '';
        if (role === 'admin') {
            adminLink = `<li><a class="dropdown-item" href="dashboard.html"><i class="bi bi-gear"></i> Administration</a></li><li><hr class="dropdown-divider"></li>`;
        }
        
        nav.innerHTML = `
            <div class="d-flex align-items-center gap-2">
                <a class="nav-link" href="#"><i class="bi bi-cart"></i> <span class="badge bg-danger">0</span></a>
                <div class="dropdown">
                    <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                        <i class="bi bi-person-circle"></i> ${nom}
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        ${adminLink}
                        <li><a class="dropdown-item" href="#"><i class="bi bi-person"></i> Profil</a></li>
                        <li><a class="dropdown-item" href="#"><i class="bi bi-clock-history"></i> Commandes</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-danger" href="#" onclick="logoutUser()"><i class="bi bi-box-arrow-right"></i> Déconnexion</a></li>
                    </ul>
                </div>
            </div>
        `;
    } else {
        nav.innerHTML = `
            <div class="d-flex align-items-center gap-2">
                <a class="btn btn-nav btn-nav-outline" href="login.html">
                    <i class="bi bi-box-arrow-in-right"></i> Connexion
                </a>
                <a class="btn btn-nav btn-nav-primary" href="register.html">
                    <i class="bi bi-person-plus"></i> Inscription
                </a>
            </div>
        `;
    }
}

// =============================================
// 🔄 ÉCOUTEUR D'AUTHENTIFICATION
// =============================================

auth.onAuthStateChanged(async (user) => {
    if (user) {
        try {
            const doc = await db.collection('users').doc(user.uid).get();
            if (doc.exists) {
                const data = doc.data();
                localStorage.setItem('user_uid', user.uid);
                localStorage.setItem('user_email', user.email);
                localStorage.setItem('user_nom', data.nom);
                localStorage.setItem('user_role', data.role);
                console.log('👤 Connecté:', data.nom);
            }
        } catch (e) {
            console.error('Erreur:', e);
        }
    } else {
        console.log('👤 Déconnecté');
    }
    updateNav();
});

console.log('🚀 App NK Phone prête');