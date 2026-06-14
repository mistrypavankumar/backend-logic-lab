import { SqlChallenge } from "@/lib/types";

// Runnable SQL practice — graded entirely in the browser via sql.js (SQLite in
// WASM). Every challenge shares one small "shop" schema so the tables stay
// familiar as the queries get harder. The grader runs the learner's SQL and the
// reference solution against fresh copies of this DB and compares the result of
// the LAST statement each produced (so multi-statement answers work too).
const SHOP_SCHEMA = `CREATE TABLE customers (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL
);
INSERT INTO customers (id, name, city) VALUES
  (1, 'Ana',   'Lisbon'),
  (2, 'Bruno', 'Porto'),
  (3, 'Carla', 'Lisbon'),
  (4, 'Diego', 'Madrid');

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  product     TEXT NOT NULL,
  amount      INTEGER NOT NULL   -- price in cents
);
INSERT INTO orders (id, customer_id, product, amount) VALUES
  (1, 1, 'Keyboard',  4500),
  (2, 1, 'Mouse',     2500),
  (3, 2, 'Monitor',  15000),
  (4, 3, 'Mouse',     2500),
  (5, 3, 'Laptop',   90000),
  (6, 4, 'Cable',      900);`;

export const sqlChallenges: SqlChallenge[] = [
  {
    id: "sq-select-all", slug: "select-all", title: "Select Everything",
    difficulty: "Beginner", category: "SQL Basics",
    problem:
      "Return every column of every row in the customers table. The warm-up that confirms the in-browser database runs your SQL.",
    schema: SHOP_SCHEMA,
    starterQuery: "-- select all columns from customers\nSELECT ",
    solutionQuery: "SELECT * FROM customers;",
    previewTables: ["customers"],
    hints: ["SELECT * means 'all columns'.", "SELECT * FROM customers;"],
    explanation:
      "SELECT * FROM customers returns all columns for all rows. The * is a shortcut for 'every column'; FROM names the table.",
    commonMistakes: ["Forgetting the FROM clause.", "Adding a WHERE that filters rows out — the task wants every row."],
  },
  {
    id: "sq-where", slug: "filter-where", title: "Filter with WHERE",
    difficulty: "Beginner", category: "Filtering",
    problem:
      "Return the name and city of every customer who lives in 'Lisbon'. Select only those two columns, in that order.",
    schema: SHOP_SCHEMA,
    starterQuery: "SELECT name, city\nFROM customers\nWHERE ;",
    solutionQuery: "SELECT name, city FROM customers WHERE city = 'Lisbon';",
    previewTables: ["customers"],
    hints: ["WHERE filters rows: WHERE city = 'Lisbon'.", "String literals use single quotes in SQL: 'Lisbon', not \"Lisbon\"."],
    explanation:
      "WHERE keeps only rows where the condition is true. SQL compares strings with single quotes and a single = (not == as in many languages).",
    commonMistakes: ["Using double quotes for the string (SQLite treats \"Lisbon\" as an identifier).", "Using == instead of =.", "Selecting * when only name and city were asked for."],
  },
  {
    id: "sq-order-by", slug: "sort-order-by", title: "Sort with ORDER BY",
    difficulty: "Beginner", category: "Sorting",
    problem:
      "List the product and amount of every order, most expensive first. Return the columns product, amount in that order.",
    schema: SHOP_SCHEMA,
    starterQuery: "SELECT product, amount\nFROM orders\nORDER BY ;",
    solutionQuery: "SELECT product, amount FROM orders ORDER BY amount DESC;",
    previewTables: ["orders"],
    ordered: true,
    hints: ["ORDER BY sorts the result; DESC = descending.", "ORDER BY amount DESC."],
    explanation:
      "ORDER BY amount DESC sorts rows from highest amount to lowest. Without DESC, the default is ascending (ASC).",
    commonMistakes: ["Forgetting DESC, so you get cheapest-first.", "Sorting by product instead of amount."],
  },
  {
    id: "sq-count", slug: "count-rows", title: "Count Rows",
    difficulty: "Beginner", category: "Aggregates",
    problem:
      "Return the total number of orders as a single column named total.",
    schema: SHOP_SCHEMA,
    starterQuery: "SELECT COUNT(*) AS total\nFROM ;",
    solutionQuery: "SELECT COUNT(*) AS total FROM orders;",
    previewTables: ["orders"],
    hints: ["COUNT(*) counts rows.", "Name the column with AS: COUNT(*) AS total."],
    explanation:
      "COUNT(*) is an aggregate: it collapses all rows into one number. AS total renames the output column so the result is labelled clearly.",
    commonMistakes: ["Forgetting AS total (the column ends up named COUNT(*)).", "Counting customers instead of orders."],
  },
  {
    id: "sq-group-by", slug: "group-by", title: "Group & Aggregate",
    difficulty: "Intermediate", category: "Grouping",
    problem:
      "For each customer_id, return how many orders they placed and their total spend. Columns: customer_id, order_count, total_amount.",
    schema: SHOP_SCHEMA,
    starterQuery: "SELECT customer_id,\n       COUNT(*) AS order_count,\n       SUM(amount) AS total_amount\nFROM orders\nGROUP BY ;",
    solutionQuery:
      "SELECT customer_id, COUNT(*) AS order_count, SUM(amount) AS total_amount FROM orders GROUP BY customer_id;",
    previewTables: ["orders"],
    hints: ["GROUP BY customer_id makes one row per customer.", "Aggregates (COUNT, SUM) then apply within each group."],
    explanation:
      "GROUP BY customer_id buckets the rows by customer; COUNT(*) and SUM(amount) are computed per bucket. Every non-aggregated column you SELECT must appear in GROUP BY.",
    commonMistakes: ["Selecting a column that's neither aggregated nor in GROUP BY.", "Forgetting the AS aliases for the two computed columns."],
  },
  {
    id: "sq-join", slug: "join-tables", title: "Join Two Tables",
    difficulty: "Intermediate", category: "Joins",
    problem:
      "For every order, return the customer's name and the product. Columns: name, product. (Join orders to customers on the id.)",
    schema: SHOP_SCHEMA,
    starterQuery: "SELECT c.name, o.product\nFROM orders o\nJOIN customers c ON ;",
    solutionQuery:
      "SELECT c.name, o.product FROM orders o JOIN customers c ON c.id = o.customer_id;",
    previewTables: ["customers", "orders"],
    hints: ["JOIN matches rows across tables via a key.", "The link is customers.id = orders.customer_id.", "Table aliases (orders o, customers c) keep it short."],
    explanation:
      "A JOIN stitches rows from two tables where the ON condition matches — here orders.customer_id = customers.id. This is how a foreign key turns an id into the real related row.",
    commonMistakes: ["Joining on the wrong columns (e.g. id = id).", "Omitting the ON clause, producing a cross join (every pair).", "Ambiguous column names without table aliases."],
  },
  {
    id: "sq-having", slug: "group-join-having", title: "Top Spenders (JOIN + GROUP BY + HAVING)",
    difficulty: "Advanced", category: "Joins",
    problem:
      "Total spend per customer NAME, but only customers who spent more than 5000 cents. Columns: name, total — highest total first.",
    schema: SHOP_SCHEMA,
    starterQuery:
      "SELECT c.name, SUM(o.amount) AS total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nGROUP BY c.id, c.name\nHAVING \nORDER BY ;",
    solutionQuery:
      "SELECT c.name, SUM(o.amount) AS total FROM orders o JOIN customers c ON c.id = o.customer_id GROUP BY c.id, c.name HAVING SUM(o.amount) > 5000 ORDER BY total DESC;",
    previewTables: ["customers", "orders"],
    ordered: true,
    hints: ["WHERE filters rows; HAVING filters GROUPS after aggregation.", "Filter on the aggregate: HAVING SUM(o.amount) > 5000.", "Then ORDER BY total DESC."],
    explanation:
      "This is the full pipeline: JOIN to bring names in, GROUP BY to bucket per customer, SUM to total each bucket, HAVING to filter the buckets by their aggregate, and ORDER BY to rank. HAVING is to groups what WHERE is to rows.",
    commonMistakes: ["Using WHERE SUM(...) > 5000 — aggregates can't go in WHERE; use HAVING.", "Grouping by name only when two customers could share a name (group by the id too).", "Forgetting ORDER BY total DESC."],
  },
  {
    id: "sq-index", slug: "create-index", title: "Create an Index",
    difficulty: "Intermediate", category: "Indexes",
    problem:
      "Lookups by customer_id scan every order. Create an index named idx_orders_customer on orders(customer_id), then SELECT its name from sqlite_master to confirm it exists (return the single column name).",
    schema: SHOP_SCHEMA,
    starterQuery:
      "-- 1) create the index (name it idx_orders_customer, on orders.customer_id)\nCREATE INDEX ;\n\n-- 2) confirm it exists (this SELECT is written for you)\nSELECT name\nFROM sqlite_master\nWHERE type = 'index' AND name = 'idx_orders_customer';",
    solutionQuery:
      "CREATE INDEX idx_orders_customer ON orders(customer_id); SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_orders_customer';",
    previewTables: ["orders"],
    hints: ["CREATE INDEX name ON table(column);", "sqlite_master is the catalog of every table/index.", "You can run several statements separated by ; — grading uses the last SELECT."],
    explanation:
      "An index is a sorted lookup structure on a column, turning a full-table scan into a fast seek — exactly what you'd add for a foreign key you filter/join on a lot. sqlite_master is SQLite's internal catalog, so selecting from it proves the index was created. (The trade-off: indexes speed reads but slow writes and use space.)",
    commonMistakes: ["Naming the index something other than idx_orders_customer.", "Indexing the wrong column.", "Only creating the index with no SELECT — the grader needs a result set to check."],
  },
];
