# 🎭 Interactive Puppet Show

An AI-powered, browser-based interactive puppet show that allows users to control animated puppets using real-time hand gestures. Built using creative coding and machine learning, this project demonstrates how AI can be combined with art and interaction directly in the browser.

---

## 🚀 Project Overview

The **Interactive Puppet Show** uses your webcam to track left and right hand movements and maps them to animated puppets on screen. The project runs entirely on the client side and requires no backend, making it easy to run, share, and deploy.

This project is ideal for:
- Creative coding demonstrations
- AI + frontend integration
- College projects and exhibitions
- Interactive installations

---

## ✨ Features

- 🎥 Real-time webcam-based hand tracking  
- 🤖 AI-powered gesture recognition  
- 🎨 Smooth animated puppets using canvas  
- 🧠 Intelligent mapping of hand movement to characters  
- 🌐 Fully browser-based (no server required)  

---

## 🛠️ Technologies Used

### 1. HTML5
- Provides the base structure of the application
- Loads scripts, styles, and UI components
- Ensures compatibility across modern browsers

### 2. CSS3
- Styles the UI overlay, instructions, and credits
- Handles layout positioning and responsiveness
- Keeps visual design separate from logic

### 3. p5.js
- Used for creative coding and canvas rendering
- Draws and animates the puppet characters
- Handles real-time animation loops and interactions

### 4. ml5.js
- JavaScript-friendly machine learning library
- Uses the HandPose model for hand detection
- Processes webcam input and returns hand coordinates

### 5. Web APIs
- Webcam access through browser media APIs
- Enables real-time interaction without external services

### 6. CDN (Content Delivery Network)
- Libraries are loaded via CDN
- Faster loading and easy deployment
- No local setup required

---

## 🧠 How It Works

1. The browser accesses the webcam after user permission  
2. ml5.js detects hand positions in real time  
3. Hand coordinates are sent to p5.js  
4. p5.js maps movements to puppet animations  
5. UI instructions are displayed using HTML & CSS  

---

## ▶️ How to Run the Project

1. Clone or download this repository  
2. Open `index.html` in **Google Chrome**  
3. Allow camera access when prompted  
4. Use your **left and right hands** to control the puppets  

> ⚠️ Note: Webcam permissions are required for full functionality.

## 👤 Author

**Nehal Mehta**  
✨ Developed as a creative AI + frontend project

---

## 📌 Future Enhancements

- Voice interaction for talking puppets  
- Gesture-based actions (clap, wave, grab)  
- Multiple characters and scenes  
- Mobile optimization  

---

## 📜 License

This project is open-source and free to use for educational and personal purposes.

