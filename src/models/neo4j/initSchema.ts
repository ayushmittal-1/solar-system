import { getNeo4jDriver } from '../../config/neo4j';
import { Neo4jConstraints, Neo4jIndexes } from './schema';

export async function initializeNeo4jSchema(): Promise<void> {
  const driver = getNeo4jDriver();
  const session = driver.session();

  try {
    console.log('Creating Neo4j constraints...');
    for (const constraint of Neo4jConstraints) {
      await session.run(constraint);
    }

    console.log('Creating Neo4j indexes...');
    for (const index of Neo4jIndexes) {
      await session.run(index);
    }

    console.log('Neo4j schema initialized successfully');
  } catch (error) {
    console.error('Error initializing Neo4j schema:', error);
    throw error;
  } finally {
    await session.close();
  }
}
