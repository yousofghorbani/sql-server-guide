-- =============================================================================
-- Chapter 11: Date, String & Safe Type Conversion
-- Work cleanly with dates (EOMONTH, DATETRUNC), parse strings with STRING_SPLIT, and avoid runtime conversion crashes with TRY_CAST.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 11-1: Monthly Bucketing with EOMONTH & DATETRUNC [SQL Server 2012+ (EOMONTH) / 2022+ (DATETRUNC)]
-- Group completed sales by month end using EOMONTH (SQL Server 2012+). On SQL Server 2022+, DATETRUNC(month, OrderDate) returns the first day of the month cleanly.
-- -----------------------------------------------------------------------------
SELECT
    EOMONTH(OrderDate) AS MonthEnd,
    COUNT(*) AS OrderCount,
    SUM(TotalAmount) AS MonthlyRevenue
FROM dbo.Orders
WHERE Status = 'Completed'
GROUP BY EOMONTH(OrderDate)
ORDER BY MonthEnd;
GO

-- -----------------------------------------------------------------------------
-- Example 11-2: Safe Conversion with TRY_CAST / TRY_CONVERT [SQL Server 2012+]
-- Unlike CAST, TRY_CAST returns NULL instead of throwing an error when an input string cannot be converted.
-- -----------------------------------------------------------------------------
SELECT
    v.RawInput,
    TRY_CAST(v.RawInput AS DECIMAL(10,2)) AS ParsedNumber
FROM (VALUES ('1450.50'), ('N/A'), ('320'), ('12x')) AS v(RawInput);
GO

-- -----------------------------------------------------------------------------
-- Example 11-3: Splitting Delimited Strings with STRING_SPLIT [SQL Server 2016+ (ordinal: 2022+)]
-- Turn a comma-separated SKU list into rows and join against Products. Pass 1 as the third argument on SQL Server 2022+ to include the ordinal position.
-- -----------------------------------------------------------------------------
DECLARE @SkuList VARCHAR(100) = 'EL-101,AC-201,SW-301';

SELECT p.ProductId, p.Sku, p.ProductName, p.UnitPrice
FROM STRING_SPLIT(@SkuList, ',') AS s
INNER JOIN dbo.Products AS p ON p.Sku = TRIM(s.value)
ORDER BY p.ProductId;
GO
