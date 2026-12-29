-- =============================================================================
-- Chapter 06: Subqueries (Scalar, Correlated, EXISTS, Derived)
-- Write readable subqueries in SELECT, WHERE, and FROM, and understand how EXISTS short-circuits.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 06-1: Scalar Subquery for Above-Average Filter
-- List active employees whose salary is above the company average.
-- -----------------------------------------------------------------------------
SELECT
    EmployeeId,
    FirstName,
    Salary,
    (SELECT CAST(AVG(Salary) AS DECIMAL(10,2)) FROM dbo.Employees WHERE IsActive = 1) AS CompanyAvg
FROM dbo.Employees
WHERE IsActive = 1
  AND Salary > (SELECT AVG(Salary) FROM dbo.Employees WHERE IsActive = 1)
ORDER BY Salary DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 06-2: EXISTS Semi-Join
-- Return customers who have at least one Completed order over 2,000. EXISTS stops scanning as soon as one match is found.
-- -----------------------------------------------------------------------------
SELECT c.CustomerId, c.FullName, c.Tier
FROM dbo.Customers AS c
WHERE EXISTS (
    SELECT 1
    FROM dbo.Orders AS o
    WHERE o.CustomerId = c.CustomerId
      AND o.Status = 'Completed'
      AND o.TotalAmount > 2000
)
ORDER BY c.CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 06-3: Correlated Subquery vs Department Average
-- Find employees who earn strictly more than the average salary of their own department.
-- -----------------------------------------------------------------------------
SELECT e.EmployeeId, e.FirstName, e.DepartmentId, e.Salary
FROM dbo.Employees AS e
WHERE e.Salary > (
    SELECT AVG(e2.Salary)
    FROM dbo.Employees AS e2
    WHERE e2.DepartmentId = e.DepartmentId
)
ORDER BY e.DepartmentId, e.Salary DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 06-4: Derived Table in FROM
-- Aggregate order totals per customer in a derived table, then compute the average customer spend.
-- -----------------------------------------------------------------------------
SELECT
    COUNT(*) AS BuyingCustomers,
    CAST(AVG(t.CustomerTotal) AS DECIMAL(10,2)) AS AvgSpendPerCustomer,
    MAX(t.CustomerTotal) AS TopCustomerSpend
FROM (
    SELECT CustomerId, SUM(TotalAmount) AS CustomerTotal
    FROM dbo.Orders
    WHERE Status = 'Completed'
    GROUP BY CustomerId
) AS t;
GO
