import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { AppDataSource } from './config/database';
import { getNeo4jDriver, closeNeo4jDriver } from './config/neo4j';
import { initializeNeo4jSchema } from './models/neo4j/initSchema';
import routes from './routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'Solar System API is running' });
});

app.use('/api', routes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

const startServer = async () => {
  try {
    await AppDataSource.initialize();
    console.log('PostgreSQL connection established');

    const neo4jDriver = getNeo4jDriver();
    await neo4jDriver.verifyConnectivity();
    console.log('Neo4j connection established');


    await initializeNeo4jSchema();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} 🚀`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
};

const gracefulShutdown = async () => {
  console.log('Shutting down gracefully...');

  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
    console.log('PostgreSQL connection closed');
  }

  await closeNeo4jDriver();
  console.log('Neo4j connection closed');

  process.exit(0);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

startServer();
