-- =============================================================================
-- Chapter 04: Aggregation, GROUP BY, ROLLUP & STRING_AGG
-- Summarize rows with COUNT/SUM/AVG, filter groups with HAVING, build subtotals with ROLLUP, and concatenate strings with STRING_AGG.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 04-1: COUNT(*) vs COUNT(Column) & NULLs
-- COUNT(*) counts every row, whereas COUNT(Bonus) ignores NULLs (but still counts 0.00).
-- -----------------------------------------------------------------------------
SELECT
    COUNT(*) AS TotalEmployees,
    COUNT(Bonus) AS EmployeesWithBonusValue,
    SUM(Salary) AS TotalSalary,
    CAST(AVG(Salary) AS DECIMAL(10,2)) AS AvgSalary
FROM dbo.Employees;
GO

-- -----------------------------------------------------------------------------
-- Example 04-2: GROUP BY with HAVING
-- Find customers whose total completed order spend exceeds 2,000. WHERE filters rows before grouping; HAVING filters groups after.
-- -----------------------------------------------------------------------------
SELECT
    c.FullName AS CustomerName,
    COUNT(o.OrderId) AS CompletedOrders,
    SUM(o.TotalAmount) AS TotalSpend
FROM dbo.Orders AS o
INNER JOIN dbo.Customers AS c ON c.CustomerId = o.CustomerId
WHERE o.Status = 'Completed'
GROUP BY c.FullName
HAVING SUM(o.TotalAmount) > 2000
ORDER BY TotalSpend DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 04-3: Subtotals & Grand Total with ROLLUP
-- ROLLUP automatically appends a grand-total row. Use GROUPING() to distinguish summary NULLs from real NULLs.
-- -----------------------------------------------------------------------------
SELECT
    CASE WHEN GROUPING(p.Category) = 1 THEN 'ALL CATEGORIES' ELSE p.Category END AS Category,
    SUM(oi.Quantity) AS UnitsSold,
    SUM(oi.Quantity * oi.UnitPrice) AS GrossRevenue
FROM dbo.OrderItems AS oi
INNER JOIN dbo.Products AS p ON p.ProductId = oi.ProductId
GROUP BY ROLLUP(p.Category)
ORDER BY GROUPING(p.Category), GrossRevenue DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 04-4: Concatenating Values with STRING_AGG [SQL Server 2017+]
-- Combine product names per category into a sorted comma-separated list using WITHIN GROUP (ORDER BY ...).
-- -----------------------------------------------------------------------------
SELECT
    Category,
    STRING_AGG(ProductName, ', ') WITHIN GROUP (ORDER BY ProductName) AS ProductList
FROM dbo.Products
WHERE IsDiscontinued = 0
GROUP BY Category
ORDER BY Category;
GO
