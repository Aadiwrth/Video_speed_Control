document.addEventListener('DOMContentLoaded', function() {
    const speedButtons = document.querySelectorAll('.speed-btn');
    const customSpeedInput = document.getElementById('customSpeedInput');
    const applyCustomBtn = document.getElementById('applyCustomBtn');
    const detectBtn = document.getElementById('detectBtn');
    const resetBtn = document.getElementById('resetBtn');
    const currentSpeedDisplay = document.getElementById('currentSpeed');
    const statusDisplay = document.getElementById('status');

    let currentActiveButton = null;

    // Initialize - get current speed from active tab
    getCurrentSpeed();

    // Speed button event listeners
    speedButtons.forEach(button => {
        button.addEventListener('click', function() {
            const speed = parseFloat(this.dataset.speed);
            setVideoSpeed(speed);
            updateActiveButton(this);
        });
    });

    // Custom speed input
    applyCustomBtn.addEventListener('click', function() {
        const customSpeed = parseFloat(customSpeedInput.value);
        if (isValidSpeed(customSpeed)) {
            setVideoSpeed(customSpeed);
            clearActiveButton();
            customSpeedInput.value = '';
        } else {
            showStatus('Please enter a valid speed (0.1 - 10)', 'error');
        }
    });

    // Enter key for custom input
    customSpeedInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyCustomBtn.click();
        }
    });

    // Control buttons
    detectBtn.addEventListener('click', function() {
        getCurrentSpeed();
        showStatus('Scanning for videos...', 'success');
    });

    resetBtn.addEventListener('click', function() {
        setVideoSpeed(1.0);
        clearActiveButton();
    });

    function setVideoSpeed(speed) {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                func: changeVideoSpeed,
                args: [speed]
            }, (results) => {
                if (results && results[0] && results[0].result) {
                    currentSpeedDisplay.textContent = speed.toFixed(1) + 'x';
                    showStatus(`Speed set to ${speed}x`, 'success');
                } else {
                    showStatus('No video found on this page', 'error');
                }
            });
        });
    }

    function getCurrentSpeed() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                func: getVideoSpeed,
                args: []
            }, (results) => {
                if (results && results[0] && results[0].result !== null) {
                    const speed = results[0].result;
                    currentSpeedDisplay.textContent = speed.toFixed(1) + 'x';
                    updateActiveButtonBySpeed(speed);
                }
            });
        });
    }

    function changeVideoSpeed(speed) {
        const videos = document.querySelectorAll('video');
        if (videos.length === 0) {
            return false;
        }

        // Find the most likely video (largest, playing, or first)
        let targetVideo = videos[0];
        let maxArea = 0;

        videos.forEach(video => {
            const area = video.offsetWidth * video.offsetHeight;
            if (area > maxArea || !video.paused) {
                maxArea = area;
                targetVideo = video;
            }
        });

        if (targetVideo) {
            targetVideo.playbackRate = speed;
            
            // Dispatch a custom event to notify of speed change
            const event = new CustomEvent('speedChanged', { 
                detail: { speed: speed, video: targetVideo } 
            });
            document.dispatchEvent(event);
            
            return true;
        }
        return false;
    }

    function getVideoSpeed() {
        const videos = document.querySelectorAll('video');
        if (videos.length === 0) {
            return null;
        }

        // Get speed from the most likely video
        let targetVideo = videos[0];
        let maxArea = 0;

        videos.forEach(video => {
            const area = video.offsetWidth * video.offsetHeight;
            if (area > maxArea || !video.paused) {
                maxArea = area;
                targetVideo = video;
            }
        });

        return targetVideo ? targetVideo.playbackRate : null;
    }

    function updateActiveButton(button) {
        clearActiveButton();
        button.classList.add('active');
        currentActiveButton = button;
    }

    function updateActiveButtonBySpeed(speed) {
        clearActiveButton();
        speedButtons.forEach(button => {
            if (parseFloat(button.dataset.speed) === speed) {
                button.classList.add('active');
                currentActiveButton = button;
            }
        });
    }

    function clearActiveButton() {
        if (currentActiveButton) {
            currentActiveButton.classList.remove('active');
            currentActiveButton = null;
        }
        speedButtons.forEach(button => {
            button.classList.remove('active');
        });
    }

    function isValidSpeed(speed) {
        return !isNaN(speed) && speed >= 0.1 && speed <= 10;
    }

    function showStatus(message, type = '') {
        statusDisplay.textContent = message;
        statusDisplay.className = `status ${type}`;
        
        setTimeout(() => {
            statusDisplay.textContent = '';
            statusDisplay.className = 'status';
        }, 3000);
    }
});