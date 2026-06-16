// ==================== FUNCTION: Toggle Password Visibility ====================
function togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    if (input.type === 'password') {
        input.type = 'text';
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>';
    } else {
        input.type = 'password';
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>';
    }
}

// ==================== FUNCTION: Show Input Error ====================
function showInputError(elementId, msg) {
    const errorText = document.getElementById(elementId);
    errorText.innerText = msg;
    errorText.classList.remove('hidden');
}

// ==================== FUNCTION: Handle Registration Validation ====================
function handleRegistration() {
    document.querySelectorAll('.error-msg').forEach(el => el.classList.add('hidden'));

    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirmPass = document.getElementById('reg-confirm').value;
    const terms = document.getElementById('terms').checked;
    
    let hasError = false;

    // Auto-Tagging validation constraint (Block # from manual entry)
    if (!username) {
        showInputError('err-reg-username', 'Username is required.');
        hasError = true;
    } else if (username.includes('#')) {
        showInputError('err-reg-username', 'Do not include #. System auto-generates your tag.');
        hasError = true;
    }

    // Email constraint
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showInputError('err-reg-email', 'Email is required.');
        hasError = true;
    } else if (!emailRegex.test(email)) {
        showInputError('err-reg-email', 'Enter a valid email (e.g. user@domain.com).');
        hasError = true;
    }

    // Password rule constraint
    const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).+$/;
    if (!password) {
        showInputError('err-reg-password', 'Password is required.');
        hasError = true;
    } else if (!pwRegex.test(password)) {
        showInputError('err-reg-password', 'Requires 1 Uppercase, 1 Lowercase, and 1 Special Character.');
        hasError = true;
    }

    if (!confirmPass) {
        showInputError('err-reg-confirm', 'Please confirm your password.');
        hasError = true;
    } else if (password !== confirmPass) {
        showInputError('err-reg-confirm', 'Passwords do not match.');
        hasError = true;
    }

    if (!terms) {
        showInputError('err-reg-terms', 'You must accept the terms of service.');
        hasError = true;
    }

    if (hasError) return; 

    // Generate random 4-digit tag & Final Username string
    const finalUsername = `${username}#${Math.floor(1000 + Math.random() * 9000)}`;
    
    showToast(`Account Created Successfully!\n\nWelcome, ${finalUsername}`, () => {
        navTo('screen-home');
    });
}

// ==================== FUNCTION: Handle Login Validation ====================
function handleLogin() {
    document.querySelectorAll('.error-msg').forEach(el => el.classList.add('hidden'));

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    let hasError = false;

    if(!email) {
        showInputError('err-login-email', 'Email is required.');
        hasError = true;
    }
    if(!password) {
        showInputError('err-login-password', 'Password is required.');
        hasError = true;
    }

    if(hasError) return;

    const usernameMock = email.split('@')[0];
    
    showToast(`Welcome back,\n#${usernameMock}`, () => {
        navTo('screen-home');
    });
}

// ==================== FUNCTION: Handle Secure Logout ====================
function handleLogout() {
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';

    document.getElementById('reg-username').value = '';
    document.getElementById('reg-email').value = '';
    document.getElementById('reg-password').value = '';
    document.getElementById('reg-confirm').value = '';
    document.getElementById('terms').checked = false;

    document.querySelectorAll('.error-msg').forEach(el => el.classList.add('hidden'));

    const pwFields = ['login-password', 'reg-password', 'reg-confirm'];
    const iconIds = ['eye-login', 'eye-pass', 'eye-confirm'];
    
    pwFields.forEach((id, index) => {
        const input = document.getElementById(id);
        const icon = document.getElementById(iconIds[index]);
        if(input) input.type = 'password';
        if(icon) icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>';
    });

    const menu = document.getElementById('side-menu');
    if (menu.classList.contains('open')) {
        toggleMenu();
    }

    navTo('screen-login');
    showToast("Instance Logged Out Successfully.");
}

// ==================== FUNCTION: Edit Profile Logic ====================
function toggleEditProfile() {
    const isEditing = document.getElementById('btn-save-profile').classList.contains('hidden');
    const fields = ['riot', 'server', 'rank', 'role'];

    if (isEditing) {
        document.getElementById('btn-edit-profile').innerText = 'Cancel';
        document.getElementById('btn-save-profile').classList.remove('hidden');

        fields.forEach(field => {
            document.getElementById(`txt-${field}`).classList.add('hidden');
            document.getElementById(`inp-${field}`).classList.remove('hidden');
            document.getElementById(`inp-${field}`).value = document.getElementById(`txt-${field}`).innerText;
        });
    } else {
        document.getElementById('btn-edit-profile').innerText = 'Edit';
        document.getElementById('btn-save-profile').classList.add('hidden');

        fields.forEach(field => {
            document.getElementById(`inp-${field}`).classList.add('hidden');
            document.getElementById(`txt-${field}`).classList.remove('hidden');
        });
    }
}

function saveProfile() {
    const fields = ['riot', 'server', 'rank', 'role'];
    const payload = {};
    
    fields.forEach(field => {
        const newVal = document.getElementById(`inp-${field}`).value;
        document.getElementById(`txt-${field}`).innerText = newVal;
        payload[field] = newVal;
    });

    document.getElementById('btn-edit-profile').innerText = 'Edit';
    document.getElementById('btn-save-profile').classList.add('hidden');

    fields.forEach(field => {
        document.getElementById(`inp-${field}`).classList.add('hidden');
        document.getElementById(`txt-${field}`).classList.remove('hidden');
    });

    showToast("Profile Updated in Database!");
}

// ==================== UI HELPER FUNCTIONS ====================
function showToast(message, callback) {
    const toast = document.getElementById('toast-popup');
    const msg = document.getElementById('toast-msg');
    
    msg.innerText = message;
    toast.classList.remove('hidden');
    
    void toast.offsetWidth; 
    
    toast.classList.remove('opacity-0');
    toast.classList.add('opacity-100');

    // Exactly 3 seconds display
    setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0');
        
        setTimeout(() => {
            toast.classList.add('hidden');
            if(callback) callback();
        }, 300); 
    }, 3000); 
}

function toggleMenu() {
    const menu = document.getElementById('side-menu');
    const backdrop = document.getElementById('menu-backdrop');
    
    menu.classList.toggle('open');
    backdrop.classList.toggle('open');
}

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    
    const darkIcon = document.getElementById('theme-icon-dark');
    const lightIcon = document.getElementById('theme-icon-light');
    
    if (document.body.classList.contains('light-mode')) {
        darkIcon.classList.add('hidden');
        darkIcon.classList.remove('block');
        lightIcon.classList.add('block');
        lightIcon.classList.remove('hidden');
    } else {
        lightIcon.classList.add('hidden');
        lightIcon.classList.remove('block');
        darkIcon.classList.add('block');
        darkIcon.classList.remove('hidden');
    }
}

function navTo(screenId) {
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');

    if (screenId === 'screen-esports') loadLiveVCTMatches();

    const bottomNav = document.getElementById('bottom-nav');
    
    if (screenId === 'screen-login' || screenId === 'screen-register') {
        bottomNav.style.display = 'none'; 
    } else {
        bottomNav.style.display = 'flex';
        
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if(btn.dataset.target === screenId) {
                btn.classList.remove('text-gray-500');
                btn.classList.add('text-[#FF4655]');
            } else {
                btn.classList.remove('text-[#FF4655]');
                btn.classList.add('text-gray-500');
            }
        });
    }
}

// ==================== FUNCTION: Fetch Live VCT Data ====================
async function loadLiveVCTMatches() {
    const container = document.getElementById('vct-match-container');
    container.innerHTML = '<p class="text-xs text-gray-500 text-center animate-pulse">Establishing secure connection to VLR endpoints...</p>';
    
    try {
        const response = await fetch('http://localhost:3000/api/vct-matches');
        const matches = await response.json();
        
        container.innerHTML = '';
        matches.forEach(match => {
            container.innerHTML += createMatchCardHTML(match);
        });
        
    } catch (error) {
        console.warn("Local server offline. Loading VCT presentation fallback data...");
        const mockData = [
            { TournamentName: 'Upper Bracket Finals', Status: 'FINAL', Team1Name: 'SEN', Team1Score: 2, Team2Name: 'PRX', Team2Score: 1 },
            { TournamentName: 'Lower Bracket Semi', Status: 'FINAL', Team1Name: 'LOUD', Team1Score: 0, Team2Name: 'FNC', Team2Score: 2 },
            { TournamentName: 'Grand Finals', Status: 'LIVE', Team1Name: 'SEN', Team1Score: 1, Team2Name: 'FNC', Team2Score: 1 }
        ];
        
        container.innerHTML = '';
        mockData.forEach(match => {
            container.innerHTML += createMatchCardHTML(match);
        });
    }
}

function createMatchCardHTML(match) {
    const isTeam1Winner = match.Team1Score > match.Team2Score;
    const isTeam2Winner = match.Team2Score > match.Team1Score;
    
    return `
        <div class="bg-gradient-to-r from-[#11141A] to-[#181d24] p-4 rounded-xl border border-gray-800 shadow-md">
            <div class="flex justify-between items-center mb-3 text-[10px] text-gray-500 font-bold tracking-widest uppercase border-b border-gray-800 pb-2">
                <span>${match.TournamentName}</span>
                <span class="${match.Status === 'LIVE' ? 'text-emerald-400 animate-pulse' : 'text-[#FF4655]'}">${match.Status}</span>
            </div>
            <div class="flex justify-between items-center">
                <div class="flex items-center gap-2 font-bold text-white"><div class="w-2 h-2 rounded bg-[#FF4655]"></div> ${match.Team1Name}</div>
                <div class="flex gap-2 font-black val-font text-xl">
                    <span class="${isTeam1Winner ? 'text-[#FF4655]' : 'text-white'}">${match.Team1Score}</span> 
                    <span class="text-gray-600">-</span> 
                    <span class="${isTeam2Winner ? 'text-[#FF4655]' : 'text-white'}">${match.Team2Score}</span>
                </div>
                <div class="flex items-center gap-2 font-bold text-gray-400">${match.Team2Name} <div class="w-2 h-2 rounded bg-indigo-500"></div></div>
            </div>
        </div>
    `;
}