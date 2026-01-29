# Cholera Monitoring Dashboard

A real-time cholera outbreak monitoring dashboard for Ndilande, Blantyre, Malawi. This dashboard displays outbreak zones on an interactive map, shows statistics, and visualizes trends.

## Files Structure

```
cholera-dashboard/
│
├── index.html          # Main HTML file
├── styles.css          # All styling
├── data.js            # Sample outbreak and water source data
├── app.js             # Main application logic
└── README.md          # This file
```

## Getting Started

### 1. Basic Setup

Simply open `index.html` in a web browser. No server required for basic functionality.

```bash
# Just open the file
open index.html
```

Or double-click the `index.html` file in your file explorer.

### 2. Customizing the Data

All data is stored in `data.js`. You can easily modify it to use your own data:

#### Outbreak Data

Edit the `outbreakData` array in `data.js`:

```javascript
const outbreakData = [
    {
        lat: -15.7820,           // Your latitude
        lng: 35.0150,            // Your longitude
        area: "Area Name",       // Name of the area
        cases: 23,               // Total cases
        active: 15,              // Active cases
        recovered: 6,            // Recovered patients
        deaths: 2,               // Deaths
        severity: "critical",    // critical, high, moderate, or low
        precipitation: 185,      // Rainfall in mm
        lastUpdated: "2 hours ago"
    },
    // Add more areas...
];
```

#### Water Sources

Edit the `waterSources` array in `data.js`:

```javascript
const waterSources = [
    {
        lat: -15.7825,
        lng: 35.0160,
        name: "Water Source Name",
        status: "Treated"  // Treated, Under Testing, or Contaminated
    },
    // Add more water sources...
];
```

#### Chart Data

Update the trend and daily data:

```javascript
const weeklyTrendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    cases: [45, 52, 68, 75, 89, 105],
    precipitation: [95, 110, 135, 148, 162, 178]
};

const dailyCasesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    cases: [12, 15, 18, 14, 22, 19, 16]
};
```

### 3. Connecting to Real Data

To connect to a real database or API, modify `data.js` to fetch data:

```javascript
// Example: Fetch data from an API
async function loadOutbreakData() {
    const response = await fetch('https://your-api.com/outbreaks');
    const data = await response.json();
    return data;
}

// Then update the dashboard
loadOutbreakData().then(data => {
    outbreakData = data;
    refreshDashboard();
});
```

## Features

### Interactive Map
- **Zoom and Pan**: Navigate around Ndilande
- **Basemap Selector**: Choose from 6 different map styles:
  - OpenStreetMap (default)
  - Satellite imagery
  - Topographic map
  - Dark Mode
  - Light Mode
  - Humanitarian streets
- **Color-coded Zones**: 
  - Red = Critical (20+ cases)
  - Orange = High (15-19 cases)
  - Yellow = Moderate (5-14 cases)
  - Green = Low (1-4 cases)
- **Water Sources**: Blue markers show water points
- **Click Markers**: Get detailed information

### Filters
- **All Zones**: Show everything
- **High Risk Only**: Show critical and high-risk areas
- **Water Sources**: Show only water points
- **Recent Cases**: Show cases updated in last 24 hours

### Statistics Cards
- Total Cases
- Active Cases
- Recovered
- Deaths

### Charts
- **Trend Chart**: Shows relationship between cases and precipitation
- **Daily Cases**: Bar chart of new cases per day

### Data Table
- Detailed breakdown by area
- Risk level indicators

## Customization

### Change Colors

Edit `styles.css` to change the color scheme:

```css
/* Main gradient colors */
.header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Stat card colors */
.stat-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Change Map Center

Edit `mapConfig` in `data.js`:

```javascript
const mapConfig = {
    center: [-15.7833, 35.0167],  // [latitude, longitude]
    zoom: 14,                      // Zoom level (10-19)
    minZoom: 10,
    maxZoom: 19
};
```

### Add More Statistics

In `index.html`, add new stat cards:

```html
<div class="stat-card">
    <div class="stat-label">Your Stat Label</div>
    <div class="stat-value">
        <span class="stat-icon">📊</span>
        <span id="yourStatId">0</span>
    </div>
    <div class="stat-change">Your change text</div>
</div>
```

Then update it in `app.js`:

```javascript
function updateStatistics() {
    // Calculate your statistic
    const yourStat = calculateYourStat();
    document.getElementById('yourStatId').textContent = yourStat;
}
```

### Add Custom Basemaps

In `app.js`, add new tile layers to the `baseMaps` object:

```javascript
const baseMaps = {
    "OpenStreetMap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }),
    "Your Custom Map": L.tileLayer('https://your-tile-server.com/{z}/{x}/{y}.png', {
        attribution: 'Your attribution',
        maxZoom: 19
    })
    // Add more basemaps here...
};
```

Popular free tile providers:
- **Stamen Terrain**: `https://stamen-tiles.a.ssl.fastly.net/terrain/{z}/{x}/{y}.jpg`
- **Stamen Watercolor**: `https://stamen-tiles.a.ssl.fastly.net/watercolor/{z}/{x}/{y}.jpg`
- **CartoDB Positron**: `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`

## Refreshing Data

Call the `refreshDashboard()` function to update all data:

```javascript
// In browser console or your code
refreshDashboard();

// Or set up automatic refresh every 5 minutes
setInterval(refreshDashboard, 5 * 60 * 1000);
```

## Browser Compatibility

Works in all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Dependencies

The dashboard uses CDN-hosted libraries (no installation required):
- **Leaflet 1.9.4**: For interactive maps
- **Chart.js 4.4.0**: For data visualization
- **OpenStreetMap**: For map tiles

## Troubleshooting

### Map not loading?
- Check your internet connection (map tiles load from OpenStreetMap)
- Make sure JavaScript is enabled in your browser

### Data not showing?
- Check browser console for errors (F12 or right-click → Inspect → Console)
- Verify `data.js` is loaded before `app.js` in `index.html`

### Markers not appearing?
- Check that coordinates are valid (latitude: -90 to 90, longitude: -180 to 180)
- Verify data format matches the examples in `data.js`

## License

This dashboard is provided as-is for monitoring cholera outbreaks. Feel free to modify and use for your needs.

## Support

For questions or issues:
1. Check the browser console for errors
2. Verify your data format matches the examples
3. Ensure all files are in the same directory

## Credits

- Map tiles: OpenStreetMap contributors
- Icons: Unicode emojis
- Charts: Chart.js library