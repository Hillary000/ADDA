

// Global variables
let map;
let markers = [];
let trendChart;
let dailyChart;

/**
 * Initialize the dashboard when the page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    updateStatistics();
    populateDataTable();
    createCharts();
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
    const baseMaps = {
        "OpenStreetMap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 35
        }),
        "Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '© Esri',
            maxZoom: 20
        }),
        "Topographic": L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://opentopomap.org">OpenTopoMap</a> contributors',
            maxZoom: 20
        }),
        "Dark Mode": L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
            maxZoom: 20
        }),
        "Light Mode": L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
            maxZoom: 20
        }),
        "Streets": L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/">Humanitarian OpenStreetMap Team</a>',
            maxZoom: 20
        })
    };

    // Add default basemap (OpenStreetMap)
    baseMaps["OpenStreetMap"].addTo(map);

    // Add layer control for switching basemaps
    L.control.layers(baseMaps, null, {
        position: 'topright',
        collapsed: false
    }).addTo(map);

    // Add Ndilande center marker
    const ndilandeCenter = L.marker(mapConfig.center, {
        icon: L.divIcon({
            html: '<div style="background: #667eea; color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px; font-weight: bold; box-shadow: 0 2px 5px rgba(0,0,0,0.3); white-space: nowrap;">📍 Ndilande Center</div>',
            iconSize: [120, 30],
            className: 'center-label'
        })
    }).addTo(map);

    ndilandeCenter.bindPopup(createCenterPopup());

    // Add outbreak markers
    addOutbreakMarkers();

    // Add water source markers
    addWaterSourceMarkers();

    // Add scale control
    L.control.scale({ position: 'bottomleft' }).addTo(map);
}

/**
 * Create popup content for Ndilande center
 */
function createCenterPopup() {
    return `
        <div class="popup-content">
            <h4>Ndilande Township</h4>
            <p><strong>Location:</strong> Blantyre, Malawi</p>
            <p><strong>Population:</strong> ~50,000</p>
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
 * Filter map markers based on selected filter
 */
function filterMap(filter) {
    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Apply filter logic
    markers.forEach(item => {
        let show = false;
        
        switch(filter) {
            case 'all':
                show = true;
                break;
            case 'high':
                show = item.type === 'outbreak' && 
                       (item.data.severity === 'critical' || item.data.severity === 'high');
                break;
            case 'water':
                show = item.type === 'water';
                break;
            case 'recent':
                show = item.type === 'outbreak' && 
                       item.data.lastUpdated.includes('hour') && 
                       !item.data.lastUpdated.includes('hours');
                break;
        }

        // Show or hide marker
        if (show) {
            item.marker.addTo(map);
        } else {
            map.removeLayer(item.marker);
        }
    });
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
 * Populate the data table with area information
 */
function populateDataTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    outbreakData.forEach(point => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${point.area}</strong></td>
            <td>${point.cases}</td>
            <td><span class="severity-badge severity-${point.severity}">${point.severity}</span></td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Create all charts for data visualization
 */
function createCharts() {
    createTrendChart();
    createDailyChart();
}

/**
 * Create the trend chart (Cases vs Precipitation)
 */
function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: weeklyTrendData.labels,
            datasets: [{
                label: 'Cases',
                data: weeklyTrendData.cases,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                yAxisID: 'y'
            }, {
                label: 'Precip (mm)',
                data: weeklyTrendData.precipitation,
                borderColor: '#17a2b8',
                backgroundColor: 'rgba(23, 162, 184, 0.1)',
                tension: 0.4,
                yAxisID: 'y1'
            }]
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
                    position: 'bottom',
                    labels: { 
                        font: { size: 10 },
                        padding: 10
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
 * Call this function to update the dashboard with new data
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

// Make filterMap function globally accessible
window.filterMap = filterMap;
window.refreshDashboard = refreshDashboard;