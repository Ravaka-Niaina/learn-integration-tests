import request from 'supertest';
import app from '../src/app';
import getDb from '../src/database';
import { expect, it, beforeAll, afterAll, describe, beforeEach, jest} from '@jest/globals';

import * as userRepository from '../src/repositories/user';

beforeAll(async () => {
  const db = await getDb();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    );
  `);
});

afterAll(async () => {
  const db = await getDb();

  await db.exec('DROP TABLE IF EXISTS users');
  await db.close();
});

describe('User API', () => {
  // Test creating a new user
  it('should create a user', async () => {
    const response = await request(app)
      .post('/users')
      .send({
        name: 'John Doe',
        email: 'john@example.com',
      });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe('John Doe');
    expect(response.body.email).toBe('john@example.com');
  });

  // Test retrieving a user by email
  it('should get a user by email', async () => {
    const db = await getDb();

    await db.run(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      ['Jane Doe', 'jane@example.com']
    );

    const response = await request(app)
      .get('/users/jane@example.com');

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Jane Doe');
    expect(response.body.email).toBe('jane@example.com');
  });

  // Test returning 404 if user not found
  it('should return 404 if user not found', async () => {
    const response = await request(app)
      .get('/users/nonexistent@example.com');

    expect(response.status).toBe(404);
  });
});

describe('User API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test creating a new user with a mock
  it('should create a user', async () => {
    jest.spyOn(userRepository, 'insertUser').mockResolvedValueOnce({
      name: 'John Doe',
      email: 'john@example.com',
    } as any);

    const response = await request(app)
      .post('/users')
      .send({
        name: 'John Doe',
        email: 'john@example.com',
      });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe('John Doe');
    expect(response.body.email).toBe('john@example.com');

    expect(userRepository.insertUser).toHaveBeenCalledWith(
      'John Doe',
      'john@example.com'
    );
    expect(userRepository.insertUser).toHaveBeenCalledTimes(1);
  });

  // Test retrieving a user by email with a mock
  it('should get a user by email', async () => {
    jest.spyOn(userRepository, 'findUserByEmail').mockResolvedValueOnce({
      name: 'Jane Doe',
      email: 'jane@example.com',
    });

    const response = await request(app)
      .get('/users/jane@example.com');

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Jane Doe');
    expect(response.body.email).toBe('jane@example.com');

    expect(userRepository.findUserByEmail).toHaveBeenCalledWith(
      'jane@example.com'
    );
    expect(userRepository.findUserByEmail).toHaveBeenCalledTimes(1);
  });

  // Test returning 404 if user not found
  it('should return 404 if user not found', async () => {
    jest.spyOn(userRepository, 'findUserByEmail').mockResolvedValueOnce(undefined);

    const response = await request(app)
      .get('/users/nonexistent@example.com');

    expect(response.status).toBe(404);

    expect(userRepository.findUserByEmail).toHaveBeenCalledWith(
      'nonexistent@example.com'
    );
    expect(userRepository.findUserByEmail).toHaveBeenCalledTimes(1);
  });
});