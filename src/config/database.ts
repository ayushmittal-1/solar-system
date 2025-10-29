import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { User } from '../entities/User';
import { Task } from '../entities/Task';
import { Meeting } from '../entities/Meeting';
import { Document } from '../entities/Document';
import { Message } from '../entities/Message';
import { Integration } from '../entities/Integration';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: true,
  logging: false,
  ssl: {
    rejectUnauthorized: false  
  },
  entities: [User, Task, Meeting, Document, Message, Integration],
  subscribers: [],
  migrations: [],
});
