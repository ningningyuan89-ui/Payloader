// src/db/database.ts
import Dexie, { Table } from 'dexie';
import { Category, ManagedPayload } from '../types';

export class PayloaderDB extends Dexie {
  categories!: Table<Category, string>;
  payloads!: Table<ManagedPayload, string>;

  constructor() {
    super('PayloaderDB');
    this.version(1).stores({
      categories: 'id, name, nameEn, parentId, type, order, createdAt, updatedAt',
      payloads: 'id, categoryId, name, nameEn, tags, createdAt, updatedAt, isCustom, status, difficulty'
    });
  }
}

export const db = new PayloaderDB();
