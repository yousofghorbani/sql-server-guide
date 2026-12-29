-- =============================================================================
-- Chapter 12: DML, OUTPUT Clause & MERGE
-- Capture inserted/deleted rows atomically with OUTPUT, update via JOIN, and upsert cleanly with MERGE (while respecting its locking caveats).
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 12-1: UPDATE with OUTPUT Clause (Audit Before/After)
-- Return old and new values in the same statement using deleted and inserted. The output goes INTO a table variable, because OUTPUT without INTO fails when the table has an enabled trigger.
-- -----------------------------------------------------------------------------
BEGIN TRAN;

-- OUTPUT without INTO fails (Msg 334) when the target table has an enabled trigger,
-- such as the audit trigger from Chapter 18. OUTPUT ... INTO a table variable works either way.
DECLARE @UpdatedOrders TABLE (
    OrderId     INT           NOT NULL,
    OldStatus   NVARCHAR(20)  NULL,
    NewStatus   NVARCHAR(20)  NULL,
    TotalAmount DECIMAL(12,2) NOT NULL
);

UPDATE dbo.Orders
SET Status = 'Completed'
OUTPUT
    inserted.OrderId,
    deleted.Status  AS OldStatus,
    inserted.Status AS NewStatus,
    inserted.TotalAmount
INTO @UpdatedOrders (OrderId, OldStatus, NewStatus, TotalAmount)
WHERE Status = 'Pending';

SELECT OrderId, OldStatus, NewStatus, TotalAmount
FROM @UpdatedOrders
ORDER BY OrderId;

ROLLBACK TRAN; -- Rolled back so sample data stays intact
GO

-- -----------------------------------------------------------------------------
-- Example 12-2: UPDATE ... FROM JOIN
-- Add 250.00 to the bonus of active employees in the Backend department using T-SQL's UPDATE ... FROM syntax.
-- -----------------------------------------------------------------------------
BEGIN TRAN;

DECLARE @UpdatedBonus TABLE (
    EmployeeId INT           NOT NULL,
    FirstName  NVARCHAR(40)  NOT NULL,
    OldBonus   DECIMAL(10,2) NULL,
    NewBonus   DECIMAL(10,2) NULL
);

UPDATE e
SET e.Bonus = COALESCE(e.Bonus, 0) + 250.00
OUTPUT
    inserted.EmployeeId,
    inserted.FirstName,
    deleted.Bonus  AS OldBonus,
    inserted.Bonus AS NewBonus
INTO @UpdatedBonus (EmployeeId, FirstName, OldBonus, NewBonus)
FROM dbo.Employees AS e
INNER JOIN dbo.Departments AS d ON d.DepartmentId = e.DepartmentId
WHERE d.DepartmentName = 'Backend' AND e.IsActive = 1;

SELECT EmployeeId, FirstName, OldBonus, NewBonus
FROM @UpdatedBonus
ORDER BY EmployeeId;

ROLLBACK TRAN; -- Rolled back so sample data stays intact
GO

-- -----------------------------------------------------------------------------
-- Example 12-3: Upsert with MERGE (With HOLDLOCK)
-- Synchronize incoming product prices into dbo.Products. Always include WITH (HOLDLOCK) on the target in concurrent environments to avoid race conditions, and terminate MERGE with a semicolon.
-- -----------------------------------------------------------------------------
BEGIN TRAN;

DECLARE @MergeResult TABLE (
    MergeAction VARCHAR(10)   NOT NULL,
    ProductId   INT           NOT NULL,
    Sku         VARCHAR(20)   NOT NULL,
    UnitPrice   DECIMAL(10,2) NOT NULL
);

WITH IncomingProducts(ProductId, Sku, ProductName, Category, UnitPrice, StockQty) AS (
    SELECT 3, 'AC-201', N'Mechanical Keyboard', N'Accessories', 155.00, 100
    UNION ALL
    SELECT 7, 'AC-203', N'Wireless Mouse',      N'Accessories',  65.00,  80
)
MERGE dbo.Products WITH (HOLDLOCK) AS tgt
USING IncomingProducts AS src
    ON tgt.ProductId = src.ProductId
WHEN MATCHED THEN
    UPDATE SET tgt.UnitPrice = src.UnitPrice, tgt.StockQty = src.StockQty
WHEN NOT MATCHED BY TARGET THEN
    INSERT (ProductId, Sku, ProductName, Category, UnitPrice, StockQty, IsDiscontinued)
    VALUES (src.ProductId, src.Sku, src.ProductName, src.Category, src.UnitPrice, src.StockQty, 0)
OUTPUT $action, inserted.ProductId, inserted.Sku, inserted.UnitPrice
INTO @MergeResult (MergeAction, ProductId, Sku, UnitPrice);

SELECT MergeAction, ProductId, Sku, UnitPrice
FROM @MergeResult
ORDER BY ProductId;

ROLLBACK TRAN; -- Rolled back so sample data stays intact
GO
