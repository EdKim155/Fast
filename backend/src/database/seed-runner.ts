import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { seedDatabase } from './seed';
import { User } from '../entities/user.entity';
import { Template } from '../entities/template.entity';
import { Order } from '../entities/order.entity';
import { GenerationJob } from '../entities/generation-job.entity';

dotenv.config();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'dedmoroz',
  entities: [User, Template, Order, GenerationJob],
  synchronize: true,
});

async function run() {
  try {
    await dataSource.initialize();
    console.log('Database connection established');

    await seedDatabase(dataSource);

    await dataSource.destroy();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
}

run();
