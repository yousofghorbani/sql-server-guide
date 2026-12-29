-- =============================================================================
-- Chapter 15: Stored Procedures
-- Write parameterized stored procedures with SET NOCOUNT ON, optional filters, and OUTPUT parameters.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 15-1: Parameterized Procedure with Optional Filters [SQL Server 2016 SP1+ (CREATE OR ALTER)]
-- SET NOCOUNT ON suppresses extra 'rows affected' network messages. Use OPTION (RECOMPILE) when optional parameters cause parameter-sniffing plan skew.
-- -----------------------------------------------------------------------------
CREATE OR ALTER PROCEDURE dbo.usp_GetOrdersByFilter
    @CustomerId INT = NULL,
    @Status     NVARCHAR(20) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    SELECT OrderId, CustomerId, OrderDate, Status, TotalAmount
    FROM dbo.Orders
    WHERE (@CustomerId IS NULL OR CustomerId = @CustomerId)
      AND (@Status     IS NULL OR Status = @Status)
    ORDER BY OrderDate DESC, OrderId DESC
    OPTION (RECOMPILE);
END;
GO

EXEC dbo.usp_GetOrdersByFilter @CustomerId = 1, @Status = N'Completed';
GO

-- -----------------------------------------------------------------------------
-- Example 15-2: Stored Procedure with OUTPUT Parameter
-- Return a scalar summary value to the caller via an OUTPUT parameter without needing a separate result set.
-- -----------------------------------------------------------------------------
CREATE OR ALTER PROCEDURE dbo.usp_GetCustomerCompletedTotal
    @CustomerId INT,
    @TotalSpend DECIMAL(12,2) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT @TotalSpend = COALESCE(SUM(TotalAmount), 0)
    FROM dbo.Orders
    WHERE CustomerId = @CustomerId
      AND Status = 'Completed';
END;
GO

DECLARE @Spend DECIMAL(12,2);
EXEC dbo.usp_GetCustomerCompletedTotal @CustomerId = 4, @TotalSpend = @Spend OUTPUT;
SELECT 4 AS CustomerId, @Spend AS CompletedTotal;
GO
