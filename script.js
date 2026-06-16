// ====================Toggle Password Visibility====================
function togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    if (input.type === 'password') {
        input.type = 'text';
        // Swap to Eye-Slash SVG icon
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>';
    } else {
        input.type = 'password';
        // Swap back to standard Eye SVG icon
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>';
    }
}

// ====================Handle Registration Validation====================
function handleRegistration() {
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirmPass = document.getElementById('reg-confirm').value;
    const terms = document.getElementById('terms').checked;
    const errorText = document.getElementById('reg-error');

    //Check if mandatory fields are empty
    if (!username || !email || !password || !confirmPass) {
        errorText.innerText = "Error: Please fill in all mandatory fields.";
        errorText.classList.remove('hidden');
        return;
    }

    // Check if terms are accepted
    if (!terms) {
        errorText.innerText = "Error: You must accept the terms of service.";
        errorText.classList.remove('hidden');
        return;
    }

    // Check if passwords match
    if (password !== confirmPass) {
        errorText.innerText = "Error: Passwords do not match.";
        errorText.classList.remove('hidden');
        return;
    }

    // If everything passes, clear the error and navigate to the Home Lobby
    errorText.classList.add('hidden');
    navTo('screen-home');

}// ====================Toggle Side Menu ====================
function toggleMenu() {
    const menu = document.getElementById('side-menu');
    const backdrop = document.getElementById('menu-backdrop');
    
    menu.classList.toggle('open');
    backdrop.classList.toggle('open');
}

// ====================Toggle Light/Dark Theme ====================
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

// ====================Screen Navigation Logic ====================
function navTo(screenId) {
    // Hide all screens by removing the 'active' class
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Target the specific screen requested and display it
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
    }

    // Trigger API fetch if landing on Esports screen
    if (screenId === 'screen-esports') {
        loadLiveVCTMatches();
    }

    // Handle Bottom Nav Bar UI States
    const bottomNav = document.getElementById('bottom-nav');
    
    // Hide bottom nav on both Login and Register screens
    if(screenId === 'screen-login' || screenId === 'screen-register') {
        bottomNav.style.display = 'none'; 
    } else {
        bottomNav.style.display = 'flex';
        
        // Update active state colors on bottom nav icons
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

// ====================Fetch Live VCT Data ====================
async function loadLiveVCTMatches() {
    const container = document.getElementById('vct-match-container');
    
    // Show a loading state
    container.innerHTML = '<p class="text-xs text-gray-500 text-center animate-pulse">Establishing secure connection to VLR endpoints...</p>';
    
    try {
        // Attempt to fetch from your Local Node.js server connected to Local MS SQL
        const response = await fetch('http://localhost:3000/api/vct-matches');
        const matches = await response.json();
        
        container.innerHTML = ''; // Clear loading text
        
        // Generate HTML for each database record
        matches.forEach(match => {
            const matchCard = createMatchCardHTML(match);
            container.innerHTML += matchCard;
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

// Helper function to build the VCT UI Card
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