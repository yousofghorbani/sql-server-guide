-- =============================================================================
-- Chapter 02: NULL & Three-Valued Logic
-- Understand why NULL = NULL is UNKNOWN, replace missing values safely with COALESCE/ISNULL, and avoid the NOT IN trap.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 02-1: IS NULL vs IS NOT NULL
-- Using Bonus = NULL always evaluates to UNKNOWN and returns zero rows. Always use IS NULL.
-- -----------------------------------------------------------------------------
SELECT EmployeeId, FirstName, LastName, Bonus
FROM dbo.Employees
WHERE Bonus IS NULL
ORDER BY EmployeeId;
GO

-- -----------------------------------------------------------------------------
-- Example 02-2: COALESCE vs ISNULL in Calculations
-- Adding NULL to a number produces NULL. COALESCE (ANSI standard, accepts multiple arguments) safely defaults NULL to 0.
-- -----------------------------------------------------------------------------
SELECT
    EmployeeId,
    FirstName,
    Salary,
    Bonus,
    Salary + COALESCE(Bonus, 0) AS TotalCompensation
FROM dbo.Employees
WHERE IsActive = 1
ORDER BY TotalCompensation DESC, EmployeeId ASC;
GO

-- -----------------------------------------------------------------------------
-- Example 02-3: Preventing Divide-by-Zero with NULLIF
-- NULLIF(a, b) returns NULL when a equals b. Combining it with COALESCE prevents divide-by-zero errors on StockQty = 0.
-- -----------------------------------------------------------------------------
SELECT
    ProductName,
    UnitPrice,
    StockQty,
    COALESCE(CAST(UnitPrice / NULLIF(StockQty, 0) AS DECIMAL(10,2)), 0) AS PricePerStockUnit
FROM dbo.Products
WHERE Category = 'Software'
ORDER BY ProductId;
GO

-- -----------------------------------------------------------------------------
-- Example 02-4: Avoiding the NOT IN + NULL Trap with NOT EXISTS
-- If a subquery returns any NULL (like Employees.ManagerId for the CEO), NOT IN returns zero rows. Use NOT EXISTS instead.
-- -----------------------------------------------------------------------------
-- Find employees who are NOT managers of anyone
SELECT e.EmployeeId, e.FirstName, e.LastName
FROM dbo.Employees AS e
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Employees AS sub
    WHERE sub.ManagerId = e.EmployeeId
)
ORDER BY e.EmployeeId;
GO
