import { DATA_STORE_TABLES } from '../data/schema.js';

function createRecord(tableName, payload) {
  return {
    table: tableName,
    payload,
  };
}

function fetchRecord(tableName, id) {
  return {
    table: tableName,
    id,
  };
}

function listRecords(tableName, query = {}) {
  return {
    table: tableName,
    query,
  };
}

function updateRecord(tableName, id, payload) {
  return {
    table: tableName,
    id,
    payload,
  };
}

function deleteRecord(tableName, id) {
  return {
    table: tableName,
    id,
  };
}

export const dataStore = {
  tables: DATA_STORE_TABLES,
  createRecord,
  fetchRecord,
  listRecords,
  updateRecord,
  deleteRecord,
};
