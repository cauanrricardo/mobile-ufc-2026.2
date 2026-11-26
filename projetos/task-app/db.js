import { openDatabaseAsync } from 'expo-sqlite';

let db = null;

export async function initDB() {
    db = await openDatabaseAsync('app.db');

    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tarefas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      concluida INTEGER DEFAULT 0
    );
  `);

    return db;
}
export async function adicionarTarefa(titulo) {
    await db.runAsync(
        "INSERT INTO tarefas (titulo) VALUES  (?)",
        [titulo]
    )
};