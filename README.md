# 🌍 Digital Clock - Multiple Time Zones

A beautiful, real-time digital clock application that displays the current time across different time zones around the world.

## ✨ Features

- 🕐 **Real-time Clock Updates** - Updates every second with accurate time
- 🌐 **400+ Time Zones** - Support for major cities and time zones worldwide
- ➕ **Add/Remove Time Zones** - Easily customize which time zones to display
- 🔍 **Search Functionality** - Quick search for specific locations or time zones
- 💾 **Local Storage** - Automatically saves your selections
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📊 **Detailed Information** - Shows time, date, UTC offset, and day of week

## 🚀 Quick Start

### Option 1: Online Demo
Visit: https://namdzvippro12325413-afk.github.io/digital-clock-app/

### Option 2: Local Setup

1. **Clone the repository**
```bash
git clone https://github.com/namdzvippro12325413-afk/digital-clock-app.git
cd digital-clock-app
```

2. **Open in browser**
```bash
# Simply open the index.html file
open index.html
# Or use a local server
python -m http.server 8000
# Visit http://localhost:8000
```

## 📖 How to Use

### Adding Time Zones
1. Click the **"+ Add Time Zone"** button
2. Search for your desired location
3. Click on the location to add it
4. The clock card will appear instantly

### Removing Time Zones
1. Hover over a clock card
2. Click the **"×"** button that appears
3. The clock will be removed

### Searching
1. Use the search box to filter clocks
2. Type a location name or timezone
3. Results update in real-time

### Reset to Default
- Click the **"Reset to Default"** button to restore initial time zones

## 🎯 Default Time Zones

- 🗽 **New York** (America/New_York)
- 🇬🇧 **London** (Europe/London)
- 🗾 **Tokyo** (Asia/Tokyo)
- 🦘 **Sydney** (Australia/Sydney)

## 📁 Project Structure

```
digital-clock-app/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Main application logic
├── timezones.js        # Timezone database
└── README.md           # Documentation
```

## 💻 Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - No dependencies
- **Local Storage API** - Data persistence
- **Intl API** - Accurate time display

## 📊 Clock Card Information

Each clock displays:
- 📍 Location Name
- 🌍 Timezone ID
- ⏰ Current Time (HH:MM:SS)
- 📅 Full Date
- 📌 UTC Offset
- 📆 Day of Week

## 🎨 Customization

### Change Colors
Edit `styles.css`:
```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Add More Time Zones
Edit `timezones.js`:
```javascript
const TIMEZONES = [
    { name: 'Your City', timezone: 'Continent/City' },
    // ...
];
```

## 🌐 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Opera 47+

## 🔜 Coming Soon

- [ ] 12-hour/24-hour format toggle
- [ ] Dark/Light theme
- [ ] Alarm functionality
- [ ] PWA support
- [ ] Export presets

## 📝 License

MIT License - Feel free to use and modify!

## 👨‍💻 Author

Created by [namdzvippro12325413-afk](https://github.com/namdzvippro12325413-afk)

---

⭐ If you find this useful, please give it a star!
