# 🍏 Calibra - Personal Nutrition & Health Assistant

![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen.svg)
*Check out the live app here: [calibrabyyey.netlify.app](https://calibrabyyey.netlify.app/)*

## 🚀 Overview
Calibra is a modern, responsive, and fully containerized web application designed to help users track their daily caloric intake and monitor their Body Mass Index (BMI). Built with a focus on seamless User Experience (UX), data persistence, and clean architecture.

## ✨ Features
- **Daily Goal Tracking:** Interactive progress bar that updates in real-time.
- **BMI Calculator:** Instant Body Mass Index calculation with health status categorization.
- **Custom Food Entry:** Add items that are not on the default list.
- **PDF Export:** Download your daily nutrition report as a clean, UI-free PDF.
- **Local Storage:** Data persists across browser sessions without needing a backend.
- **Bilingual & Themes:** Fully supports English/Turkish languages and Dark/Light UI modes.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Deployment:** Netlify
- **Containerization:** Docker, Nginx (`nginx:stable-alpine`)

## 🐳 Running Locally (Docker)
This project is Dockerized for a consistent development environment.
1. Clone the repository.
2. Run `docker-compose up -d --build` in the root directory.
3. Open `http://localhost:8080` in your browser.
