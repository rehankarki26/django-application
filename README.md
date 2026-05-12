# Company Task Management System

A Full Stack project built with Django, Django REST Framework, PostgreSQL, and React.js.

## Features
- **JWT Authentication** with **Email OTP Verification**
- **Role-based Access Control**: Boss, Manager, Employee
- **Task Management**: Create, Assign, Update Status, Deadlines
- **Team Management**: Create Teams, Assign Managers
- **Dashboards**: Unique statistics and views based on roles
- **Notifications**: Real-time progress updates

---

## 1. Prerequisites
Make sure you have installed:
- Python (3.9+)
- Node.js (16+)
- PostgreSQL

## 2. PostgreSQL Setup
1. Open pgAdmin or PostgreSQL terminal.
2. Run the following commands to create the database:
   ```sql
   CREATE DATABASE company_task_db;
   CREATE USER postgres WITH PASSWORD 'password';
   ALTER ROLE postgres SET client_encoding TO 'utf8';
   ALTER ROLE postgres SET default_transaction_isolation TO 'read committed';
   ALTER ROLE postgres SET timezone TO 'UTC';
   GRANT ALL PRIVILEGES ON DATABASE company_task_db TO postgres;
   ```
*(Note: If your local postgres user already has a different password, please update `backend/config/settings.py` -> `DATABASES` with your actual password).*

## 3. Backend Setup (Django)

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install django djangorestframework psycopg2 djangorestframework-simplejwt django-cors-headers
   ```
4. Run Migrations:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```
5. Create a Superuser (Company Boss):
   ```bash
   python manage.py createsuperuser
   # Provide email and password
   ```
6. Run the server:
   ```bash
   python manage.py runserver
   ```
   *The backend will run at http://127.0.0.1:8000*

*(Check your terminal console for the printed 6-digit Email OTP when you log in!)*

## 4. Frontend Setup (React.js)

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   npm install react-router-dom axios bootstrap react-toastify
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The frontend will run at http://localhost:5173*

## 5. Usage / Viva Walkthrough
1. Go to the Frontend URL in your browser.
2. Login using the Superuser credentials you created.
3. Check the **backend terminal** for the **6-digit OTP**.
4. Enter the OTP in the frontend to gain access to the Boss Dashboard.
5. Create some Users (Managers, Employees).
6. Create Teams and assign Managers.
7. Create Tasks and assign them to Employees.
8. Logout and log in as an Employee to update the task status!

## File Structure Overview
- `backend/accounts/`: User model & Auth APIs (JWT + OTP)
- `backend/tasks/`: Task CRUD & Dashboard Statistics
- `backend/teams/`: Team Management
- `backend/notifications/`: Progress Notifications
- `frontend/src/pages/`: React UI Pages
- `frontend/src/context/`: Authentication Context
