const db = require('../util/database');

module.exports = class Parent {
  constructor(name, city, childrenCount, youngestChildAge) {
    this.name = name;
    this.city = city;
    this.childrenCount = childrenCount;
    this.youngestChildAge = youngestChildAge;
  }

  async save() {
    const [result] = await db.execute(
      'INSERT INTO parents (name, city, childrenCount, youngestChildAge) VALUES (?, ?, ?, ?)',
      [this.name, this.city, this.childrenCount, this.youngestChildAge]
    );
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM parents');
    return rows;
  }

  static async getWithToddlers() {
    const [rows] = await db.execute('SELECT * FROM parents WHERE youngestChildAge < 5');
    return rows;
  }
};