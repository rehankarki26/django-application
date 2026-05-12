# Company Task Management System - Project Documentation

## 1. Project Overview
The **Company Task Management System** is a full-stack web application designed to help organizations streamline task assignments, monitor progress, and manage teams efficiently. It is built with a clear separation of concerns using a robust Django backend and a dynamic React frontend.

---

## 2. Technology Stack
### Backend
- **Framework:** Django 5.x
- **API Architecture:** Django REST Framework (DRF)
- **Database:** PostgreSQL
- **Authentication:** JSON Web Tokens (JWT) via `djangorestframework-simplejwt`
- **Email/OTP:** Django's core mail module (`console.EmailBackend` for testing)

### Frontend
- **Library:** React.js 18+ (Vite)
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **UI & Styling:** Bootstrap 5 & Custom CSS (`index.css`)
- **Notifications:** React-Toastify

---

## 3. User Roles & Permissions

The application supports three distinct roles, each with varying levels of access:

1. **COMPANY BOSS (Admin)**
   - Highest level of access.
   - Can view the comprehensive Boss Dashboard.
   - Has the ability to manually add new Team Managers and Employees.
   - Can create Teams and assign Managers to those teams.
   - Can monitor all task progress across the company.

2. **TEAM MANAGER**
   - Can view the Manager Dashboard tailored to their team's statistics.
   - Can create new tasks and assign them to specific Employees.
   - Can view all tasks assigned by them or assigned to them.
   - Has permission to update task statuses and monitor their direct reports.

3. **EMPLOYEE**
   - General user access.
   - Can view the Employee Dashboard displaying personal statistics.
   - Can view tasks strictly assigned to them.
   - Can update the status of their assigned tasks (e.g., from `Pending` to `In Progress` to `Completed`).

*(Note: Boss accounts cannot be registered publicly via the frontend registration page for security reasons.)*

---

## 4. Database Models (PostgreSQL)

### A. User (`accounts.User`)
Custom user model extending `AbstractBaseUser`.
- `full_name`: String
- `email`: String (Unique identifier for login)
- `password`: Hashed String
- `role`: Choices (`BOSS`, `MANAGER`, `EMPLOYEE`)
- `is_verified`: Boolean
- `otp_code`: String (6-digits, temporary)
- `created_at`: DateTime

### B. Team (`teams.Team`)
- `team_name`: String
- `manager`: ForeignKey to User
- `created_at`: DateTime

### C. Task (`tasks.Task`)
- `title`: String
- `description`: Text
- `assigned_by`: ForeignKey to User
- `assigned_to`: ForeignKey to User
- `priority`: Choices (`Low`, `Medium`, `High`)
- `status`: Choices (`Pending`, `In Progress`, `Completed`)
- `deadline`: DateTime
- `created_at`: DateTime

### D. TaskUpdate (`tasks.TaskUpdate`)
- `task`: ForeignKey to Task
- `updated_by`: ForeignKey to User
- `progress_note`: Text
- `updated_at`: DateTime

### E. Notification (`notifications.Notification`)
- `user`: ForeignKey to User
- `message`: Text
- `is_read`: Boolean
- `created_at`: DateTime

---

## 5. API Endpoints Reference

All API requests are prefixed with `http://127.0.0.1:8000/api/`

| HTTP Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| **POST** | `/accounts/register/` | Register a new Employee/Manager | No |
| **POST** | `/accounts/login/` | Verifies credentials, sends OTP to email | No |
| **POST** | `/accounts/verify-otp/` | Verifies OTP and returns JWT tokens | No |
| **GET** | `/accounts/users/` | Retrieves a list of all registered users | Yes |
| **GET/POST** | `/teams/` | List all teams / Create a new team | Yes |
| **GET/POST** | `/tasks/` | List all tasks / Create a new task | Yes |
| **PATCH/DEL**| `/tasks/<id>/` | Update task status / Delete task | Yes |
| **GET** | `/tasks/dashboard-stats/` | Returns dynamic statistics based on role | Yes |
| **GET** | `/notifications/` | List user notifications | Yes |
| **PATCH** | `/notifications/<id>/`| Mark a notification as read | Yes |

---

## 6. Core Application Workflows

### A. Authentication & OTP Flow
1. **Login:** The user submits their email and password on the frontend.
2. **Backend Validation:** Django verifies the password hash.
3. **OTP Generation:** A random 6-digit code is generated, stored in the user's database record, and sent via email.
4. **OTP Verification:** The user inputs the 6-digit code on the `/verify-otp` page.
5. **Token Issuance:** The backend validates the code. If successful, it wipes the code from the database and returns a JWT `access` and `refresh` token.
6. **State Storage:** React stores the token in `localStorage` and injects it into all future Axios requests via interceptors.

### B. Task Management Flow
1. A Manager logs in and navigates to the Tasks page.
2. The Manager creates a task and selects an Employee from the user dropdown.
3. The Employee logs in and views their Employee Dashboard.
4. The Employee navigates to their Tasks, clicks the status dropdown, and changes the status to "Completed".
5. A backend `PATCH` request updates the database in real-time.

---

## 7. Folder & Architecture Structure
We utilized a modular Django apps pattern and a component-based React structure.

```text
rehann/
├── backend/                  # Django Application
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/               # Main settings and URL routing
│   ├── accounts/             # Auth, User model, OTP logic
│   ├── tasks/                # Tasks, Updates, Dashboard stats logic
│   ├── teams/                # Team management logic
│   └── notifications/        # User alerts/notifications
│
└── frontend/                 # React Vite Application
    ├── package.json
    └── src/
        ├── App.jsx           # Main React Router configuration
        ├── components/       # Reusable UI (Navbar, Sidebar, Layout)
        ├── context/          # Global AuthContext (State Management)
        ├── pages/            # Individual Views (Dashboards, Tasks, Login)
        └── services/         # Axios API instance & Interceptors
```

---

## 8. College Viva / Defense Preparation Tips
If asked about specific components during your presentation:
- **Why JWT?** "We used JSON Web Tokens for stateless authentication, meaning the server doesn't need to keep a session database, making the API faster and more scalable."
- **Why React Context?** "Instead of passing user data manually from component to component (prop drilling), we used Context API to make the user role globally accessible everywhere."
- **How is security handled?** "Passwords are hashed using PBKDF2 before storing them in PostgreSQL. Furthermore, standard token-based authentication is layered with a Two-Factor OTP step for maximum security."
- **Why Axios Interceptors?** "Instead of manually writing the authorization header on every API call, Axios Interceptors automatically attach our JWT token to every request leaving the frontend."
