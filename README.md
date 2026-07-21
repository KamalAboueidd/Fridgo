# 🥦 Fridgo | Smart Kitchen Companion & Cooking Dashboard 🤖

<p align="center">
  <img src="./public/favicon.svg" width="80" height="80" alt="Fridgo Logo" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Badge" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite Badge" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind Badge" />
  <img src="https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Badge" />
  <img src="https://img.shields.io/badge/Language-Arabic%20%2F%20English-emerald?style=for-the-badge" alt="Bilingual Badge" />
</p>

---

## 📸 Interface Preview
<p align="center">
  <img src="./public/fridge_smart_scan_hero.png" width="100%" max-width="800" style="border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);" alt="Fridgo Hero Smart Scan" />
</p>

---

## 🌟 Introduction

**Fridgo** is a state-of-the-art AI-powered smart kitchen companion. It allows you to scan your refrigerator contents using your phone camera or by uploading a photo, automatically identifying ingredients, tracking your inventory, and dynamically recommending culinary recipes using our conversational Chef AI.

---

## ✨ Key Features

- **👁️ Smart Computer Vision (Vision Object Detection):** Scan your fridge to automatically identify vegetables, proteins, and dairy products with high confidence scores.
- **💬 Smart Chef Chat (Chef AI ChatBox):** Engage in interactive conversations with an AI chef to get ingredient substitutions, cooking instructions, and step-by-step guidance.
- **📋 Inventory Manager:** Effortlessly add, update, and delete ingredients available in your fridge with category tracking.
- **🌐 Dynamic Bilingual Support:** Instant toggle between Arabic (RTL support) and English layouts.
- **🌓 Premium Theme Toggle:** Seamlessly switch between a luxurious dark mode and a clean, comfortable light mode.
- **📱 Glassmorphic Sidebar:** Smooth navigation on mobile devices with an elegant sliding drawer displaying a blurry, glass-like background.
- **⬆️ Smart Navigation & Scroll Control:** Automatically hides the navigation bar when scrolling down and shows it when scrolling up, resetting the page scroll position to the top upon page navigation.

---

## 🛠️ Tech Stack

* **Front-End Core:** React 18 & Vite (HMR)
* **Styling & Theme:** TailwindCSS v3.4.x & CSS Custom Variables
* **State Management:** Redux Toolkit (Slices for Inventory, Recipes, Auth, and AI Chat)
* **Animations:** Framer Motion (Smooth transitions, sliding drawers, and fading loaders)
* **Icons:** Lucide React
* **Feedback:** Toast Notification System (Custom branded alerts)

---

## 🚀 Getting Started

To run this project locally, follow these simple steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   *The development server will run locally at `http://localhost:5173`.*

3. **Build for production:**
   ```bash
   npm run build
   ```
