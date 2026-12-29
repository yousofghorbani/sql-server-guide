-- =============================================================================
-- Chapter 16: User-Defined Functions (iTVF vs Scalar UDF)
-- Prefer Inline Table-Valued Functions (iTVFs) because SQL Server inlines them into the calling query plan; understand Scalar UDF overhead and SQL Server 2019 inlining.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 16-1: Inline Table-Valued Function (iTVF — Recommended)
-- An iTVF has a single RETURN (SELECT ...) statement, behaves like a parameterized view, and pairs naturally with CROSS APPLY.
-- -----------------------------------------------------------------------------
CREATE OR ALTER FUNCTION dbo.ufn_GetCustomerOrderStats(@CustomerId INT)
RETURNS TABLE
AS
RETURN (
    SELECT
        COUNT(*) AS CompletedCount,
        COALESCE(SUM(TotalAmount), 0) AS CompletedRevenue
    FROM dbo.Orders
    WHERE CustomerId = @CustomerId
      AND Status = 'Completed'
);
GO

SELECT c.CustomerId, c.FullName, s.CompletedCount, s.CompletedRevenue
FROM dbo.Customers AS c
CROSS APPLY dbo.ufn_GetCustomerOrderStats(c.CustomerId) AS s
ORDER BY s.CompletedRevenue DESC, c.CustomerId ASC;
GO

-- -----------------------------------------------------------------------------
-- Example 16-2: Scalar UDF & SQL Server 2019 Inlining Note [Scalar UDF Inlining: SQL Server 2019+]
-- Historically, scalar UDFs ran row-by-row and blocked parallelism. SQL Server 2019 introduced Scalar UDF Inlining for eligible functions, though iTVFs remain the safest predictable choice.
-- -----------------------------------------------------------------------------
CREATE OR ALTER FUNCTION dbo.ufn_CalcNetCompensation(
    @Salary DECIMAL(10,2),
    @Bonus  DECIMAL(10,2)
)
RETURNS DECIMAL(10,2)
WITH SCHEMABINDING
AS
BEGIN
    RETURN @Salary + COALESCE(@Bonus, 0);
END;
GO

SELECT TOP (4)
    FirstName,
    Salary,
    Bonus,
    dbo.ufn_CalcNetCompensation(Salary, Bonus) AS TotalPay
FROM dbo.Employees
ORDER BY TotalPay DESC, EmployeeId ASC;
GO
