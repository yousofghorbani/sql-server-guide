-- =============================================================================
-- Chapter 20: Error Handling (TRY...CATCH & THROW)
-- Catch runtime failures, check XACT_STATE() before rolling back, and re-throw original error details cleanly with THROW.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 20-1: Production TRY...CATCH Pattern with XACT_STATE() & THROW [SQL Server 2012+ (THROW)]
-- Check XACT_STATE() <> 0 before rolling back, and use a bare THROW; to re-raise the original error number, line, and message.
-- -----------------------------------------------------------------------------
SET XACT_ABORT ON;

BEGIN TRY
    BEGIN TRAN;
        -- Simulated error: division by zero
        SELECT 1 / 0 AS Impossible;
    COMMIT TRAN;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0
        ROLLBACK TRAN;

    SELECT
        ERROR_NUMBER()  AS ErrorNum,
        ERROR_SEVERITY() AS Severity,
        ERROR_MESSAGE() AS ErrorMsg;
    -- In production procedures, re-raise to the caller:
    -- THROW;
END CATCH;
GO

-- -----------------------------------------------------------------------------
-- Example 20-2: Custom Business Validation Error with THROW [SQL Server 2012+]
-- Custom error numbers must be 50000 or higher. THROW always uses severity 16. The error is caught in TRY...CATCH so the script runs to the end without an error.
-- -----------------------------------------------------------------------------
DECLARE @OrderId INT = 1004;
DECLARE @Status NVARCHAR(20);

SELECT @Status = Status FROM dbo.Orders WHERE OrderId = @OrderId;

BEGIN TRY
    IF @Status = 'Cancelled'
        THROW 50001, 'Cannot ship a cancelled order.', 1;
END TRY
BEGIN CATCH
    SELECT
        ERROR_NUMBER() AS ErrorNum,
        ERROR_STATE()  AS State,
        ERROR_MESSAGE() AS ErrorMsg;
END CATCH;
GO
