# CorpODS - Corporate Operations Decision Support System

A modern React SPA for decision support in oil and gas operations, featuring 3D visualizations, real-time dashboards, and comprehensive analytics.

![CorpODS Preview](https://via.placeholder.com/800x400/667eea/ffffff?text=CorpODS+Dashboard)

## 🚀 Features

### 🏠 3D Animated Homepage
- Immersive Three.js 3D animations
- Interactive floating elements
- Modern gradient design
- Responsive navigation with smooth animations

### 📊 Analytics Dashboards
1. **Asset Predictive Analytics** - Equipment health monitoring and failure prediction
2. **Operations Monitoring** - Real-time operational insights and performance tracking
3. **Laboratory Information Management** - Comprehensive lab data and quality control

### ✨ Technical Highlights
- **React 18** with modern hooks and functional components
- **Three.js** with React Three Fiber for 3D graphics
- **Recharts** for interactive data visualization
- **Framer Motion** for smooth page transitions and animations
- **React Router** for seamless navigation
- **Responsive Design** that works on all devices

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Styling**: CSS3 with custom properties and modern features
- **Build Tool**: Vite for fast development and optimized builds

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd corpodsv
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component with mobile support
│   └── Navbar.css      # Navigation styles
├── pages/              # Page components
│   ├── HomePage.jsx    # 3D animated landing page
│   ├── HomePage.css    # Homepage styles
│   ├── AssetAnalytics.jsx      # Asset analytics dashboard
│   ├── OperationsMonitoring.jsx # Operations monitoring dashboard
│   ├── LIMS.jsx        # Laboratory management dashboard
│   ├── About.jsx       # About page
│   ├── About.css       # About page styles
│   └── DashboardPage.css       # Shared dashboard styles
├── App.jsx            # Main application component
├── App.css           # Global application styles
└── main.jsx         # Application entry point
```

## 🎨 Features in Detail

### 3D Homepage
- Interactive 3D sphere with distortion effects
- Floating particle system
- Smooth camera controls
- Feature cards with hover animations
- Call-to-action buttons with micro-interactions

### Dashboard Analytics
- **Equipment Health Monitoring**: Real-time tracking of pumps, compressors, turbines
- **Maintenance Cost Analysis**: Planned vs unplanned maintenance visualization
- **Failure Risk Assessment**: Predictive analytics for equipment failures
- **Vibration Analysis**: Multi-sensor vibration monitoring
- **Production Metrics**: Crude oil, natural gas, and water production tracking
- **Quality Control**: Laboratory test results and compliance monitoring

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized performance across devices

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎯 Industry Focus

This application is specifically designed for the oil and gas industry with:
- **Asset Management**: Equipment monitoring and predictive maintenance
- **Operations Control**: Real-time production and process monitoring
- **Quality Assurance**: Laboratory information management and compliance
- **Safety & Compliance**: Regulatory standards and environmental monitoring

## 🔧 Customization

The application is built with modularity in mind. You can easily:
- Add new dashboard pages
- Customize chart types and data visualizations
- Modify 3D animations and effects
- Update color schemes and branding
- Integrate with real data sources

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Three.js community for excellent 3D graphics library
- Recharts team for beautiful chart components
- Framer Motion for smooth animations
- React Three Fiber for seamless React-Three.js integration

---

Built with ❤️ for the oil and gas industry+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
