window.SQL_GUIDE_DATA = {
  "meta": {
    "repoName": "sql-server-guide",
    "databaseName": "CommerceGuideDB",
    "author": "Yousof Qorbani",
    "githubUrl": "https://github.com/yousofghorbani/sql-server-guide",
    "pagesUrl": "https://yousofghorbani.github.io/sql-server-guide/",
    "chapterCount": 22,
    "exampleCount": 65
  },
  "tracks": [
    {
      "id": "fundamentals",
      "title": {
        "en": "Basic Queries",
        "fa": "کوئری‌های پایه"
      }
    },
    {
      "id": "intermediate",
      "title": {
        "en": "Intermediate & Analytics",
        "fa": "کوئری‌های تحلیلی"
      }
    },
    {
      "id": "objects",
      "title": {
        "en": "DML & Database Objects",
        "fa": "تغییر داده و ساختار دیتابیس"
      }
    },
    {
      "id": "performance",
      "title": {
        "en": "Reliability, Performance & JSON",
        "fa": "Transaction, Performance & JSON"
      }
    }
  ],
  "tables": [
    {
      "name": "Departments",
      "desc": {
        "en": "Company departments with a self-referencing parent hierarchy.",
        "fa": "دپارتمان‌های شرکت با ساختار درختی (ارجاع به دپارتمان والد)."
      },
      "columns": [
        "DepartmentId",
        "DepartmentName",
        "ParentDepartmentId",
        "Budget"
      ],
      "types": [
        "INT PRIMARY KEY",
        "NVARCHAR(60) NOT NULL",
        "INT NULL REFERENCES Departments(DepartmentId)",
        "DECIMAL(12,2) NOT NULL"
      ],
      "rows": [
        [
          1,
          "Executive",
          null,
          500000
        ],
        [
          2,
          "Engineering",
          1,
          900000
        ],
        [
          3,
          "Backend",
          2,
          420000
        ],
        [
          4,
          "Frontend",
          2,
          340000
        ],
        [
          5,
          "Sales",
          1,
          450000
        ],
        [
          6,
          "Research",
          1,
          200000
        ]
      ]
    },
    {
      "name": "Employees",
      "desc": {
        "en": "Employees linked to departments and managers, including NULL bonuses and an inactive record.",
        "fa": "کارمندان متصل به دپارتمان و مدیر مستقیم، شامل مقادیر NULL در پاداش و یک کارمند غیرفعال."
      },
      "columns": [
        "EmployeeId",
        "FirstName",
        "LastName",
        "DepartmentId",
        "ManagerId",
        "Salary",
        "Bonus",
        "HireDate",
        "IsActive"
      ],
      "types": [
        "INT PRIMARY KEY",
        "NVARCHAR(40) NOT NULL",
        "NVARCHAR(40) NOT NULL",
        "INT NOT NULL REFERENCES Departments(DepartmentId)",
        "INT NULL REFERENCES Employees(EmployeeId)",
        "DECIMAL(10,2) NOT NULL",
        "DECIMAL(10,2) NULL",
        "DATE NOT NULL",
        "BIT NOT NULL DEFAULT 1"
      ],
      "rows": [
        [
          1,
          "Sara",
          "Karimi",
          1,
          null,
          9500,
          1500,
          "2021-03-10",
          1
        ],
        [
          2,
          "Ali",
          "Rezaei",
          2,
          1,
          8200,
          1000,
          "2021-07-15",
          1
        ],
        [
          3,
          "Mina",
          "Ahmadi",
          3,
          2,
          6800,
          600,
          "2022-01-20",
          1
        ],
        [
          4,
          "Reza",
          "Moradi",
          3,
          2,
          6800,
          null,
          "2022-09-05",
          1
        ],
        [
          5,
          "Neda",
          "Hosseini",
          4,
          2,
          6100,
          400,
          "2023-02-14",
          1
        ],
        [
          6,
          "Omid",
          "Tehrani",
          5,
          1,
          5800,
          900,
          "2022-05-01",
          1
        ],
        [
          7,
          "Hamed",
          "Nouri",
          5,
          6,
          4900,
          null,
          "2024-04-12",
          1
        ],
        [
          8,
          "Tara",
          "Sadeghi",
          4,
          2,
          5400,
          0,
          "2023-11-01",
          0
        ]
      ]
    },
    {
      "name": "Customers",
      "desc": {
        "en": "B2B and retail customers with a JSON metadata column and one missing email.",
        "fa": "مشتریان سازمانی و عادی به همراه ستون JSON برای متادیتا و یک ایمیل ثبت‌نشده (NULL)."
      },
      "columns": [
        "CustomerId",
        "FullName",
        "Email",
        "City",
        "Tier",
        "MetadataJson",
        "CreatedAt"
      ],
      "types": [
        "INT PRIMARY KEY",
        "NVARCHAR(80) NOT NULL",
        "NVARCHAR(120) NULL",
        "NVARCHAR(50) NOT NULL",
        "NVARCHAR(20) NOT NULL",
        "NVARCHAR(MAX) NULL",
        "DATE NOT NULL"
      ],
      "rows": [
        [
          1,
          "Parsa Tech",
          "ops@parsatech.io",
          "Tehran",
          "Enterprise",
          "{\"region\":\"IR\",\"creditLimit\":25000,\"tags\":[\"b2b\",\"priority\"]}",
          "2023-01-15"
        ],
        [
          2,
          "Khorasan Retail",
          "buy@khorasanretail.ir",
          "Mashhad",
          "Business",
          "{\"region\":\"IR\",\"creditLimit\":12000,\"tags\":[\"retail\"]}",
          "2023-06-20"
        ],
        [
          3,
          "Arash Rahimi",
          "arash@mail.com",
          "Shiraz",
          "Standard",
          "{\"region\":\"IR\",\"creditLimit\":3000,\"tags\":[\"direct\"]}",
          "2024-02-10"
        ],
        [
          4,
          "Negin Cloud",
          null,
          "Mashhad",
          "Enterprise",
          "{\"region\":\"IR\",\"creditLimit\":30000,\"tags\":[\"b2b\",\"cloud\",\"priority\"]}",
          "2024-05-03"
        ],
        [
          5,
          "Sina Studio",
          "hello@sinastudio.dev",
          "Isfahan",
          "Business",
          "{\"region\":\"IR\",\"creditLimit\":8000,\"tags\":[\"agency\"]}",
          "2024-09-18"
        ],
        [
          6,
          "Darya Labs",
          "info@daryalabs.io",
          "Tabriz",
          "Standard",
          "{\"region\":\"IR\",\"creditLimit\":4000,\"tags\":[\"trial\"]}",
          "2025-01-12"
        ]
      ]
    },
    {
      "name": "Products",
      "desc": {
        "en": "Product catalog across three categories, including one discontinued item.",
        "fa": "فهرست محصولات در سه دسته‌بندی مختلف، شامل یک محصول متوقف‌شده."
      },
      "columns": [
        "ProductId",
        "Sku",
        "ProductName",
        "Category",
        "UnitPrice",
        "StockQty",
        "IsDiscontinued"
      ],
      "types": [
        "INT PRIMARY KEY",
        "VARCHAR(20) NOT NULL UNIQUE",
        "NVARCHAR(80) NOT NULL",
        "NVARCHAR(40) NOT NULL",
        "DECIMAL(10,2) NOT NULL",
        "INT NOT NULL",
        "BIT NOT NULL DEFAULT 0"
      ],
      "rows": [
        [
          1,
          "EL-101",
          "Pro Laptop 15",
          "Electronics",
          1400,
          25,
          0
        ],
        [
          2,
          "EL-102",
          "4K Monitor 27",
          "Electronics",
          520,
          40,
          0
        ],
        [
          3,
          "AC-201",
          "Mechanical Keyboard",
          "Accessories",
          140,
          90,
          0
        ],
        [
          4,
          "AC-202",
          "USB-C Dock",
          "Accessories",
          110,
          65,
          0
        ],
        [
          5,
          "SW-301",
          "Team License",
          "Software",
          300,
          999,
          0
        ],
        [
          6,
          "SW-302",
          "Legacy Addon",
          "Software",
          95,
          0,
          1
        ]
      ]
    },
    {
      "name": "Orders",
      "desc": {
        "en": "Customer orders handled by sales employees, with Completed, Pending, and Cancelled statuses.",
        "fa": "سفارش‌های مشتریان ثبت‌شده توسط کارشناسان فروش با وضعیت‌های Completed، Pending و Cancelled."
      },
      "columns": [
        "OrderId",
        "CustomerId",
        "EmployeeId",
        "OrderDate",
        "Status",
        "DiscountAmount",
        "TotalAmount"
      ],
      "types": [
        "INT PRIMARY KEY",
        "INT NOT NULL REFERENCES Customers(CustomerId)",
        "INT NOT NULL REFERENCES Employees(EmployeeId)",
        "DATE NOT NULL",
        "NVARCHAR(20) NOT NULL",
        "DECIMAL(10,2) NULL",
        "DECIMAL(12,2) NOT NULL"
      ],
      "rows": [
        [
          1001,
          1,
          6,
          "2025-01-18",
          "Completed",
          100,
          3220
        ],
        [
          1002,
          2,
          6,
          "2025-02-05",
          "Completed",
          null,
          1040
        ],
        [
          1003,
          1,
          7,
          "2025-02-22",
          "Completed",
          50,
          850
        ],
        [
          1004,
          3,
          7,
          "2025-03-11",
          "Cancelled",
          null,
          140
        ],
        [
          1005,
          4,
          6,
          "2025-04-04",
          "Completed",
          200,
          4000
        ],
        [
          1006,
          2,
          7,
          "2025-04-19",
          "Pending",
          null,
          630
        ],
        [
          1007,
          5,
          6,
          "2025-05-08",
          "Completed",
          30,
          570
        ],
        [
          1008,
          4,
          6,
          "2025-06-15",
          "Completed",
          150,
          2650
        ],
        [
          1009,
          1,
          6,
          "2025-07-02",
          "Pending",
          null,
          1540
        ],
        [
          1010,
          3,
          7,
          "2025-07-20",
          "Completed",
          20,
          230
        ]
      ]
    },
    {
      "name": "OrderItems",
      "desc": {
        "en": "Line items for each order referencing Products.",
        "fa": "اقلام هر سفارش با ارجاع به جدول محصولات."
      },
      "columns": [
        "OrderItemId",
        "OrderId",
        "ProductId",
        "Quantity",
        "UnitPrice"
      ],
      "types": [
        "INT PRIMARY KEY",
        "INT NOT NULL REFERENCES Orders(OrderId)",
        "INT NOT NULL REFERENCES Products(ProductId)",
        "INT NOT NULL",
        "DECIMAL(10,2) NOT NULL"
      ],
      "rows": [
        [
          1,
          1001,
          1,
          2,
          1400
        ],
        [
          2,
          1001,
          2,
          1,
          520
        ],
        [
          3,
          1002,
          2,
          2,
          520
        ],
        [
          4,
          1003,
          5,
          3,
          300
        ],
        [
          5,
          1004,
          3,
          1,
          140
        ],
        [
          6,
          1005,
          1,
          3,
          1400
        ],
        [
          7,
          1006,
          2,
          1,
          520
        ],
        [
          8,
          1006,
          4,
          1,
          110
        ],
        [
          9,
          1007,
          5,
          2,
          300
        ],
        [
          10,
          1008,
          1,
          2,
          1400
        ],
        [
          11,
          1009,
          1,
          1,
          1400
        ],
        [
          12,
          1009,
          3,
          1,
          140
        ],
        [
          13,
          1010,
          3,
          1,
          140
        ],
        [
          14,
          1010,
          4,
          1,
          110
        ]
      ]
    },
    {
      "name": "OrderAuditLog",
      "desc": {
        "en": "Audit log table populated by OUTPUT and trigger examples.",
        "fa": "جدول ثبت لاگ تغییرات که در مثال‌های OUTPUT و Trigger پر می‌شود."
      },
      "columns": [
        "AuditId",
        "OrderId",
        "ActionType",
        "OldStatus",
        "NewStatus",
        "ChangedAt"
      ],
      "types": [
        "INT IDENTITY(1,1) PRIMARY KEY",
        "INT NOT NULL",
        "VARCHAR(20) NOT NULL",
        "NVARCHAR(20) NULL",
        "NVARCHAR(20) NULL",
        "DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()"
      ],
      "rows": []
    }
  ],
  "chapters": [
    {
      "id": "01-select-and-filtering",
      "num": 1,
      "track": "fundamentals",
      "title": {
        "en": "SELECT, Filtering & Pagination",
        "fa": "SELECT، فیلتر و صفحه‌بندی"
      },
      "summary": {
        "en": "Project columns, filter with WHERE, sort results, and paginate cleanly with OFFSET-FETCH.",
        "fa": "انتخاب ستون‌ها، فیلتر کردن ردیف‌ها با WHERE، مرتب‌سازی و صفحه‌بندی با OFFSET-FETCH."
      },
      "scriptFile": "scripts/01-select-and-filtering.sql",
      "examples": [
        {
          "id": "01-1",
          "title": {
            "en": "Filtering with WHERE, AND & ORDER BY",
            "fa": "فیلتر با WHERE و مرتب‌سازی با ORDER BY"
          },
          "desc": {
            "en": "Select active employees earning at least 6,000, sorted from highest salary to lowest.",
            "fa": "کارمندهای فعالی که حقوقشان حداقل ۶٬۰۰۰ است، از بیشترین حقوق به کمترین."
          },
          "minVersion": null,
          "sql": "SELECT EmployeeId, FirstName, LastName, Salary\nFROM dbo.Employees\nWHERE IsActive = 1 AND Salary >= 6000\nORDER BY Salary DESC, EmployeeId ASC;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "LastName",
              "Salary"
            ],
            "rows": [
              [
                1,
                "Sara",
                "Karimi",
                "9500.00"
              ],
              [
                2,
                "Ali",
                "Rezaei",
                "8200.00"
              ],
              [
                3,
                "Mina",
                "Ahmadi",
                "6800.00"
              ],
              [
                4,
                "Reza",
                "Moradi",
                "6800.00"
              ],
              [
                5,
                "Neda",
                "Hosseini",
                "6100.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "01-2",
          "title": {
            "en": "IN & LIKE Patterns",
            "fa": "فیلتر با IN و جستجو با LIKE"
          },
          "desc": {
            "en": "Find distinct cities of Enterprise or Business customers whose name starts with a specific letter or contains 'Tech' or 'Cloud'.",
            "fa": "مشتری‌های Enterprise یا Business که اسمشان شامل Tech یا Cloud است، همراه با شهر و Tier."
          },
          "minVersion": null,
          "sql": "SELECT CustomerId, FullName, City, Tier\nFROM dbo.Customers\nWHERE Tier IN ('Enterprise', 'Business')\n  AND (FullName LIKE '%Tech%' OR FullName LIKE '%Cloud%')\nORDER BY CustomerId;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "City",
              "Tier"
            ],
            "rows": [
              [
                1,
                "Parsa Tech",
                "Tehran",
                "Enterprise"
              ],
              [
                4,
                "Negin Cloud",
                "Mashhad",
                "Enterprise"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "01-3",
          "title": {
            "en": "TOP N with Ties vs Deterministic Sorting",
            "fa": "گرفتن N ردیف اول با TOP"
          },
          "desc": {
            "en": "Return the top 3 highest-value completed orders. Always pair TOP with an explicit ORDER BY.",
            "fa": "۳ سفارش Completed با بیشترین مبلغ. همیشه کنار TOP یک ORDER BY مشخص بنویسید."
          },
          "minVersion": null,
          "sql": "SELECT TOP (3) OrderId, CustomerId, OrderDate, TotalAmount\nFROM dbo.Orders\nWHERE Status = 'Completed'\nORDER BY TotalAmount DESC, OrderId ASC;",
          "result": {
            "columns": [
              "OrderId",
              "CustomerId",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                1005,
                4,
                "2025-04-04",
                "4000.00"
              ],
              [
                1001,
                1,
                "2025-01-18",
                "3220.00"
              ],
              [
                1008,
                4,
                "2025-06-15",
                "2650.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "01-4",
          "title": {
            "en": "Pagination with OFFSET ... FETCH",
            "fa": "صفحه‌بندی با OFFSET ... FETCH"
          },
          "desc": {
            "en": "Fetch page 2 (rows 4 to 6) of products ordered by UnitPrice descending. OFFSET-FETCH requires an ORDER BY clause.",
            "fa": "صفحه دوم محصولات (ردیف ۴ تا ۶) بر اساس قیمت نزولی. OFFSET-FETCH حتماً به ORDER BY نیاز دارد."
          },
          "minVersion": "SQL Server 2012+",
          "sql": "SELECT ProductId, Sku, ProductName, UnitPrice\nFROM dbo.Products\nORDER BY UnitPrice DESC, ProductId ASC\nOFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY;",
          "result": {
            "columns": [
              "ProductId",
              "Sku",
              "ProductName",
              "UnitPrice"
            ],
            "rows": [
              [
                3,
                "AC-201",
                "Mechanical Keyboard",
                "140.00"
              ],
              [
                4,
                "AC-202",
                "USB-C Dock",
                "110.00"
              ],
              [
                6,
                "SW-302",
                "Legacy Addon",
                "95.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "02-null-and-three-valued-logic",
      "num": 2,
      "track": "fundamentals",
      "title": {
        "en": "NULL & Three-Valued Logic",
        "fa": "کار با NULL"
      },
      "summary": {
        "en": "Understand why NULL = NULL is UNKNOWN, replace missing values safely with COALESCE/ISNULL, and avoid the NOT IN trap.",
        "fa": "چرا مقایسه NULL = NULL هیچ ردیفی برنمی‌گرداند، جایگزین کردن NULL با COALESCE و ISNULL، و مشکل NOT IN وقتی NULL وجود دارد."
      },
      "scriptFile": "scripts/02-null-and-three-valued-logic.sql",
      "examples": [
        {
          "id": "02-1",
          "title": {
            "en": "IS NULL vs IS NOT NULL",
            "fa": "پیدا کردن NULL با IS NULL"
          },
          "desc": {
            "en": "Using Bonus = NULL always evaluates to UNKNOWN and returns zero rows. Always use IS NULL.",
            "fa": "شرط Bonus = NULL هیچ‌وقت True نمی‌شود و هیچ ردیفی برنمی‌گرداند. برای چک کردن NULL فقط از IS NULL استفاده کنید."
          },
          "minVersion": null,
          "sql": "SELECT EmployeeId, FirstName, LastName, Bonus\nFROM dbo.Employees\nWHERE Bonus IS NULL\nORDER BY EmployeeId;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "LastName",
              "Bonus"
            ],
            "rows": [
              [
                4,
                "Reza",
                "Moradi",
                null
              ],
              [
                7,
                "Hamed",
                "Nouri",
                null
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "02-2",
          "title": {
            "en": "COALESCE vs ISNULL in Calculations",
            "fa": "استفاده از COALESCE و ISNULL در محاسبه‌ها"
          },
          "desc": {
            "en": "Adding NULL to a number produces NULL. COALESCE (ANSI standard, accepts multiple arguments) safely defaults NULL to 0.",
            "fa": "جمع هر عددی با NULL برابر NULL می‌شود. COALESCE (که استاندارد ANSI است و چند ورودی می‌گیرد) NULL را با ۰ عوض می‌کند تا جمع درست حساب شود."
          },
          "minVersion": null,
          "sql": "SELECT\n    EmployeeId,\n    FirstName,\n    Salary,\n    Bonus,\n    Salary + COALESCE(Bonus, 0) AS TotalCompensation\nFROM dbo.Employees\nWHERE IsActive = 1\nORDER BY TotalCompensation DESC, EmployeeId ASC;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "Salary",
              "Bonus",
              "TotalCompensation"
            ],
            "rows": [
              [
                1,
                "Sara",
                "9500.00",
                "1500.00",
                "11000.00"
              ],
              [
                2,
                "Ali",
                "8200.00",
                "1000.00",
                "9200.00"
              ],
              [
                3,
                "Mina",
                "6800.00",
                "600.00",
                "7400.00"
              ],
              [
                4,
                "Reza",
                "6800.00",
                null,
                "6800.00"
              ],
              [
                6,
                "Omid",
                "5800.00",
                "900.00",
                "6700.00"
              ],
              [
                5,
                "Neda",
                "6100.00",
                "400.00",
                "6500.00"
              ],
              [
                7,
                "Hamed",
                "4900.00",
                null,
                "4900.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "02-3",
          "title": {
            "en": "Preventing Divide-by-Zero with NULLIF",
            "fa": "جلوگیری از خطای تقسیم بر صفر با NULLIF"
          },
          "desc": {
            "en": "NULLIF(a, b) returns NULL when a equals b. Combining it with COALESCE prevents divide-by-zero errors on StockQty = 0.",
            "fa": "NULLIF(a, b) وقتی دو مقدار برابر باشند NULL برمی‌گرداند. اگر آن را با COALESCE ترکیب کنید، برای StockQty = 0 خطای تقسیم بر صفر نمی‌گیرید."
          },
          "minVersion": null,
          "sql": "SELECT\n    ProductName,\n    UnitPrice,\n    StockQty,\n    COALESCE(CAST(UnitPrice / NULLIF(StockQty, 0) AS DECIMAL(10,2)), 0) AS PricePerStockUnit\nFROM dbo.Products\nWHERE Category = 'Software'\nORDER BY ProductId;",
          "result": {
            "columns": [
              "ProductName",
              "UnitPrice",
              "StockQty",
              "PricePerStockUnit"
            ],
            "rows": [
              [
                "Team License",
                "300.00",
                999,
                "0.30"
              ],
              [
                "Legacy Addon",
                "95.00",
                0,
                "0.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "02-4",
          "title": {
            "en": "Avoiding the NOT IN + NULL Trap with NOT EXISTS",
            "fa": "مشکل NOT IN با NULL و راه‌حل NOT EXISTS"
          },
          "desc": {
            "en": "If a subquery returns any NULL (like Employees.ManagerId for the CEO), NOT IN returns zero rows. Use NOT EXISTS instead.",
            "fa": "اگر Subquery حتی یک NULL برگرداند (مثل ManagerId مدیرعامل)، NOT IN هیچ ردیفی برنمی‌گرداند. به جایش از NOT EXISTS استفاده کنید."
          },
          "minVersion": null,
          "sql": "-- Find employees who are NOT managers of anyone\nSELECT e.EmployeeId, e.FirstName, e.LastName\nFROM dbo.Employees AS e\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM dbo.Employees AS sub\n    WHERE sub.ManagerId = e.EmployeeId\n)\nORDER BY e.EmployeeId;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "LastName"
            ],
            "rows": [
              [
                3,
                "Mina",
                "Ahmadi"
              ],
              [
                4,
                "Reza",
                "Moradi"
              ],
              [
                5,
                "Neda",
                "Hosseini"
              ],
              [
                7,
                "Hamed",
                "Nouri"
              ],
              [
                8,
                "Tara",
                "Sadeghi"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "03-joins",
      "num": 3,
      "track": "fundamentals",
      "title": {
        "en": "JOINs (INNER, LEFT, SELF)",
        "fa": "JOIN (INNER, LEFT, SELF)"
      },
      "summary": {
        "en": "Combine normalized tables with INNER JOIN, preserve unmatched rows with LEFT JOIN, and query hierarchies with SELF JOIN.",
        "fa": "ترکیب داده‌های چند جدول با INNER JOIN، نگه داشتن ردیف‌های بدون تطابق با LEFT JOIN، و JOIN کردن جدول با خودش."
      },
      "scriptFile": "scripts/03-joins.sql",
      "examples": [
        {
          "id": "03-1",
          "title": {
            "en": "INNER JOIN Across Orders & Customers",
            "fa": "INNER JOIN بین Orders و Customers"
          },
          "desc": {
            "en": "Return completed orders along with customer name and city. Customers with zero orders are excluded.",
            "fa": "سفارش‌های Completed همراه با اسم و شهر مشتری. مشتری‌هایی که سفارشی ندارند در خروجی نمی‌آیند."
          },
          "minVersion": null,
          "sql": "SELECT\n    o.OrderId,\n    c.FullName AS CustomerName,\n    c.City,\n    o.OrderDate,\n    o.TotalAmount\nFROM dbo.Orders AS o\nINNER JOIN dbo.Customers AS c\n    ON c.CustomerId = o.CustomerId\nWHERE o.Status = 'Completed'\nORDER BY o.OrderId;",
          "result": {
            "columns": [
              "OrderId",
              "CustomerName",
              "City",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                1001,
                "Parsa Tech",
                "Tehran",
                "2025-01-18",
                "3220.00"
              ],
              [
                1002,
                "Khorasan Retail",
                "Mashhad",
                "2025-02-05",
                "1040.00"
              ],
              [
                1003,
                "Parsa Tech",
                "Tehran",
                "2025-02-22",
                "850.00"
              ],
              [
                1005,
                "Negin Cloud",
                "Mashhad",
                "2025-04-04",
                "4000.00"
              ],
              [
                1007,
                "Sina Studio",
                "Isfahan",
                "2025-05-08",
                "570.00"
              ],
              [
                1008,
                "Negin Cloud",
                "Mashhad",
                "2025-06-15",
                "2650.00"
              ],
              [
                1010,
                "Arash Rahimi",
                "Shiraz",
                "2025-07-20",
                "230.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "03-2",
          "title": {
            "en": "LEFT JOIN & Anti-Join Pattern",
            "fa": "LEFT JOIN برای پیدا کردن ردیف‌های بدون تطابق"
          },
          "desc": {
            "en": "Find customers who have never placed an order by filtering where the right-hand key IS NULL.",
            "fa": "مشتری‌هایی که تا حالا هیچ سفارشی ثبت نکرده‌اند؛ کافی است بعد از LEFT JOIN چک کنید کلید جدول دوم IS NULL باشد."
          },
          "minVersion": null,
          "sql": "SELECT c.CustomerId, c.FullName, c.City, c.Tier\nFROM dbo.Customers AS c\nLEFT JOIN dbo.Orders AS o\n    ON o.CustomerId = c.CustomerId\nWHERE o.OrderId IS NULL\nORDER BY c.CustomerId;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "City",
              "Tier"
            ],
            "rows": [
              [
                6,
                "Darya Labs",
                "Tabriz",
                "Standard"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "03-3",
          "title": {
            "en": "LEFT JOIN Including Empty Departments",
            "fa": "نگه داشتن دپارتمان‌های بدون کارمند در LEFT JOIN"
          },
          "desc": {
            "en": "List every department with its active headcount. Notice the IsActive filter goes in the ON clause so Research still appears with 0.",
            "fa": "همه دپارتمان‌ها و تعداد کارمند فعال هر کدام. چون شرط IsActive داخل ON است، دپارتمان Research با عدد ۰ در خروجی می‌ماند."
          },
          "minVersion": null,
          "sql": "SELECT\n    d.DepartmentId,\n    d.DepartmentName,\n    COUNT(e.EmployeeId) AS ActiveEmployees\nFROM dbo.Departments AS d\nLEFT JOIN dbo.Employees AS e\n    ON e.DepartmentId = d.DepartmentId\n   AND e.IsActive = 1\nGROUP BY d.DepartmentId, d.DepartmentName\nORDER BY d.DepartmentId;",
          "result": {
            "columns": [
              "DepartmentId",
              "DepartmentName",
              "ActiveEmployees"
            ],
            "rows": [
              [
                1,
                "Executive",
                1
              ],
              [
                2,
                "Engineering",
                1
              ],
              [
                3,
                "Backend",
                2
              ],
              [
                4,
                "Frontend",
                1
              ],
              [
                5,
                "Sales",
                2
              ],
              [
                6,
                "Research",
                0
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "03-4",
          "title": {
            "en": "SELF JOIN (Employee & Manager)",
            "fa": "SELF JOIN (کارمند و مدیر مستقیم)"
          },
          "desc": {
            "en": "Join Employees to itself using a LEFT JOIN so the CEO (ManagerId IS NULL) is still included.",
            "fa": "جدول Employees با LEFT JOIN به خودش وصل می‌شود تا مدیرعامل هم، که مدیر ندارد، در خروجی بیاید."
          },
          "minVersion": null,
          "sql": "SELECT\n    e.EmployeeId,\n    e.FirstName + ' ' + e.LastName AS EmployeeName,\n    COALESCE(m.FirstName + ' ' + m.LastName, 'None (Top Level)') AS ManagerName\nFROM dbo.Employees AS e\nLEFT JOIN dbo.Employees AS m\n    ON m.EmployeeId = e.ManagerId\nWHERE e.IsActive = 1\nORDER BY e.EmployeeId;",
          "result": {
            "columns": [
              "EmployeeId",
              "EmployeeName",
              "ManagerName"
            ],
            "rows": [
              [
                1,
                "Sara Karimi",
                "None (Top Level)"
              ],
              [
                2,
                "Ali Rezaei",
                "Sara Karimi"
              ],
              [
                3,
                "Mina Ahmadi",
                "Ali Rezaei"
              ],
              [
                4,
                "Reza Moradi",
                "Ali Rezaei"
              ],
              [
                5,
                "Neda Hosseini",
                "Ali Rezaei"
              ],
              [
                6,
                "Omid Tehrani",
                "Sara Karimi"
              ],
              [
                7,
                "Hamed Nouri",
                "Omid Tehrani"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "04-aggregation-and-grouping",
      "num": 4,
      "track": "fundamentals",
      "title": {
        "en": "Aggregation, GROUP BY, ROLLUP & STRING_AGG",
        "fa": "GROUP BY, HAVING, ROLLUP & STRING_AGG"
      },
      "summary": {
        "en": "Summarize rows with COUNT/SUM/AVG, filter groups with HAVING, build subtotals with ROLLUP, and concatenate strings with STRING_AGG.",
        "fa": "توابع Aggregate، گروه‌بندی با GROUP BY، فیلتر گروه‌ها با HAVING، جمع کل با ROLLUP و چسباندن متن‌ها با STRING_AGG."
      },
      "scriptFile": "scripts/04-aggregation-and-grouping.sql",
      "examples": [
        {
          "id": "04-1",
          "title": {
            "en": "COUNT(*) vs COUNT(Column) & NULLs",
            "fa": "تفاوت COUNT(*) و COUNT(Bonus) وقتی NULL هست"
          },
          "desc": {
            "en": "COUNT(*) counts every row, whereas COUNT(Bonus) ignores NULLs (but still counts 0.00).",
            "fa": "COUNT(*) همه ردیف‌ها را می‌شمارد، ولی COUNT(Bonus) مقدارهای NULL را حساب نمی‌کند (۰ هم شمرده می‌شود)."
          },
          "minVersion": null,
          "sql": "SELECT\n    COUNT(*) AS TotalEmployees,\n    COUNT(Bonus) AS EmployeesWithBonusValue,\n    SUM(Salary) AS TotalSalary,\n    CAST(AVG(Salary) AS DECIMAL(10,2)) AS AvgSalary\nFROM dbo.Employees;",
          "result": {
            "columns": [
              "TotalEmployees",
              "EmployeesWithBonusValue",
              "TotalSalary",
              "AvgSalary"
            ],
            "rows": [
              [
                8,
                6,
                "53500.00",
                "6687.50"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "04-2",
          "title": {
            "en": "GROUP BY with HAVING",
            "fa": "گروه‌بندی با GROUP BY و فیلتر گروه با HAVING"
          },
          "desc": {
            "en": "Find customers whose total completed order spend exceeds 2,000. WHERE filters rows before grouping; HAVING filters groups after.",
            "fa": "مشتری‌هایی که جمع خرید Completed آن‌ها بیشتر از ۲٬۰۰۰ است. WHERE قبل از گروه‌بندی اعمال می‌شود و HAVING بعد از آن."
          },
          "minVersion": null,
          "sql": "SELECT\n    c.FullName AS CustomerName,\n    COUNT(o.OrderId) AS CompletedOrders,\n    SUM(o.TotalAmount) AS TotalSpend\nFROM dbo.Orders AS o\nINNER JOIN dbo.Customers AS c ON c.CustomerId = o.CustomerId\nWHERE o.Status = 'Completed'\nGROUP BY c.FullName\nHAVING SUM(o.TotalAmount) > 2000\nORDER BY TotalSpend DESC;",
          "result": {
            "columns": [
              "CustomerName",
              "CompletedOrders",
              "TotalSpend"
            ],
            "rows": [
              [
                "Negin Cloud",
                2,
                "6650.00"
              ],
              [
                "Parsa Tech",
                2,
                "4070.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "04-3",
          "title": {
            "en": "Subtotals & Grand Total with ROLLUP",
            "fa": "جمع کل با ROLLUP"
          },
          "desc": {
            "en": "ROLLUP automatically appends a grand-total row. Use GROUPING() to distinguish summary NULLs from real NULLs.",
            "fa": "ROLLUP یک ردیف جمع کل به خروجی اضافه می‌کند. با تابع GROUPING می‌شود فهمید NULL این ردیف مال جمع کل است یا NULL واقعی."
          },
          "minVersion": null,
          "sql": "SELECT\n    CASE WHEN GROUPING(p.Category) = 1 THEN 'ALL CATEGORIES' ELSE p.Category END AS Category,\n    SUM(oi.Quantity) AS UnitsSold,\n    SUM(oi.Quantity * oi.UnitPrice) AS GrossRevenue\nFROM dbo.OrderItems AS oi\nINNER JOIN dbo.Products AS p ON p.ProductId = oi.ProductId\nGROUP BY ROLLUP(p.Category)\nORDER BY GROUPING(p.Category), GrossRevenue DESC;",
          "result": {
            "columns": [
              "Category",
              "UnitsSold",
              "GrossRevenue"
            ],
            "rows": [
              [
                "Electronics",
                12,
                "13280.00"
              ],
              [
                "Software",
                5,
                "1500.00"
              ],
              [
                "Accessories",
                5,
                "640.00"
              ],
              [
                "ALL CATEGORIES",
                22,
                "15420.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "04-4",
          "title": {
            "en": "Concatenating Values with STRING_AGG",
            "fa": "چسباندن مقدارهای هر گروه با STRING_AGG"
          },
          "desc": {
            "en": "Combine product names per category into a sorted comma-separated list using WITHIN GROUP (ORDER BY ...).",
            "fa": "اسم محصولات هر دسته در یک رشته، جداشده با ویرگول و مرتب‌شده با STRING_AGG و WITHIN GROUP."
          },
          "minVersion": "SQL Server 2017+",
          "sql": "SELECT\n    Category,\n    STRING_AGG(ProductName, ', ') WITHIN GROUP (ORDER BY ProductName) AS ProductList\nFROM dbo.Products\nWHERE IsDiscontinued = 0\nGROUP BY Category\nORDER BY Category;",
          "result": {
            "columns": [
              "Category",
              "ProductList"
            ],
            "rows": [
              [
                "Accessories",
                "Mechanical Keyboard, USB-C Dock"
              ],
              [
                "Electronics",
                "4K Monitor 27, Pro Laptop 15"
              ],
              [
                "Software",
                "Team License"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "05-set-operators",
      "num": 5,
      "track": "fundamentals",
      "title": {
        "en": "Set Operators (UNION, INTERSECT, EXCEPT)",
        "fa": "UNION, INTERSECT & EXCEPT"
      },
      "summary": {
        "en": "Combine or compare result sets cleanly, and know when UNION ALL beats UNION for performance.",
        "fa": "ترکیب یا مقایسه خروجی چند کوئری، و اینکه کِی UNION ALL از UNION سریع‌تر است."
      },
      "scriptFile": "scripts/05-set-operators.sql",
      "examples": [
        {
          "id": "05-1",
          "title": {
            "en": "UNION ALL vs UNION",
            "fa": "تفاوت UNION ALL و UNION"
          },
          "desc": {
            "en": "UNION sorts and removes duplicates; UNION ALL keeps all rows and avoids extra sort/hash work when sets are already disjoint.",
            "fa": "UNION ردیف‌های تکراری را حذف می‌کند و برای این کار مرتب‌سازی یا Hash انجام می‌دهد. اگر می‌دانید دو طرف ردیف مشترک ندارند، UNION ALL سریع‌تر است."
          },
          "minVersion": null,
          "sql": "SELECT 'Employee' AS EntityType, FirstName + ' ' + LastName AS DisplayName\nFROM dbo.Employees\nWHERE DepartmentId = 1\nUNION ALL\nSELECT 'Customer' AS EntityType, FullName AS DisplayName\nFROM dbo.Customers\nWHERE Tier = 'Enterprise'\nORDER BY EntityType, DisplayName;",
          "result": {
            "columns": [
              "EntityType",
              "DisplayName"
            ],
            "rows": [
              [
                "Customer",
                "Negin Cloud"
              ],
              [
                "Customer",
                "Parsa Tech"
              ],
              [
                "Employee",
                "Sara Karimi"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "05-2",
          "title": {
            "en": "INTERSECT — Common Rows Between Sets",
            "fa": "ردیف‌های مشترک با INTERSECT"
          },
          "desc": {
            "en": "Find CustomerIds that have both a Completed order and a Pending order.",
            "fa": "CustomerId مشتری‌هایی که هم سفارش Completed دارند و هم سفارش Pending."
          },
          "minVersion": null,
          "sql": "SELECT CustomerId FROM dbo.Orders WHERE Status = 'Completed'\nINTERSECT\nSELECT CustomerId FROM dbo.Orders WHERE Status = 'Pending'\nORDER BY CustomerId;",
          "result": {
            "columns": [
              "CustomerId"
            ],
            "rows": [
              [
                1
              ],
              [
                2
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "05-3",
          "title": {
            "en": "EXCEPT — Rows in First Set Only",
            "fa": "ردیف‌هایی که فقط در مجموعه اول هستند با EXCEPT"
          },
          "desc": {
            "en": "Find ProductIds in the catalog that have never appeared in any OrderItems row.",
            "fa": "ProductId محصول‌هایی که در Products هستند ولی هیچ‌وقت در OrderItems نیامده‌اند."
          },
          "minVersion": null,
          "sql": "SELECT ProductId FROM dbo.Products\nEXCEPT\nSELECT ProductId FROM dbo.OrderItems\nORDER BY ProductId;",
          "result": {
            "columns": [
              "ProductId"
            ],
            "rows": [
              [
                6
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "06-subqueries",
      "num": 6,
      "track": "intermediate",
      "title": {
        "en": "Subqueries (Scalar, Correlated, EXISTS, Derived)",
        "fa": "Subqueries (Scalar, Correlated, EXISTS, Derived)"
      },
      "summary": {
        "en": "Write readable subqueries in SELECT, WHERE, and FROM, and understand how EXISTS short-circuits.",
        "fa": "نوشتن Subquery در SELECT، WHERE و FROM، و اینکه EXISTS چطور کار می‌کند."
      },
      "scriptFile": "scripts/06-subqueries.sql",
      "examples": [
        {
          "id": "06-1",
          "title": {
            "en": "Scalar Subquery for Above-Average Filter",
            "fa": "Scalar Subquery برای مقایسه با میانگین"
          },
          "desc": {
            "en": "List active employees whose salary is above the company average.",
            "fa": "کارمندهای فعالی که حقوقشان از میانگین حقوق کارمندهای فعال شرکت بیشتر است."
          },
          "minVersion": null,
          "sql": "SELECT\n    EmployeeId,\n    FirstName,\n    Salary,\n    (SELECT CAST(AVG(Salary) AS DECIMAL(10,2)) FROM dbo.Employees WHERE IsActive = 1) AS CompanyAvg\nFROM dbo.Employees\nWHERE IsActive = 1\n  AND Salary > (SELECT AVG(Salary) FROM dbo.Employees WHERE IsActive = 1)\nORDER BY Salary DESC;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "Salary",
              "CompanyAvg"
            ],
            "rows": [
              [
                1,
                "Sara",
                "9500.00",
                "6871.43"
              ],
              [
                2,
                "Ali",
                "8200.00",
                "6871.43"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "06-2",
          "title": {
            "en": "EXISTS Semi-Join",
            "fa": "چک کردن وجود ردیف مرتبط با EXISTS"
          },
          "desc": {
            "en": "Return customers who have at least one Completed order over 2,000. EXISTS stops scanning as soon as one match is found.",
            "fa": "مشتری‌هایی که حداقل یک سفارش Completed بالای ۲٬۰۰۰ دارند. EXISTS بعد از پیدا کردن اولین تطابق دیگر ادامه نمی‌دهد."
          },
          "minVersion": null,
          "sql": "SELECT c.CustomerId, c.FullName, c.Tier\nFROM dbo.Customers AS c\nWHERE EXISTS (\n    SELECT 1\n    FROM dbo.Orders AS o\n    WHERE o.CustomerId = c.CustomerId\n      AND o.Status = 'Completed'\n      AND o.TotalAmount > 2000\n)\nORDER BY c.CustomerId;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "Tier"
            ],
            "rows": [
              [
                1,
                "Parsa Tech",
                "Enterprise"
              ],
              [
                4,
                "Negin Cloud",
                "Enterprise"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "06-3",
          "title": {
            "en": "Correlated Subquery vs Department Average",
            "fa": "Correlated Subquery برای مقایسه داخل هر دپارتمان"
          },
          "desc": {
            "en": "Find employees who earn strictly more than the average salary of their own department.",
            "fa": "کارمندهایی که حقوقشان از میانگین حقوق دپارتمان خودشان بیشتر است."
          },
          "minVersion": null,
          "sql": "SELECT e.EmployeeId, e.FirstName, e.DepartmentId, e.Salary\nFROM dbo.Employees AS e\nWHERE e.Salary > (\n    SELECT AVG(e2.Salary)\n    FROM dbo.Employees AS e2\n    WHERE e2.DepartmentId = e.DepartmentId\n)\nORDER BY e.DepartmentId, e.Salary DESC;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "DepartmentId",
              "Salary"
            ],
            "rows": [
              [
                5,
                "Neda",
                4,
                "6100.00"
              ],
              [
                6,
                "Omid",
                5,
                "5800.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "06-4",
          "title": {
            "en": "Derived Table in FROM",
            "fa": "Derived Table در FROM"
          },
          "desc": {
            "en": "Aggregate order totals per customer in a derived table, then compute the average customer spend.",
            "fa": "اول جمع خرید هر مشتری در یک Derived Table حساب می‌شود، بعد میانگین خرید مشتری‌ها از روی آن."
          },
          "minVersion": null,
          "sql": "SELECT\n    COUNT(*) AS BuyingCustomers,\n    CAST(AVG(t.CustomerTotal) AS DECIMAL(10,2)) AS AvgSpendPerCustomer,\n    MAX(t.CustomerTotal) AS TopCustomerSpend\nFROM (\n    SELECT CustomerId, SUM(TotalAmount) AS CustomerTotal\n    FROM dbo.Orders\n    WHERE Status = 'Completed'\n    GROUP BY CustomerId\n) AS t;",
          "result": {
            "columns": [
              "BuyingCustomers",
              "AvgSpendPerCustomer",
              "TopCustomerSpend"
            ],
            "rows": [
              [
                5,
                "2512.00",
                "6650.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "07-ctes-and-recursive-ctes",
      "num": 7,
      "track": "intermediate",
      "title": {
        "en": "CTEs & Recursive CTEs",
        "fa": "CTEs & Recursive CTEs"
      },
      "summary": {
        "en": "Structure multi-step queries with readable Common Table Expressions and traverse tree hierarchies with recursive CTEs.",
        "fa": "مرتب‌تر نوشتن کوئری‌های چندمرحله‌ای با CTE و پیمایش ساختار درختی با Recursive CTE."
      },
      "scriptFile": "scripts/07-ctes-and-recursive-ctes.sql",
      "examples": [
        {
          "id": "07-1",
          "title": {
            "en": "Chained CTEs for Multi-Step Analytics",
            "fa": "چند CTE پشت سر هم برای گزارش چندمرحله‌ای"
          },
          "desc": {
            "en": "Compute completed revenue per customer in the first CTE, then classify customers into spend bands in the second.",
            "fa": "در CTE اول جمع خرید Completed هر مشتری حساب می‌شود و CTE دوم مشتری‌ها را بر اساس مبلغ دسته‌بندی می‌کند."
          },
          "minVersion": null,
          "sql": "WITH CustomerSpend AS (\n    SELECT CustomerId, SUM(TotalAmount) AS TotalSpend\n    FROM dbo.Orders\n    WHERE Status = 'Completed'\n    GROUP BY CustomerId\n),\nSpendBands AS (\n    SELECT\n        c.FullName,\n        cs.TotalSpend,\n        CASE\n            WHEN cs.TotalSpend >= 4000 THEN 'High'\n            WHEN cs.TotalSpend >= 1000 THEN 'Medium'\n            ELSE 'Low'\n        END AS SpendBand\n    FROM CustomerSpend AS cs\n    INNER JOIN dbo.Customers AS c ON c.CustomerId = cs.CustomerId\n)\nSELECT FullName, TotalSpend, SpendBand\nFROM SpendBands\nORDER BY TotalSpend DESC;",
          "result": {
            "columns": [
              "FullName",
              "TotalSpend",
              "SpendBand"
            ],
            "rows": [
              [
                "Negin Cloud",
                "6650.00",
                "High"
              ],
              [
                "Parsa Tech",
                "4070.00",
                "High"
              ],
              [
                "Khorasan Retail",
                "1040.00",
                "Medium"
              ],
              [
                "Sina Studio",
                "570.00",
                "Low"
              ],
              [
                "Arash Rahimi",
                "230.00",
                "Low"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "07-2",
          "title": {
            "en": "Recursive CTE — Department Hierarchy",
            "fa": "Recursive CTE برای پیمایش درخت دپارتمان‌ها"
          },
          "desc": {
            "en": "Walk the self-referencing Departments table from the root down, tracking depth (Level) and full path. Always guard against cycles with MAXRECURSION.",
            "fa": "پیمایش دپارتمان‌ها از ریشه به پایین، همراه با عمق و مسیر کامل. برای جلوگیری از حلقه بی‌نهایت از OPTION (MAXRECURSION) استفاده کنید."
          },
          "minVersion": null,
          "sql": "WITH DeptTree AS (\n    -- Anchor member\n    SELECT\n        DepartmentId,\n        DepartmentName,\n        ParentDepartmentId,\n        0 AS Depth,\n        CAST(DepartmentName AS NVARCHAR(300)) AS HierarchyPath\n    FROM dbo.Departments\n    WHERE ParentDepartmentId IS NULL\n\n    UNION ALL\n\n    -- Recursive member\n    SELECT\n        d.DepartmentId,\n        d.DepartmentName,\n        d.ParentDepartmentId,\n        t.Depth + 1,\n        CAST(t.HierarchyPath + ' > ' + d.DepartmentName AS NVARCHAR(300))\n    FROM dbo.Departments AS d\n    INNER JOIN DeptTree AS t ON d.ParentDepartmentId = t.DepartmentId\n)\nSELECT DepartmentId, DepartmentName, Depth, HierarchyPath\nFROM DeptTree\nORDER BY HierarchyPath\nOPTION (MAXRECURSION 50);",
          "result": {
            "columns": [
              "DepartmentId",
              "DepartmentName",
              "Depth",
              "HierarchyPath"
            ],
            "rows": [
              [
                1,
                "Executive",
                0,
                "Executive"
              ],
              [
                2,
                "Engineering",
                1,
                "Executive > Engineering"
              ],
              [
                3,
                "Backend",
                2,
                "Executive > Engineering > Backend"
              ],
              [
                4,
                "Frontend",
                2,
                "Executive > Engineering > Frontend"
              ],
              [
                6,
                "Research",
                1,
                "Executive > Research"
              ],
              [
                5,
                "Sales",
                1,
                "Executive > Sales"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "08-window-functions",
      "num": 8,
      "track": "intermediate",
      "title": {
        "en": "Window Functions",
        "fa": "Window Functions"
      },
      "summary": {
        "en": "Rank rows, compute running totals, compare adjacent rows with LAG/LEAD, and avoid the default frame trap in LAST_VALUE.",
        "fa": "رتبه‌بندی ردیف‌ها، Running Total، مقایسه با ردیف قبلی و بعدی (LAG/LEAD) و نکته مهم Frame در LAST_VALUE."
      },
      "scriptFile": "scripts/08-window-functions.sql",
      "examples": [
        {
          "id": "08-1",
          "title": {
            "en": "ROW_NUMBER, RANK & DENSE_RANK",
            "fa": "تفاوت ROW_NUMBER، RANK و DENSE_RANK"
          },
          "desc": {
            "en": "Notice how Mina and Reza both earn 6,800: ROW_NUMBER assigns 3 & 4, RANK skips 4 (3, 3, 5), and DENSE_RANK continues without gaps (3, 3, 4).",
            "fa": "مینا و رضا هر دو حقوق ۶٬۸۰۰ دارند: ROW_NUMBER به آن‌ها ۳ و ۴ می‌دهد، RANK عدد ۴ را رد می‌کند (۳، ۳، ۵) و DENSE_RANK بدون فاصله ادامه می‌دهد (۳، ۳، ۴)."
          },
          "minVersion": null,
          "sql": "SELECT\n    FirstName,\n    Salary,\n    ROW_NUMBER() OVER (ORDER BY Salary DESC, EmployeeId ASC) AS RowNum,\n    RANK()       OVER (ORDER BY Salary DESC) AS SalaryRank,\n    DENSE_RANK() OVER (ORDER BY Salary DESC) AS DenseSalaryRank\nFROM dbo.Employees\nWHERE IsActive = 1\nORDER BY RowNum;",
          "result": {
            "columns": [
              "FirstName",
              "Salary",
              "RowNum",
              "SalaryRank",
              "DenseSalaryRank"
            ],
            "rows": [
              [
                "Sara",
                "9500.00",
                "1",
                "1",
                "1"
              ],
              [
                "Ali",
                "8200.00",
                "2",
                "2",
                "2"
              ],
              [
                "Mina",
                "6800.00",
                "3",
                "3",
                "3"
              ],
              [
                "Reza",
                "6800.00",
                "4",
                "3",
                "3"
              ],
              [
                "Neda",
                "6100.00",
                "5",
                "5",
                "4"
              ],
              [
                "Omid",
                "5800.00",
                "6",
                "6",
                "5"
              ],
              [
                "Hamed",
                "4900.00",
                "7",
                "7",
                "6"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "08-2",
          "title": {
            "en": "Running Total with SUM() OVER",
            "fa": "Running Total با SUM() OVER"
          },
          "desc": {
            "en": "Compute cumulative completed revenue over time using an explicit ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW frame.",
            "fa": "جمع درآمد سفارش‌های Completed به ترتیب تاریخ تا هر ردیف، با Frame مشخص ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW."
          },
          "minVersion": null,
          "sql": "SELECT\n    OrderId,\n    OrderDate,\n    TotalAmount,\n    SUM(TotalAmount) OVER (\n        ORDER BY OrderDate, OrderId\n        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n    ) AS RunningRevenue\nFROM dbo.Orders\nWHERE Status = 'Completed'\nORDER BY OrderDate, OrderId;",
          "result": {
            "columns": [
              "OrderId",
              "OrderDate",
              "TotalAmount",
              "RunningRevenue"
            ],
            "rows": [
              [
                1001,
                "2025-01-18",
                "3220.00",
                "3220.00"
              ],
              [
                1002,
                "2025-02-05",
                "1040.00",
                "4260.00"
              ],
              [
                1003,
                "2025-02-22",
                "850.00",
                "5110.00"
              ],
              [
                1005,
                "2025-04-04",
                "4000.00",
                "9110.00"
              ],
              [
                1007,
                "2025-05-08",
                "570.00",
                "9680.00"
              ],
              [
                1008,
                "2025-06-15",
                "2650.00",
                "12330.00"
              ],
              [
                1010,
                "2025-07-20",
                "230.00",
                "12560.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "08-3",
          "title": {
            "en": "LAG & LEAD — Comparing Consecutive Orders",
            "fa": "مقایسه با ردیف قبلی با LAG"
          },
          "desc": {
            "en": "Compare each customer's completed order against their previous completed order using PARTITION BY CustomerId.",
            "fa": "مقایسه مبلغ هر سفارش با سفارش قبلی همان مشتری با LAG و PARTITION BY."
          },
          "minVersion": "SQL Server 2012+",
          "sql": "SELECT\n    CustomerId,\n    OrderId,\n    OrderDate,\n    TotalAmount,\n    LAG(TotalAmount) OVER (PARTITION BY CustomerId ORDER BY OrderDate, OrderId) AS PrevOrderAmount,\n    TotalAmount - LAG(TotalAmount) OVER (PARTITION BY CustomerId ORDER BY OrderDate, OrderId) AS DiffFromPrev\nFROM dbo.Orders\nWHERE Status = 'Completed'\nORDER BY CustomerId, OrderDate, OrderId;",
          "result": {
            "columns": [
              "CustomerId",
              "OrderId",
              "OrderDate",
              "TotalAmount",
              "PrevOrderAmount",
              "DiffFromPrev"
            ],
            "rows": [
              [
                1,
                1001,
                "2025-01-18",
                "3220.00",
                null,
                null
              ],
              [
                1,
                1003,
                "2025-02-22",
                "850.00",
                "3220.00",
                "-2370.00"
              ],
              [
                2,
                1002,
                "2025-02-05",
                "1040.00",
                null,
                null
              ],
              [
                3,
                1010,
                "2025-07-20",
                "230.00",
                null,
                null
              ],
              [
                4,
                1005,
                "2025-04-04",
                "4000.00",
                null,
                null
              ],
              [
                4,
                1008,
                "2025-06-15",
                "2650.00",
                "4000.00",
                "-1350.00"
              ],
              [
                5,
                1007,
                "2025-05-08",
                "570.00",
                null,
                null
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "08-4",
          "title": {
            "en": "FIRST_VALUE & LAST_VALUE (With Proper Frame)",
            "fa": "اولین و آخرین مقدار هر گروه با FIRST_VALUE و LAST_VALUE"
          },
          "desc": {
            "en": "Without ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING, LAST_VALUE only sees up to the current row! Always specify the full frame.",
            "fa": "اگر UNBOUNDED FOLLOWING را ننویسید، LAST_VALUE فقط تا ردیف جاری را می‌بیند. برای گرفتن آخرین مقدار کل Partition باید Frame کامل را بنویسید."
          },
          "minVersion": "SQL Server 2012+",
          "sql": "SELECT\n    Category,\n    ProductName,\n    UnitPrice,\n    FIRST_VALUE(ProductName) OVER (\n        PARTITION BY Category ORDER BY UnitPrice DESC\n    ) AS MostExpensiveInCat,\n    LAST_VALUE(ProductName) OVER (\n        PARTITION BY Category ORDER BY UnitPrice DESC\n        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\n    ) AS CheapestInCat\nFROM dbo.Products\nORDER BY Category, UnitPrice DESC;",
          "result": {
            "columns": [
              "Category",
              "ProductName",
              "UnitPrice",
              "MostExpensiveInCat",
              "CheapestInCat"
            ],
            "rows": [
              [
                "Accessories",
                "Mechanical Keyboard",
                "140.00",
                "Mechanical Keyboard",
                "USB-C Dock"
              ],
              [
                "Accessories",
                "USB-C Dock",
                "110.00",
                "Mechanical Keyboard",
                "USB-C Dock"
              ],
              [
                "Electronics",
                "Pro Laptop 15",
                "1400.00",
                "Pro Laptop 15",
                "4K Monitor 27"
              ],
              [
                "Electronics",
                "4K Monitor 27",
                "520.00",
                "Pro Laptop 15",
                "4K Monitor 27"
              ],
              [
                "Software",
                "Team License",
                "300.00",
                "Team License",
                "Legacy Addon"
              ],
              [
                "Software",
                "Legacy Addon",
                "95.00",
                "Team License",
                "Legacy Addon"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "08-5",
          "title": {
            "en": "Top-1 Per Group with ROW_NUMBER + CTE",
            "fa": "انتخاب اولین ردیف هر گروه با ROW_NUMBER"
          },
          "desc": {
            "en": "Pick the single highest-value completed order for each customer using ROW_NUMBER partitioned by CustomerId.",
            "fa": "بزرگ‌ترین سفارش Completed هر مشتری، با ترکیب CTE و ROW_NUMBER."
          },
          "minVersion": null,
          "sql": "WITH RankedOrders AS (\n    SELECT\n        CustomerId,\n        OrderId,\n        OrderDate,\n        TotalAmount,\n        ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY TotalAmount DESC, OrderId ASC) AS rn\n    FROM dbo.Orders\n    WHERE Status = 'Completed'\n)\nSELECT c.FullName, r.OrderId, r.OrderDate, r.TotalAmount\nFROM RankedOrders AS r\nINNER JOIN dbo.Customers AS c ON c.CustomerId = r.CustomerId\nWHERE r.rn = 1\nORDER BY r.TotalAmount DESC;",
          "result": {
            "columns": [
              "FullName",
              "OrderId",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                "Negin Cloud",
                1005,
                "2025-04-04",
                "4000.00"
              ],
              [
                "Parsa Tech",
                1001,
                "2025-01-18",
                "3220.00"
              ],
              [
                "Khorasan Retail",
                1002,
                "2025-02-05",
                "1040.00"
              ],
              [
                "Sina Studio",
                1007,
                "2025-05-08",
                "570.00"
              ],
              [
                "Arash Rahimi",
                1010,
                "2025-07-20",
                "230.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "09-apply-operator",
      "num": 9,
      "track": "intermediate",
      "title": {
        "en": "CROSS APPLY & OUTER APPLY",
        "fa": "CROSS APPLY & OUTER APPLY"
      },
      "summary": {
        "en": "Invoke a correlated table expression per outer row for clean top-N-per-group queries and reusable computed expressions.",
        "fa": "اجرای یک کوئری برای هر ردیف؛ مناسب برای گرفتن N ردیف اول هر گروه و تعریف ستون محاسبه‌شده‌ای که چند جا استفاده می‌شود."
      },
      "scriptFile": "scripts/09-apply-operator.sql",
      "examples": [
        {
          "id": "09-1",
          "title": {
            "en": "CROSS APPLY — Latest Order Per Customer",
            "fa": "CROSS APPLY برای آخرین سفارش هر مشتری"
          },
          "desc": {
            "en": "CROSS APPLY works like INNER JOIN: customers with no orders (Darya Labs) are excluded.",
            "fa": "CROSS APPLY مثل INNER JOIN عمل می‌کند، پس مشتری‌هایی که هیچ سفارشی ندارند (مثل Darya Labs) در خروجی نمی‌آیند."
          },
          "minVersion": null,
          "sql": "SELECT\n    c.CustomerId,\n    c.FullName,\n    latest.OrderId,\n    latest.OrderDate,\n    latest.TotalAmount\nFROM dbo.Customers AS c\nCROSS APPLY (\n    SELECT TOP (1) o.OrderId, o.OrderDate, o.TotalAmount\n    FROM dbo.Orders AS o\n    WHERE o.CustomerId = c.CustomerId\n    ORDER BY o.OrderDate DESC, o.OrderId DESC\n) AS latest\nORDER BY c.CustomerId;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "OrderId",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                1,
                "Parsa Tech",
                1009,
                "2025-07-02",
                "1540.00"
              ],
              [
                2,
                "Khorasan Retail",
                1006,
                "2025-04-19",
                "630.00"
              ],
              [
                3,
                "Arash Rahimi",
                1010,
                "2025-07-20",
                "230.00"
              ],
              [
                4,
                "Negin Cloud",
                1008,
                "2025-06-15",
                "2650.00"
              ],
              [
                5,
                "Sina Studio",
                1007,
                "2025-05-08",
                "570.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "09-2",
          "title": {
            "en": "OUTER APPLY — Preserving Customers Without Orders",
            "fa": "OUTER APPLY برای نگه داشتن مشتری‌های بدون سفارش"
          },
          "desc": {
            "en": "OUTER APPLY works like LEFT JOIN: Darya Labs stays in the result with NULL order columns.",
            "fa": "OUTER APPLY مثل LEFT JOIN است؛ مشتری بدون سفارش هم در خروجی می‌ماند و ستون‌های سفارشش NULL می‌شود."
          },
          "minVersion": null,
          "sql": "SELECT\n    c.CustomerId,\n    c.FullName,\n    latest.OrderId,\n    latest.TotalAmount\nFROM dbo.Customers AS c\nOUTER APPLY (\n    SELECT TOP (1) o.OrderId, o.TotalAmount\n    FROM dbo.Orders AS o\n    WHERE o.CustomerId = c.CustomerId\n    ORDER BY o.OrderDate DESC, o.OrderId DESC\n) AS latest\nORDER BY c.CustomerId;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "OrderId",
              "TotalAmount"
            ],
            "rows": [
              [
                1,
                "Parsa Tech",
                1009,
                "1540.00"
              ],
              [
                2,
                "Khorasan Retail",
                1006,
                "630.00"
              ],
              [
                3,
                "Arash Rahimi",
                1010,
                "230.00"
              ],
              [
                4,
                "Negin Cloud",
                1008,
                "2650.00"
              ],
              [
                5,
                "Sina Studio",
                1007,
                "570.00"
              ],
              [
                6,
                "Darya Labs",
                null,
                null
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "09-3",
          "title": {
            "en": "CROSS APPLY (VALUES ...) for Reusable Calculations",
            "fa": "تعریف ستون محاسبه‌شده با CROSS APPLY (VALUES ...)"
          },
          "desc": {
            "en": "Avoid repeating the same formula in SELECT, WHERE, and ORDER BY by defining it once in a VALUES expression.",
            "fa": "به جای تکرار یک فرمول در SELECT و WHERE و ORDER BY، آن را یک بار داخل CROSS APPLY (VALUES ...) تعریف کنید."
          },
          "minVersion": null,
          "sql": "SELECT\n    p.ProductName,\n    p.UnitPrice,\n    p.StockQty,\n    calc.InventoryValue\nFROM dbo.Products AS p\nCROSS APPLY (\n    VALUES (p.UnitPrice * p.StockQty)\n) AS calc(InventoryValue)\nWHERE calc.InventoryValue >= 10000\nORDER BY calc.InventoryValue DESC;",
          "result": {
            "columns": [
              "ProductName",
              "UnitPrice",
              "StockQty",
              "InventoryValue"
            ],
            "rows": [
              [
                "Team License",
                "300.00",
                999,
                "299700.00"
              ],
              [
                "Pro Laptop 15",
                "1400.00",
                25,
                "35000.00"
              ],
              [
                "4K Monitor 27",
                "520.00",
                40,
                "20800.00"
              ],
              [
                "Mechanical Keyboard",
                "140.00",
                90,
                "12600.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "10-pivot-and-conditional-aggregation",
      "num": 10,
      "track": "intermediate",
      "title": {
        "en": "PIVOT, UNPIVOT & Conditional Aggregation",
        "fa": "PIVOT, UNPIVOT & CASE WHEN"
      },
      "summary": {
        "en": "Turn row categories into columns with conditional SUM(CASE WHEN ...) and T-SQL PIVOT, or normalize columns back into rows with UNPIVOT.",
        "fa": "تبدیل مقدارهای ردیف‌ها به ستون با SUM(CASE WHEN ...) یا PIVOT، و برگرداندن ستون‌ها به ردیف با UNPIVOT."
      },
      "scriptFile": "scripts/10-pivot-and-conditional-aggregation.sql",
      "examples": [
        {
          "id": "10-1",
          "title": {
            "en": "Conditional Aggregation (Flexible Alternative to PIVOT)",
            "fa": "SUM با CASE WHEN (جایگزین منعطف PIVOT)"
          },
          "desc": {
            "en": "Conditional aggregation works across every SQL dialect and lets you compute multiple metrics (counts + sums) in one pass.",
            "fa": "این روش در همه دیتابیس‌ها کار می‌کند و می‌شود چند محاسبه (تعداد و جمع) را در یک کوئری انجام داد."
          },
          "minVersion": null,
          "sql": "SELECT\n    c.Tier,\n    SUM(CASE WHEN o.Status = 'Completed' THEN o.TotalAmount ELSE 0 END) AS CompletedSales,\n    SUM(CASE WHEN o.Status = 'Pending'   THEN o.TotalAmount ELSE 0 END) AS PendingSales,\n    SUM(CASE WHEN o.Status = 'Cancelled' THEN o.TotalAmount ELSE 0 END) AS CancelledSales\nFROM dbo.Customers AS c\nLEFT JOIN dbo.Orders AS o ON o.CustomerId = c.CustomerId\nGROUP BY c.Tier\nORDER BY CompletedSales DESC;",
          "result": {
            "columns": [
              "Tier",
              "CompletedSales",
              "PendingSales",
              "CancelledSales"
            ],
            "rows": [
              [
                "Enterprise",
                "10720.00",
                "1540.00",
                "0.00"
              ],
              [
                "Business",
                "1610.00",
                "630.00",
                "0.00"
              ],
              [
                "Standard",
                "230.00",
                "0.00",
                "140.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "10-2",
          "title": {
            "en": "T-SQL PIVOT Operator",
            "fa": "PIVOT در T-SQL"
          },
          "desc": {
            "en": "Pivot order counts by sales employee and order status. Always feed PIVOT a derived table containing only the needed columns.",
            "fa": "تعداد سفارش‌های هر کارشناس فروش به تفکیک Status. همیشه فقط ستون‌های لازم را از طریق یک Derived Table به PIVOT بدهید."
          },
          "minVersion": null,
          "sql": "SELECT EmployeeId, [Completed], [Pending], [Cancelled]\nFROM (\n    SELECT EmployeeId, Status, OrderId\n    FROM dbo.Orders\n) AS src\nPIVOT (\n    COUNT(OrderId)\n    FOR Status IN ([Completed], [Pending], [Cancelled])\n) AS pvt\nORDER BY EmployeeId;",
          "result": {
            "columns": [
              "EmployeeId",
              "Completed",
              "Pending",
              "Cancelled"
            ],
            "rows": [
              [
                6,
                5,
                1,
                0
              ],
              [
                7,
                2,
                1,
                1
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "10-3",
          "title": {
            "en": "UNPIVOT — Columns Back to Key-Value Rows",
            "fa": "تبدیل ستون‌ها به ردیف با UNPIVOT"
          },
          "desc": {
            "en": "Turn Salary and Bonus columns into normalized PayType / Amount rows. Note that UNPIVOT skips NULL values automatically.",
            "fa": "ستون‌های Salary و Bonus به ردیف‌های PayType و Amount تبدیل می‌شوند. نکته: UNPIVOT مقدارهای NULL را خودکار حذف می‌کند."
          },
          "minVersion": null,
          "sql": "SELECT EmployeeId, FirstName, PayType, Amount\nFROM (\n    SELECT EmployeeId, FirstName, Salary, Bonus\n    FROM dbo.Employees\n    WHERE EmployeeId IN (1, 4)\n) AS src\nUNPIVOT (\n    Amount FOR PayType IN (Salary, Bonus)\n) AS u\nORDER BY EmployeeId, PayType DESC;",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "PayType",
              "Amount"
            ],
            "rows": [
              [
                1,
                "Sara",
                "Salary",
                "9500.00"
              ],
              [
                1,
                "Sara",
                "Bonus",
                "1500.00"
              ],
              [
                4,
                "Reza",
                "Salary",
                "6800.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "11-date-string-and-type-functions",
      "num": 11,
      "track": "intermediate",
      "title": {
        "en": "Date, String & Safe Type Conversion",
        "fa": "توابع تاریخ، رشته و تبدیل نوع"
      },
      "summary": {
        "en": "Work cleanly with dates (EOMONTH, DATETRUNC), parse strings with STRING_SPLIT, and avoid runtime conversion crashes with TRY_CAST.",
        "fa": "کار با تاریخ (EOMONTH و DATETRUNC)، جدا کردن بخش‌های یک رشته با STRING_SPLIT و تبدیل نوع بدون خطا با TRY_CAST."
      },
      "scriptFile": "scripts/11-date-string-and-type-functions.sql",
      "examples": [
        {
          "id": "11-1",
          "title": {
            "en": "Monthly Bucketing with EOMONTH & DATETRUNC",
            "fa": "گروه‌بندی ماهانه با EOMONTH و DATETRUNC"
          },
          "desc": {
            "en": "Group completed sales by month end using EOMONTH (SQL Server 2012+). On SQL Server 2022+, DATETRUNC(month, OrderDate) returns the first day of the month cleanly.",
            "fa": "فروش Completed هر ماه، گروه‌بندی‌شده با EOMONTH که آخرین روز ماه را برمی‌گرداند (از SQL Server 2012). از SQL Server 2022 تابع DATETRUNC(month, OrderDate) هم هست که روز اول ماه را برمی‌گرداند."
          },
          "minVersion": "SQL Server 2012+ (EOMONTH) / 2022+ (DATETRUNC)",
          "sql": "SELECT\n    EOMONTH(OrderDate) AS MonthEnd,\n    COUNT(*) AS OrderCount,\n    SUM(TotalAmount) AS MonthlyRevenue\nFROM dbo.Orders\nWHERE Status = 'Completed'\nGROUP BY EOMONTH(OrderDate)\nORDER BY MonthEnd;",
          "result": {
            "columns": [
              "MonthEnd",
              "OrderCount",
              "MonthlyRevenue"
            ],
            "rows": [
              [
                "2025-01-31",
                1,
                "3220.00"
              ],
              [
                "2025-02-28",
                2,
                "1890.00"
              ],
              [
                "2025-04-30",
                1,
                "4000.00"
              ],
              [
                "2025-05-31",
                1,
                "570.00"
              ],
              [
                "2025-06-30",
                1,
                "2650.00"
              ],
              [
                "2025-07-31",
                1,
                "230.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "11-2",
          "title": {
            "en": "Safe Conversion with TRY_CAST / TRY_CONVERT",
            "fa": "تبدیل نوع بدون خطا با TRY_CAST و TRY_CONVERT"
          },
          "desc": {
            "en": "Unlike CAST, TRY_CAST returns NULL instead of throwing an error when an input string cannot be converted.",
            "fa": "برخلاف CAST، اگر متن قابل تبدیل نباشد TRY_CAST به جای خطا NULL برمی‌گرداند."
          },
          "minVersion": "SQL Server 2012+",
          "sql": "SELECT\n    v.RawInput,\n    TRY_CAST(v.RawInput AS DECIMAL(10,2)) AS ParsedNumber\nFROM (VALUES ('1450.50'), ('N/A'), ('320'), ('12x')) AS v(RawInput);",
          "result": {
            "columns": [
              "RawInput",
              "ParsedNumber"
            ],
            "rows": [
              [
                "1450.50",
                "1450.50"
              ],
              [
                "N/A",
                null
              ],
              [
                "320",
                "320.00"
              ],
              [
                "12x",
                null
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "11-3",
          "title": {
            "en": "Splitting Delimited Strings with STRING_SPLIT",
            "fa": "جدا کردن رشته با STRING_SPLIT"
          },
          "desc": {
            "en": "Turn a comma-separated SKU list into rows and join against Products. Pass 1 as the third argument on SQL Server 2022+ to include the ordinal position.",
            "fa": "لیست SKU که با ویرگول جدا شده‌اند به ردیف تبدیل و به Products وصل می‌شود. در SQL Server 2022 با دادن 1 به عنوان آرگومان سوم، شماره ترتیب هر بخش را هم می‌گیرید."
          },
          "minVersion": "SQL Server 2016+ (ordinal: 2022+)",
          "sql": "DECLARE @SkuList VARCHAR(100) = 'EL-101,AC-201,SW-301';\n\nSELECT p.ProductId, p.Sku, p.ProductName, p.UnitPrice\nFROM STRING_SPLIT(@SkuList, ',') AS s\nINNER JOIN dbo.Products AS p ON p.Sku = TRIM(s.value)\nORDER BY p.ProductId;",
          "result": {
            "columns": [
              "ProductId",
              "Sku",
              "ProductName",
              "UnitPrice"
            ],
            "rows": [
              [
                1,
                "EL-101",
                "Pro Laptop 15",
                "1400.00"
              ],
              [
                3,
                "AC-201",
                "Mechanical Keyboard",
                "140.00"
              ],
              [
                5,
                "SW-301",
                "Team License",
                "300.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "12-dml-output-and-merge",
      "num": 12,
      "track": "objects",
      "title": {
        "en": "DML, OUTPUT Clause & MERGE",
        "fa": "تغییر داده، OUTPUT و MERGE"
      },
      "summary": {
        "en": "Capture inserted/deleted rows atomically with OUTPUT, update via JOIN, and upsert cleanly with MERGE (while respecting its locking caveats).",
        "fa": "گرفتن مقدار قبل و بعد تغییر با OUTPUT، آپدیت با JOIN، و Insert یا Update با MERGE."
      },
      "scriptFile": "scripts/12-dml-output-and-merge.sql",
      "examples": [
        {
          "id": "12-1",
          "title": {
            "en": "UPDATE with OUTPUT Clause (Audit Before/After)",
            "fa": "UPDATE همراه با OUTPUT (مقدار قبل و بعد)"
          },
          "desc": {
            "en": "Return old and new values in the same statement using deleted and inserted. The output goes INTO a table variable, because OUTPUT without INTO fails when the table has an enabled trigger.",
            "fa": "مقدار قدیمی و جدید در همان دستور با deleted و inserted برمی‌گردد. خروجی داخل یک Table Variable ریخته می‌شود (OUTPUT ... INTO)، چون اگر جدول Trigger فعال داشته باشد، OUTPUT بدون INTO خطا می‌دهد."
          },
          "minVersion": null,
          "sql": "BEGIN TRAN;\n\n-- OUTPUT without INTO fails (Msg 334) when the target table has an enabled trigger,\n-- such as the audit trigger from Chapter 18. OUTPUT ... INTO a table variable works either way.\nDECLARE @UpdatedOrders TABLE (\n    OrderId     INT           NOT NULL,\n    OldStatus   NVARCHAR(20)  NULL,\n    NewStatus   NVARCHAR(20)  NULL,\n    TotalAmount DECIMAL(12,2) NOT NULL\n);\n\nUPDATE dbo.Orders\nSET Status = 'Completed'\nOUTPUT\n    inserted.OrderId,\n    deleted.Status  AS OldStatus,\n    inserted.Status AS NewStatus,\n    inserted.TotalAmount\nINTO @UpdatedOrders (OrderId, OldStatus, NewStatus, TotalAmount)\nWHERE Status = 'Pending';\n\nSELECT OrderId, OldStatus, NewStatus, TotalAmount\nFROM @UpdatedOrders\nORDER BY OrderId;\n\nROLLBACK TRAN; -- Rolled back so sample data stays intact",
          "result": {
            "columns": [
              "OrderId",
              "OldStatus",
              "NewStatus",
              "TotalAmount"
            ],
            "rows": [
              [
                1006,
                "Pending",
                "Completed",
                "630.00"
              ],
              [
                1009,
                "Pending",
                "Completed",
                "1540.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "12-2",
          "title": {
            "en": "UPDATE ... FROM JOIN",
            "fa": "UPDATE ... FROM همراه با JOIN"
          },
          "desc": {
            "en": "Add 250.00 to the bonus of active employees in the Backend department using T-SQL's UPDATE ... FROM syntax.",
            "fa": "اضافه کردن ۲۵۰ به Bonus کارمندهای فعال دپارتمان Backend با JOIN در دستور UPDATE."
          },
          "minVersion": null,
          "sql": "BEGIN TRAN;\n\nDECLARE @UpdatedBonus TABLE (\n    EmployeeId INT           NOT NULL,\n    FirstName  NVARCHAR(40)  NOT NULL,\n    OldBonus   DECIMAL(10,2) NULL,\n    NewBonus   DECIMAL(10,2) NULL\n);\n\nUPDATE e\nSET e.Bonus = COALESCE(e.Bonus, 0) + 250.00\nOUTPUT\n    inserted.EmployeeId,\n    inserted.FirstName,\n    deleted.Bonus  AS OldBonus,\n    inserted.Bonus AS NewBonus\nINTO @UpdatedBonus (EmployeeId, FirstName, OldBonus, NewBonus)\nFROM dbo.Employees AS e\nINNER JOIN dbo.Departments AS d ON d.DepartmentId = e.DepartmentId\nWHERE d.DepartmentName = 'Backend' AND e.IsActive = 1;\n\nSELECT EmployeeId, FirstName, OldBonus, NewBonus\nFROM @UpdatedBonus\nORDER BY EmployeeId;\n\nROLLBACK TRAN; -- Rolled back so sample data stays intact",
          "result": {
            "columns": [
              "EmployeeId",
              "FirstName",
              "OldBonus",
              "NewBonus"
            ],
            "rows": [
              [
                3,
                "Mina",
                "600.00",
                "850.00"
              ],
              [
                4,
                "Reza",
                null,
                "250.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "12-3",
          "title": {
            "en": "Upsert with MERGE (With HOLDLOCK)",
            "fa": "Insert یا Update با MERGE (همراه HOLDLOCK)"
          },
          "desc": {
            "en": "Synchronize incoming product prices into dbo.Products. Always include WITH (HOLDLOCK) on the target in concurrent environments to avoid race conditions, and terminate MERGE with a semicolon.",
            "fa": "همگام کردن لیست جدید محصولات با جدول Products. در محیط‌هایی که چند کاربر همزمان کار می‌کنند، برای جلوگیری از Race Condition روی جدول مقصد WITH (HOLDLOCK) بگذارید و آخر MERGE سمی‌کالن بنویسید."
          },
          "minVersion": null,
          "sql": "BEGIN TRAN;\n\nDECLARE @MergeResult TABLE (\n    MergeAction VARCHAR(10)   NOT NULL,\n    ProductId   INT           NOT NULL,\n    Sku         VARCHAR(20)   NOT NULL,\n    UnitPrice   DECIMAL(10,2) NOT NULL\n);\n\nWITH IncomingProducts(ProductId, Sku, ProductName, Category, UnitPrice, StockQty) AS (\n    SELECT 3, 'AC-201', N'Mechanical Keyboard', N'Accessories', 155.00, 100\n    UNION ALL\n    SELECT 7, 'AC-203', N'Wireless Mouse',      N'Accessories',  65.00,  80\n)\nMERGE dbo.Products WITH (HOLDLOCK) AS tgt\nUSING IncomingProducts AS src\n    ON tgt.ProductId = src.ProductId\nWHEN MATCHED THEN\n    UPDATE SET tgt.UnitPrice = src.UnitPrice, tgt.StockQty = src.StockQty\nWHEN NOT MATCHED BY TARGET THEN\n    INSERT (ProductId, Sku, ProductName, Category, UnitPrice, StockQty, IsDiscontinued)\n    VALUES (src.ProductId, src.Sku, src.ProductName, src.Category, src.UnitPrice, src.StockQty, 0)\nOUTPUT $action, inserted.ProductId, inserted.Sku, inserted.UnitPrice\nINTO @MergeResult (MergeAction, ProductId, Sku, UnitPrice);\n\nSELECT MergeAction, ProductId, Sku, UnitPrice\nFROM @MergeResult\nORDER BY ProductId;\n\nROLLBACK TRAN; -- Rolled back so sample data stays intact",
          "result": {
            "columns": [
              "MergeAction",
              "ProductId",
              "Sku",
              "UnitPrice"
            ],
            "rows": [
              [
                "UPDATE",
                3,
                "AC-201",
                "155.00"
              ],
              [
                "INSERT",
                7,
                "AC-203",
                "65.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "13-constraints-and-data-integrity",
      "num": 13,
      "track": "objects",
      "title": {
        "en": "Constraints & Data Integrity",
        "fa": "Constraints & Data Integrity"
      },
      "summary": {
        "en": "Enforce business rules inside the database with CHECK, UNIQUE, FOREIGN KEY, DEFAULT, and filtered unique indexes for nullable columns.",
        "fa": "کنترل داده‌ها داخل دیتابیس با CHECK، UNIQUE، FOREIGN KEY و DEFAULT، و Unique Index فیلترشده برای ستون‌هایی که NULL دارند."
      },
      "scriptFile": "scripts/13-constraints-and-data-integrity.sql",
      "examples": [
        {
          "id": "13-1",
          "title": {
            "en": "CHECK, DEFAULT & FOREIGN KEY Constraints",
            "fa": "CHECK, DEFAULT & FOREIGN KEY"
          },
          "desc": {
            "en": "Name constraints explicitly so error logs and migrations stay readable. CHECK constraints prevent invalid prices or negative quantities.",
            "fa": "اگر برای هر Constraint اسم مشخص بگذارید، پیدا کردنش در خطاها و Migration راحت‌تر است. در دمو، Status مقدار DEFAULT را می‌گیرد و CHECK مبلغ منفی را رد می‌کند."
          },
          "minVersion": null,
          "sql": "DROP TABLE IF EXISTS dbo.Invoices;\nGO\n\nCREATE TABLE dbo.Invoices (\n    InvoiceId   INT IDENTITY(1,1) NOT NULL,\n    OrderId     INT               NOT NULL,\n    Amount      DECIMAL(12,2)     NOT NULL,\n    Status      NVARCHAR(20)      NOT NULL CONSTRAINT DF_Invoices_Status DEFAULT ('Draft'),\n    IssuedAt    DATETIME2         NOT NULL CONSTRAINT DF_Invoices_IssuedAt DEFAULT (SYSUTCDATETIME()),\n    CONSTRAINT PK_Invoices PRIMARY KEY CLUSTERED (InvoiceId),\n    CONSTRAINT FK_Invoices_Orders FOREIGN KEY (OrderId) REFERENCES dbo.Orders(OrderId),\n    CONSTRAINT CK_Invoices_Amount CHECK (Amount > 0),\n    CONSTRAINT CK_Invoices_Status CHECK (Status IN ('Draft', 'Issued', 'Paid', 'Void'))\n);\nGO\n\n-- Demo: Status gets its DEFAULT value\nINSERT INTO dbo.Invoices (OrderId, Amount)\nVALUES (1001, 3220.00), (1002, 1040.00);\n\nSELECT InvoiceId, OrderId, Amount, Status\nFROM dbo.Invoices\nORDER BY InvoiceId;\n\n-- Demo: the CHECK constraint rejects a negative amount\nBEGIN TRY\n    INSERT INTO dbo.Invoices (OrderId, Amount) VALUES (1003, -50.00);\nEND TRY\nBEGIN CATCH\n    SELECT ERROR_NUMBER() AS ErrorNumber, ERROR_MESSAGE() AS ErrorMessage;\nEND CATCH;\n\n-- Clean up the demo rows (dbo.Invoices itself stays, empty)\nDELETE FROM dbo.Invoices;",
          "result": {
            "columns": [
              "InvoiceId",
              "OrderId",
              "Amount",
              "Status"
            ],
            "rows": [
              [
                1,
                1001,
                "3220.00",
                "Draft"
              ],
              [
                2,
                1002,
                "1040.00",
                "Draft"
              ]
            ]
          },
          "extraResults": [
            {
              "columns": [
                "ErrorNumber",
                "ErrorMessage"
              ],
              "rows": [
                [
                  547,
                  "The INSERT statement conflicted with the CHECK constraint \"CK_Invoices_Amount\". The conflict occurred in database \"CommerceGuideDB\", table \"dbo.Invoices\", column 'Amount'."
                ]
              ]
            }
          ],
          "note": {
            "en": "Creates dbo.Invoices with named PK, FK, DEFAULT, and CHECK constraints. The demo rows are deleted at the end.",
            "fa": "جدول dbo.Invoices با Constraint از نوع PK، FK، DEFAULT و CHECK ساخته می‌شود. ردیف‌های دمو در آخر پاک می‌شوند."
          },
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "13-2",
          "title": {
            "en": "Filtered UNIQUE Index for Nullable Emails",
            "fa": "Unique Index فیلترشده برای ایمیل‌های NULL"
          },
          "desc": {
            "en": "In SQL Server, a standard UNIQUE constraint allows only a single NULL. A filtered unique index enforces uniqueness only on non-NULL emails.",
            "fa": "در SQL Server، UNIQUE معمولی فقط یک NULL قبول می‌کند. Unique Index فیلترشده (WHERE Email IS NOT NULL) اجازه می‌دهد چند مشتری ایمیل NULL داشته باشند، ولی ایمیل‌های ثبت‌شده تکراری نشوند."
          },
          "minVersion": null,
          "sql": "DROP INDEX IF EXISTS UX_Customers_Email_NotNull ON dbo.Customers;\nGO\n\nCREATE UNIQUE NONCLUSTERED INDEX UX_Customers_Email_NotNull\nON dbo.Customers (Email)\nWHERE Email IS NOT NULL;\nGO\n\n-- Demo: show the index and its filter\nSELECT name AS IndexName, is_unique AS IsUnique, has_filter AS HasFilter, filter_definition AS FilterDefinition\nFROM sys.indexes\nWHERE object_id = OBJECT_ID(N'dbo.Customers')\n  AND name = N'UX_Customers_Email_NotNull';",
          "result": {
            "columns": [
              "IndexName",
              "IsUnique",
              "HasFilter",
              "FilterDefinition"
            ],
            "rows": [
              [
                "UX_Customers_Email_NotNull",
                1,
                1,
                "([Email] IS NOT NULL)"
              ]
            ]
          },
          "note": {
            "en": "The output shows the index and its filter from sys.indexes.",
            "fa": "خروجی، تعریف Index و Filter آن را از sys.indexes نشان می‌دهد."
          },
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "14-views-and-indexed-views",
      "num": 14,
      "track": "objects",
      "title": {
        "en": "Views & Indexed Views",
        "fa": "Views & Indexed Views"
      },
      "summary": {
        "en": "Encapsulate reusable joins in standard views, protect underlying schemas with SCHEMABINDING, and materialize aggregates with indexed views.",
        "fa": "یک بار نوشتن کوئری‌های تکراری JOIN در View، جلوگیری از تغییر جدول‌های زیرین با SCHEMABINDING، و ذخیره نتیجه گزارش‌ها با Indexed View."
      },
      "scriptFile": "scripts/14-views-and-indexed-views.sql",
      "examples": [
        {
          "id": "14-1",
          "title": {
            "en": "Standard View for Reporting",
            "fa": "View ساده برای گزارش"
          },
          "desc": {
            "en": "Expose a clean, reusable completed-sales view without duplicating JOIN logic across application queries.",
            "fa": "یک View برای گزارش فروش‌های Completed، تا این JOIN در کوئری‌های برنامه تکرار نشود."
          },
          "minVersion": "SQL Server 2016 SP1+ (CREATE OR ALTER)",
          "sql": "CREATE OR ALTER VIEW dbo.vw_CompletedOrderSummary\nAS\nSELECT\n    o.OrderId,\n    o.OrderDate,\n    c.FullName AS CustomerName,\n    c.City,\n    e.FirstName + ' ' + e.LastName AS SalesRep,\n    o.TotalAmount\nFROM dbo.Orders AS o\nINNER JOIN dbo.Customers AS c ON c.CustomerId = o.CustomerId\nINNER JOIN dbo.Employees AS e ON e.EmployeeId = o.EmployeeId\nWHERE o.Status = 'Completed';\nGO\n\nSELECT TOP (4) OrderId, CustomerName, SalesRep, TotalAmount\nFROM dbo.vw_CompletedOrderSummary\nORDER BY TotalAmount DESC;",
          "result": {
            "columns": [
              "OrderId",
              "CustomerName",
              "SalesRep",
              "TotalAmount"
            ],
            "rows": [
              [
                1005,
                "Negin Cloud",
                "Omid Tehrani",
                "4000.00"
              ],
              [
                1001,
                "Parsa Tech",
                "Omid Tehrani",
                "3220.00"
              ],
              [
                1008,
                "Negin Cloud",
                "Omid Tehrani",
                "2650.00"
              ],
              [
                1002,
                "Khorasan Retail",
                "Omid Tehrani",
                "1040.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "14-2",
          "title": {
            "en": "Indexed View (Materialized Aggregation)",
            "fa": "Indexed View با SCHEMABINDING"
          },
          "desc": {
            "en": "An indexed view requires WITH SCHEMABINDING, two-part table names (dbo.Table), and COUNT_BIG(*) when using GROUP BY.",
            "fa": "برای ساخت Indexed View باید WITH SCHEMABINDING و اسم دوقسمتی جدول (dbo.Table) را بنویسید و اگر GROUP BY دارید از COUNT_BIG(*) استفاده کنید."
          },
          "minVersion": null,
          "sql": "DROP VIEW IF EXISTS dbo.vw_CustomerSalesAgg; -- dropping the view also drops its index\nGO\n\nCREATE VIEW dbo.vw_CustomerSalesAgg\nWITH SCHEMABINDING\nAS\nSELECT\n    o.CustomerId,\n    COUNT_BIG(*) AS OrderCount,\n    SUM(o.TotalAmount) AS TotalRevenue\nFROM dbo.Orders AS o\nWHERE o.Status = 'Completed'\nGROUP BY o.CustomerId;\nGO\n\nCREATE UNIQUE CLUSTERED INDEX IX_vw_CustomerSalesAgg\nON dbo.vw_CustomerSalesAgg (CustomerId);\nGO\n\nSELECT CustomerId, OrderCount, TotalRevenue\nFROM dbo.vw_CustomerSalesAgg WITH (NOEXPAND)\nORDER BY TotalRevenue DESC;",
          "result": {
            "columns": [
              "CustomerId",
              "OrderCount",
              "TotalRevenue"
            ],
            "rows": [
              [
                4,
                "2",
                "6650.00"
              ],
              [
                1,
                "2",
                "4070.00"
              ],
              [
                2,
                "1",
                "1040.00"
              ],
              [
                5,
                "1",
                "570.00"
              ],
              [
                3,
                "1",
                "230.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "15-stored-procedures",
      "num": 15,
      "track": "objects",
      "title": {
        "en": "Stored Procedures",
        "fa": "Stored Procedures"
      },
      "summary": {
        "en": "Write parameterized stored procedures with SET NOCOUNT ON, optional filters, and OUTPUT parameters.",
        "fa": "نوشتن Stored Procedure با پارامتر ورودی و خروجی (OUTPUT)، فیلترهای اختیاری و SET NOCOUNT ON."
      },
      "scriptFile": "scripts/15-stored-procedures.sql",
      "examples": [
        {
          "id": "15-1",
          "title": {
            "en": "Parameterized Procedure with Optional Filters",
            "fa": "Stored Procedure با فیلترهای اختیاری"
          },
          "desc": {
            "en": "SET NOCOUNT ON suppresses extra 'rows affected' network messages. Use OPTION (RECOMPILE) when optional parameters cause parameter-sniffing plan skew.",
            "fa": "SET NOCOUNT ON پیام‌های اضافه «rows affected» را حذف می‌کند. برای فیلترهای اختیاری، OPTION (RECOMPILE) جلوی مشکل Parameter Sniffing را می‌گیرد."
          },
          "minVersion": "SQL Server 2016 SP1+ (CREATE OR ALTER)",
          "sql": "CREATE OR ALTER PROCEDURE dbo.usp_GetOrdersByFilter\n    @CustomerId INT = NULL,\n    @Status     NVARCHAR(20) = NULL\nAS\nBEGIN\n    SET NOCOUNT ON;\n\n    SELECT OrderId, CustomerId, OrderDate, Status, TotalAmount\n    FROM dbo.Orders\n    WHERE (@CustomerId IS NULL OR CustomerId = @CustomerId)\n      AND (@Status     IS NULL OR Status = @Status)\n    ORDER BY OrderDate DESC, OrderId DESC\n    OPTION (RECOMPILE);\nEND;\nGO\n\nEXEC dbo.usp_GetOrdersByFilter @CustomerId = 1, @Status = N'Completed';",
          "result": {
            "columns": [
              "OrderId",
              "CustomerId",
              "OrderDate",
              "Status",
              "TotalAmount"
            ],
            "rows": [
              [
                1003,
                1,
                "2025-02-22",
                "Completed",
                "850.00"
              ],
              [
                1001,
                1,
                "2025-01-18",
                "Completed",
                "3220.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "15-2",
          "title": {
            "en": "Stored Procedure with OUTPUT Parameter",
            "fa": "برگرداندن مقدار با پارامتر OUTPUT"
          },
          "desc": {
            "en": "Return a scalar summary value to the caller via an OUTPUT parameter without needing a separate result set.",
            "fa": "برگرداندن یک مقدار (مثل جمع خرید یک مشتری) به فراخواننده با پارامتر OUTPUT، بدون Result Set جدا."
          },
          "minVersion": null,
          "sql": "CREATE OR ALTER PROCEDURE dbo.usp_GetCustomerCompletedTotal\n    @CustomerId INT,\n    @TotalSpend DECIMAL(12,2) OUTPUT\nAS\nBEGIN\n    SET NOCOUNT ON;\n\n    SELECT @TotalSpend = COALESCE(SUM(TotalAmount), 0)\n    FROM dbo.Orders\n    WHERE CustomerId = @CustomerId\n      AND Status = 'Completed';\nEND;\nGO\n\nDECLARE @Spend DECIMAL(12,2);\nEXEC dbo.usp_GetCustomerCompletedTotal @CustomerId = 4, @TotalSpend = @Spend OUTPUT;\nSELECT 4 AS CustomerId, @Spend AS CompletedTotal;",
          "result": {
            "columns": [
              "CustomerId",
              "CompletedTotal"
            ],
            "rows": [
              [
                4,
                "6650.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "16-functions",
      "num": 16,
      "track": "objects",
      "title": {
        "en": "User-Defined Functions (iTVF vs Scalar UDF)",
        "fa": "Functions (iTVF & Scalar UDF)"
      },
      "summary": {
        "en": "Prefer Inline Table-Valued Functions (iTVFs) because SQL Server inlines them into the calling query plan; understand Scalar UDF overhead and SQL Server 2019 inlining.",
        "fa": "چرا Inline Table-Valued Function معمولاً انتخاب بهتری است، و فرقش با Scalar UDF و Scalar UDF Inlining در SQL Server 2019."
      },
      "scriptFile": "scripts/16-functions.sql",
      "examples": [
        {
          "id": "16-1",
          "title": {
            "en": "Inline Table-Valued Function (iTVF — Recommended)",
            "fa": "Inline Table-Valued Function (iTVF)"
          },
          "desc": {
            "en": "An iTVF has a single RETURN (SELECT ...) statement, behaves like a parameterized view, and pairs naturally with CROSS APPLY.",
            "fa": "iTVF فقط یک دستور RETURN (SELECT ...) دارد، مثل یک View با پارامتر داخل Plan کوئری قرار می‌گیرد و با CROSS APPLY خوب کار می‌کند."
          },
          "minVersion": null,
          "sql": "CREATE OR ALTER FUNCTION dbo.ufn_GetCustomerOrderStats(@CustomerId INT)\nRETURNS TABLE\nAS\nRETURN (\n    SELECT\n        COUNT(*) AS CompletedCount,\n        COALESCE(SUM(TotalAmount), 0) AS CompletedRevenue\n    FROM dbo.Orders\n    WHERE CustomerId = @CustomerId\n      AND Status = 'Completed'\n);\nGO\n\nSELECT c.CustomerId, c.FullName, s.CompletedCount, s.CompletedRevenue\nFROM dbo.Customers AS c\nCROSS APPLY dbo.ufn_GetCustomerOrderStats(c.CustomerId) AS s\nORDER BY s.CompletedRevenue DESC, c.CustomerId ASC;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "CompletedCount",
              "CompletedRevenue"
            ],
            "rows": [
              [
                4,
                "Negin Cloud",
                2,
                "6650.00"
              ],
              [
                1,
                "Parsa Tech",
                2,
                "4070.00"
              ],
              [
                2,
                "Khorasan Retail",
                1,
                "1040.00"
              ],
              [
                5,
                "Sina Studio",
                1,
                "570.00"
              ],
              [
                3,
                "Arash Rahimi",
                1,
                "230.00"
              ],
              [
                6,
                "Darya Labs",
                0,
                "0.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "16-2",
          "title": {
            "en": "Scalar UDF & SQL Server 2019 Inlining Note",
            "fa": "Scalar UDF و نکته Performance"
          },
          "desc": {
            "en": "Historically, scalar UDFs ran row-by-row and blocked parallelism. SQL Server 2019 introduced Scalar UDF Inlining for eligible functions, though iTVFs remain the safest predictable choice.",
            "fa": "قبلاً Scalar UDF ردیف‌به‌ردیف اجرا می‌شد و جلوی Parallelism را می‌گرفت. از SQL Server 2019 قابلیت Scalar UDF Inlining برای بعضی از توابع اضافه شد، ولی iTVF هنوز انتخاب مطمئن‌تری است."
          },
          "minVersion": "Scalar UDF Inlining: SQL Server 2019+",
          "sql": "CREATE OR ALTER FUNCTION dbo.ufn_CalcNetCompensation(\n    @Salary DECIMAL(10,2),\n    @Bonus  DECIMAL(10,2)\n)\nRETURNS DECIMAL(10,2)\nWITH SCHEMABINDING\nAS\nBEGIN\n    RETURN @Salary + COALESCE(@Bonus, 0);\nEND;\nGO\n\nSELECT TOP (4)\n    FirstName,\n    Salary,\n    Bonus,\n    dbo.ufn_CalcNetCompensation(Salary, Bonus) AS TotalPay\nFROM dbo.Employees\nORDER BY TotalPay DESC, EmployeeId ASC;",
          "result": {
            "columns": [
              "FirstName",
              "Salary",
              "Bonus",
              "TotalPay"
            ],
            "rows": [
              [
                "Sara",
                "9500.00",
                "1500.00",
                "11000.00"
              ],
              [
                "Ali",
                "8200.00",
                "1000.00",
                "9200.00"
              ],
              [
                "Mina",
                "6800.00",
                "600.00",
                "7400.00"
              ],
              [
                "Reza",
                "6800.00",
                null,
                "6800.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "17-temp-tables-and-table-variables",
      "num": 17,
      "track": "objects",
      "title": {
        "en": "Temp Tables (#Temp) vs Table Variables (@Table)",
        "fa": "Temp Table (#Temp) vs Table Variable (@Table)"
      },
      "summary": {
        "en": "Choose #Temp tables when you need statistics, indexes, and accurate row estimates; use @Table variables for small sets or data that must survive ROLLBACK.",
        "fa": "برای داده‌های بیشتر که Index و Statistics لازم دارند از #Temp استفاده کنید، و برای داده‌های کم یا لاگی که باید بعد از ROLLBACK بماند از Table Variable."
      },
      "scriptFile": "scripts/17-temp-tables-and-table-variables.sql",
      "examples": [
        {
          "id": "17-1",
          "title": {
            "en": "Local Temp Table (#Temp) with Index",
            "fa": "Temp Table محلی (#Temp) با Primary Key"
          },
          "desc": {
            "en": "#Temp tables live in tempdb, support full column statistics and nonclustered indexes, and are scoped to the current session.",
            "fa": "جدول‌های #Temp در tempdb ساخته می‌شوند، Statistics و Index دارند و فقط در همان Session دیده می‌شوند."
          },
          "minVersion": null,
          "sql": "DROP TABLE IF EXISTS #TopCustomers;\n\nCREATE TABLE #TopCustomers (\n    CustomerId INT PRIMARY KEY,\n    TotalSpend DECIMAL(12,2) NOT NULL\n);\n\nINSERT INTO #TopCustomers (CustomerId, TotalSpend)\nSELECT CustomerId, SUM(TotalAmount)\nFROM dbo.Orders\nWHERE Status = 'Completed'\nGROUP BY CustomerId\nHAVING SUM(TotalAmount) >= 1000;\n\nSELECT c.FullName, t.TotalSpend\nFROM #TopCustomers AS t\nINNER JOIN dbo.Customers AS c ON c.CustomerId = t.CustomerId\nORDER BY t.TotalSpend DESC;",
          "result": {
            "columns": [
              "FullName",
              "TotalSpend"
            ],
            "rows": [
              [
                "Negin Cloud",
                "6650.00"
              ],
              [
                "Parsa Tech",
                "4070.00"
              ],
              [
                "Khorasan Retail",
                "1040.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "17-2",
          "title": {
            "en": "Table Variable (@Table) Surviving ROLLBACK",
            "fa": "Table Variable (@Table) بعد از ROLLBACK"
          },
          "desc": {
            "en": "Table variables do not participate in user transactions — which makes them useful for capturing audit/error details before rolling back.",
            "fa": "محتوای Table Variable با ROLLBACK برنمی‌گردد؛ برای همین می‌شود قبل از Rollback جزئیات خطا یا لاگ را در آن نگه داشت."
          },
          "minVersion": null,
          "sql": "DECLARE @AuditBuffer TABLE (\n    EventNote NVARCHAR(100) NOT NULL\n);\n\nBEGIN TRAN;\n    INSERT INTO @AuditBuffer (EventNote) VALUES (N'Attempted price update');\nROLLBACK TRAN;\n\n-- Still returns 1 row even after ROLLBACK!\nSELECT EventNote FROM @AuditBuffer;",
          "result": {
            "columns": [
              "EventNote"
            ],
            "rows": [
              [
                "Attempted price update"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "18-triggers",
      "num": 18,
      "track": "objects",
      "title": {
        "en": "Triggers (Set-Based Audit & Soft Delete)",
        "fa": "Triggers (Audit Log & Soft Delete)"
      },
      "summary": {
        "en": "Always write triggers as set-based operations over inserted/deleted — never assume only one row was modified.",
        "fa": "Trigger در SQL Server برای هر دستور اجرا می‌شود، نه برای هر ردیف؛ پس همیشه آن را طوری بنویسید که با چند ردیف در inserted و deleted درست کار کند."
      },
      "scriptFile": "scripts/18-triggers.sql",
      "examples": [
        {
          "id": "18-1",
          "title": {
            "en": "Set-Based AFTER UPDATE Audit Trigger",
            "fa": "Trigger از نوع AFTER UPDATE برای ثبت تغییر Status"
          },
          "desc": {
            "en": "Logs every order whose Status actually changed into dbo.OrderAuditLog, even when an UPDATE modifies multiple rows at once.",
            "fa": "وقتی Status یک یا چند سفارش در یک دستور عوض شود، این Trigger فقط سفارش‌هایی را که Status آن‌ها واقعاً تغییر کرده در OrderAuditLog ثبت می‌کند. دمو دو سفارش Pending را تغییر می‌دهد و بعد ROLLBACK می‌کند."
          },
          "minVersion": null,
          "sql": "CREATE OR ALTER TRIGGER dbo.trg_Orders_AuditStatus\nON dbo.Orders\nAFTER UPDATE\nAS\nBEGIN\n    SET NOCOUNT ON;\n\n    IF NOT UPDATE(Status)\n        RETURN;\n\n    INSERT INTO dbo.OrderAuditLog (OrderId, ActionType, OldStatus, NewStatus)\n    SELECT\n        i.OrderId,\n        'STATUS_CHANGE',\n        d.Status,\n        i.Status\n    FROM inserted AS i\n    INNER JOIN deleted AS d ON d.OrderId = i.OrderId\n    WHERE i.Status <> d.Status;\nEND;\nGO\n\n-- Demo: change the status of two orders and see what the trigger logged\nBEGIN TRAN;\n\nUPDATE dbo.Orders\nSET Status = 'Completed'\nWHERE Status = 'Pending';\n\nSELECT OrderId, ActionType, OldStatus, NewStatus\nFROM dbo.OrderAuditLog\nORDER BY OrderId;\n\nROLLBACK TRAN; -- undoes the status change and the log rows",
          "result": {
            "columns": [
              "OrderId",
              "ActionType",
              "OldStatus",
              "NewStatus"
            ],
            "rows": [
              [
                1006,
                "STATUS_CHANGE",
                "Pending",
                "Completed"
              ],
              [
                1009,
                "STATUS_CHANGE",
                "Pending",
                "Completed"
              ]
            ]
          },
          "note": {
            "en": "Set-based trigger — safely handles 0, 1, or 10,000 updated rows in a single statement.",
            "fa": "این Trigger با ۰، ۱ یا چند ردیف در یک UPDATE درست کار می‌کند."
          },
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "18-2",
          "title": {
            "en": "INSTEAD OF DELETE for Soft Deletes",
            "fa": "Trigger از نوع INSTEAD OF DELETE برای Soft Delete"
          },
          "desc": {
            "en": "Intercepts DELETE statements on dbo.Products and marks IsDiscontinued = 1 instead of removing rows referenced by OrderItems.",
            "fa": "DELETE روی جدول Products را می‌گیرد و به جای حذف ردیف، IsDiscontinued را ۱ می‌کند. دمو یک محصول را DELETE می‌کند و بعد ROLLBACK می‌کند."
          },
          "minVersion": null,
          "sql": "CREATE OR ALTER TRIGGER dbo.trg_Products_SoftDelete\nON dbo.Products\nINSTEAD OF DELETE\nAS\nBEGIN\n    SET NOCOUNT ON;\n\n    UPDATE p\n    SET p.IsDiscontinued = 1\n    FROM dbo.Products AS p\n    INNER JOIN deleted AS d ON d.ProductId = p.ProductId;\nEND;\nGO\n\n-- Demo: DELETE does not remove the product, it only sets IsDiscontinued = 1\nBEGIN TRAN;\n\nDELETE FROM dbo.Products\nWHERE ProductId = 4;\n\nSELECT ProductId, Sku, ProductName, IsDiscontinued\nFROM dbo.Products\nORDER BY ProductId;\n\nROLLBACK TRAN; -- restores IsDiscontinued",
          "result": {
            "columns": [
              "ProductId",
              "Sku",
              "ProductName",
              "IsDiscontinued"
            ],
            "rows": [
              [
                1,
                "EL-101",
                "Pro Laptop 15",
                0
              ],
              [
                2,
                "EL-102",
                "4K Monitor 27",
                0
              ],
              [
                3,
                "AC-201",
                "Mechanical Keyboard",
                0
              ],
              [
                4,
                "AC-202",
                "USB-C Dock",
                1
              ],
              [
                5,
                "SW-301",
                "Team License",
                0
              ],
              [
                6,
                "SW-302",
                "Legacy Addon",
                1
              ]
            ]
          },
          "note": {
            "en": "Converts hard DELETE attempts into IsDiscontinued = 1 updates.",
            "fa": "DELETE روی محصول به جای حذف، آن را IsDiscontinued = 1 می‌کند."
          },
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "19-transactions-and-isolation",
      "num": 19,
      "track": "performance",
      "title": {
        "en": "Transactions, Savepoints & Isolation Levels",
        "fa": "Transaction, Savepoint & Isolation Level"
      },
      "summary": {
        "en": "Keep multi-step writes atomic with XACT_ABORT ON, understand savepoints, and compare SQL Server isolation levels including RCSI.",
        "fa": "اجرای چند تغییر به صورت یکجا با XACT_ABORT ON، برگرداندن بخشی از تغییرات با Savepoint، و مقایسه انواع Isolation Level از جمله RCSI."
      },
      "scriptFile": "scripts/19-transactions-and-isolation.sql",
      "examples": [
        {
          "id": "19-1",
          "title": {
            "en": "Atomic Transaction with SET XACT_ABORT ON",
            "fa": "Transaction با SET XACT_ABORT ON و Savepoint"
          },
          "desc": {
            "en": "By default, some runtime errors only abort the single statement, leaving the transaction open. SET XACT_ABORT ON ensures the entire transaction rolls back cleanly.",
            "fa": "به صورت پیش‌فرض بعضی خطاها فقط همان دستور را متوقف می‌کنند و Transaction باز می‌ماند. با SET XACT_ABORT ON کل Transaction برمی‌گردد. ROLLBACK TRAN AfterStockUpdate فقط تغییر سفارش را برمی‌گرداند و تغییر موجودی می‌ماند؛ در آخر کل Transaction برمی‌گردد تا داده‌های نمونه دست نخورند."
          },
          "minVersion": null,
          "sql": "SET XACT_ABORT ON;\n\nBEGIN TRAN;\n    UPDATE dbo.Products\n    SET StockQty = StockQty - 1\n    WHERE ProductId = 1 AND StockQty >= 1;\n\n    SAVE TRAN AfterStockUpdate;\n\n    UPDATE dbo.Orders\n    SET Status = 'Completed'\n    WHERE OrderId = 1009;\n\n    -- Undo only the order update; the stock update stays\n    ROLLBACK TRAN AfterStockUpdate;\n\n    SELECT\n        (SELECT StockQty FROM dbo.Products WHERE ProductId = 1) AS Product1Stock,\n        (SELECT Status FROM dbo.Orders WHERE OrderId = 1009)    AS Order1009Status;\n\nROLLBACK TRAN; -- Rolled back so sample data stays intact\n\nSET XACT_ABORT OFF;",
          "result": {
            "columns": [
              "Product1Stock",
              "Order1009Status"
            ],
            "rows": [
              [
                24,
                "Pending"
              ]
            ]
          },
          "note": {
            "en": "The output shows the stock went down to 24 while order 1009 is still Pending, because that change was undone by the savepoint.",
            "fa": "خروجی نشان می‌دهد موجودی کم شده (۲۴) ولی Status سفارش 1009 هنوز Pending است، چون تغییر آن با Savepoint برگشته."
          },
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "19-2",
          "title": {
            "en": "SQL Server Isolation Levels Quick Reference",
            "fa": "مقایسه انواع Isolation Level در SQL Server"
          },
          "desc": {
            "en": "On-premises SQL Server uses locking READ COMMITTED by default. Azure SQL Database uses RCSI by default so readers don't block writers. SNAPSHOT only works after ALLOW_SNAPSHOT_ISOLATION is turned on for the database.",
            "fa": "در SQL Server پیش‌فرض READ COMMITTED است و با Lock کار می‌کند. Azure SQL Database به صورت پیش‌فرض از RCSI استفاده می‌کند تا خواندن و نوشتن جلوی هم را نگیرند. SNAPSHOT فقط وقتی کار می‌کند که ALLOW_SNAPSHOT_ISOLATION روی دیتابیس روشن باشد."
          },
          "minVersion": null,
          "sql": "-- Current isolation settings of this database\nSELECT\n    name AS DatabaseName,\n    snapshot_isolation_state_desc AS SnapshotIsolation,\n    is_read_committed_snapshot_on AS ReadCommittedSnapshot\nFROM sys.databases\nWHERE name = DB_NAME();\n\n-- What each isolation level prevents\nSELECT *\nFROM (VALUES\n    ('READ UNCOMMITTED', 'Possible',  'Possible',  'Possible',  'No shared locks'),\n    ('READ COMMITTED',   'Prevented', 'Possible',  'Possible',  'Short shared locks'),\n    ('RCSI',             'Prevented', 'Possible',  'Possible',  'Row versioning (tempdb)'),\n    ('REPEATABLE READ',  'Prevented', 'Prevented', 'Possible',  'Shared locks held until end of transaction'),\n    ('SERIALIZABLE',     'Prevented', 'Prevented', 'Prevented', 'Key-range locks'),\n    ('SNAPSHOT',         'Prevented', 'Prevented', 'Prevented', 'Row versioning (tempdb)')\n) AS v (IsolationLevel, DirtyRead, NonRepeatableRead, PhantomRead, Mechanism);\n\n-- SNAPSHOT isolation only works after it is allowed on the database:\n-- ALTER DATABASE CommerceGuideDB SET ALLOW_SNAPSHOT_ISOLATION ON;\n-- READ COMMITTED SNAPSHOT is also a database-level setting:\n-- ALTER DATABASE CommerceGuideDB SET READ_COMMITTED_SNAPSHOT ON;\n\n-- Session-level isolation example (needs ALLOW_SNAPSHOT_ISOLATION ON):\n-- SET TRANSACTION ISOLATION LEVEL SNAPSHOT;",
          "result": {
            "columns": [
              "DatabaseName",
              "SnapshotIsolation",
              "ReadCommittedSnapshot"
            ],
            "rows": [
              [
                "CommerceGuideDB",
                "OFF",
                0
              ]
            ]
          },
          "extraResults": [
            {
              "columns": [
                "IsolationLevel",
                "DirtyRead",
                "NonRepeatableRead",
                "PhantomRead",
                "Mechanism"
              ],
              "rows": [
                [
                  "READ UNCOMMITTED",
                  "Possible",
                  "Possible",
                  "Possible",
                  "No shared locks"
                ],
                [
                  "READ COMMITTED",
                  "Prevented",
                  "Possible",
                  "Possible",
                  "Short shared locks"
                ],
                [
                  "RCSI",
                  "Prevented",
                  "Possible",
                  "Possible",
                  "Row versioning (tempdb)"
                ],
                [
                  "REPEATABLE READ",
                  "Prevented",
                  "Prevented",
                  "Possible",
                  "Shared locks held until end of transaction"
                ],
                [
                  "SERIALIZABLE",
                  "Prevented",
                  "Prevented",
                  "Prevented",
                  "Key-range locks"
                ],
                [
                  "SNAPSHOT",
                  "Prevented",
                  "Prevented",
                  "Prevented",
                  "Row versioning (tempdb)"
                ]
              ]
            }
          ],
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "20-error-handling",
      "num": 20,
      "track": "performance",
      "title": {
        "en": "Error Handling (TRY...CATCH & THROW)",
        "fa": "مدیریت خطا با TRY...CATCH و THROW"
      },
      "summary": {
        "en": "Catch runtime failures, check XACT_STATE() before rolling back, and re-throw original error details cleanly with THROW.",
        "fa": "گرفتن خطاهای زمان اجرا، چک کردن XACT_STATE() قبل از Rollback، و برگرداندن خطا با THROW."
      },
      "scriptFile": "scripts/20-error-handling.sql",
      "examples": [
        {
          "id": "20-1",
          "title": {
            "en": "Production TRY...CATCH Pattern with XACT_STATE() & THROW",
            "fa": "TRY...CATCH همراه با XACT_STATE() و THROW"
          },
          "desc": {
            "en": "Check XACT_STATE() <> 0 before rolling back, and use a bare THROW; to re-raise the original error number, line, and message.",
            "fa": "قبل از ROLLBACK چک کنید XACT_STATE() <> 0 باشد. دستور THROW; بدون پارامتر، خطای اصلی را با همان شماره و شماره خط برمی‌گرداند."
          },
          "minVersion": "SQL Server 2012+ (THROW)",
          "sql": "SET XACT_ABORT ON;\n\nBEGIN TRY\n    BEGIN TRAN;\n        -- Simulated error: division by zero\n        SELECT 1 / 0 AS Impossible;\n    COMMIT TRAN;\nEND TRY\nBEGIN CATCH\n    IF XACT_STATE() <> 0\n        ROLLBACK TRAN;\n\n    SELECT\n        ERROR_NUMBER()  AS ErrorNum,\n        ERROR_SEVERITY() AS Severity,\n        ERROR_MESSAGE() AS ErrorMsg;\n    -- In production procedures, re-raise to the caller:\n    -- THROW;\nEND CATCH;",
          "result": {
            "columns": [
              "ErrorNum",
              "Severity",
              "ErrorMsg"
            ],
            "rows": [
              [
                8134,
                16,
                "Divide by zero error encountered."
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "20-2",
          "title": {
            "en": "Custom Business Validation Error with THROW",
            "fa": "خطای دلخواه با THROW"
          },
          "desc": {
            "en": "Custom error numbers must be 50000 or higher. THROW always uses severity 16. The error is caught in TRY...CATCH so the script runs to the end without an error.",
            "fa": "شماره خطاهای دلخواه باید ۵۰۰۰۰ یا بیشتر باشد. THROW همیشه Severity 16 دارد. خطا داخل TRY...CATCH گرفته می‌شود تا اسکریپت بدون خطا تا آخر اجرا شود."
          },
          "minVersion": "SQL Server 2012+",
          "sql": "DECLARE @OrderId INT = 1004;\nDECLARE @Status NVARCHAR(20);\n\nSELECT @Status = Status FROM dbo.Orders WHERE OrderId = @OrderId;\n\nBEGIN TRY\n    IF @Status = 'Cancelled'\n        THROW 50001, 'Cannot ship a cancelled order.', 1;\nEND TRY\nBEGIN CATCH\n    SELECT\n        ERROR_NUMBER() AS ErrorNum,\n        ERROR_STATE()  AS State,\n        ERROR_MESSAGE() AS ErrorMsg;\nEND CATCH;",
          "result": {
            "columns": [
              "ErrorNum",
              "State",
              "ErrorMsg"
            ],
            "rows": [
              [
                50001,
                1,
                "Cannot ship a cancelled order."
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "21-indexes-and-query-performance",
      "num": 21,
      "track": "performance",
      "title": {
        "en": "Indexes & Query Performance (SARGability)",
        "fa": "Index و Performance کوئری (SARGable)"
      },
      "summary": {
        "en": "Design covering and filtered indexes, eliminate Key Lookups, and write SARGable WHERE clauses so SQL Server uses Index Seeks instead of Scans.",
        "fa": "طراحی Covering Index و Filtered Index، حذف Key Lookup، و نوشتن شرط‌های SARGable تا SQL Server به جای Scan از Index Seek استفاده کند."
      },
      "scriptFile": "scripts/21-indexes-and-query-performance.sql",
      "examples": [
        {
          "id": "21-1",
          "title": {
            "en": "Covering Index with INCLUDE (Eliminating Key Lookups)",
            "fa": "Covering Index با INCLUDE (حذف Key Lookup)"
          },
          "desc": {
            "en": "Put filter/sort columns in the key and extra SELECT columns in INCLUDE so SQL Server satisfies the query from the index alone without touching the clustered index.",
            "fa": "ستون‌های فیلتر و مرتب‌سازی را در کلید Index و بقیه ستون‌های SELECT را در INCLUDE بگذارید تا کوئری فقط از خود Index جواب بگیرد."
          },
          "minVersion": null,
          "sql": "DROP INDEX IF EXISTS IX_Orders_Status_OrderDate ON dbo.Orders;\nGO\n\nCREATE NONCLUSTERED INDEX IX_Orders_Status_OrderDate\nON dbo.Orders (Status, OrderDate)\nINCLUDE (CustomerId, TotalAmount);\n\n-- Satisfied completely by an Index Seek on IX_Orders_Status_OrderDate:\nSELECT OrderId, CustomerId, OrderDate, TotalAmount\nFROM dbo.Orders\nWHERE Status = 'Completed'\n  AND OrderDate >= '2025-04-01'\n  AND OrderDate <  '2025-07-01'\nORDER BY OrderDate;",
          "result": {
            "columns": [
              "OrderId",
              "CustomerId",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                1005,
                4,
                "2025-04-04",
                "4000.00"
              ],
              [
                1007,
                5,
                "2025-05-08",
                "570.00"
              ],
              [
                1008,
                4,
                "2025-06-15",
                "2650.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "21-2",
          "title": {
            "en": "SARGable vs Non-SARGable Date Predicates",
            "fa": "شرط SARGable و تابع روی ستون Index شده"
          },
          "desc": {
            "en": "Wrapping an indexed column in YEAR(OrderDate) = 2025 forces a full scan. Rewriting it as a half-open range (>= and <) enables an Index Seek.",
            "fa": "اگر روی ستون Index شده تابع بگذارید، مثل YEAR(OrderDate) = 2025، SQL Server کل Index را Scan می‌کند. اگر آن را به یک بازه (>= و <) تبدیل کنید، Index Seek ممکن می‌شود."
          },
          "minVersion": null,
          "sql": "-- BAD (non-SARGable — prevents Index Seek on OrderDate):\n-- WHERE YEAR(OrderDate) = 2025 AND MONTH(OrderDate) = 2\n\n-- GOOD (SARGable — uses Index Seek on OrderDate):\nSELECT OrderId, CustomerId, OrderDate, TotalAmount\nFROM dbo.Orders\nWHERE OrderDate >= '2025-02-01'\n  AND OrderDate <  '2025-03-01'\nORDER BY OrderDate, OrderId;",
          "result": {
            "columns": [
              "OrderId",
              "CustomerId",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                1002,
                2,
                "2025-02-05",
                "1040.00"
              ],
              [
                1003,
                1,
                "2025-02-22",
                "850.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "21-3",
          "title": {
            "en": "Filtered Index for Active/Pending Queues",
            "fa": "Filtered Index برای سفارش‌های Pending"
          },
          "desc": {
            "en": "If most orders are Completed and your service only checks Pending orders, a filtered index stays small and fast.",
            "fa": "اگر بیشتر سفارش‌ها Completed باشند و سرویس شما فقط سفارش‌های Pending را چک کند، Filtered Index کوچک و سریع می‌ماند."
          },
          "minVersion": null,
          "sql": "DROP INDEX IF EXISTS IX_Orders_PendingOnly ON dbo.Orders;\nGO\n\nCREATE NONCLUSTERED INDEX IX_Orders_PendingOnly\nON dbo.Orders (OrderDate)\nINCLUDE (CustomerId, TotalAmount)\nWHERE Status = 'Pending';\n\n-- Measure logical reads & CPU time in SSMS / VS Code:\nSET STATISTICS IO, TIME ON;\nSELECT OrderId, CustomerId, OrderDate, TotalAmount\nFROM dbo.Orders\nWHERE Status = 'Pending'\nORDER BY OrderDate;",
          "result": {
            "columns": [
              "OrderId",
              "CustomerId",
              "OrderDate",
              "TotalAmount"
            ],
            "rows": [
              [
                1006,
                2,
                "2025-04-19",
                "630.00"
              ],
              [
                1009,
                1,
                "2025-07-02",
                "1540.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    },
    {
      "id": "22-json-in-sql-server",
      "num": 22,
      "track": "performance",
      "title": {
        "en": "Working with JSON in SQL Server",
        "fa": "کار با JSON در SQL Server"
      },
      "summary": {
        "en": "Read JSON fields with JSON_VALUE/JSON_QUERY, shred arrays into rows with OPENJSON, and serialize query results with FOR JSON PATH.",
        "fa": "خواندن مقدارهای JSON با JSON_VALUE و JSON_QUERY، تبدیل آرایه JSON به ردیف با OPENJSON، و خروجی JSON با FOR JSON PATH."
      },
      "scriptFile": "scripts/22-json-in-sql-server.sql",
      "examples": [
        {
          "id": "22-1",
          "title": {
            "en": "Extracting Scalars & Arrays with JSON_VALUE / JSON_QUERY",
            "fa": "خواندن مقدار با JSON_VALUE و آرایه با JSON_QUERY"
          },
          "desc": {
            "en": "JSON_VALUE extracts a scalar string/number; JSON_QUERY extracts an object or array. Cast JSON_VALUE when filtering numerically.",
            "fa": "JSON_VALUE یک مقدار (عدد یا رشته) برمی‌گرداند و JSON_QUERY یک Object یا آرایه. برای مقایسه عددی، خروجی JSON_VALUE را تبدیل نوع کنید."
          },
          "minVersion": "SQL Server 2016+",
          "sql": "SELECT\n    CustomerId,\n    FullName,\n    CAST(JSON_VALUE(MetadataJson, '$.creditLimit') AS INT) AS CreditLimit,\n    JSON_QUERY(MetadataJson, '$.tags') AS TagsJson\nFROM dbo.Customers\nWHERE CAST(JSON_VALUE(MetadataJson, '$.creditLimit') AS INT) >= 10000\nORDER BY CreditLimit DESC;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "CreditLimit",
              "TagsJson"
            ],
            "rows": [
              [
                4,
                "Negin Cloud",
                30000,
                "[\"b2b\",\"cloud\",\"priority\"]"
              ],
              [
                1,
                "Parsa Tech",
                25000,
                "[\"b2b\",\"priority\"]"
              ],
              [
                2,
                "Khorasan Retail",
                12000,
                "[\"retail\"]"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "22-2",
          "title": {
            "en": "Shredding JSON Arrays with CROSS APPLY OPENJSON",
            "fa": "تبدیل آرایه JSON به ردیف با CROSS APPLY OPENJSON"
          },
          "desc": {
            "en": "Expand each customer's tags array into relational rows to filter or aggregate by tag.",
            "fa": "آرایه tags هر مشتری به ردیف‌های جدا تبدیل می‌شود تا بشود بر اساس Tag فیلتر یا شمارش کرد."
          },
          "minVersion": "SQL Server 2016+",
          "sql": "SELECT\n    c.CustomerId,\n    c.FullName,\n    t.[value] AS Tag\nFROM dbo.Customers AS c\nCROSS APPLY OPENJSON(c.MetadataJson, '$.tags') AS t\nWHERE t.[value] = 'priority'\nORDER BY c.CustomerId;",
          "result": {
            "columns": [
              "CustomerId",
              "FullName",
              "Tag"
            ],
            "rows": [
              [
                1,
                "Parsa Tech",
                "priority"
              ],
              [
                4,
                "Negin Cloud",
                "priority"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "22-3",
          "title": {
            "en": "Typed Projection with OPENJSON ... WITH",
            "fa": "تبدیل JSON به ستون با OPENJSON ... WITH"
          },
          "desc": {
            "en": "Pass an explicit schema in the WITH clause to parse JSON payloads into typed SQL columns in one step.",
            "fa": "با تعریف ستون‌ها در WITH، ورودی JSON مستقیم به ستون‌های SQL با نوع مشخص تبدیل می‌شود."
          },
          "minVersion": "SQL Server 2016+",
          "sql": "DECLARE @Payload NVARCHAR(MAX) = N'[\n    {\"sku\":\"EL-101\",\"qty\":2},\n    {\"sku\":\"AC-201\",\"qty\":5}\n]';\n\nSELECT j.Sku, j.Qty, p.ProductName, j.Qty * p.UnitPrice AS LineTotal\nFROM OPENJSON(@Payload) WITH (\n    Sku VARCHAR(20) '$.sku',\n    Qty INT         '$.qty'\n) AS j\nINNER JOIN dbo.Products AS p ON p.Sku = j.Sku\nORDER BY p.ProductId;",
          "result": {
            "columns": [
              "Sku",
              "Qty",
              "ProductName",
              "LineTotal"
            ],
            "rows": [
              [
                "EL-101",
                2,
                "Pro Laptop 15",
                "2800.00"
              ],
              [
                "AC-201",
                5,
                "Mechanical Keyboard",
                "700.00"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        },
        {
          "id": "22-4",
          "title": {
            "en": "Serializing Query Results with FOR JSON PATH",
            "fa": "خروجی JSON با FOR JSON PATH"
          },
          "desc": {
            "en": "Serialize relational rows directly into a JSON array for APIs or logging without string concatenation.",
            "fa": "خروجی کوئری مستقیم به صورت آرایه JSON برمی‌گردد، مناسب برای API یا لاگ."
          },
          "minVersion": "SQL Server 2016+",
          "sql": "SELECT (\nSELECT TOP (2)\n    DepartmentId AS id,\n    DepartmentName AS name,\n    Budget AS budget\nFROM dbo.Departments\nORDER BY DepartmentId\nFOR JSON PATH\n) AS JsonOutput;",
          "result": {
            "columns": [
              "JsonOutput"
            ],
            "rows": [
              [
                "[{\"id\":1,\"name\":\"Executive\",\"budget\":500000.00},{\"id\":2,\"name\":\"Engineering\",\"budget\":900000.00}]"
              ]
            ]
          },
          "note": null,
          "verifiedBy": "sql-server-2022"
        }
      ]
    }
  ]
};
