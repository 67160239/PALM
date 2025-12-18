const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

exports.predict = async (imagePath) => {
  const form = new FormData();
  form.append("image", fs.createReadStream(imagePath));

  const response = await axios.post(
    "http://localhost:5000/predict",
    form,
    { headers: form.getHeaders() }
  );

  return {
    percent: response.data.ripeness_percent,
    daysToFullRipeness: response.data.days_to_full_ripeness
  };
};
