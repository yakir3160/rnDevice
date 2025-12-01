import * as SQLite from 'expo-sqlite';

const dbConfig = async () => {
    try {
        const db = await SQLite.openDatabaseAsync('db.db');
        await db.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS locations (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, latitude FLOAT, longitude FLOAT);
        `);
        return true;
    } catch (error) {
        console.error('Database error: ', error);
        return false;
    }
}

export default dbConfig;