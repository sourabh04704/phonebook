# 📖 Phone Directory Application

This is a **full-stack Phone Directory App** built with:  
- **Backend:** Django REST Framework (DRF) + PostgreSQL (Dockerized)  
- **Frontend:** React (with TailwindCSS)  

It provides:  
✅ User registration & login (JWT authentication)  
✅ Role-based access (Admin vs Normal User)  
✅ Contacts filtered by user location  
✅ Swagger API documentation  
✅ React frontend for login & viewing contacts  

---

## 🛠️ Backend – Django API

### 1. Create Django Project & App
```bash
django-admin startproject phonebook
cd phonebook
python manage.py startapp contacts
```

### 2. Install Dependencies
```bash
pip install djangorestframework djangorestframework-simplejwt psycopg2-binary drf-yasg
```

### 3. Setup PostgreSQL with Docker
```bash
docker run --name phonebook-postgres   -e POSTGRES_DB=phonebookdb   -e POSTGRES_USER=phoneuser   -e POSTGRES_PASSWORD=phonepass   -p 5432:5432 -d postgres:13
```

### 4. Configure Database in `settings.py`
```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": "phonebookdb",
        "USER": "phoneuser",
        "PASSWORD": "phonepass",
        "HOST": "localhost",
        "PORT": "5432",
    }
}
```

### 5. Models
- **Profile** → links user to location  
- **Contact** → full_name, phone_number, location, created_by  

### 6. Authentication
- Uses **JWT (JSON Web Token)** via `djangorestframework-simplejwt`  
- Endpoints:  
  - `POST /api/token/` → Login (get access + refresh token)  
  - `POST /api/token/refresh/` → Refresh access token  

### 7. Role-Based Access in Views
```python
def get_queryset(self):
    user = self.request.user
    if user.is_staff or user.is_superuser:
        return Contact.objects.all().order_by("-created_at")
    user_location = getattr(getattr(user, "profile", None), "location", None)
    return Contact.objects.filter(location=user_location).order_by("-created_at")
```

### 8. API Docs
- Swagger UI available at: `/swagger/`

### 9. Run Migrations & Superuser
```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

---

## 🎨 Frontend – React App

### 1. Create React Project
```bash
npx create-react-app phonebook-frontend
cd phonebook-frontend
```

### 2. Install Dependencies
```bash
npm install axios react-router-dom@6 tailwindcss
npx tailwindcss init -p
```

### 3. Configure Tailwind
Edit `tailwind.config.js` and add paths.  
In `index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. Pages
- **Login Page** → `/login`  
  - Calls Django `/api/token/`  
  - Stores JWT token in `localStorage`  
- **Contacts Page** → `/contacts`  
  - Fetches `/api/contacts/` with JWT Authorization header  
  - Displays contact list  
  - Logout clears token  

### 5. Routing (`App.js`)
```jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Contacts from "./Contacts";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </Router>
  );
}

export default App;
```

### 6. Start React App
```bash
npm start
```
Visit 👉 [http://localhost:3000/login](http://localhost:3000/login)

---

## 🚀 Usage Flow

1. Start PostgreSQL container:
   ```bash
   docker start phonebook-postgres
   ```
2. Run Django backend:
   ```bash
   python manage.py runserver
   ```
3. Run React frontend:
   ```bash
   npm start
   ```
4. Open browser:
   - Login at `/login`  
   - Redirects to `/contacts`  
   - **Admin user** → sees all contacts  
   - **Normal user** → sees only contacts from their location  

---

## 📌 Tech Stack
- **Backend:** Django, Django REST Framework, JWT Auth  
- **Database:** PostgreSQL (Docker)  
- **Frontend:** React, TailwindCSS, Axios, React Router  
- **API Docs:** Swagger (drf-yasg)  

---

## 📜 License
This project is for educational/demo purposes. Modify and use freely.
