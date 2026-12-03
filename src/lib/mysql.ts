import mysql from "mysql2/promise";

export const runtime = "nodejs";

export const db = mysql.createPool({
  socketPath: process.env.MYSQL_SOCKET,
  database: process.env.MYSQL_DATABASE,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
});
