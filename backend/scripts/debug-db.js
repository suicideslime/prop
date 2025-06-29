"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const pool = new pg_1.Pool({ connectionString: process.env.DATABASE_URL });
function debug() {
    return __awaiter(this, void 0, void 0, function* () {
        const dbRes = yield pool.query('SELECT current_database() as db, current_schema() as schema');
        console.log('Connected to DB:', dbRes.rows[0].db, 'Schema:', dbRes.rows[0].schema);
        const tables = yield pool.query(`SELECT table_schema, table_name FROM information_schema.tables WHERE table_type = 'BASE TABLE' AND table_schema NOT IN ('pg_catalog', 'information_schema') ORDER BY table_schema, table_name`);
        console.log('Tables visible to this connection:');
        for (const row of tables.rows) {
            console.log(`- ${row.table_schema}.${row.table_name}`);
        }
        yield pool.end();
    });
}
debug().catch((err) => {
    console.error('Debug error:', err);
    process.exit(1);
});
