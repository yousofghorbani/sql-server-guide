-- =============================================================================
-- Chapter 05: Set Operators (UNION, INTERSECT, EXCEPT)
-- Combine or compare result sets cleanly, and know when UNION ALL beats UNION for performance.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 05-1: UNION ALL vs UNION
-- UNION sorts and removes duplicates; UNION ALL keeps all rows and avoids extra sort/hash work when sets are already disjoint.
-- -----------------------------------------------------------------------------
SELECT 'Employee' AS EntityType, FirstName + ' ' + LastName AS DisplayName
FROM dbo.Employees
WHERE DepartmentId = 1
UNION ALL
SELECT 'Customer' AS EntityType, FullName AS DisplayName
FROM dbo.Customers
WHERE Tier = 'Enterprise'
ORDER BY EntityType, DisplayName;
GO

-- -----------------------------------------------------------------------------
-- Example 05-2: INTERSECT — Common Rows Between Sets
-- Find CustomerIds that have both a Completed order and a Pending order.
-- -----------------------------------------------------------------------------
SELECT CustomerId FROM dbo.Orders WHERE Status = 'Completed'
INTERSECT
SELECT CustomerId FROM dbo.Orders WHERE Status = 'Pending'
ORDER BY CustomerId;
GO

-- -----------------------------------------------------------------------------
-- Example 05-3: EXCEPT — Rows in First Set Only
-- Find ProductIds in the catalog that have never appeared in any OrderItems row.
-- -----------------------------------------------------------------------------
SELECT ProductId FROM dbo.Products
EXCEPT
SELECT ProductId FROM dbo.OrderItems
ORDER BY ProductId;
GO
