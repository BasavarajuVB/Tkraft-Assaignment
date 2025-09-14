# 🍽️ FoodieHub - Food Delivery App

<div align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-4.4.5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</div>

<br>

<div align="center">
  <h3>🚀 A modern, responsive food delivery application built with React</h3>
  <p>Experience seamless food ordering with an intuitive interface and smooth cart management</p>
</div>

---

## ✨ Features

### 🏠 **Homepage**
- 📱 Mobile-first responsive design
- ⏰ Real-time clock display
- 🎨 Beautiful hero section with call-to-action
- 📱 Status bar simulation (battery, signal, wifi)

### 🍽️ **Menu System**
- 🔍 Advanced search functionality with debouncing
- 🏷️ Category-based filtering (Starters, Main Course, Desserts, Sides)
- 🟢🔴 Vegetarian/Non-vegetarian toggle filters
- 📱 Responsive dish cards with images
- ⚡ Real-time filtering and search

### 🛒 **Shopping Cart**
- ➕➖ Add/remove items with quantity management
- 💰 Dynamic pricing based on meal types
- 📊 Real-time total calculation
- 🚚 Delivery fee calculation (free above ₹500)
- 🗑️ Clear cart functionality
- 📱 Bottom sheet for detailed item view

### 🎨 **UI/UX Features**
- 🌟 Modern, clean design
- 📱 Fully responsive across all devices
- 🎭 Toast notifications for user feedback
- 🎨 Smooth animations and transitions
- ♿ Accessibility features (ARIA labels, keyboard navigation)
- 🎯 Error boundary for graceful error handling

---

## 🛠️ Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Frontend** | React | 18.2.0 |
| **Build Tool** | Vite | 4.4.5 |
| **Styling** | CSS3 | - |
| **Icons** | React Icons (Feather) | - |
| **Notifications** | React Hot Toast | - |
| **Routing** | React Router DOM | - |
| **State Management** | React Context API | - |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

---

## 📁 Project Structure

```
my-app/
├── 📁 public/
│   └── 🖼️ vite.svg
├── 📁 src/
│   ├── 📁 assets/
│   │   └── 🖼️ react.svg
│   ├── 📁 components/
│   │   ├── 🍽️ DishCard.jsx          # Individual dish display
│   │   ├── 🍽️ Menu.jsx              # Main menu component
│   │   ├── 🏠 HomePage.jsx          # Landing page
│   │   ├── 🛒 Cart.jsx              # Shopping cart
│   │   ├── 📱 BottomSheet.jsx       # Item details modal
│   │   ├── ⚠️ ErrorBoundary.jsx     # Error handling
│   │   └── 🔄 LoadingSpinner.jsx    # Loading states
│   ├── 📁 context/
│   │   └── 🛒 CartContext.jsx       # Global cart state
│   ├── 📁 hooks/
│   │   └── ⏱️ useDebounce.js        # Search debouncing
│   ├── 📁 utils/
│   │   └── ✅ validation.js         # Input validation
│   ├── 📄 data.json                 # Sample food data
│   ├── 🎨 App.css                   # Global styles
│   ├── 🎨 index.css                 # Base styles
│   ├── ⚛️ App.jsx                   # Main app component
│   └── ⚛️ main.jsx                  # App entry point
├── 📄 package.json                  # Dependencies
├── ⚙️ vite.config.js                # Vite configuration
└── 📖 README.md                     # This file
```

---

## 🎯 Key Components

### 🛒 **CartContext**
- Global state management for cart operations
- Add/remove items with quantity tracking
- Price calculations and totals
- Persistent cart state

### 🍽️ **DishCard**
- Individual dish display component
- Add/remove to cart functionality
- Responsive image handling
- Accessibility features

### 📱 **BottomSheet**
- Detailed dish information modal
- Quantity management controls
- Price display and cart actions

---

## 🎨 Design Features

- 📱 **Mobile-First**: Optimized for mobile devices
- 🎨 **Modern UI**: Clean, contemporary design
- 🌈 **Color Scheme**: Warm, food-friendly colors
- 📐 **Responsive**: Works on all screen sizes
- ⚡ **Performance**: Fast loading and smooth interactions

---

## 🧪 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | 🚀 Start development server |
| `npm run build` | 🏗️ Build for production |
| `npm run preview` | 👀 Preview production build |
| `npm run lint` | 🔍 Run ESLint |

---

## 📱 Screenshots

<div align="center">
  <p>📱 <strong>Homepage</strong> - Welcome screen with order button</p>
  <p>🍽️ <strong>Menu</strong> - Category-based food browsing</p>
  <p>🛒 <strong>Cart</strong> - Shopping cart with quantity controls</p>
</div>

---

## 🔧 Configuration

### Environment Variables
No environment variables required for basic functionality.

### Customization
- Modify `src/data.json` to update food items
- Update `src/context/CartContext.jsx` for pricing changes
- Customize styles in component CSS files

---

## 🐛 Known Issues

- None currently reported

## 🚀 Future Enhancements

- [ ] 🔐 User authentication
- [ ] 💳 Payment integration
- [ ] 📍 Location-based delivery
- [ ] ⭐ Rating and reviews
- [ ] 🔔 Push notifications
- [ ] 📊 Admin dashboard
- [ ] 🌐 Multi-language support

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Developer

<div align="center">
  <h3>👨‍💻 Developed by <strong>Basavaraju VB</strong></h3>
  <p>🚀 <strong>Web3 Developer at Web3Today</strong></p>
  
  <div>
    <a href="https://github.com/basavaraju-vb" target="_blank">
      <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
    </a>
    <a href="https://linkedin.com/in/basavaraju-vb" target="_blank">
      <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
    </a>
    <a href="https://web3today.com" target="_blank">
      <img src="https://img.shields.io/badge/Web3Today-000000?style=for-the-badge&logo=web3&logoColor=white" alt="Web3Today" />
    </a>
  </div>
</div>

---

<div align="center">
  <p>⭐ <strong>Star this repository if you found it helpful!</strong> ⭐</p>
  <p>Made with ❤️ by Basavaraju VB</p>
</div>