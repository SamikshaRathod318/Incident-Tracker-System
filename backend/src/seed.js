import { query, initDb } from './db.js';

const services = ['Auth', 'Payments', 'Backend', 'Frontend', 'Database', 'API Gateway', 'Cache', 'Queue'];
const severities = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const statuses = ['OPEN', 'MITIGATED', 'RESOLVED'];
const owners = ['alice@team', 'bob@team', 'charlie@team', 'dev@team', 'ops@team', null];

const incidentTitles = [
  'Login Failure',
  'Payment Delay',
  'API Timeout',
  'UI Bug on Dashboard',
  'Database Issue',
  'Memory Leak',
  'High Latency',
  'Service Unavailable',
  'Connection Timeout',
  'Data Sync Error',
  'Cache Miss Rate High',
  'Queue Backlog',
  'SSL Certificate Expiring',
  'Disk Space Low',
  'CPU Spike',
  'Network Partition',
  'Rate Limit Exceeded',
  'Authentication Error',
  'Authorization Failure',
  'Deployment Failed'
];

const summaries = [
  'Users unable to authenticate causing service disruption',
  'Payment processing experiencing delays affecting transactions',
  'API requests timing out causing user experience issues',
  'Dashboard rendering incorrectly on mobile devices',
  'Database connection pool exhausted',
  'Memory usage increasing over time requiring restart',
  'Response times degraded across all endpoints',
  'Service returning 503 errors intermittently',
  'Upstream service connections timing out',
  'Data synchronization between services failing',
  null
];

const seed = async () => {
  try {
    await initDb();
    
    await query('DELETE FROM incidents');
    console.log('Cleared existing incidents');

    for (let i = 0; i < 200; i++) {
      const title = incidentTitles[Math.floor(Math.random() * incidentTitles.length)];
      const service = services[Math.floor(Math.random() * services.length)];
      const severity = severities[Math.floor(Math.random() * severities.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const owner = owners[Math.floor(Math.random() * owners.length)];
      const summary = summaries[Math.floor(Math.random() * summaries.length)];
      
      const daysAgo = Math.floor(Math.random() * 90);
      const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

      await query(
        `INSERT INTO incidents (title, service, severity, status, owner, summary, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $7)`,
        [title, service, severity, status, owner, summary, createdAt]
      );
    }

    console.log('Successfully seeded 200 incidents');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
