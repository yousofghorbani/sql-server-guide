-- =============================================================================
-- Chapter 10: PIVOT, UNPIVOT & Conditional Aggregation
-- Turn row categories into columns with conditional SUM(CASE WHEN ...) and T-SQL PIVOT, or normalize columns back into rows with UNPIVOT.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 10-1: Conditional Aggregation (Flexible Alternative to PIVOT)
-- Conditional aggregation works across every SQL dialect and lets you compute multiple metrics (counts + sums) in one pass.
-- -----------------------------------------------------------------------------
SELECT
    c.Tier,
    SUM(CASE WHEN o.Status = 'Completed' THEN o.TotalAmount ELSE 0 END) AS CompletedSales,
    SUM(CASE WHEN o.Status = 'Pending'   THEN o.TotalAmount ELSE 0 END) AS PendingSales,
    SUM(CASE WHEN o.Status = 'Cancelled' THEN o.TotalAmount ELSE 0 END) AS CancelledSales
FROM dbo.Customers AS c
LEFT JOIN dbo.Orders AS o ON o.CustomerId = c.CustomerId
GROUP BY c.Tier
ORDER BY CompletedSales DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 10-2: T-SQL PIVOT Operator
-- Pivot order counts by sales employee and order status. Always feed PIVOT a derived table containing only the needed columns.
-- -----------------------------------------------------------------------------
SELECT EmployeeId, [Completed], [Pending], [Cancelled]
FROM (
    SELECT EmployeeId, Status, OrderId
    FROM dbo.Orders
) AS src
PIVOT (
    COUNT(OrderId)
    FOR Status IN ([Completed], [Pending], [Cancelled])
) AS pvt
ORDER BY EmployeeId;
GO

-- -----------------------------------------------------------------------------
-- Example 10-3: UNPIVOT — Columns Back to Key-Value Rows
-- Turn Salary and Bonus columns into normalized PayType / Amount rows. Note that UNPIVOT skips NULL values automatically.
-- -----------------------------------------------------------------------------
SELECT EmployeeId, FirstName, PayType, Amount
FROM (
    SELECT EmployeeId, FirstName, Salary, Bonus
    FROM dbo.Employees
    WHERE EmployeeId IN (1, 4)
) AS src
UNPIVOT (
    Amount FOR PayType IN (Salary, Bonus)
) AS u
ORDER BY EmployeeId, PayType DESC;
GO
