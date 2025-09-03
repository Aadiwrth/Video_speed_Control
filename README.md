# Video Speed Control 🚀

A powerful Chrome extension that allows you to control video playback speed beyond the typical 2x limit on any website. Break free from platform restrictions and watch videos at your preferred speed with precision controls.

![Video Speed Control](https://img.shields.io/badge/version-1.0-blue) ![Chrome Extension](https://img.shields.io/badge/platform-Chrome-green) ![License](https://img.shields.io/badge/license-MIT-orange)

## ✨ Features

### 🎯 **Precision Speed Control**
- **Preset Speeds**: Quick access to 2.0x, 2.2x, 2.4x, 2.6x, 2.8x, and 3.0x
- **Custom Speed Input**: Set any speed from 0.1x to 10x with decimal precision
- **Smart Video Detection**: Automatically finds and targets the main video on any page

### 🎨 **Professional Design**
- Modern gradient interface with glassmorphism effects
- Real-time speed display with visual feedback
- Intuitive button layout optimized for quick access
- Status messages for clear user feedback

### ⚡ **Advanced Features**
- **Speed Persistence**: Maintains your speed settings when videos restart
- **Visual Speed Indicator**: Temporary overlay showing current speed on the page
- **Keyboard Shortcuts**: Quick speed adjustments without opening the popup
- **Multi-Video Support**: Works with multiple videos on the same page

### 🌍 **Universal Compatibility**
Works on all major video platforms:
- YouTube, Netflix, Vimeo, Twitch
- Educational platforms (Coursera, Udemy, Khan Academy)
- Social media (Twitter, Instagram, TikTok)
- Any website with HTML5 video players

## 🚀 Installation

### Method 1: Manual Installation (Developer Mode)

1. **Download the Extension**
   ```bash
   git clone https://github.com/Aadiwrth/Video_speed_Control.git
   # or download and extract the ZIP file
   ```

2. **Prepare Icon Files** (Optional)
   - Create or add icon files: `icon16.png`, `icon48.png`, `icon128.png`
   - Or remove the icons section from `manifest.json`

3. **Install in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top-right corner)
   - Click **Load unpacked**
   - Select the `video-speed-Control` folder
   - The extension will appear in your Chrome toolbar

### Method 2: Chrome Web Store
*Coming soon - Extension will be available on the Chrome Web Store*

## 🎮 Usage

### Basic Usage
1. **Navigate** to any webpage with a video
2. **Click** the Video Speed Control extension icon in your toolbar
3. **Select** a preset speed button (2.0x - 3.0x) or enter a custom speed
4. **Enjoy** watching at your preferred speed!

### Advanced Controls

#### Preset Speed Buttons
- Click any preset button for instant speed change
- Active speed is highlighted with golden accent
- Covers the most commonly used speeds above 2x

#### Custom Speed Input
- Enter any decimal value between 0.1x and 10x
- Press **Enter** or click **Apply** to set the speed
- Perfect for fine-tuning to your exact preference

#### Control Buttons
- **Detect Video**: Manually scan for videos on the page
- **Reset (1x)**: Instantly return to normal playback speed

### Keyboard Shortcuts
- `Ctrl/Cmd + Shift + ↑`: Increase speed by 0.2x
- `Ctrl/Cmd + Shift + ↓`: Decrease speed by 0.2x  
- `Ctrl/Cmd + Shift + R`: Reset to normal speed (1x)

*Note: Shortcuts work only when no input fields are focused*

## 🔧 Technical Details

### File Structure
```
video-speed-Control/
├── manifest.json          # Extension configuration
├── popup.html             # Extension popup interface
├── popup.js               # Main extension logic
├── content.js             # Page-level enhancements
├── icon16.png             # Small icon (optional)
├── icon48.png             # Medium icon (optional)
├── icon128.png            # Large icon (optional)
└── README.md              # Documentation
```

### How It Works
The extension uses Chrome's scripting API to inject JavaScript that modifies the `playbackRate` property of HTML5 video elements:

```javascript
document.getElementsByTagName("video")[0].playbackRate = 2.6;
```

### Smart Video Detection Algorithm
1. Scans all video elements on the page
2. Prioritizes videos that are:
   - Currently playing
   - Larger in size (likely the main content)
   - Most recently interacted with
3. Applies speed changes to the most relevant video

## 🛠️ Development

### Prerequisites
- Chrome Browser (version 88+)
- Basic knowledge of JavaScript and Chrome Extensions

### Local Development
1. Clone the repository
2. Make your changes to the source files
3. Reload the extension in `chrome://extensions/`
4. Test on various video platforms

### Contributing
We welcome contributions! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Permissions Explained

The extension requests minimal permissions:
- **activeTab**: Access to the current tab to detect and control videos
- **scripting**: Inject speed control scripts into web pages

*No data is collected or transmitted. All functionality runs locally.*

## 🐛 Troubleshooting

### Common Issues

**Extension doesn't detect video:**
- Try clicking "Detect Video" button
- Refresh the page and try again
- Some videos load dynamically - wait a moment after page load

**Speed doesn't persist:**
- Some platforms override playback rate - this is expected behavior
- The extension will reapply your speed when possible

**Keyboard shortcuts not working:**
- Make sure no input fields are focused
- Try clicking on the video player first
- Shortcuts require Ctrl/Cmd + Shift combination

### Browser Compatibility
- ✅ Chrome (88+)
- ✅ Edge (88+)
- ✅ Opera (74+)
- ❌ Firefox (uses different extension API)
- ❌ Safari (uses different extension API)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

If you encounter any issues or have suggestions:
- 🐛 [Report a Bug](https://github.com/Aadiwrth/Video_speed_Control/issues)
- 💡 [Request a Feature](https://github.com/Aadiwrth/Video_speed_Control/issues)
- 📧 Email: official@aadiwrth.dpdns.org

## 🌟 Show Your Support

If this extension helps you, please:
- ⭐ Star this repository
- 🔄 Share with friends
- ✍️ Leave a review on the Chrome Web Store
- ☕ [Buy me a coffee](https://ko-fi.com/wokuu)

## 📈 Changelog

### Version 1.0.0 (Initial Release)
- ✨ Preset speed buttons (2.0x - 3.0x)
- ✨ Custom speed input (0.1x - 10x)
- ✨ Smart video detection
- ✨ Professional UI with glassmorphism design
- ✨ Speed persistence across video restarts
- ✨ Visual speed indicator overlay
- ✨ Keyboard shortcuts for quick control
- ✨ Universal compatibility with all video platforms

---

**Made with ❤️ for video enthusiasts who want to learn faster and consume content more efficiently.**

<div align = "center">

# Buy me a Coffee ☕:

[![Ko-fi](https://img.shields.io/badge/Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/wokuu)
[![Patreon](https://img.shields.io/badge/Patreon-F96854?style=for-the-badge&logo=patreon&logoColor=white)](https://patreon.com/wokuu)
[![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/deepu468)

</div>