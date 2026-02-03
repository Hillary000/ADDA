/**
 * Cholera Monitoring Dashboard - Main Application
 * 
 * This file contains all the JavaScript functionality for the dashboard,
 * including map initialization, data visualization, borehole shapefile display, and user interactions.
 */

// Global variables
let map;
let markers = [];
let boreholeMarkers = [];
let riskZoneLayer = null;
let highRiskBoreholes = [];
let trendChart;
let dailyChart;
let currentBasemap;
let baseMaps = {};

/**
 * Initialize the dashboard when the page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    updateStatistics();
    populateDataTable();
    createCharts();
    
    // Load borehole data after a short delay to ensure map is ready
    setTimeout(loadBoreholeData, 500);
    
    // Load risk predictions
    setTimeout(loadRiskPredictions, 600);
});

/**
 * Initialize the Leaflet map
 */
function initializeMap() {
    // Create map instance
    map = L.map('map', {
        center: mapConfig.center,
        zoom: mapConfig.zoom,
        zoomControl: true,
        scrollWheelZoom: true
    });

    // Define different basemap tile layers
    baseMaps = {
        "OpenStreetMap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }),
        "Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri',
            maxZoom: 19
        }),
        "Topographic": L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://opentopomap.org">OpenTopoMap</a> contributors',
            maxZoom: 17
        }),
        "Streets": L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/">Humanitarian OpenStreetMap Team</a>',
            maxZoom: 19
        })
    };

    // Add default basemap (OpenStreetMap)
    currentBasemap = baseMaps["OpenStreetMap"];
    currentBasemap.addTo(map);

    // Add Blantyre center marker
    const BlantyreCenter = L.marker(mapConfig.center, {
        icon: L.divIcon({
            iconSize: [120, 30],
            className: 'center-label'
        })
    }).addTo(map);

    BlantyreCenter.bindPopup(createCenterPopup());

    // Add outbreak markers
    addOutbreakMarkers();

    // Add water source markers
    addWaterSourceMarkers();

    // Add scale control
    L.control.scale({ position: 'bottomleft' }).addTo(map);
}

/**
 * Load and display borehole data from shapefile
 */
function loadBoreholeData() {
    if (typeof boreholeData === 'undefined') {
        console.error('Borehole data not loaded');
        return;
    }

    console.log(`Loading ${boreholeData.features.length} boreholes...`);

    let validBoreholes = 0;
    
    boreholeData.features.forEach(feature => {
        const coords = feature.geometry.coordinates;
        const props = feature.properties;

        // Skip invalid coordinates
        if (!coords || coords.length < 2 || isNaN(coords[0]) || isNaN(coords[1])) {
            return;
        }

        const lat = coords[1];
        const lon = coords[0];

        // Create marker for borehole
        const marker = L.circleMarker([lat, lon], {
            radius: 4,
            fillColor: '#17a2b8',
            color: '#0c5460',
            weight: 1,
            opacity: 0.8,
            fillOpacity: 0.6
        });

        // Create popup content
        const popupContent = createBoreholePopup(props);
        marker.bindPopup(popupContent);

        // Add to map initially hidden
        // marker.addTo(map);

        // Store marker reference
        boreholeMarkers.push({
            marker: marker,
            data: props,
            type: 'borehole'
        });

        validBoreholes++;
    });

    console.log(`Loaded ${validBoreholes} valid boreholes`);
    
    // Update statistics
    document.getElementById('totalBoreholes').textContent = validBoreholes;
}

/**
 * Create popup content for borehole markers
 */
function createBoreholePopup(props) {
    const depth = props.DEPTH ? `${props.DEPTH.toFixed(1)}m` : 'N/A';
    const yield_value = props.YIELD ? `${props.YIELD.toFixed(2)} l/s` : 'N/A';
    const waterLevel = props.WATERLEVEL ? `${props.WATERLEVEL.toFixed(1)}m` : 'N/A';
    const ph = props.PH ? props.PH.toFixed(1) : 'N/A';

    return `
        <div class="popup-content">
            <h4>💧 Borehole ${props.BHOLE_ID || 'Unknown'}</h4>
            <p><strong>Location:</strong> ${props.TA_NAME || 'Unknown'}</p>
            <p><strong>District:</strong> ${props.DISTRICT || 'N/A'}</p>
            <p><strong>Depth:</strong> ${depth}</p>
            <p><strong>Yield:</strong> ${yield_value}</p>
            <p><strong>Water Level:</strong> ${waterLevel}</p>
            <p><strong>pH:</strong> ${ph}</p>
            <p><strong>Aquifer:</strong> ${props.AQUIFERCOD || 'N/A'}</p>
        </div>
    `;
}

/**
 * Change the basemap
 */
function changeBasemap(basemapName) {
    // Remove current basemap
    if (currentBasemap) {
        map.removeLayer(currentBasemap);
    }
    
    // Add new basemap
    currentBasemap = baseMaps[basemapName];
    currentBasemap.addTo(map);
    
    // Update active state in UI
    document.querySelectorAll('.basemap-option').forEach(option => {
        option.classList.remove('active');
        if (option.textContent.trim() === basemapName) {
            option.classList.add('active');
        }
    });
}

/**
 * Create popup content for Blantyre center
 */
function createCenterPopup() {
    return `
        <div class="popup-content">
            <h4>Blantyre City</h4>
            <p><strong>Location:</strong> Blantyre, Malawi</p>
            <p><strong>Population:</strong> ~800,000</p>
            <p><strong>Coordinates:</strong> ${mapConfig.center[0]}°, ${mapConfig.center[1]}°</p>
        </div>
    `;
}

/**
 * Get color based on severity level
 */
function getSeverityColor(severity) {
    const colors = {
        'critical': '#dc3545',
        'high': '#fd7e14',
        'moderate': '#ffc107',
        'low': '#28a745'
    };
    return colors[severity] || '#6c757d';
}

/**
 * Add outbreak markers to the map
 */
function addOutbreakMarkers() {
    outbreakData.forEach(point => {
        const color = getSeverityColor(point.severity);
        const radius = Math.sqrt(point.cases) * 8;
        
        // Create circle marker
        const circle = L.circle([point.lat, point.lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.6,
            radius: radius * 10,
            weight: 3
        }).addTo(map);

        // Create popup content
        const popupContent = createOutbreakPopup(point);
        circle.bindPopup(popupContent);

        // Store marker reference for filtering
        markers.push({ 
            marker: circle, 
            data: point, 
            type: 'outbreak' 
        });
    });
}

/**
 * Create popup content for outbreak markers
 */
function createOutbreakPopup(point) {
    return `
        <div class="popup-content">
            <h4>${point.area}</h4>
            <p><strong>Total Cases:</strong> ${point.cases}</p>
            <p><strong>Active:</strong> ${point.active}</p>
            <p><strong>Recovered:</strong> ${point.recovered}</p>
            <p><strong>Deaths:</strong> ${point.deaths}</p>
            <p><strong>Precipitation:</strong> ${point.precipitation}mm</p>
            <p><strong>Last Updated:</strong> ${point.lastUpdated}</p>
            <span class="popup-severity severity-${point.severity}">${point.severity} risk</span>
        </div>
    `;
}

/**
 * Add water source markers to the map
 */
function addWaterSourceMarkers() {
    waterSources.forEach(source => {
        const marker = L.circleMarker([source.lat, source.lng], {
            radius: 8,
            fillColor: '#17a2b8',
            color: 'white',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);

        // Create popup content
        const popupContent = createWaterSourcePopup(source);
        marker.bindPopup(popupContent);

        // Store marker reference for filtering
        markers.push({ 
            marker: marker, 
            data: source, 
            type: 'water' 
        });
    });
}

/**
 * Create popup content for water source markers
 */
function createWaterSourcePopup(source) {
    return `
        <div class="popup-content">
            <h4>💧 ${source.name}</h4>
            <p><strong>Status:</strong> ${source.status}</p>
            <p><strong>Type:</strong> Public water source</p>
        </div>
    `;
}

/**
 * Load and process risk predictions
 */
function loadRiskPredictions() {
    if (typeof riskPredictions === 'undefined') {
        console.error('Risk predictions not loaded');
        return;
    }

    console.log(`Loading risk predictions for ${riskPredictions.predictions.length} boreholes...`);
    console.log(`Risk Summary - Critical: ${riskPredictions.summary.critical}, High: ${riskPredictions.summary.high}, Moderate: ${riskPredictions.summary.moderate}, Low: ${riskPredictions.summary.low}`);

    // Process high-risk boreholes
    highRiskBoreholes = riskPredictions.predictions.filter(p => p.risk_score >= 50);
    
    console.log(`Identified ${highRiskBoreholes.length} high-risk boreholes`);
}

/**
 * Display risk prediction zones on map
 */
function showRiskPrediction() {
    // Clear existing risk zones
    if (riskZoneLayer) {
        map.removeLayer(riskZoneLayer);
    }

    // Create layer group for risk zones
    riskZoneLayer = L.layerGroup();

    // Add risk zone rectangles if available
    if (typeof predictedRiskZones !== 'undefined') {
        predictedRiskZones.forEach(zone => {
            const color = getSeverityColor(zone.risk_level);
            
            const rectangle = L.rectangle(zone.bounds, {
                color: color,
                fillColor: color,
                fillOpacity: 0.2,
                weight: 2
            });

            const popupContent = `
                <div class="popup-content">
                    <h4>🤖 AI Predicted Risk Zone</h4>
                    <p><strong>Risk Level:</strong> <span class="severity-badge severity-${zone.risk_level}">${zone.risk_level}</span></p>
                    <p><strong>Average Risk Score:</strong> ${zone.avg_risk_score}/100</p>
                    <p><strong>Max Risk Score:</strong> ${zone.max_risk_score}/100</p>
                    <p><strong>Boreholes in Zone:</strong> ${zone.borehole_count}</p>
                </div>
            `;
            rectangle.bindPopup(popupContent);
            riskZoneLayer.addLayer(rectangle);
        });
    }

    // Add high-risk borehole markers
    highRiskBoreholes.forEach(prediction => {
        const color = getSeverityColor(prediction.risk_level);
        
        const marker = L.circleMarker([prediction.lat, prediction.lng], {
            radius: 6,
            fillColor: color,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        });

        const popupContent = `
            <div class="popup-content">
                <h4>⚠️ High Risk Borehole</h4>
                <p><strong>ID:</strong> ${prediction.borehole_id}</p>
                <p><strong>Location:</strong> ${prediction.location}</p>
                <p><strong>AI Risk Score:</strong> ${prediction.risk_score}/100</p>
                <p><strong>Risk Level:</strong> <span class="severity-badge severity-${prediction.risk_level}">${prediction.risk_level}</span></p>
                <p><strong>Nearest Outbreak:</strong> ${prediction.nearest_outbreak_km} km</p>
                <p><strong>Nearby Cases:</strong> ${prediction.nearby_cases.toFixed(1)}</p>
                ${prediction.avg_precipitation > 0 ? `<p><strong>Avg Precipitation:</strong> ${prediction.avg_precipitation}mm</p>` : ''}
                <p><strong>Depth:</strong> ${prediction.depth}m</p>
                <p><strong>pH:</strong> ${prediction.ph}</p>
                <hr style="margin: 8px 0;">
                <p style="font-size: 11px; color: #666;">
                    <strong>Recommendation:</strong> Priority testing and monitoring recommended
                </p>
            </div>
        `;
        marker.bindPopup(popupContent);
        riskZoneLayer.addLayer(marker);
    });

    riskZoneLayer.addTo(map);
}

/**
 * Filter map markers based on selected filter
 */
function filterMap(filter) {
    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Hide all markers first
    markers.forEach(item => {
        map.removeLayer(item.marker);
    });
    
    boreholeMarkers.forEach(item => {
        map.removeLayer(item.marker);
    });
    
    // Hide risk zones
    if (riskZoneLayer) {
        map.removeLayer(riskZoneLayer);
    }

    // Apply filter logic
    if (filter === 'all') {
        // Show outbreak and water markers
        markers.forEach(item => {
            item.marker.addTo(map);
        });
        // Also show all boreholes
        boreholeMarkers.forEach(item => {
            item.marker.addTo(map);
        });
        // Also show risk predictions
        showRiskPrediction();
    } else if (filter === 'cases') {
        // Show only cholera outbreak cases (not water sources)
        markers.forEach(item => {
            if (item.type === 'outbreak') {
                item.marker.addTo(map);
            }
        });
    } else if (filter === 'high') {
        // Show only high risk outbreaks
        markers.forEach(item => {
            if (item.type === 'outbreak' && 
                (item.data.severity === 'critical' || item.data.severity === 'high')) {
                item.marker.addTo(map);
            }
        });
    } else if (filter === 'boreholes') {
        // Show all boreholes
        boreholeMarkers.forEach(item => {
            item.marker.addTo(map);
        });
    } else if (filter === 'predicted') {
        // Show AI risk prediction
        showRiskPrediction();
    } else if (filter === 'recent') {
        // Show recent cases
        markers.forEach(item => {
            if (item.type === 'outbreak' && 
                item.data.lastUpdated.includes('hour') && 
                !item.data.lastUpdated.includes('hours')) {
                item.marker.addTo(map);
            }
        });
    }
}

/**
 * Update statistics cards with calculated data
 */
function updateStatistics() {
    const totalCases = outbreakData.reduce((sum, point) => sum + point.cases, 0);
    const activeCases = outbreakData.reduce((sum, point) => sum + point.active, 0);
    const recovered = outbreakData.reduce((sum, point) => sum + point.recovered, 0);
    const deaths = outbreakData.reduce((sum, point) => sum + point.deaths, 0);

    document.getElementById('totalCases').textContent = totalCases;
    document.getElementById('activeCases').textContent = activeCases;
    document.getElementById('recovered').textContent = recovered;
    document.getElementById('deaths').textContent = deaths;
}

/**
 * Populate the data table with outbreak information
 */
function populateDataTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    // Sort by cases (descending)
    const sortedData = [...outbreakData].sort((a, b) => b.cases - a.cases);

    sortedData.forEach(point => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${point.area}</td>
            <td>${point.cases}</td>
            <td><span class="severity-badge severity-${point.severity}">${point.severity}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

/**
 * Create all charts
 */
function createCharts() {
    createTrendChart();
    createDailyChart();
}

/**
 * Create the trend chart (cases vs precipitation)
 */
function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: weeklyTrendData.labels,
            datasets: [
                {
                    label: 'Cases',
                    data: weeklyTrendData.cases,
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    yAxisID: 'y',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Precipitation (mm)',
                    data: weeklyTrendData.precipitation,
                    borderColor: '#17a2b8',
                    backgroundColor: 'rgba(23, 162, 184, 0.1)',
                    yAxisID: 'y1',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: { size: 10 },
                        boxWidth: 12
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    title: { 
                        display: false
                    },
                    ticks: { 
                        font: { size: 10 } 
                    }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    title: { 
                        display: false
                    },
                    grid: { 
                        drawOnChartArea: false 
                    },
                    ticks: { 
                        font: { size: 10 } 
                    }
                },
                x: {
                    ticks: { 
                        font: { size: 10 } 
                    }
                }
            }
        }
    });
}

/**
 * Create the daily cases bar chart
 */
function createDailyChart() {
    const ctx = document.getElementById('dailyChart').getContext('2d');
    
    dailyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: dailyCasesData.labels,
            datasets: [{
                label: 'New Cases',
                data: dailyCasesData.cases,
                backgroundColor: 'rgba(102, 126, 234, 0.7)',
                borderColor: '#667eea',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: { 
                    beginAtZero: true,
                    ticks: { 
                        font: { size: 10 } 
                    }
                },
                x: {
                    ticks: { 
                        font: { size: 10 } 
                    }
                }
            }
        }
    });
}

/**
 * Utility function to refresh all data
 */
function refreshDashboard() {
    // Clear existing markers
    markers.forEach(item => {
        map.removeLayer(item.marker);
    });
    markers = [];

    // Reload data
    addOutbreakMarkers();
    addWaterSourceMarkers();
    updateStatistics();
    populateDataTable();
    
    // Update charts
    trendChart.data.datasets[0].data = weeklyTrendData.cases;
    trendChart.data.datasets[1].data = weeklyTrendData.precipitation;
    trendChart.update();
    
    dailyChart.data.datasets[0].data = dailyCasesData.cases;
    dailyChart.update();
    
    console.log('Dashboard refreshed successfully');
}

// Make functions globally accessible
window.filterMap = filterMap;
window.refreshDashboard = refreshDashboard;
window.changeBasemap = changeBasemap;
