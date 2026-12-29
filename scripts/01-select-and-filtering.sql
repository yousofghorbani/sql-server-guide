-- =============================================================================
-- Chapter 01: SELECT, Filtering & Pagination
-- Project columns, filter with WHERE, sort results, and paginate cleanly with OFFSET-FETCH.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 01-1: Filtering with WHERE, AND & ORDER BY
-- Select active employees earning at least 6,000, sorted from highest salary to lowest.
-- -----------------------------------------------------------------------------
SELECT EmployeeId, FirstName, LastName, Salary
FROM dbo.Employees
WHERE IsActive = 1 AND Salary >= 6000
ORDER BY Salary DESC, EmployeeId ASC;
GO

-- -----------------------------------------------------------------------------
-- Example 01-2: IN & LIKE Patterns
-- Find distinct cities of Enterprise or Business customers whose name starts with a specific letter or contains 'Tech' or 'Cloud'.
-- -----------------------------------------------------------------------------
SELECT CustomerId, FullName, City, Tier
FROM dbo.Customers
WHERE Tier IN ('Enterprise', 'Business')
  AND (FullName LIKE '%Tech%' OR FullName LIKE '%Cloud%')
ORDER BY CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 01-3: TOP N with Ties vs Deterministic Sorting
-- Return the top 3 highest-value completed orders. Always pair TOP with an explicit ORDER BY.
-- -----------------------------------------------------------------------------
SELECT TOP (3) OrderId, CustomerId, OrderDate, TotalAmount
FROM dbo.Orders
WHERE Status = 'Completed'
ORDER BY TotalAmount DESC, OrderId ASC;
GO

-- -----------------------------------------------------------------------------
-- Example 01-4: Pagination with OFFSET ... FETCH [SQL Server 2012+]
-- Fetch page 2 (rows 4 to 6) of products ordered by UnitPrice descending. OFFSET-FETCH requires an ORDER BY clause.
-- -----------------------------------------------------------------------------
SELECT ProductId, Sku, ProductName, UnitPrice
FROM dbo.Products
ORDER BY UnitPrice DESC, ProductId ASC
OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY;
GO
