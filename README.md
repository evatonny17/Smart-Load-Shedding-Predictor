# ⚡ Smart Load Shedding Predictor

An AI-powered web application that predicts future load shedding schedules using machine learning and historical electricity outage data. The system helps users anticipate power interruptions, plan daily activities, and improve energy management.

---

## ✨ Features

* 📊 Predicts upcoming load shedding based on historical patterns
* 🤖 Machine learning model for intelligent forecasting
* 📍 Location-based prediction support
* 📅 Displays predicted outage date and time
* 📈 Visualizes prediction results with charts and insights
* 🌐 Simple, responsive web interface

---

## 📂 Project Structure

```text
Smart-Load-Shedding-Predictor/
├── app.py                          # Flask backend + ML model integration
├── models/
│   └── load_shedding_model.pkl     # Trained machine learning model
├── dataset/
│   └── load_shedding_data.csv      # Historical load shedding dataset
├── requirements.txt                # Python dependencies
├── templates/
│   ├── base.html                   # Shared layout
│   ├── home.html                   # Landing page
│   ├── predict.html                # Prediction form
│   └── about.html                  # Project information
└── static/
    ├── css/
    │   ├── style.css               # Main stylesheet
    │   └── predict.css             # Prediction page styling
    ├── js/
    │   ├── script.js               # General interactions
    │   └── predict.js              # Prediction logic
    └── images/
        └── logo.png                # Project logo
```

---

## 🚀 How to Run

### 1. Clone the repository

```bash
git clone https://github.com/YourUsername/Smart-Load-Shedding-Predictor.git
cd Smart-Load-Shedding-Predictor
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Add the trained model

Place your trained machine learning model inside the **models/** folder.

Example:

```text
models/
└── load_shedding_model.pkl
```

### 4. Run the application

```bash
python app.py
```

### 5. Open your browser

```
http://localhost:5000
```

---

## 🛠 Tech Stack

* **Backend:** Python, Flask
* **Machine Learning:** Scikit-learn / XGBoost / Random Forest
* **Frontend:** HTML, CSS, JavaScript
* **Data Processing:** Pandas, NumPy
* **Visualization:** Matplotlib / Plotly
* **Dataset:** Historical Load Shedding Data (Bangladesh)

---

## 🎯 Project Goal

The Smart Load Shedding Predictor aims to reduce uncertainty caused by unexpected power outages by leveraging artificial intelligence to forecast future load shedding events. By providing reliable predictions, the system enables households, businesses, and students to better plan their daily activities and manage electricity-dependent tasks efficiently.

---

## 📸 Screenshots

Add screenshots of your application here.

```
Home Page
Prediction Page
Prediction Result
```

---

## 👨‍💻 Future Improvements

* 🔔 SMS and email notifications
* 📱 Android and iOS mobile application
* 🌍 Live outage map integration
* ☁️ Weather-aware prediction
* 📈 Real-time utility data integration
* 🧠 Deep learning-based forecasting models

---

## 📄 License

This project is intended for educational and research purposes.
