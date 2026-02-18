import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = (text, params) => pool.query(text, params);

export const initDb = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS incidents (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      service VARCHAR(100) NOT NULL,
      severity VARCHAR(10) NOT NULL CHECK (severity IN ('SEV1', 'SEV2', 'SEV3', 'SEV4')),
      status VARCHAR(20) NOT NULL CHECK (status IN ('OPEN', 'MITIGATED', 'RESOLVED')),
      owner VARCHAR(100),
      summary TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await query(`CREATE INDEX IF NOT EXISTS idx_incidents_service ON incidents(service)`);
  await query(`CREATE INDEX IF NOT EXISTS idx_incidents_severity ON incidents(severity)`);
  await query(`CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents(status)`);
  await query(`CREATE INDEX IF NOT EXISTS idx_incidents_created_at ON incidents(created_at DESC)`);
};

export default pool;
