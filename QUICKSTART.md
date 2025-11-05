# 🚀 Quick Start Guide

## For the Reviewer/Tester

### Prerequisites
- SQL Server 2014 or higher
- .NET SDK 8.0+
- Node.js 18+
- SQL Server Management Studio (SSMS)

---

## ⚡ Setup steps 

### **Step 1️⃣: Database Setup **
1. Open **SQL Server Management Studio**
2. Open file: `Database_Setup.sql`
3. Press **F5** to execute
4. ✅ Done! Database is ready

### **Step 2️⃣: Start Backend API **
```powershell
# (one-time) Trust the ASP.NET Core development HTTPS certificate:
dotnet dev-certs https --trust

cd EmployeeDeptApi\EmployeeDeptApi
# Run using the HTTPS launch profile so the API listens on the HTTPS port
dotnet run --launch-profile "https"
```
Wait for messages similar to:

`Now listening on: http://localhost:5059`
`Now listening on: https://localhost:7035`

### Run in Visual Studio (alternative)

1. Open `EmployeeDeptApi.sln` in Visual Studio.
2. In Solution Explorer, right-click `EmployeeDeptApi` and choose "Set as Startup Project." 
3. In the run/profile dropdown (toolbar) select the `https` profile (or `IIS Express` if you prefer).
4. Press F5 (debug) or Ctrl+F5 (run without debugging). Swagger should open at `https://localhost:7035/swagger`.

Note: Make sure the machine has the dev certificate trusted (run `dotnet dev-certs https --trust` one time).

### **Step 3️⃣: Start Frontend **
```powershell
cd company-frontend
npm install  # Only first time
npm run dev
```
Open browser: `http://localhost:5173`

Note: The frontend is configured to call the backend at `https://localhost:7035/api` by default. Make sure you run the backend with the `https` profile (Step 2) and that the dev certificate is trusted; otherwise the frontend will fail due to TLS errors.

---

## ✅ Verify Everything Works

1. **See Departments List** → Displays 4 sample departments
2. **Add New Department** → Fill code and name, click Add
3. **Add New Employee** → Fill all fields, age auto-calculates, click Add
4. **Search Employees** → Type name in search box, filters in real-time
5. **Delete with Safety** → Try deleting IT department (has employees) → See error: "Cannot delete department with active employees"
6. **Edit Operations** → Click Edit button on any row, modify, save

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `Database_Setup.sql` | Create DB schema and sample data |
| `README.md` | Full documentation |
| `appsettings.json` | Database connection string |
| `api.js` | API base URL configuration |

---

## 🎯 Key Features to Test

✅ Toast notifications (not browser alerts)  
✅ Search/filter on employees page  
✅ Auto-calculated age from DOB  
✅ Department prevents deletion with employees  
✅ Responsive design (resize browser)  
✅ All CRUD operations (Create, Read, Update, Delete)  

---

## 🆘 Issues?

**Database not connecting?**
- Check `appsettings.json` connection string
- Verify SQL Server is running

**API not starting?**
- Port 5000 might be in use, change in `launchSettings.json`

**Frontend can't reach API?**
- Check `src/services/api.js` has correct URL
- Ensure backend is running

---

## 📊 Sample Data

After setup, you'll have:
- **4 Departments:** IT, HR, Sales, Finance
- **4 Employees:** John, Jane, Mike, Sarah (assigned to different departments)

---

