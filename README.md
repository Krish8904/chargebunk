# ⚡ Electric Vehicle Recharge Bunk

## 🚀 Project Overview
The **Electric Vehicle Recharge Bunk** system is a web-based platform designed to simplify EV charging management for both users and admins.  
It enables electric vehicle owners to easily **locate nearby charging stations**, **check slot availability**.  
Admins can manage bunk details, add or remove slots — all through admin ashboard.

---

## 🧩 Modules

### 🔹 Admin
- Login / Register  
- Create EV Bunk Details (name, location, map, etc.)  
- Manage Bunk Details
- Add or delete slots

### 🔹 User
- Login / Register  
- Search nearby EV Bunks using Map integration  
- View Bunk Details (name, address, mobile number, map location)  
- View Slot Vacancy  

---

## 🧰 Technologies Used
| Layer | Technology |
|-------|-------------|
| Frontend | HTML, CSS, JavaScript |
| Database | Firebase Firestore |
| Hosting | Local Hosting |
| Map Integration | Leaflet API |

---

## ⚙️ Project Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<Krish8904>/EV-Recharge-Bunk.git
2️⃣ Navigate to Project Folder
bash
Copy code
cd EV-Recharge-Bunk
3️⃣ Open in Browser
Open index.html directly or use Live Server extension to preview.

4️⃣ Firebase Setup
Create a Firebase project in Firebase Console

Add a web app and copy your Firebase config.

Paste it in your firebase-setup.js file.

Enable Firestore Database in Firebase.

📊 System Workflow
Admin registers and creates bunk location details.

Users register/login and search for nearby charging bunks.

Users view bunk details and book available slots.

Admin manages bunk data, slots, and can monitor or delete entries.

All actions are logged for transparency and tracking.

🧪 Testing & Validation
Test Case	Expected Result	Status
User Login	Redirects to user dashboard	✅ Passed
Admin Slot Deletion	Shows confirmation alert before delete	✅ Passed
Slot Booking	Updates Firestore data in real-time	✅ Passed
Firebase Connection	Successfully reads/writes data	✅ Passed

🧠 Optimization & Code Quality
Modular and maintainable JavaScript structure

Firebase rules for secure data access

Logging implemented for each user/admin action

Lightweight UI for fast load times

Cross-browser compatibility ensured

📚 Future Enhancements
Payment gateway integration for online slot payment & bookings.

Notification system for slot reminders

Mobile-friendly responsive dashboard

AI-based prediction for bunk load times

👨‍💻 Developer
Name: Krish Gabani
Email: krishgabani08@gmail..com
GitHub: https://github.com/Krish8904

🏁 Conclusion
The Electric Vehicle Recharge Bunk system bridges the gap between EV users and charging infrastructure.
It promotes sustainable transportation by enabling smart and efficient energy access — a step towards building smarter cities.

