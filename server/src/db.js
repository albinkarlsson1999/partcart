import path from 'node:path';
import fs from 'node:fs';
import Database from 'better-sqlite3';

const here = import.meta.dirname;
const initPath = path.join(here, '..', 'migrations', '001_init.sql')
const databasePath = path.join(here, '..', '..', 'data', 'partcart.db')

const db = new Database(databasePath);
db.pragma('foreign_keys = ON')

const initSql = fs.readFileSync(initPath, 'utf8');
db.exec(initSql);
export default db;