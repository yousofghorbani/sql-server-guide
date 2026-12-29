-- =============================================================================
-- Chapter 08: Window Functions
-- Rank rows, compute running totals, compare adjacent rows with LAG/LEAD, and avoid the default frame trap in LAST_VALUE.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 08-1: ROW_NUMBER, RANK & DENSE_RANK
-- Notice how Mina and Reza both earn 6,800: ROW_NUMBER assigns 3 & 4, RANK skips 4 (3, 3, 5), and DENSE_RANK continues without gaps (3, 3, 4).
-- -----------------------------------------------------------------------------
SELECT
    FirstName,
    Salary,
    ROW_NUMBER() OVER (ORDER BY Salary DESC, EmployeeId ASC) AS RowNum,
    RANK()       OVER (ORDER BY Salary DESC) AS SalaryRank,
    DENSE_RANK() OVER (ORDER BY Salary DESC) AS DenseSalaryRank
FROM dbo.Employees
WHERE IsActive = 1
ORDER BY RowNum;
GO

-- -----------------------------------------------------------------------------
-- Example 08-2: Running Total with SUM() OVER
-- Compute cumulative completed revenue over time using an explicit ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW frame.
-- -----------------------------------------------------------------------------
SELECT
    OrderId,
    OrderDate,
    TotalAmount,
    SUM(TotalAmount) OVER (
        ORDER BY OrderDate, OrderId
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS RunningRevenue
FROM dbo.Orders
WHERE Status = 'Completed'
ORDER BY OrderDate, OrderId;
GO

-- -----------------------------------------------------------------------------
-- Example 08-3: LAG & LEAD — Comparing Consecutive Orders [SQL Server 2012+]
-- Compare each customer's completed order against their previous completed order using PARTITION BY CustomerId.
-- -----------------------------------------------------------------------------
SELECT
    CustomerId,
    OrderId,
    OrderDate,
    TotalAmount,
    LAG(TotalAmount) OVER (PARTITION BY CustomerId ORDER BY OrderDate, OrderId) AS PrevOrderAmount,
    TotalAmount - LAG(TotalAmount) OVER (PARTITION BY CustomerId ORDER BY OrderDate, OrderId) AS DiffFromPrev
FROM dbo.Orders
WHERE Status = 'Completed'
ORDER BY CustomerId, OrderDate, OrderId;
GO

-- -----------------------------------------------------------------------------
-- Example 08-4: FIRST_VALUE & LAST_VALUE (With Proper Frame) [SQL Server 2012+]
-- Without ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING, LAST_VALUE only sees up to the current row! Always specify the full frame.
-- -----------------------------------------------------------------------------
SELECT
    Category,
    ProductName,
    UnitPrice,
    FIRST_VALUE(ProductName) OVER (
        PARTITION BY Category ORDER BY UnitPrice DESC
    ) AS MostExpensiveInCat,
    LAST_VALUE(ProductName) OVER (
        PARTITION BY Category ORDER BY UnitPrice DESC
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS CheapestInCat
FROM dbo.Products
ORDER BY Category, UnitPrice DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 08-5: Top-1 Per Group with ROW_NUMBER + CTE
-- Pick the single highest-value completed order for each customer using ROW_NUMBER partitioned by CustomerId.
-- -----------------------------------------------------------------------------
WITH RankedOrders AS (
    SELECT
        CustomerId,
        OrderId,
        OrderDate,
        TotalAmount,
        ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY TotalAmount DESC, OrderId ASC) AS rn
    FROM dbo.Orders
    WHERE Status = 'Completed'
)
SELECT c.FullName, r.OrderId, r.OrderDate, r.TotalAmount
FROM RankedOrders AS r
INNER JOIN dbo.Customers AS c ON c.CustomerId = r.CustomerId
WHERE r.rn = 1
ORDER BY r.TotalAmount DESC;
GO
