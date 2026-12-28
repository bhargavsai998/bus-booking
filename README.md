
# 🚌 BusGo – Bus Ticket Booking Web Application

## 📌 About the Project

BusGo is a full-stack Bus Ticket Booking Web Application developed to make online bus ticket booking simple and convenient.

Users can register and log in, search for buses, select seats, enter passenger details, book tickets, view their booking history, and cancel bookings.

The application uses React.js for the frontend and Python with Django REST Framework for the backend. SQLite is used to store application data, and JWT authentication is implemented for secure user access.

## 🚀 Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication

### Database
- SQLite

## ✨ Features

- **User Registration:** New users can create an account.
- **User Login:** Existing users can securely log in.
- **Bus Search:** Search for available buses.
- **Seat Selection:** Select preferred available seats.
- **Passenger Details:** Enter passenger information.
- **Booking Management:** Create and manage bus bookings.
- **Booking History:** View previously booked tickets.
- **Booking Cancellation:** Cancel existing bookings.
- **JWT Authentication:** Protect user-specific operations.

## 📂 Project Structure

```text
BusGo/
│
├── bus-booking/              # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── bus-bookingdjango/        # Django Backend
│   ├── manage.py
│   ├── db.sqlite3
│   ├── config/
│   └── bookings/
│
└── README.md
```

*Note: Folder and file names inside the frontend and backend are illustrative. Adjust them to match your actual project.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup (Django)

Open the backend folder:

```bash
cd bus-bookingdjango
```

Create a virtual environment:

```bash
python -m venv env
```

Activate the virtual environment:

**Windows:**

```bash
env\Scripts\activate
```

Install dependencies:

```bash
pip install django djangorestframework
```

Run database migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 3. Frontend Setup (React.js)

Open another terminal:

```bash
cd bus-booking
```

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the frontend URL displayed in your terminal (commonly):

```text
http://localhost:5173/
```

## 🔐 Authentication

BusGo uses JWT (JSON Web Token) authentication.

- Users register and log in using their credentials.
- The backend authenticates users.
- A JWT token is generated after successful login.
- The token is used to access protected APIs.
- User-specific booking operations require authentication.

## 🔄 Application Workflow

1. User opens the BusGo application.
2. User registers or logs in.
3. User searches for available buses.
4. User selects a bus and available seats.
5. User enters passenger details.
6. User confirms the booking.
7. Booking information is stored in the SQLite database.
8. User can view booking history or cancel a booking.

## 🔗 API Integration

The React frontend communicates with the Django REST Framework backend using Axios.

Common HTTP methods:

| Method | Purpose |
|---|---|
| GET | Retrieve bus and booking information |
| POST | Register users, log in, and create bookings |
| PUT / PATCH | Update booking information |
| DELETE | Cancel bookings |

*Actual API endpoints depend on the backend implementation.*

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Full-Stack Web Development
- React.js Component Development
- Python and Django Backend Development
- REST API Development
- JWT Authentication
- SQLite Database Management
- Axios API Integration
- Frontend and Backend Communication

## 👨‍💻 Developer

**Bhargav Sai**

GitHub: [bhargsavsai998](https://github.com/bhargavsai998)

LinkedIn: [Bhargav Sai](https://linkedin.com/in/bhargav-sai-chalavadi-62ab8330a)

---

⭐ If you find this project useful, don't forget to give it a star!
