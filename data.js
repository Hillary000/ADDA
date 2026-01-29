/**
 * Sample Data for Cholera Monitoring Dashboard
 * 
 * This file contains sample outbreak data and water source locations
 * for Ndilande, Blantyre, Malawi. You can modify this data to match
 * your actual data sources.
 */

// Outbreak data for different areas in Ndilande
// Each object represents a cholera outbreak zone
const outbreakData = [
    {
        lat: -15.7820,           // Latitude coordinate
        lng: 35.0150,            // Longitude coordinate
        area: "Ndilande Market", // Area name
        cases: 23,               // Total cholera cases
        active: 15,              // Currently active cases
        recovered: 6,            // Recovered patients
        deaths: 2,               // Deaths
        severity: "critical",    // Risk level: critical, high, moderate, low
        precipitation: 185,      // Precipitation in mm
        lastUpdated: "2 hours ago" // Last data update
    },
    {
        lat: -15.7845,
        lng: 35.0180,
        area: "Township A",
        cases: 12,
        active: 8,
        recovered: 3,
        deaths: 1,
        severity: "moderate",
        precipitation: 145,
        lastUpdated: "5 hours ago"
    },
    {
        lat: -15.7810,
        lng: 35.0190,
        area: "Township B",
        cases: 18,
        active: 12,
        recovered: 5,
        deaths: 1,
        severity: "high",
        precipitation: 165,
        lastUpdated: "3 hours ago"
    },
    {
        lat: -15.7870,
        lng: 35.0145,
        area: "Health Center",
        cases: 8,
        active: 5,
        recovered: 3,
        deaths: 0,
        severity: "moderate",
        precipitation: 140,
        lastUpdated: "1 hour ago"
    },
    {
        lat: -15.7795,
        lng: 35.0170,
        area: "Primary School",
        cases: 4,
        active: 2,
        recovered: 2,
        deaths: 0,
        severity: "low",
        precipitation: 130,
        lastUpdated: "4 hours ago"
    },
    {
        lat: -15.7850,
        lng: 35.0210,
        area: "East Zone",
        cases: 20,
        active: 13,
        recovered: 6,
        deaths: 1,
        severity: "critical",
        precipitation: 195,
        lastUpdated: "1 hour ago"
    },
    {
        lat: -15.7805,
        lng: 35.0135,
        area: "West Zone",
        cases: 9,
        active: 6,
        recovered: 3,
        deaths: 0,
        severity: "moderate",
        precipitation: 138,
        lastUpdated: "6 hours ago"
    },
    {
        lat: -15.7880,
        lng: 35.0165,
        area: "South Zone",
        cases: 11,
        active: 7,
        recovered: 4,
        deaths: 0,
        severity: "moderate",
        precipitation: 152,
        lastUpdated: "2 hours ago"
    }
];

// Water source locations in Ndilande
// Each object represents a public water source
const waterSources = [
    {
        lat: -15.7825,              // Latitude coordinate
        lng: 35.0160,               // Longitude coordinate
        name: "Community Borehole 1", // Water source name
        status: "Treated"           // Treatment status: Treated, Under Testing, Contaminated
    },
    {
        lat: -15.7860,
        lng: 35.0175,
        name: "Community Borehole 2",
        status: "Under Testing"
    },
    {
        lat: -15.7840,
        lng: 35.0195,
        name: "Water Kiosk",
        status: "Treated"
    }
];

// Weekly trend data for charts
// This shows the relationship between cases and precipitation over time
const weeklyTrendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    cases: [45, 52, 68, 75, 89, 105],
    precipitation: [95, 110, 135, 148, 162, 178]
};

// Daily new cases data for bar chart
const dailyCasesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    cases: [12, 15, 18, 14, 22, 19, 16]
};

// Map configuration
const mapConfig = {
    center: [-15.7833, 35.0167], // Center coordinates for Ndilande
    zoom: 16,                     // Initial zoom level
    minZoom: 10,                  // Minimum zoom level
    maxZoom: 20                   // Maximum zoom level
};

// Export data for use in app.js
// If you're not using ES6 modules, these variables are globally accessible