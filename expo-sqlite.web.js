// Web-safe SQLite stub
console.warn('SQLite not available on web platform');

export default {
  openDatabaseAsync: () => {
    throw new Error('SQLite not available on web platform');
  }
};