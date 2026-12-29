-- =============================================================================
-- Chapter 21: Indexes & Query Performance (SARGability)
-- Design covering and filtered indexes, eliminate Key Lookups, and write SARGable WHERE clauses so SQL Server uses Index Seeks instead of Scans.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 21-1: Covering Index with INCLUDE (Eliminating Key Lookups)
-- Put filter/sort columns in the key and extra SELECT columns in INCLUDE so SQL Server satisfies the query from the index alone without touching the clustered index.
-- -----------------------------------------------------------------------------
DROP INDEX IF EXISTS IX_Orders_Status_OrderDate ON dbo.Orders;
GO

CREATE NONCLUSTERED INDEX IX_Orders_Status_OrderDate
ON dbo.Orders (Status, OrderDate)
INCLUDE (CustomerId, TotalAmount);

-- Satisfied completely by an Index Seek on IX_Orders_Status_OrderDate:
SELECT OrderId, CustomerId, OrderDate, TotalAmount
FROM dbo.Orders
WHERE Status = 'Completed'
  AND OrderDate >= '2025-04-01'
  AND OrderDate <  '2025-07-01'
ORDER BY OrderDate;
GO

-- -----------------------------------------------------------------------------
-- Example 21-2: SARGable vs Non-SARGable Date Predicates
-- Wrapping an indexed column in YEAR(OrderDate) = 2025 forces a full scan. Rewriting it as a half-open range (>= and <) enables an Index Seek.
-- -----------------------------------------------------------------------------
-- BAD (non-SARGable — prevents Index Seek on OrderDate):
-- WHERE YEAR(OrderDate) = 2025 AND MONTH(OrderDate) = 2

-- GOOD (SARGable — uses Index Seek on OrderDate):
SELECT OrderId, CustomerId, OrderDate, TotalAmount
FROM dbo.Orders
WHERE OrderDate >= '2025-02-01'
  AND OrderDate <  '2025-03-01'
ORDER BY OrderDate, OrderId;
GO

-- -----------------------------------------------------------------------------
-- Example 21-3: Filtered Index for Active/Pending Queues
-- If most orders are Completed and your service only checks Pending orders, a filtered index stays small and fast.
-- -----------------------------------------------------------------------------
DROP INDEX IF EXISTS IX_Orders_PendingOnly ON dbo.Orders;
GO

CREATE NONCLUSTERED INDEX IX_Orders_PendingOnly
ON dbo.Orders (OrderDate)
INCLUDE (CustomerId, TotalAmount)
WHERE Status = 'Pending';

-- Measure logical reads & CPU time in SSMS / VS Code:
SET STATISTICS IO, TIME ON;
SELECT OrderId, CustomerId, OrderDate, TotalAmount
FROM dbo.Orders
WHERE Status = 'Pending'
ORDER BY OrderDate;
GO
