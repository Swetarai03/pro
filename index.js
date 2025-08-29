const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const USER = {
  fullName: "sweta_rai",
  dobDDMMYYYY: "17091999",
  email: "your_email@vitstudent.ac.in",
  rollNumber: "22bce9110"
};

function classify(data) {
  const result = {
    odd_numbers: [],
    even_numbers: [],
    alphabets: [],
    special_characters: [],
    sum: "0",
    concat_string: ""
  };

  let sum = 0;
  const letters = [];

  for (const item of Array.isArray(data) ? data : []) {
    const v = String(item);

    if (/^-?\d+$/.test(v)) {
      const n = parseInt(v, 10);
      (Math.abs(n) % 2 === 0 ? result.even_numbers : result.odd_numbers).push(v);
      sum += n;
    } else if (/^[A-Za-z]+$/.test(v)) {
      result.alphabets.push(v.toUpperCase());
      for (const ch of v) letters.push(ch);
    } else if (/^[^A-Za-z0-9]+$/.test(v)) {
      result.special_characters.push(v);
    } else {
      for (const ch of v) if (/[A-Za-z]/.test(ch)) letters.push(ch);
    }
  }

  const reversed = letters.reverse();
  result.concat_string = reversed
    .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");

  result.sum = String(sum);
  return result;
}

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body?.data ?? [];
    const parts = classify(data);

    return res.status(200).json({
      is_success: true,
      user_id: `${USER.fullName}_${USER.dobDDMMYYYY}`,
      email: USER.email,
      roll_number: USER.rollNumber,
      ...parts
    });
  } catch {
    return res.status(200).json({
      is_success: false,
      user_id: `${USER.fullName}_${USER.dobDDMMYYYY}`,
      email: USER.email,
      roll_number: USER.rollNumber,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: ""
    });
  }
});

app.get("/", (_, res) => res.send("OK"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
