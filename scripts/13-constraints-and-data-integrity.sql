-- =============================================================================
-- Chapter 13: Constraints & Data Integrity
-- Enforce business rules inside the database with CHECK, UNIQUE, FOREIGN KEY, DEFAULT, and filtered unique indexes for nullable columns.
-- Database: CommerceGuideDB (run scripts/00-setup.sql first)
-- =============================================================================

USE CommerceGuideDB;
GO

SET QUOTED_IDENTIFIER ON; -- required for filtered indexes and indexed views
SET ANSI_NULLS ON;
GO

-- -----------------------------------------------------------------------------
-- Example 13-1: CHECK, DEFAULT & FOREIGN KEY Constraints
-- Name constraints explicitly so error logs and migrations stay readable. CHECK constraints prevent invalid prices or negative quantities.
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS dbo.Invoices;
GO

CREATE TABLE dbo.Invoices (
    InvoiceId   INT IDENTITY(1,1) NOT NULL,
    OrderId     INT               NOT NULL,
    Amount      DECIMAL(12,2)     NOT NULL,
    Status      NVARCHAR(20)      NOT NULL CONSTRAINT DF_Invoices_Status DEFAULT ('Draft'),
    IssuedAt    DATETIME2         NOT NULL CONSTRAINT DF_Invoices_IssuedAt DEFAULT (SYSUTCDATETIME()),
    CONSTRAINT PK_Invoices PRIMARY KEY CLUSTERED (InvoiceId),
    CONSTRAINT FK_Invoices_Orders FOREIGN KEY (OrderId) REFERENCES dbo.Orders(OrderId),
    CONSTRAINT CK_Invoices_Amount CHECK (Amount > 0),
    CONSTRAINT CK_Invoices_Status CHECK (Status IN ('Draft', 'Issued', 'Paid', 'Void'))
);
GO

-- Demo: Status gets its DEFAULT value
INSERT INTO dbo.Invoices (OrderId, Amount)
VALUES (1001, 3220.00), (1002, 1040.00);

SELECT InvoiceId, OrderId, Amount, Status
FROM dbo.Invoices
ORDER BY InvoiceId;

-- Demo: the CHECK constraint rejects a negative amount
BEGIN TRY
    INSERT INTO dbo.Invoices (OrderId, Amount) VALUES (1003, -50.00);
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNumber, ERROR_MESSAGE() AS ErrorMessage;
END CATCH;

-- Clean up the demo rows (dbo.Invoices itself stays, empty)
DELETE FROM dbo.Invoices;
GO

-- -----------------------------------------------------------------------------
-- Example 13-2: Filtered UNIQUE Index for Nullable Emails
-- In SQL Server, a standard UNIQUE constraint allows only a single NULL. A filtered unique index enforces uniqueness only on non-NULL emails.
-- -----------------------------------------------------------------------------
DROP INDEX IF EXISTS UX_Customers_Email_NotNull ON dbo.Customers;
GO

CREATE UNIQUE NONCLUSTERED INDEX UX_Customers_Email_NotNull
ON dbo.Customers (Email)
WHERE Email IS NOT NULL;
GO

-- Demo: show the index and its filter
SELECT name AS IndexName, is_unique AS IsUnique, has_filter AS HasFilter, filter_definition AS FilterDefinition
FROM sys.indexes
WHERE object_id = OBJECT_ID(N'dbo.Customers')
  AND name = N'UX_Customers_Email_NotNull';
GO
