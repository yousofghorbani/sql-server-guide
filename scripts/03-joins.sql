-- =============================================================================
-- Chapter 03: JOINs (INNER, LEFT, SELF)
-- Combine normalized tables with INNER JOIN, preserve unmatched rows with LEFT JOIN, and query hierarchies with SELF JOIN.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 03-1: INNER JOIN Across Orders & Customers
-- Return completed orders along with customer name and city. Customers with zero orders are excluded.
-- -----------------------------------------------------------------------------
SELECT
    o.OrderId,
    c.FullName AS CustomerName,
    c.City,
    o.OrderDate,
    o.TotalAmount
FROM dbo.Orders AS o
INNER JOIN dbo.Customers AS c
    ON c.CustomerId = o.CustomerId
WHERE o.Status = 'Completed'
ORDER BY o.OrderId;
GO

-- -----------------------------------------------------------------------------
-- Example 03-2: LEFT JOIN & Anti-Join Pattern
-- Find customers who have never placed an order by filtering where the right-hand key IS NULL.
-- -----------------------------------------------------------------------------
SELECT c.CustomerId, c.FullName, c.City, c.Tier
FROM dbo.Customers AS c
LEFT JOIN dbo.Orders AS o
    ON o.CustomerId = c.CustomerId
WHERE o.OrderId IS NULL
ORDER BY c.CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 03-3: LEFT JOIN Including Empty Departments
-- List every department with its active headcount. Notice the IsActive filter goes in the ON clause so Research still appears with 0.
-- -----------------------------------------------------------------------------
SELECT
    d.DepartmentId,
    d.DepartmentName,
    COUNT(e.EmployeeId) AS ActiveEmployees
FROM dbo.Departments AS d
LEFT JOIN dbo.Employees AS e
    ON e.DepartmentId = d.DepartmentId
   AND e.IsActive = 1
GROUP BY d.DepartmentId, d.DepartmentName
ORDER BY d.DepartmentId;
GO

-- -----------------------------------------------------------------------------
-- Example 03-4: SELF JOIN (Employee & Manager)
-- Join Employees to itself using a LEFT JOIN so the CEO (ManagerId IS NULL) is still included.
-- -----------------------------------------------------------------------------
SELECT
    e.EmployeeId,
    e.FirstName + ' ' + e.LastName AS EmployeeName,
    COALESCE(m.FirstName + ' ' + m.LastName, 'None (Top Level)') AS ManagerName
FROM dbo.Employees AS e
LEFT JOIN dbo.Employees AS m
    ON m.EmployeeId = e.ManagerId
WHERE e.IsActive = 1
ORDER BY e.EmployeeId;
GO
