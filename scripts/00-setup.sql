-- =============================================================================
-- CommerceGuideDB — Sample Database Setup Script (SQL Server 2016+)
-- Author: Yousof Qorbani (https://github.com/yousofghorbani/sql-server-guide)
-- =============================================================================

IF DB_ID(N'CommerceGuideDB') IS NULL
BEGIN
    CREATE DATABASE CommerceGuideDB;
END;
GO

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
GO

-- Drop objects created by the chapter scripts so this setup can be rerun at any time
DECLARE @drop NVARCHAR(MAX) = N'';
SELECT @drop += N'DROP VIEW ' + QUOTENAME(SCHEMA_NAME(schema_id)) + N'.' + QUOTENAME(name) + N';' FROM sys.views WHERE is_ms_shipped = 0;
SELECT @drop += N'DROP PROCEDURE ' + QUOTENAME(SCHEMA_NAME(schema_id)) + N'.' + QUOTENAME(name) + N';' FROM sys.procedures WHERE is_ms_shipped = 0;
SELECT @drop += N'DROP FUNCTION ' + QUOTENAME(SCHEMA_NAME(schema_id)) + N'.' + QUOTENAME(name) + N';' FROM sys.objects WHERE type IN ('FN', 'IF', 'TF', 'FS', 'FT') AND is_ms_shipped = 0;
EXEC sys.sp_executesql @drop;
GO

-- Clean up existing tables in dependency order
DROP TABLE IF EXISTS dbo.Invoices;
DROP TABLE IF EXISTS dbo.OrderAuditLog;
DROP TABLE IF EXISTS dbo.OrderItems;
DROP TABLE IF EXISTS dbo.Orders;
DROP TABLE IF EXISTS dbo.Products;
DROP TABLE IF EXISTS dbo.Customers;
DROP TABLE IF EXISTS dbo.Employees;
DROP TABLE IF EXISTS dbo.Departments;
GO

CREATE TABLE dbo.Departments (
    DepartmentId INT PRIMARY KEY,
    DepartmentName NVARCHAR(60) NOT NULL,
    ParentDepartmentId INT NULL REFERENCES Departments(DepartmentId),
    Budget DECIMAL(12,2) NOT NULL
);
GO

CREATE TABLE dbo.Employees (
    EmployeeId INT PRIMARY KEY,
    FirstName NVARCHAR(40) NOT NULL,
    LastName NVARCHAR(40) NOT NULL,
    DepartmentId INT NOT NULL REFERENCES Departments(DepartmentId),
    ManagerId INT NULL REFERENCES Employees(EmployeeId),
    Salary DECIMAL(10,2) NOT NULL,
    Bonus DECIMAL(10,2) NULL,
    HireDate DATE NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1
);
GO

CREATE TABLE dbo.Customers (
    CustomerId INT PRIMARY KEY,
    FullName NVARCHAR(80) NOT NULL,
    Email NVARCHAR(120) NULL,
    City NVARCHAR(50) NOT NULL,
    Tier NVARCHAR(20) NOT NULL,
    MetadataJson NVARCHAR(MAX) NULL,
    CreatedAt DATE NOT NULL
);
GO

CREATE TABLE dbo.Products (
    ProductId INT PRIMARY KEY,
    Sku VARCHAR(20) NOT NULL UNIQUE,
    ProductName NVARCHAR(80) NOT NULL,
    Category NVARCHAR(40) NOT NULL,
    UnitPrice DECIMAL(10,2) NOT NULL,
    StockQty INT NOT NULL,
    IsDiscontinued BIT NOT NULL DEFAULT 0
);
GO

CREATE TABLE dbo.Orders (
    OrderId INT PRIMARY KEY,
    CustomerId INT NOT NULL REFERENCES Customers(CustomerId),
    EmployeeId INT NOT NULL REFERENCES Employees(EmployeeId),
    OrderDate DATE NOT NULL,
    Status NVARCHAR(20) NOT NULL,
    DiscountAmount DECIMAL(10,2) NULL,
    TotalAmount DECIMAL(12,2) NOT NULL
);
GO

CREATE TABLE dbo.OrderItems (
    OrderItemId INT PRIMARY KEY,
    OrderId INT NOT NULL REFERENCES Orders(OrderId),
    ProductId INT NOT NULL REFERENCES Products(ProductId),
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(10,2) NOT NULL
);
GO

CREATE TABLE dbo.OrderAuditLog (
    AuditId INT IDENTITY(1,1) PRIMARY KEY,
    OrderId INT NOT NULL,
    ActionType VARCHAR(20) NOT NULL,
    OldStatus NVARCHAR(20) NULL,
    NewStatus NVARCHAR(20) NULL,
    ChangedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO

INSERT INTO dbo.Departments (DepartmentId, DepartmentName, ParentDepartmentId, Budget)
VALUES
    (1, N'Executive', NULL, 500000),
    (2, N'Engineering', 1, 900000),
    (3, N'Backend', 2, 420000),
    (4, N'Frontend', 2, 340000),
    (5, N'Sales', 1, 450000),
    (6, N'Research', 1, 200000);
GO

INSERT INTO dbo.Employees (EmployeeId, FirstName, LastName, DepartmentId, ManagerId, Salary, Bonus, HireDate, IsActive)
VALUES
    (1, N'Sara', N'Karimi', 1, NULL, 9500, 1500, N'2021-03-10', 1),
    (2, N'Ali', N'Rezaei', 2, 1, 8200, 1000, N'2021-07-15', 1),
    (3, N'Mina', N'Ahmadi', 3, 2, 6800, 600, N'2022-01-20', 1),
    (4, N'Reza', N'Moradi', 3, 2, 6800, NULL, N'2022-09-05', 1),
    (5, N'Neda', N'Hosseini', 4, 2, 6100, 400, N'2023-02-14', 1),
    (6, N'Omid', N'Tehrani', 5, 1, 5800, 900, N'2022-05-01', 1),
    (7, N'Hamed', N'Nouri', 5, 6, 4900, NULL, N'2024-04-12', 1),
    (8, N'Tara', N'Sadeghi', 4, 2, 5400, 0, N'2023-11-01', 0);
GO

INSERT INTO dbo.Customers (CustomerId, FullName, Email, City, Tier, MetadataJson, CreatedAt)
VALUES
    (1, N'Parsa Tech', N'ops@parsatech.io', N'Tehran', N'Enterprise', N'{"region":"IR","creditLimit":25000,"tags":["b2b","priority"]}', N'2023-01-15'),
    (2, N'Khorasan Retail', N'buy@khorasanretail.ir', N'Mashhad', N'Business', N'{"region":"IR","creditLimit":12000,"tags":["retail"]}', N'2023-06-20'),
    (3, N'Arash Rahimi', N'arash@mail.com', N'Shiraz', N'Standard', N'{"region":"IR","creditLimit":3000,"tags":["direct"]}', N'2024-02-10'),
    (4, N'Negin Cloud', NULL, N'Mashhad', N'Enterprise', N'{"region":"IR","creditLimit":30000,"tags":["b2b","cloud","priority"]}', N'2024-05-03'),
    (5, N'Sina Studio', N'hello@sinastudio.dev', N'Isfahan', N'Business', N'{"region":"IR","creditLimit":8000,"tags":["agency"]}', N'2024-09-18'),
    (6, N'Darya Labs', N'info@daryalabs.io', N'Tabriz', N'Standard', N'{"region":"IR","creditLimit":4000,"tags":["trial"]}', N'2025-01-12');
GO

INSERT INTO dbo.Products (ProductId, Sku, ProductName, Category, UnitPrice, StockQty, IsDiscontinued)
VALUES
    (1, N'EL-101', N'Pro Laptop 15', N'Electronics', 1400, 25, 0),
    (2, N'EL-102', N'4K Monitor 27', N'Electronics', 520, 40, 0),
    (3, N'AC-201', N'Mechanical Keyboard', N'Accessories', 140, 90, 0),
    (4, N'AC-202', N'USB-C Dock', N'Accessories', 110, 65, 0),
    (5, N'SW-301', N'Team License', N'Software', 300, 999, 0),
    (6, N'SW-302', N'Legacy Addon', N'Software', 95, 0, 1);
GO

INSERT INTO dbo.Orders (OrderId, CustomerId, EmployeeId, OrderDate, Status, DiscountAmount, TotalAmount)
VALUES
    (1001, 1, 6, N'2025-01-18', N'Completed', 100, 3220),
    (1002, 2, 6, N'2025-02-05', N'Completed', NULL, 1040),
    (1003, 1, 7, N'2025-02-22', N'Completed', 50, 850),
    (1004, 3, 7, N'2025-03-11', N'Cancelled', NULL, 140),
    (1005, 4, 6, N'2025-04-04', N'Completed', 200, 4000),
    (1006, 2, 7, N'2025-04-19', N'Pending', NULL, 630),
    (1007, 5, 6, N'2025-05-08', N'Completed', 30, 570),
    (1008, 4, 6, N'2025-06-15', N'Completed', 150, 2650),
    (1009, 1, 6, N'2025-07-02', N'Pending', NULL, 1540),
    (1010, 3, 7, N'2025-07-20', N'Completed', 20, 230);
GO

INSERT INTO dbo.OrderItems (OrderItemId, OrderId, ProductId, Quantity, UnitPrice)
VALUES
    (1, 1001, 1, 2, 1400),
    (2, 1001, 2, 1, 520),
    (3, 1002, 2, 2, 520),
    (4, 1003, 5, 3, 300),
    (5, 1004, 3, 1, 140),
    (6, 1005, 1, 3, 1400),
    (7, 1006, 2, 1, 520),
    (8, 1006, 4, 1, 110),
    (9, 1007, 5, 2, 300),
    (10, 1008, 1, 2, 1400),
    (11, 1009, 1, 1, 1400),
    (12, 1009, 3, 1, 140),
    (13, 1010, 3, 1, 140),
    (14, 1010, 4, 1, 110);
GO

-- Quick verification
SELECT 'Departments' AS TableName, COUNT(*) AS [RowCount] FROM dbo.Departments
UNION ALL SELECT 'Employees', COUNT(*) FROM dbo.Employees
UNION ALL SELECT 'Customers', COUNT(*) FROM dbo.Customers
UNION ALL SELECT 'Products', COUNT(*) FROM dbo.Products
UNION ALL SELECT 'Orders', COUNT(*) FROM dbo.Orders
UNION ALL SELECT 'OrderItems', COUNT(*) FROM dbo.OrderItems;
GO