const db = require('../util/database');

module.exports = class Sitter {
  constructor(name, city, hourlyRate, rating, experienceYears) {
    this.name = name;
    this.city = city;
    this.hourlyRate = hourlyRate;
    this.rating = rating;
    this.experienceYears = experienceYears;
  }

  async save() {
    const [result] = await db.execute(
      'INSERT INTO sitters (name, city, hourlyRate, rating, experienceYears) VALUES (?, ?, ?, ?, ?)',
      [this.name, this.city, this.hourlyRate, this.rating, this.experienceYears]
    );
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM sitters');
    return rows;
  }

  static async getAffordable() {
    const [rows] = await db.execute('SELECT * FROM sitters WHERE hourlyRate <= 70');
    return rows;
  }
};