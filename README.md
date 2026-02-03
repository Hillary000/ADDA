# Cholera Monitoring Dashboard - Blantyre (with AI Risk Prediction)

## Overview
This dashboard integrates the Master Borehole Dataset for Malawi with an **AI-powered predictive model** to identify high-risk water sources and potential outbreak zones. It displays 333 boreholes in Blantyre alongside cholera outbreak tracking, precipitation monitoring, and machine learning-based risk assessment.

## Files Included

1. **index.html** - Main HTML file with updated UI and AI prediction filter
2. **app.js** - JavaScript with borehole integration and ML visualization logic
3. **data.js** - Original cholera outbreak and water source data
4. **borehole_data.js** - Converted shapefile data (333 Blantyre boreholes)
5. **risk_predictions.js** - AI-generated risk predictions for all boreholes
6. **risk_zones.js** - Grid-based predicted risk zones
7. **styles.css** - Stylesheet
8. **README.md** - This documentation

## 🤖 NEW: AI Risk Prediction Model

### What It Does
The machine learning model analyzes multiple factors to predict which boreholes are at highest risk of cholera contamination.

### Prediction Factors
1. **Distance to Nearest Outbreak** - Closer boreholes = higher risk
2. **Nearby Cholera Cases** - Weighted by proximity (inverse distance)
3. **Precipitation Levels** - Higher rainfall = higher contamination risk
4. **Borehole Depth** - Shallow boreholes more susceptible to surface contamination
5. **Water pH Levels** - pH outside safe range indicates potential issues

### Risk Scoring (0-100)
- **Critical Risk (70-100)**: Immediate testing and intervention required
- **High Risk (50-69)**: Priority monitoring and testing recommended
- **Moderate Risk (30-49)**: Regular monitoring advised
- **Low Risk (0-29)**: Standard monitoring protocols

### Model Results
Based on current data analysis:
- **Total Boreholes Analyzed**: 333
- **High Risk Boreholes**: 7
- **Moderate Risk Boreholes**: 13
- **Low Risk Boreholes**: 313

**Top Risk Areas Identified**: Machinjiri area has the highest concentration of at-risk boreholes

## Map Filters (6 Options)
1. **All Zones** - Shows cholera cases, water sources, all 333 boreholes, AND AI risk predictions
2. **🦠 Cholera Cases Only** - Shows only cholera outbreak zones (all severity levels)
3. **High Risk Only** - Shows only critical and high-risk outbreak zones
4. **💧 Boreholes (333)** - Displays all 333 boreholes from the shapefile
5. **🤖 AI Risk Prediction** - Shows ML-predicted high-risk zones and boreholes only
6. **Recent Cases (24h)** - Shows recent cholera cases

## How to Use

1. Download all 8 files (they must be in the same folder)
2. Open `index.html` in your web browser
3. By default, "All Zones" shows cholera outbreaks, water sources, all 333 boreholes, AND AI risk predictions
4. Use the filter buttons to focus on specific data:
   - **All Zones**: Everything including AI risk predictions
   - **🦠 Cholera Cases Only**: Only cholera outbreak zones
   - **High Risk Only**: Critical and high-risk outbreak zones
   - **Boreholes**: Only the 333 boreholes
   - **🤖 AI Risk Prediction**: Only ML-predicted risk zones and high-risk boreholes
   - **Recent Cases**: Only recent cholera cases
5. Click on any marker to see detailed information
6. Switch between different basemaps using the Tiles selector

## AI Prediction Features

### How to View Risk Predictions
1. Click the **"🤖 AI Risk Prediction"** button in Map Filters
2. The map will display:
   - **Risk zones** (colored rectangles showing predicted high-risk areas)
   - **High-risk boreholes** (colored markers indicating boreholes with risk score ≥50)
3. Click on any marker or zone to see:
   - AI Risk Score (0-100)
   - Distance to nearest outbreak
   - Nearby case count
   - Water quality parameters
   - Recommended actions

### Use Cases for Risk Predictions

**Public Health Interventions:**
- **Priority Testing**: Focus limited resources on high-risk boreholes
- **Water Treatment**: Deploy water purification systems to at-risk areas
- **Community Awareness**: Target health education campaigns in predicted high-risk zones
- **Resource Allocation**: Position emergency response teams near vulnerable areas

**Monitoring & Surveillance:**
- **Early Warning**: Identify potential outbreak zones before cases appear
- **Routine Sampling**: Create testing schedules prioritized by risk score
- **Trend Analysis**: Track how risk levels change over time
- **Validation**: Compare predictions with actual contamination test results

## Data Sources

- **Cholera Cases**: Sample data for demonstration (data.js)
- **Boreholes**: Master-Borehole-Data-Set-for-Malawi.shp (converted to GeoJSON)
  - Original format: Shapefile (UTM Zone 36S)
  - Converted to: WGS84 (Latitude/Longitude)
  - Filtered for: Blantyre District only
- **Risk Predictions**: Machine learning model analyzing spatial patterns

## Technical Details

### Machine Learning Model
**Algorithm**: Multi-factor risk scoring model
**Input Features**:
- Spatial proximity to cholera outbreaks
- Outbreak severity and case counts
- Precipitation data
- Borehole characteristics (depth, pH, water level)

**Output**: Risk score (0-100) for each borehole with classification into risk levels

### Coordinate Transformation
The shapefile coordinates were transformed from UTM Zone 36S to WGS84 (latitude/longitude) for display on web maps.

### Borehole Data Fields
- BHOLE_ID: Unique borehole identifier
- EASTING/NORTHING: Original UTM coordinates
- DISTRICT: Administrative district
- TA_NAME: Traditional Authority name
- DEPTH: Borehole depth in meters
- YIELD: Water yield in liters per second
- WATERLEVEL: Water level in meters
- PH: pH value
- AQUIFERCOD: Aquifer code classification
- Plus additional water quality parameters (EC, TDS, minerals, etc.)

## Browser Compatibility

Works best in modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari

## Notes

- Dashboard displays 333 boreholes in Blantyre district
- AI model identifies 7 high-risk and 13 moderate-risk boreholes
- Machinjiri area flagged as highest priority for intervention
- By default, "All Zones" shows everything including AI predictions
- All data loaded client-side for fast performance
- No server or database required

---

**Disclaimer**: Risk predictions are based on spatial analysis and statistical modeling. They should be used as a decision-support tool alongside field assessments, laboratory testing, and expert judgment.
