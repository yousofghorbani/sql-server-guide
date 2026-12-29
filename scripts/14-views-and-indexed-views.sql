-- =============================================================================
-- Chapter 14: Views & Indexed Views
-- Encapsulate reusable joins in standard views, protect underlying schemas with SCHEMABINDING, and materialize aggregates with indexed views.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 14-1: Standard View for Reporting [SQL Server 2016 SP1+ (CREATE OR ALTER)]
-- Expose a clean, reusable completed-sales view without duplicating JOIN logic across application queries.
-- -----------------------------------------------------------------------------
CREATE OR ALTER VIEW dbo.vw_CompletedOrderSummary
AS
SELECT
    o.OrderId,
    o.OrderDate,
    c.FullName AS CustomerName,
    c.City,
    e.FirstName + ' ' + e.LastName AS SalesRep,
    o.TotalAmount
FROM dbo.Orders AS o
INNER JOIN dbo.Customers AS c ON c.CustomerId = o.CustomerId
INNER JOIN dbo.Employees AS e ON e.EmployeeId = o.EmployeeId
WHERE o.Status = 'Completed';
GO

SELECT TOP (4) OrderId, CustomerName, SalesRep, TotalAmount
FROM dbo.vw_CompletedOrderSummary
ORDER BY TotalAmount DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 14-2: Indexed View (Materialized Aggregation)
-- An indexed view requires WITH SCHEMABINDING, two-part table names (dbo.Table), and COUNT_BIG(*) when using GROUP BY.
-- -----------------------------------------------------------------------------
DROP VIEW IF EXISTS dbo.vw_CustomerSalesAgg; -- dropping the view also drops its index
GO

CREATE VIEW dbo.vw_CustomerSalesAgg
WITH SCHEMABINDING
AS
SELECT
    o.CustomerId,
    COUNT_BIG(*) AS OrderCount,
    SUM(o.TotalAmount) AS TotalRevenue
FROM dbo.Orders AS o
WHERE o.Status = 'Completed'
GROUP BY o.CustomerId;
GO

CREATE UNIQUE CLUSTERED INDEX IX_vw_CustomerSalesAgg
ON dbo.vw_CustomerSalesAgg (CustomerId);
GO

SELECT CustomerId, OrderCount, TotalRevenue
FROM dbo.vw_CustomerSalesAgg WITH (NOEXPAND)
ORDER BY TotalRevenue DESC;
GO
