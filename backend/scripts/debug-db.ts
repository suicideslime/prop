import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function debug() {
  const dbRes = await pool.query('SELECT current_database() as db, current_schema() as schema');
  console.log('Connected to DB:', dbRes.rows[0].db, 'Schema:', dbRes.rows[0].schema);
  const tables = await pool.query(`SELECT table_schema, table_name FROM information_schema.tables WHERE table_type = 'BASE TABLE' AND table_schema NOT IN ('pg_catalog', 'information_schema') ORDER BY table_schema, table_name`);
  console.log('Tables visible to this connection:');
  for (const row of tables.rows) {
    console.log(`- ${row.table_schema}.${row.table_name}`);
  }
  await pool.end();
}

debug().catch((err) => {
  console.error('Debug error:', err);
  process.exit(1);
}); 