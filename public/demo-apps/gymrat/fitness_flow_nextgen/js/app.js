document.addEventListener('DOMContentLoaded', () => {
    // Splash Screen Logic
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/fitness_flow_nextgen/')) {
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 3500); // 3.5 seconds delay for splash
    }

    // Role Switching Logic (Mock)
    const roleSwitchBtn = document.getElementById('role-switch-btn');
    if (roleSwitchBtn) {
        roleSwitchBtn.addEventListener('click', () => {
            // Toggle logic or show modal
            alert('Cambio de rol (Simulado)');
        });
    }

    // PIN Entry Simulation for Owner Panel
    const pinPad = document.getElementById('pin-pad');
    if (pinPad) {
        // Simple PIN logic
        let pin = '';
        const display = document.getElementById('pin-display');
        const keys = document.querySelectorAll('.pin-key');

        keys.forEach(key => {
            key.addEventListener('click', () => {
                const value = key.dataset.value;
                if (value === 'clear') {
                    pin = '';
                } else if (value === 'enter') {
                    if (pin === '1234') { // Mock correct PIN
                        document.getElementById('auth-overlay').classList.add('hidden');
                    } else {
                        alert('PIN Incorrecto');
                        pin = '';
                    }
                } else {
                    if (pin.length < 4) pin += value;
                }
                updateDisplay();
            });
        });

        function updateDisplay() {
            if (display) {
                display.innerText = '*'.repeat(pin.length);
            }
        }
    }
});

// Helper for navigation
function navigateTo(page) {
    window.location.href = page;
}
