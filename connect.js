import mysql from "mysql";
import util from "util";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "test"
});

db.query = util.promisify(db.query).bind(db);
db.beginTransaction = util.promisify(db.beginTransaction).bind(db);
db.commit = util.promisify(db.commit).bind(db);
db.rollback = util.promisify(db.rollback).bind(db);

export default db;
