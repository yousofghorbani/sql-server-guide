-- =============================================================================
-- Chapter 07: CTEs & Recursive CTEs
-- Structure multi-step queries with readable Common Table Expressions and traverse tree hierarchies with recursive CTEs.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 07-1: Chained CTEs for Multi-Step Analytics
-- Compute completed revenue per customer in the first CTE, then classify customers into spend bands in the second.
-- -----------------------------------------------------------------------------
WITH CustomerSpend AS (
    SELECT CustomerId, SUM(TotalAmount) AS TotalSpend
    FROM dbo.Orders
    WHERE Status = 'Completed'
    GROUP BY CustomerId
),
SpendBands AS (
    SELECT
        c.FullName,
        cs.TotalSpend,
        CASE
            WHEN cs.TotalSpend >= 4000 THEN 'High'
            WHEN cs.TotalSpend >= 1000 THEN 'Medium'
            ELSE 'Low'
        END AS SpendBand
    FROM CustomerSpend AS cs
    INNER JOIN dbo.Customers AS c ON c.CustomerId = cs.CustomerId
)
SELECT FullName, TotalSpend, SpendBand
FROM SpendBands
ORDER BY TotalSpend DESC;
GO

-- -----------------------------------------------------------------------------
-- Example 07-2: Recursive CTE — Department Hierarchy
-- Walk the self-referencing Departments table from the root down, tracking depth (Level) and full path. Always guard against cycles with MAXRECURSION.
-- -----------------------------------------------------------------------------
WITH DeptTree AS (
    -- Anchor member
    SELECT
        DepartmentId,
        DepartmentName,
        ParentDepartmentId,
        0 AS Depth,
        CAST(DepartmentName AS NVARCHAR(300)) AS HierarchyPath
    FROM dbo.Departments
    WHERE ParentDepartmentId IS NULL

    UNION ALL

    -- Recursive member
    SELECT
        d.DepartmentId,
        d.DepartmentName,
        d.ParentDepartmentId,
        t.Depth + 1,
        CAST(t.HierarchyPath + ' > ' + d.DepartmentName AS NVARCHAR(300))
    FROM dbo.Departments AS d
    INNER JOIN DeptTree AS t ON d.ParentDepartmentId = t.DepartmentId
)
SELECT DepartmentId, DepartmentName, Depth, HierarchyPath
FROM DeptTree
ORDER BY HierarchyPath
OPTION (MAXRECURSION 50);
GO
