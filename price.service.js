const db = require("../db");

exports.getMarketPrice = async () => {
  try {
    // ดึง connection จาก pool แล้ว query
    const [rows] = await db.query(
      "SELECT price, date, day_number FROM market_price ORDER BY date DESC LIMIT 1"
    );

    if (!rows || rows.length === 0) {
      throw new Error("No market price found");
    }

    const latest = rows[0];

    return {
      current_day: latest.day_number,
      price: latest.price,
      date: latest.date
    };
  } catch (err) {
    console.error("DB error:", err);
    throw err;
  }
};

