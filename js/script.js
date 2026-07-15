/**
 * ROS – "Coming Soon" Premium Overlay Utility
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Build and Inject Coming Soon Overlay Dynamically
    const injectComingSoonOverlay = () => {
        // Prevent layout scrolling under overlay
        document.body.classList.add('overlay-active');

        const backdrop = document.createElement('div');
        backdrop.id = 'coming-soon-backdrop';

        backdrop.innerHTML = `
            <div class="coming-soon-card">
                <div class="cs-brand">
                    <h2 class="cs-logo">ROS<span>.</span></h2>
                </div>
                
                <span class="cs-tag">Everything Under One Roof</span>
                <h1 class="cs-title">COMING SOON</h1>
                <p class="cs-subtitle">We are preparing something amazing.</p>
                
                <div class="cs-info-box">
                    <div class="cs-info-item">
                        <span class="cs-info-icon">📍</span>
                        <div class="cs-info-text">
                            <strong>Address</strong>
                            Dewapara, Bhairab Bridge Bazar
                        </div>
                    </div>
                    <div class="cs-info-item">
                        <span class="cs-info-icon">📞</span>
                        <div class="cs-info-text">
                            <strong>Phone Support</strong>
                            +8801307836600
                        </div>
                    </div>
                </div>
                
                <div class="cs-buttons-stack">
                    <button id="close-overlay-btn" class="cs-btn-primary">Preview Website</button>
                    
                    <div class="cs-buttons-row">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="cs-btn-social">
                            <span>📘</span> Facebook
                        </a>
                        <a href="https://wa.me/8801307836600" target="_blank" rel="noopener noreferrer" class="cs-btn-social">
                            <span>💬</span> WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(backdrop);

        // 2. Click event handler with smooth hardware-accelerated fade out
        const closeBtn = document.getElementById('close-overlay-btn');
        closeBtn.addEventListener('click', () => {
            backdrop.classList.add('fade-out');
            document.body.classList.remove('overlay-active');
            
            // Clean up the DOM element completely after the smooth transitions are finished
            setTimeout(() => {
                backdrop.remove();
            }, 600);
        });
    };

    // Initialize Overlay
    injectComingSoonOverlay();
});