CREATE TABLE IF NOT EXISTS projects (
    id INTEGER NOT NULL PRIMARY KEY,
    title TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS parts (
    id INTEGER NOT NULL PRIMARY KEY,
    name TEXT NOT NULL,
    store TEXT NOT NULL DEFAULT 'TME',
    symbol TEXT,
    project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
    checked INTEGER NOT NULL DEFAULT 0 CHECK (checked IN (0,1)),
    order_quantity INTEGER NOT NULL DEFAULT 1 CHECK (order_quantity > 0),
    status TEXT NOT NULL DEFAULT 'needed' CHECK (status IN ('needed', 'ordered', 'in_stock')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);