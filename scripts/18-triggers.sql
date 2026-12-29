-- =============================================================================
-- Chapter 18: Triggers (Set-Based Audit & Soft Delete)
-- Always write triggers as set-based operations over inserted/deleted — never assume only one row was modified.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 18-1: Set-Based AFTER UPDATE Audit Trigger
-- Logs every order whose Status actually changed into dbo.OrderAuditLog, even when an UPDATE modifies multiple rows at once.
-- -----------------------------------------------------------------------------
CREATE OR ALTER TRIGGER dbo.trg_Orders_AuditStatus
ON dbo.Orders
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT UPDATE(Status)
        RETURN;

    INSERT INTO dbo.OrderAuditLog (OrderId, ActionType, OldStatus, NewStatus)
    SELECT
        i.OrderId,
        'STATUS_CHANGE',
        d.Status,
        i.Status
    FROM inserted AS i
    INNER JOIN deleted AS d ON d.OrderId = i.OrderId
    WHERE i.Status <> d.Status;
END;
GO

-- Demo: change the status of two orders and see what the trigger logged
BEGIN TRAN;

UPDATE dbo.Orders
SET Status = 'Completed'
WHERE Status = 'Pending';

SELECT OrderId, ActionType, OldStatus, NewStatus
FROM dbo.OrderAuditLog
ORDER BY OrderId;

ROLLBACK TRAN; -- undoes the status change and the log rows
GO

-- -----------------------------------------------------------------------------
-- Example 18-2: INSTEAD OF DELETE for Soft Deletes
-- Intercepts DELETE statements on dbo.Products and marks IsDiscontinued = 1 instead of removing rows referenced by OrderItems.
-- -----------------------------------------------------------------------------
CREATE OR ALTER TRIGGER dbo.trg_Products_SoftDelete
ON dbo.Products
INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE p
    SET p.IsDiscontinued = 1
    FROM dbo.Products AS p
    INNER JOIN deleted AS d ON d.ProductId = p.ProductId;
END;
GO

-- Demo: DELETE does not remove the product, it only sets IsDiscontinued = 1
BEGIN TRAN;

DELETE FROM dbo.Products
WHERE ProductId = 4;

SELECT ProductId, Sku, ProductName, IsDiscontinued
FROM dbo.Products
ORDER BY ProductId;

ROLLBACK TRAN; -- restores IsDiscontinued
GO
