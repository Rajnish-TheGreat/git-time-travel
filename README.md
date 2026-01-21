# ⏰ Git Time Travel

> **Watch any GitHub repository being built in fast-forward with beautiful visualizations**

Transform repository history into stunning visual stories! See commits bloom, contributors collaborate, and code evolve over time.

![Status](https://img.shields.io/badge/Status-Live-success)
![Node Version](https://img.shields.io/badge/node-%3E%3D16-brightgreen)

[Features](#-features) • [Quick Start](#-quick-start) • [Time Log](#-time-logging) • [Demo](#-how-to-use)

---

## ✨ Features

### 📊 **Beautiful Visualizations**
- **Timeline Chart** - See commit activity over time with area graphs
- **Activity Heatmap** - Discover patterns by day of week and hour
- **Growth Metrics** - Track repository evolution with key stats
- **Language Breakdown** - Beautiful pie charts of code composition
- **Year-over-Year Comparison** - Track growth trends across years ✨ NEW
- **Code Frequency Analysis** - Weekly commit patterns (last 52 weeks) ✨ NEW

### 👥 **Contributor Insights**
- Top 10 contributors with avatars
- Commit counts and rankings
- Contributor activity over time
- **Interactive Network Graph** - Visualize collaboration patterns ✨ NEW

### 🔥 **Hot Files Analysis**
- Most frequently changed files
- Change frequency visualization
- File-level insights

### 📈 **Growth Analytics**
- First and last commit dates
- Average commits per day
- Days active calculation
- Monthly growth trends
- Annual growth comparisons with percentage changes ✨ NEW

### 💾 **Smart Features**
- **Save Favorites** - Quick access to frequently analyzed repos ✨ NEW
- **Export to PNG/PDF** - Download beautiful reports ✨ NEW
- **Tabbed Interface** - Organized navigation between views ✨ NEW
- **Local Storage** - Your favorites persist across sessions ✨ NEW

### 🎨 **Stunning UI**
- Gradient backgrounds
- Glass-morphism effects
- Smooth animations with Framer Motion
- Fully responsive design
- Dark theme optimized
- Tab-based navigation for better organization ✨ NEW

---

## 🚀 Quick Start

### Installation
```bash
cd git-time-travel
npm install
npm run dev
```

Visit: **http://localhost:5173**

### Building for Production
```bash
npm run build
npm run preview
```

---

## 🎯 How to Use

1. **Enter Repository URL**
   - Full URL: `https://github.com/facebook/react`
   - Short format: `facebook/react`
   - Or click suggested repos

2. **Wait for Time Machine**
   - Fetches up to 500 commits
   - Analyzes contributors & languages
   - Processes timeline data

3. **Explore the Timeline**
   - View commit patterns
   - Discover active hours
   - See language breakdown
   - Check top contributors

4. **Analyze Growth**
   - Monthly commit trends
   - Activity heatmaps
   - Hot file changes

---

## 📊 File Details

Here's the detailed breakdown for files:

### **Configuration Files**

| File | Description |
|------|-------------|
| `tailwind.config.js` | Tailwind configuration with custom colors |
| `postcss.config.js` | PostCSS configuration |
| `src/index.css` | Global styles with gradient utilities |

### **Core Services**

| File | Description |
|------|-------------|
| `src/services/github.js` | GitHub API integration, commit fetching, repo stats |

### **Data Processing**

| File | Description |
|------|-------------|
| `src/utils/dataProcessor.js` | Timeline processing, activity analysis, growth metrics |

### **Visualization Components**

| File | Description |
|------|-------------|
| `src/components/Timeline.jsx` | Timeline chart & activity heatmaps |
| `src/components/StatsDisplay.jsx` | Stats cards, language pie chart, contributors, hot files |

### **Main Application**

| File | Description |
|------|-------------|
| `src/App.jsx` | Main app, UI, state management, integration |

### **Documentation**

| File | Description |
|------|-------------|
| `package.json` | Dependencies and scripts |
| `README.md` | Comprehensive documentation |

---

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite 4** - Build tool
- **Tailwind CSS 3** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **date-fns** - Date handling
- **html2canvas** - PNG export ✨ NEW
- **jsPDF** - PDF export ✨ NEW
- **GitHub REST API** - Data source

---

## 📁 Project Structure

```
git-time-travel/
├── src/
│   ├── components/
│   │   ├── Timeline.jsx              # Timeline & heatmap visualizations
│   │   ├── StatsDisplay.jsx          # Stats, languages, contributors
│   │   ├── YearlyComparison.jsx      # Year-over-year analysis ✨ NEW
│   │   ├── ContributorNetwork.jsx    # Network graph visualization ✨ NEW
│   │   └── FavoritesPanel.jsx        # Saved repos manager ✨ NEW
│   ├── services/
│   │   └── github.js                 # GitHub API integration
│   ├── utils/
│   │   ├── dataProcessor.js          # Data analysis logic
│   │   └── exportUtils.js            # PNG/PDF export & favorites ✨ NEW
│   ├── App.jsx                       # Main application with tabs ✨ UPDATED
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Global styles
├── public/                           # Static assets
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind configuration
└── postcss.config.js                 # PostCSS configuration
```

---

## 🎨 Visualizations Explained

### 📈 Timeline Chart
- Area chart showing commit activity over time
- Grouped by month for clarity
- Gradient fill for visual appeal
- Interactive tooltips

### 📅 Activity Heatmap
- **Day of Week**: See which days are most productive
- **Hour of Day**: Discover coding patterns (night owl vs early bird!)
- Bar charts with gradient fills
- Percentage-based sizing

### 🔤 Language Breakdown
- Pie chart with top 5 languages
- Percentage distribution
- Color-coded categories
- List view with details

### 👥 Contributors List
- Top 10 contributors ranked
- Avatar images
- Commit counts
- Interactive hover effects

### 🔥 Hot Files
- Most frequently changed files
- Extracted from commit messages
- Progress bars showing relative activity
- Gradient visualization

---

## 🌟 Key Features for Judges

1. **Technical Excellence**
   - GitHub API pagination handling
   - Efficient data processing
   - Complex date/time analysis
   - Chart optimization

2. **Visual Impact**
   - Beautiful gradient color schemes
   - Smooth Framer Motion animations
   - Professional glassmorphism UI
   - Responsive layouts

3. **User Experience**
   - One-click sample repos
   - Loading states
   - Error handling
   - Fast performance

4. **Uniqueness**
   - Time-travel concept
   - Repository evolution visualization
   - Activity pattern discovery
   - Comprehensive analytics

---

## 🚀 Performance

- **Build Size**: ~670KB JS (205KB gzipped)
- **Initial Load**: < 2 seconds
- **Data Fetch**: 3-10 seconds (depends on repo size)
- **Smooth**: 60fps animations
- **Responsive**: All screen sizes

---

## 🌐 Browser Support

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

---

## 📝 API Usage

- Uses GitHub REST API (public endpoints)
- No authentication required
- Rate limit: 60 requests/hour
- Fetches up to 500 commits for performance
- Can add personal access token for higher limits

---

## 🎓 Learning Value

This project demonstrates:
- GitHub API usage & pagination
- Complex data processing
- Date/time manipulation
- Chart.js/Recharts integration
- Framer Motion animations
- React hooks & state management
- Responsive design patterns

---

## 🔮 Future Enhancements

All planned enhancements have been implemented! ✅

### ✅ Completed Features:
- ✅ Year-over-year comparison with growth metrics
- ✅ Contributor network graph visualization
- ✅ Code frequency analysis (weekly patterns)
- ✅ Export reports as PNG/PDF
- ✅ Save favorite repos (localStorage)
- ✅ Tabbed interface for better organization

### 🎯 Potential Future Additions:
- [ ] Branch visualization
- [ ] Real-time updates via webhooks
- [ ] File-level diff visualization
- [ ] Multi-repo comparison
- [ ] Team collaboration analytics

---

## 🐛 Troubleshooting

### Repository not found?
- Check URL is correct
- Verify repository is public
- Try short format: `owner/repo`

### No data showing?
- Repository might be empty
- Check for commits
- Try a different repository

### Rate limit hit?
- GitHub allows 60 requests/hour
- Wait an hour or add personal access token
- Try smaller repositories

---

## 📄 License

MIT License - Free to use and modify

---

## 🤝 Made for Hack Club

This project showcases:
- ✅ Unique concept (time-travel visualization)
- ✅ Technical skill (API + data processing)
- ✅ Visual design (beautiful UI)
- ✅ Practical use (understand any repo)
- ✅ Well-documented (comprehensive guide)

---

## 🎉 Try It Now!

**Suggested Repos to Visualize:**
- `facebook/react` - See React's evolution
- `microsoft/vscode` - VS Code's journey
- `vercel/next.js` - Next.js growth
- `nodejs/node` - Node.js history
- Your own repositories!

**Made with ❤️ for Hack Club Challenge**
