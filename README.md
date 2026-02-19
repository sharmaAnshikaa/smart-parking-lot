# 🚗 Smart Parking Lot System

A modern, responsive web application for managing parking slots with automatic vehicle allocation and slot optimization.

## 🌐 Live Demo

**Deployment URL:** [Add your deployed URL here after deployment]

## 📹 Demo Video

**Video Link:** [Add your 2-minute demo video link here]

## ✨ Features

### Mandatory Functional Requirements ✅

1. **Add Parking Slot**
   - Add new parking slots with unique slot numbers
   - Configure slot features (Covered, EV Charging)
   - Automatic validation to prevent duplicate slot numbers

2. **View All Slots**
   - Visual grid display of all parking slots
   - Color-coded status (Available/Occupied)
   - Feature badges for Covered and EV charging slots
   - Real-time updates

3. **Park Vehicle**
   - Smart allocation based on vehicle requirements
   - Finds nearest available slot (lowest slot number) matching criteria
   - EV charging requirement filter
   - Covered parking requirement filter
   - Displays "No slot available" when no matching slots found

4. **Remove Vehicle**
   - Free up occupied slots by slot number
   - Input validation and error handling
   - Instant slot status update

### UI Components ✅

- ✅ **Add Slot Form** - Easy slot creation with checkboxes for features
- ✅ **Slot Listing Screen** - Grid view with status indicators and features
- ✅ **Park/Remove Screen** - Unified interface for parking and removal operations
- ✅ **Output Display Panel** - Real-time feedback with color-coded messages

## 🛠️ Technology Stack

- **Frontend:** React 18.2
- **Build Tool:** Vite 5.0
- **Styling:** Pure CSS with modern gradients and animations
- **Deployment:** Vercel/Netlify compatible

## 📦 Installation & Setup

### Prerequisites

- Node.js 16+ and npm installed

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Anshika
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   - Navigate to `http://localhost:5173`

## 🚀 Deployment Instructions

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Web Interface**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"

3. **Deploy via CLI**
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Web Interface**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect GitHub repository

3. **Deploy via CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install -g gh-pages
   ```

2. **Update vite.config.js** (already configured)
   ```javascript
   base: './'
   ```

3. **Build and deploy**
   ```bash
   npm run build
   npx gh-pages -d dist
   ```

## 📁 Project Structure

```
Anshika/
├── src/
│   ├── components/
│   │   ├── AddSlotForm.jsx       # Add new parking slots
│   │   ├── SlotList.jsx          # Display all slots
│   │   ├── ParkRemove.jsx        # Park/Remove vehicles
│   │   └── OutputPanel.jsx       # Display messages
│   ├── App.jsx                   # Main application logic
│   ├── App.css                   # Styling
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Core Logic

### Parking Algorithm

The `parkVehicle` function implements the smart allocation logic:

1. **Filter available slots** by requirements:
   - Must not be occupied
   - Must have EV charging if required
   - Must be covered if required

2. **Find nearest slot:**
   - Selects slot with lowest slot number
   - Ensures optimal space utilization

3. **Handle edge cases:**
   - No matching slots → Display error message
   - Multiple matches → Pick closest (lowest number)

### Data Model

```javascript
{
  slotNo: number,        // Unique slot identifier
  isCovered: boolean,    // Covered parking feature
  isEVCharging: boolean, // EV charging feature
  isOccupied: boolean    // Current occupancy status
}
```

## 🧪 Error Handling

- ✅ Duplicate slot number prevention
- ✅ Invalid slot number validation
- ✅ Non-existent slot number handling
- ✅ Empty slot removal attempt detection
- ✅ No available slot scenarios
- ✅ User-friendly error messages

## 📊 Application Statistics

The footer displays:
- **Total Slots:** Count of all slots
- **Occupied:** Number of occupied slots
- **Available:** Number of free slots

## 🎨 UI/UX Features

- 🎨 Modern gradient design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Real-time updates without page refresh
- 🎭 Smooth animations and transitions
- 🌈 Color-coded status indicators
- ✅ Intuitive form controls
- 📊 Visual feedback for all actions

## 🔍 Code Quality

- ✅ Clean, modular component structure
- ✅ Proper state management with React hooks
- ✅ Comprehensive input validation
- ✅ Descriptive variable and function names
- ✅ Proper error handling throughout
- ✅ Responsive design patterns

## 📝 Git Commit Guidelines

Ensure minimum 3 commits covering:
1. Initial project setup and configuration
2. Core functionality implementation
3. UI/UX enhancements and deployment prep

## 🤝 Submission Checklist

- [x] ✅ All functional requirements implemented
- [x] ✅ All UI components present
- [x] ✅ Smart allocation logic working
- [x] ✅ Error handling implemented
- [x] ✅ Responsive design
- [x] ✅ Clean, readable code
- [ ] 📝 GitHub repository created
- [ ] 🌐 Application deployed
- [ ] 📹 Demo video recorded
- [ ] 📊 Minimum 3 commits made

## 📧 Contact

For questions or issues, contact: [Your Email]

## 📄 License

This project was created as part of a coding assignment.

---

**Built with ❤️ using React + Vite**
