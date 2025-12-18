const visionAI = require("../services/vision.service");
const priceService = require("../services/price.service");


exports.analyze = async (req, res) => {
  try {
    // 1) รับรูป
    const imagePath = req.file.path;

    // 2) วิเคราะห์ความสุก
    const ripeness = await visionAI.predict(imagePath);

    // 3) ดึงราคาจาก DB
    const marketPrice = await priceService.getMarketPrice();

    // 4) ทำนายราคา
    const forecast = await priceService.predictPrice(marketPrice);

    // Debug ดูค่า
    console.log("ripeness:", ripeness);
    console.log("forecast:", forecast);

    // 5) เลือกวันขาย
    const sellDay = Math.min(
      ripeness.daysToFullRipeness,
      forecast.bestDay
    );

    // 6) ส่งผลกลับมือถือ
    res.json({
      ripeness_percent: ripeness.percent,
      recommended_sell_day: `อีก ${sellDay} วัน`
    });

  } catch (err) {
    console.error(err); // เพิ่ม log error จริง ๆ
    res.status(500).json({ error: "Backend error" });
  }
};
