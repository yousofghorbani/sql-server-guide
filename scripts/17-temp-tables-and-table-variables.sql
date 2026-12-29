-- =============================================================================
-- Chapter 17: Temp Tables (#Temp) vs Table Variables (@Table)
-- Choose #Temp tables when you need statistics, indexes, and accurate row estimates; use @Table variables for small sets or data that must survive ROLLBACK.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 17-1: Local Temp Table (#Temp) with Index
-- #Temp tables live in tempdb, support full column statistics and nonclustered indexes, and are scoped to the current session.
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS #TopCustomers;

CREATE TABLE #TopCustomers (
    CustomerId INT PRIMARY KEY,
    TotalSpend DECIMAL(12,2) NOT NULL
);

INSERT INTO #TopCustomers (CustomerId, TotalSpend)
SELECT CustomerId, SUM(TotalAmount)
FROM dbo.Orders
WHERE Status = 'Completed'
GROUP BY CustomerId
HAVING SUM(TotalAmount) >= 1000;

SELECT c.FullName, t.TotalSpend
FROM #TopCustomers AS t
INNER JOIN dbo.Customers AS c ON c.CustomerId = t.CustomerId
ORDER BY t.TotalSpend DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 17-2: Table Variable (@Table) Surviving ROLLBACK
-- Table variables do not participate in user transactions — which makes them useful for capturing audit/error details before rolling back.
-- -----------------------------------------------------------------------------
DECLARE @AuditBuffer TABLE (
    EventNote NVARCHAR(100) NOT NULL
);

BEGIN TRAN;
    INSERT INTO @AuditBuffer (EventNote) VALUES (N'Attempted price update');
ROLLBACK TRAN;

-- Still returns 1 row even after ROLLBACK!
SELECT EventNote FROM @AuditBuffer;
GO
