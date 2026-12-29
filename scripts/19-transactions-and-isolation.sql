-- =============================================================================
-- Chapter 19: Transactions, Savepoints & Isolation Levels
-- Keep multi-step writes atomic with XACT_ABORT ON, understand savepoints, and compare SQL Server isolation levels including RCSI.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 19-1: Atomic Transaction with SET XACT_ABORT ON
-- By default, some runtime errors only abort the single statement, leaving the transaction open. SET XACT_ABORT ON ensures the entire transaction rolls back cleanly.
-- -----------------------------------------------------------------------------
SET XACT_ABORT ON;

BEGIN TRAN;
    UPDATE dbo.Products
    SET StockQty = StockQty - 1
    WHERE ProductId = 1 AND StockQty >= 1;

    SAVE TRAN AfterStockUpdate;

    UPDATE dbo.Orders
    SET Status = 'Completed'
    WHERE OrderId = 1009;

    -- Undo only the order update; the stock update stays
    ROLLBACK TRAN AfterStockUpdate;

    SELECT
        (SELECT StockQty FROM dbo.Products WHERE ProductId = 1) AS Product1Stock,
        (SELECT Status FROM dbo.Orders WHERE OrderId = 1009)    AS Order1009Status;

ROLLBACK TRAN; -- Rolled back so sample data stays intact

SET XACT_ABORT OFF;
GO

-- -----------------------------------------------------------------------------
-- Example 19-2: SQL Server Isolation Levels Quick Reference
-- On-premises SQL Server uses locking READ COMMITTED by default. Azure SQL Database uses RCSI by default so readers don't block writers. SNAPSHOT only works after ALLOW_SNAPSHOT_ISOLATION is turned on for the database.
-- -----------------------------------------------------------------------------
-- Current isolation settings of this database
SELECT
    name AS DatabaseName,
    snapshot_isolation_state_desc AS SnapshotIsolation,
    is_read_committed_snapshot_on AS ReadCommittedSnapshot
FROM sys.databases
WHERE name = DB_NAME();

-- What each isolation level prevents
SELECT *
FROM (VALUES
    ('READ UNCOMMITTED', 'Possible',  'Possible',  'Possible',  'No shared locks'),
    ('READ COMMITTED',   'Prevented', 'Possible',  'Possible',  'Short shared locks'),
    ('RCSI',             'Prevented', 'Possible',  'Possible',  'Row versioning (tempdb)'),
    ('REPEATABLE READ',  'Prevented', 'Prevented', 'Possible',  'Shared locks held until end of transaction'),
    ('SERIALIZABLE',     'Prevented', 'Prevented', 'Prevented', 'Key-range locks'),
    ('SNAPSHOT',         'Prevented', 'Prevented', 'Prevented', 'Row versioning (tempdb)')
) AS v (IsolationLevel, DirtyRead, NonRepeatableRead, PhantomRead, Mechanism);

-- SNAPSHOT isolation only works after it is allowed on the database:
-- ALTER DATABASE CommerceGuideDB SET ALLOW_SNAPSHOT_ISOLATION ON;
-- READ COMMITTED SNAPSHOT is also a database-level setting:
-- ALTER DATABASE CommerceGuideDB SET READ_COMMITTED_SNAPSHOT ON;

-- Session-level isolation example (needs ALLOW_SNAPSHOT_ISOLATION ON):
-- SET TRANSACTION ISOLATION LEVEL SNAPSHOT;
GO
