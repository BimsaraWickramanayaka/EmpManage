# Employee Department Management System

## 📋 Project Overview
A full-stack web application for managing employees and departments with complete CRUD operations, validations, and modern UI/UX.

---

## 🛠️ Tech Stack
- **Frontend:** React.js 19 + Vite
- **Backend:** .NET Core 8.0 (ASP.NET Core)
- **Database:** SQL Server 2014+
- **API:** REST API with ADO.NET (Microsoft.Data.SqlClient)
- **UI Features:** React Router, React Icons, React Toastify

---

## 📦 Project Structure
```
Keels/
├── Database_Setup.sql          # ⭐ Run this first to create DB
├── README.md                   # This file
├── company-frontend/           # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── departments/    # Department List & Form
│   │   │   ├── employees/      # Employee List & Form
│   │   │   └── layout/         # Navbar
│   │   ├── services/           # API calls (axios)
│   │   └── App.jsx             # Main app
│   └── package.json
│
└── EmployeeDeptApi/            # .NET Core Backend
    ├── Controllers/            # API endpoints
    ├── Models/                 # Database entities
    ├── DTOs/                   # Data transfer objects
    ├── Repositories/           # Data access layer
    ├── appsettings.json        # Configuration
    └── EmployeeDeptApi.csproj
```

---

## 🚀 Setup Instructions

### **Step 1: Setup Database**

1. Open **SQL Server Management Studio (SSMS)**
2. Open the `Database_Setup.sql` file
3. Execute the script (F5)
4. Verify database is created:
   ```sql
   SELECT * FROM CompanyDB.dbo.Departments;
   SELECT * FROM CompanyDB.dbo.Employees;
   ```

**Expected Result:** 4 sample departments and 4 sample employees loaded.

---

### **Step 2: Setup Backend (.NET API)**

**Prerequisites:** .NET SDK 8.0+

```powershell
# Navigate to backend folder
cd EmployeeDeptApi\EmployeeDeptApi

# Restore dependencies
dotnet restore

# Build project
dotnet build

# (one-time) Trust the ASP.NET Core development HTTPS certificate on the reviewer machine:
dotnet dev-certs https --trust

# Run using the HTTPS launch profile so the API listens on the HTTPS port used by the frontend
dotnet run --launch-profile "https"
```

**Expected Output:**
```
Now listening on: http://localhost:5059
Now listening on: https://localhost:7035
```

**Test API:** Open browser and go to `https://localhost:7035/swagger` (if Swagger is configured)

### Run in Visual Studio (alternative)

1. Open `EmployeeDeptApi.sln` in Visual Studio.
2. In Solution Explorer, set `EmployeeDeptApi` as the Startup Project.
3. Select the `https` profile from the run/profile dropdown on the toolbar (or `IIS Express`).
4. Press F5 or Ctrl+F5. The Output window will show the URLs (e.g., `https://localhost:7035`) and Swagger will be available at `https://localhost:7035/swagger`.

Note: Trust the developer HTTPS certificate once before running: `dotnet dev-certs https --trust`.

---

### **Step 3: Setup Frontend (React App)**

**Prerequisites:** Node.js 18+

```powershell
# Navigate to frontend folder
cd company-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v7.1.7 ready in 123 ms
➜ Local:   http://localhost:5173/
```

**Open Browser:** Go to `http://localhost:5173/`

---

## ✅ Features Implemented

### **Department Management**
- ✅ Add new department (Code + Name)
- ✅ Edit department details
- ✅ Delete department (with safety check - prevents deletion if employees exist)
- ✅ View all departments
- ✅ Form validation (required fields)

### **Employee Management**
- ✅ Add new employee (8 fields)
- ✅ Edit employee details
- ✅ Delete employee
- ✅ View all employees with search/filter
- ✅ Auto-calculated age from DOB
- ✅ Department assignment with dropdown
- ✅ Comprehensive form validation

### **User Experience**
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Toast notifications for actions (success, error, info)
- ✅ Custom confirmation dialogs for delete
- ✅ Search bar with icon for employee filtering
- ✅ Loading spinners and empty states
- ✅ Error handling with meaningful messages
- ✅ Professional icons (Font Awesome via react-icons)

---

## 📚 API Endpoints

### **Departments**
```
GET    /api/departments           # Get all departments
GET    /api/departments/{id}      # Get single department
POST   /api/departments           # Create department
PUT    /api/departments/{id}      # Update department
DELETE /api/departments/{id}      # Delete department (409 if has employees)
```

### **Employees**
```
GET    /api/employees             # Get all employees (with age calculated)
GET    /api/employees/{id}        # Get single employee
POST   /api/employees             # Create employee
PUT    /api/employees/{id}        # Update employee
DELETE /api/employees/{id}        # Delete employee
```

---

## 🧪 Testing the Application

### **Test Department Delete with Employees**
1. Try to delete a department that has employees
2. **Expected:** Error toast: *"Cannot delete department with active employees."*
3. **Status:** 409 Conflict

### **Test Employee Creation**
1. Go to "Add Employee"
2. Fill all fields:
   - First Name, Last Name, Email
   - Date of Birth (age auto-calculates)
   - Salary
   - Select Department
3. Click "Create Employee"
4. **Expected:** Success toast and redirect to employees list

### **Test Search**
1. Go to Employees page
2. Type in search box (search by name, email)
3. **Expected:** Table filters in real-time

---

## 📋 Database Schema

### **Departments Table**
```sql
DepartmentID    INT (PK, Identity)
DepartmentCode  VARCHAR(10) NOT NULL UNIQUE
DepartmentName  VARCHAR(100) NOT NULL
```

### **Employees Table**
```sql
EmployeeID      INT (PK, Identity)
FirstName       VARCHAR(100) NOT NULL
LastName        VARCHAR(100) NOT NULL
Email           VARCHAR(150) NOT NULL UNIQUE
DateOfBirth     DATE NOT NULL
Salary          DECIMAL(10, 2) NOT NULL
DepartmentID    INT NOT NULL (FK → Departments)
```

**Foreign Key:** `FK_Employees_Departments` prevents orphaned employee records

---

## ✨ Assignment Requirements - Checklist

- [x] **System Design** - Layered architecture (Controller → Repository → Database)
- [x] **UI Design** - Modern, responsive, professional
- [x] **DB Design** - Normalized schema with FK constraints
- [x] **Code Reuse** - Modular components, reusable services
- [x] **Validations** - Frontend & backend validation
- [x] **React Routing** - Multiple routes with nested navigation
- [x] **Mandatory Fields** - All required fields implemented
- [x] **CRUD Operations** - All add/edit/delete operations working
- [x] **Age Auto-Calculation** - Calculated from DOB
- [x] **Department Relationship** - FK constraint enforced

---

## 🔧 Configuration

### **Backend - appsettings.json**
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=CompanyDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

**Modify if needed:**
- If your machine uses LocalDB instead of a named SQLEXPRESS instance, update the server to `(localdb)\\MSSQLLocalDB`.
- If you use SQL authentication, replace `Trusted_Connection=True` with `User Id=<user>;Password=<password>`.

### **Frontend - api.js**
```javascript
const API_BASE_URL = 'https://localhost:7035/api';
```

**Modify if backend runs on different port**

---

## 🐛 Troubleshooting

### **Database Connection Error**
- Verify SQL Server is running
- Check connection string in `appsettings.json`
- Ensure database `CompanyDB` exists

### **API Not Responding**
- Check if backend is running (`dotnet run`)
- Verify port 5000 is available
- Check firewall settings

### **Frontend Can't Connect to API**
- Check API base URL in `src/services/api.js`
- Ensure backend is running on correct port
- Check browser console for CORS errors

### **Age Not Calculating**
- Verify DOB format is correct (YYYY-MM-DD)
- Check browser console for errors

---

## 📝 Notes

- Age is calculated on the backend (EmployeeDto) using DOB
- Department deletion is prevented if employees are assigned (409 Conflict)
- Email must be unique for both tables
- All dates use ISO 8601 format (YYYY-MM-DD)

---

## 👤 Author
Bimsara

## 📅 Date
November 2025

---

## 📞 Support
For issues or questions, refer to the code comments or review API responses.

**Happy coding! 🚀**
