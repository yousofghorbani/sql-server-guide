-- =============================================================================
-- Chapter 22: Working with JSON in SQL Server
-- Read JSON fields with JSON_VALUE/JSON_QUERY, shred arrays into rows with OPENJSON, and serialize query results with FOR JSON PATH.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 22-1: Extracting Scalars & Arrays with JSON_VALUE / JSON_QUERY [SQL Server 2016+]
-- JSON_VALUE extracts a scalar string/number; JSON_QUERY extracts an object or array. Cast JSON_VALUE when filtering numerically.
-- -----------------------------------------------------------------------------
SELECT
    CustomerId,
    FullName,
    CAST(JSON_VALUE(MetadataJson, '$.creditLimit') AS INT) AS CreditLimit,
    JSON_QUERY(MetadataJson, '$.tags') AS TagsJson
FROM dbo.Customers
WHERE CAST(JSON_VALUE(MetadataJson, '$.creditLimit') AS INT) >= 10000
ORDER BY CreditLimit DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 22-2: Shredding JSON Arrays with CROSS APPLY OPENJSON [SQL Server 2016+]
-- Expand each customer's tags array into relational rows to filter or aggregate by tag.
-- -----------------------------------------------------------------------------
SELECT
    c.CustomerId,
    c.FullName,
    t.[value] AS Tag
FROM dbo.Customers AS c
CROSS APPLY OPENJSON(c.MetadataJson, '$.tags') AS t
WHERE t.[value] = 'priority'
ORDER BY c.CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 22-3: Typed Projection with OPENJSON ... WITH [SQL Server 2016+]
-- Pass an explicit schema in the WITH clause to parse JSON payloads into typed SQL columns in one step.
-- -----------------------------------------------------------------------------
DECLARE @Payload NVARCHAR(MAX) = N'[
    {"sku":"EL-101","qty":2},
    {"sku":"AC-201","qty":5}
]';

SELECT j.Sku, j.Qty, p.ProductName, j.Qty * p.UnitPrice AS LineTotal
FROM OPENJSON(@Payload) WITH (
    Sku VARCHAR(20) '$.sku',
    Qty INT         '$.qty'
) AS j
INNER JOIN dbo.Products AS p ON p.Sku = j.Sku
ORDER BY p.ProductId;
GO

-- -----------------------------------------------------------------------------
-- Example 22-4: Serializing Query Results with FOR JSON PATH [SQL Server 2016+]
-- Serialize relational rows directly into a JSON array for APIs or logging without string concatenation.
-- -----------------------------------------------------------------------------
SELECT (
SELECT TOP (2)
    DepartmentId AS id,
    DepartmentName AS name,
    Budget AS budget
FROM dbo.Departments
ORDER BY DepartmentId
FOR JSON PATH
) AS JsonOutput;
GO
