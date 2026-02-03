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
        lat: -15.7738662,           // Latitude coordinate
        lng: 34.9829200,            // Longitude coordinate
        area: "Chilomoni", // Area name
        cases: 45,               // Total cholera cases
        active: 15,              // Currently active cases
        recovered: 29,            // Recovered patients
        deaths: 1,               // Deaths
        severity: "critical",    // Risk level: critical, high, moderate, low
        precipitation: 165,      // Precipitation in mm
        lastUpdated: "2 hours ago" // Last data update
    },
    {
        lat: -15.7740247,
        lng: 35.0442537,
        area: "Ndirande",
        cases: 18,
        active: 5,
        recovered: 12,
        deaths: 1,
        severity: "high",
        precipitation: 155,
        lastUpdated: "5 hours ago"
    },
    {
        lat: -15.8119422,
        lng: 35.0969192,
        area: "Bangwe ",
        cases: 14,
        active: 4,
        recovered: 10,
        deaths: 2,
        severity: "high",
        precipitation: 148,
        lastUpdated: "3 hours ago"
    },
    {
        lat: -15.7725553,
        lng: 35.0045748,
        area: "Mbayani",
        cases: 12,
        active: 3,
        recovered: 9,
        deaths: 0,
        severity: "high",
        precipitation: 142,
        lastUpdated: "1 hour ago"
    },
    {
        lat: -15.7789489,
        lng: 35.0725533,
        area: "Machinjiri",
        cases: 8,
        active: 2,
        recovered: 6,
        deaths: 0,
        severity: "moderate",
        precipitation: 138,
        lastUpdated: "4 hours ago"
    },
    {
        lat: -15.8180845,
        lng: 35.0132789,
        area: "Zingwangwa",
        cases: 7,
        active: 1,
        recovered: 6,
        deaths: 0,
        severity: "moderate",
        precipitation: 135,
        lastUpdated: "1 hour ago"
    },
    {
        lat: -15.7293508,
        lng: 35.0319685,
        area: "Kameza",
        cases: 6,
        active: 0,
        recovered: 6,
        deaths: 0,
        severity: "moderate",
        precipitation: 130,
        lastUpdated: "6 hours ago"
    },
    {
        lat: -15.8325536,
        lng: 35.0072664,
        area: "Chilobwe",
        cases: 5,
        active: 0,
        recovered: 5,
        deaths: 0,
        severity: "moderate",
        precipitation: 130,
        lastUpdated: "2 hours ago"
    },

  {
        lat: -15.8219770,
        lng: 35.0277584,
        area: "Manja",
        cases: 4,
        active: 0,
        recovered: 4,
        deaths: 0,
        severity: "moderate",
        precipitation: 128,
        lastUpdated: "2 hours ago"
    },
     {
        lat: -15.833503,
        lng: 35.044512,
        area: "Soche East",
        cases: 3,
        active: 0,
        recovered: 3,
        deaths: 0,
        severity: "low",
        precipitation: 125,
        lastUpdated: "2 hours ago"
    },
     {
        lat: -15.840593,
        lng: 35.038441,
        area: "Soche West",
        cases: 2,
        active: 0,
        recovered: 2,
        deaths: 0,
        severity: "low",
        precipitation: 123,
        lastUpdated: "2 hours ago"
    },
    
    {
        lat: -15.765,
        lng: 35.015,
        area: "Other low Density Areas",
        cases: 4,
        active: 0,
        recovered: 4,
        deaths: 0,
        severity: "low",
        precipitation: 120,
        lastUpdated: "2 hours ago"
    }   
];

// Water source locations in Ndilande
// Each object represents a public water source
const waterSources = [
    {
        lat: -13.1404,              // Latitude coordinate
        lng: 27.8493,               // Longitude coordinate
        name: "", // Water source name
        status: "Treated"           // Treatment status: Treated, Under Testing, Contaminated
    },
    {
        lat: -13.1404,
        lng: 27.8493,
        name: "",
        status: "Under Testing"
    },
    {
        lat: -13.1404,
        lng: 27.8493,
        name: "",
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
    center: [-15.788423, 35.013259], // Center coordinates for Ndilande
    zoom: 14,                     // Initial zoom level
    minZoom: 10,                  // Minimum zoom level
    maxZoom: 19                   // Maximum zoom level
};

// Export data for use in app.js
// If you're not using ES6 modules, these variables are globally accessible