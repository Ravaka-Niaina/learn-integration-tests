import getDb from '../database';

export async function insertUser(name: string, email: string) {
  const db = await getDb();
  return db.run(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email]
  );
}

export async function findUserByEmail(email: string) {
  const db = await getDb();
  return db.get(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
}