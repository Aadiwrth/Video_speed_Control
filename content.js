// Content script for Video Speed Master
// This script runs on all pages and provides additional functionality

(function() {
    'use strict';

    let lastKnownSpeed = 1.0;
    let speedIndicator = null;

    // Create a subtle speed indicator
    function createSpeedIndicator() {
        if (speedIndicator) return;

        speedIndicator = document.createElement('div');
        speedIndicator.id = 'video-speed-indicator';
        speedIndicator.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: #ffd700;
            padding: 8px 16px;
            border-radius: 20px;
            font-family: 'Segoe UI', Arial, sans-serif;
            font-size: 14px;
            font-weight: bold;
            z-index: 999999;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
            border: 1px solid rgba(255, 215, 0, 0.3);
            backdrop-filter: blur(10px);
        `;
        speedIndicator.textContent = '1.0x';
        document.body.appendChild(speedIndicator);
    }

    // Show speed indicator temporarily
    function showSpeedIndicator(speed) {
        createSpeedIndicator();
        speedIndicator.textContent = speed.toFixed(1) + 'x';
        speedIndicator.style.opacity = '1';
        
        setTimeout(() => {
            if (speedIndicator) {
                speedIndicator.style.opacity = '0';
            }
        }, 2000);
    }

    // Listen for speed changes
    document.addEventListener('speedChanged', function(e) {
        const speed = e.detail.speed;
        if (speed !== lastKnownSpeed) {
            lastKnownSpeed = speed;
            showSpeedIndicator(speed);
        }
    });

    // Monitor for video elements and their speed changes
    function monitorVideos() {
        const videos = document.querySelectorAll('video');
        
        videos.forEach(video => {
            if (!video.hasAttribute('data-speed-monitored')) {
                video.setAttribute('data-speed-monitored', 'true');
                
                // Monitor rate changes
                video.addEventListener('ratechange', function() {
                    if (this.playbackRate !== lastKnownSpeed) {
                        lastKnownSpeed = this.playbackRate;
                        showSpeedIndicator(this.playbackRate);
                    }
                });

                // Preserve speed when video changes
                const originalPlay = video.play;
                video.play = function() {
                    const result = originalPlay.call(this);
                    if (lastKnownSpeed !== 1.0) {
                        setTimeout(() => {
                            this.playbackRate = lastKnownSpeed;
                        }, 100);
                    }
                    return result;
                };
            }
        });
    }

    // Initial monitor
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', monitorVideos);
    } else {
        monitorVideos();
    }

    // Monitor for dynamically added videos
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            mutation.addedNodes.forEach(function(node) {
                if (node.nodeType === 1) { // Element node
                    if (node.tagName === 'VIDEO' || node.querySelector('video')) {
                        setTimeout(monitorVideos, 500);
                    }
                }
            });
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Keyboard shortcuts (optional enhancement)
    document.addEventListener('keydown', function(e) {
        // Only activate shortcuts when no input is focused
        if (document.activeElement.tagName === 'INPUT' || 
            document.activeElement.tagName === 'TEXTAREA' ||
            document.activeElement.isContentEditable) {
            return;
        }

        // Ctrl/Cmd + Shift + specific keys for speed control
        if ((e.ctrlKey || e.metaKey) && e.shiftKey) {
            const videos = document.querySelectorAll('video');
            if (videos.length === 0) return;

            let targetVideo = videos[0];
            let maxArea = 0;

            videos.forEach(video => {
                const area = video.offsetWidth * video.offsetHeight;
                if (area > maxArea || !video.paused) {
                    maxArea = area;
                    targetVideo = video;
                }
            });

            let newSpeed = targetVideo.playbackRate;

            switch(e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    newSpeed = Math.min(newSpeed + 0.2, 10);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    newSpeed = Math.max(newSpeed - 0.2, 0.1);
                    break;
                case 'R':
                    e.preventDefault();
                    newSpeed = 1.0;
                    break;
            }

            if (newSpeed !== targetVideo.playbackRate) {
                targetVideo.playbackRate = newSpeed;
                showSpeedIndicator(newSpeed);
                lastKnownSpeed = newSpeed;
            }
        }
    });
})();