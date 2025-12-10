//Tabelas e campos que serão utilizados

import { type SQLiteDatabase } from "expo-sqlite";

//database: recebe o nome do banco de dados 
export async function migrate(database: SQLiteDatabase) {
  //current_timestamp -> data e hora atual 
  await database.execAsync(`
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS turmas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        created_at timestamp NOT NULL DEFAULT current_timestamp,
        updated_at timestamp NOT NULL DEFAULT current_timestamp
      );
       
  `)

}