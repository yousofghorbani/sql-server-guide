-- =============================================================================
-- Chapter 09: CROSS APPLY & OUTER APPLY
-- Invoke a correlated table expression per outer row for clean top-N-per-group queries and reusable computed expressions.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 09-1: CROSS APPLY — Latest Order Per Customer
-- CROSS APPLY works like INNER JOIN: customers with no orders (Darya Labs) are excluded.
-- -----------------------------------------------------------------------------
SELECT
    c.CustomerId,
    c.FullName,
    latest.OrderId,
    latest.OrderDate,
    latest.TotalAmount
FROM dbo.Customers AS c
CROSS APPLY (
    SELECT TOP (1) o.OrderId, o.OrderDate, o.TotalAmount
    FROM dbo.Orders AS o
    WHERE o.CustomerId = c.CustomerId
    ORDER BY o.OrderDate DESC, o.OrderId DESC
) AS latest
ORDER BY c.CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 09-2: OUTER APPLY — Preserving Customers Without Orders
-- OUTER APPLY works like LEFT JOIN: Darya Labs stays in the result with NULL order columns.
-- -----------------------------------------------------------------------------
SELECT
    c.CustomerId,
    c.FullName,
    latest.OrderId,
    latest.TotalAmount
FROM dbo.Customers AS c
OUTER APPLY (
    SELECT TOP (1) o.OrderId, o.TotalAmount
    FROM dbo.Orders AS o
    WHERE o.CustomerId = c.CustomerId
    ORDER BY o.OrderDate DESC, o.OrderId DESC
) AS latest
ORDER BY c.CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 09-3: CROSS APPLY (VALUES ...) for Reusable Calculations
-- Avoid repeating the same formula in SELECT, WHERE, and ORDER BY by defining it once in a VALUES expression.
-- -----------------------------------------------------------------------------
SELECT
    p.ProductName,
    p.UnitPrice,
    p.StockQty,
    calc.InventoryValue
FROM dbo.Products AS p
CROSS APPLY (
    VALUES (p.UnitPrice * p.StockQty)
) AS calc(InventoryValue)
WHERE calc.InventoryValue >= 10000
ORDER BY calc.InventoryValue DESC;
GO
