-- =====================================================
-- Employee Department Management System - Database Setup
-- =====================================================
-- This script creates the complete database schema
-- Run this in SQL Server Management Studio (SSMS)
-- Expected time: < 1 second
-- =====================================================

-- Step 1: Create Database
CREATE DATABASE CompanyDB;
GO

-- Step 2: Use the database
USE CompanyDB;
GO

-- =====================================================
-- Create Departments Table
-- =====================================================
CREATE TABLE Departments (
    DepartmentID INT IDENTITY(1,1) PRIMARY KEY,
    DepartmentCode VARCHAR(10) NOT NULL UNIQUE,
    DepartmentName VARCHAR(100) NOT NULL
);

-- =====================================================
-- Create Employees Table
-- =====================================================
CREATE TABLE Employees (
    EmployeeID INT IDENTITY(1,1) PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    LastName VARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    DateOfBirth DATE NOT NULL,
    Salary DECIMAL(10, 2) NOT NULL,
    DepartmentID INT NOT NULL,
    FOREIGN KEY (DepartmentID) REFERENCES Departments(DepartmentID)
);

-- =====================================================
-- Insert Sample Departments
-- =====================================================
INSERT INTO Departments (DepartmentCode, DepartmentName)
VALUES 
    ('IT', 'Information Technology'),
    ('HR', 'Human Resources'),
    ('SALES', 'Sales Department'),
    ('FINANCE', 'Finance Department');

-- =====================================================
-- Insert Sample Employees
-- =====================================================
INSERT INTO Employees (FirstName, LastName, Email, DateOfBirth, Salary, DepartmentID)
VALUES 
    ('John', 'Doe', 'john.doe@email.com', '1990-05-15', 75000, 1),
    ('Jane', 'Smith', 'jane.smith@email.com', '1992-08-22', 68000, 2),
    ('Mike', 'Johnson', 'mike.johnson@email.com', '1988-03-10', 85000, 1),
    ('Sarah', 'Williams', 'sarah.williams@email.com', '1995-11-30', 60000, 3);

-- =====================================================
-- Verify Data (Run to confirm setup)
-- =====================================================
PRINT 'Database setup completed successfully!';
PRINT '';
PRINT 'Departments:';
SELECT * FROM Departments;
PRINT '';
PRINT 'Employees:';
SELECT * FROM Employees;

-- =====================================================
-- Display Foreign Key Information
-- =====================================================
PRINT '';
PRINT 'Foreign Keys:';
SELECT 
    f.name AS ForeignKeyName,
    OBJECT_NAME(f.parent_object_id) AS TableName,
    COL_NAME(fc.parent_object_id, fc.parent_column_id) AS ColumnName,
    OBJECT_NAME(f.referenced_object_id) AS ReferenceTableName
FROM sys.foreign_keys AS f
INNER JOIN sys.foreign_key_columns AS fc 
    ON f.OBJECT_ID = fc.constraint_object_id;