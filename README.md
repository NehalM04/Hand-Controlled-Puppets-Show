## 🎭 Interactive Puppet Show

### *Where AI Hand-Tracking Meets Digital Puppetry*

The **Interactive Puppet Show** is an AI-powered, browser-based experience that allows users to control animated puppets using real-time hand gestures. By combining creative coding with machine learning, this project demonstrates how AI can be integrated into art and interactive installations directly in the browser.

**[🔗 Live Project Link](https://hand-controlled-puppets-show-lqnxcr47p-nehal-mehtas-projects.vercel.app/)**

---

## 🌟 Key Features

* **Real-time Hand Tracking:** Uses webcam input to detect and process hand coordinates in real-time.
* **Dual-Puppet Interaction:**
* **Right Hand:** Maps movement and rotation to the **Dog Puppet**.
* **Left Hand:** Maps movement and rotation to the **Girl Puppet**.


* **Intelligent Gesture Mapping:** * **Movement:** Puppets follow the palm's position with smooth interpolation.
* **Mouth Control:** A "pinch" gesture (distance between index finger and thumb) opens and closes the puppet's mouth.
* **Physics-Based Animation:** Puppet arms swing dynamically based on the velocity of your hand movements.


* **Visual Stage Effects:** Includes red velvet curtains with gold trim and procedural "threads" that follow the puppet's joints to mimic a traditional marionette show.

---

## 🛠️ Tech Stack

* **p5.js:** Used for canvas rendering, character drawing, and real-time animation loops.
* **ml5.js:** Provides the `HandPose` machine learning model for detecting hand landmarks.
* **HTML5/CSS3:** Powers the UI layer, instruction pills, and responsive layout.
* **Web APIs:** Utilizes browser media APIs for webcam access without requiring external services.

---

## 🧠 How It Works

1. **Vision Input:** The browser requests webcam permission to capture video at  resolution.
2. **Hand Detection:** `ml5.handPose` detects hand landmarks (keypoints) in the video stream.
3. **Coordinate Mapping:** Hand coordinates are mapped to the responsive canvas size ().
4. **Physics Engine:** * The angle of the puppet is determined by the vector between the wrist and the middle finger.
* Arm swing velocity is calculated based on horizontal movement speed.


5. **Rendering:** The characters are drawn using custom p5.js shape functions that respond to the calculated state variables.

---

## 🚀 Getting Started

### Prerequisites

* A modern web browser (Google Chrome is recommended).
* A functioning webcam.

### Installation & Running

1. **Clone the repository:**
```bash
git clone https://github.com/your-username/interactive-puppet-show.git

```


2. **Open the project:**
Simply open `index.html` in your browser.
3. **Permissions:**
Allow camera access when prompted by the browser to enable tracking.

---

## 👤 Author

**Nehal Mehta**

*Developed as a creative AI + frontend project*

---

## 📜 License

This project is open-source and free to use for educational and personal purposes.

Would you like me to help you add a section for "Future Enhancements" like voice interaction or mobile optimization?
