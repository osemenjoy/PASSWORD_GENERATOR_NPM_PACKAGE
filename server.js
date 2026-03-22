const express = require("express");
const {
  generatePassword,
  generateMultiple,
  checkStrength,
  generatePassphrase,
} = require("./index");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Root - API overview
app.get("/", (req, res) => {
  res.json({
    name: "Password Generator NPM Package",
    version: "1.0.0",
    description: "A simple and flexible password generator package",
    endpoints: {
      "GET /generate": "Generate a single password",
      "GET /generate/multiple": "Generate multiple passwords at once",
      "GET /generate/passphrase": "Generate a memorable passphrase",
      "POST /strength": "Check the strength of a password",
    },
    example_usage: {
      single: "/generate?length=16&symbols=true&uppercase=true",
      multiple: "/generate/multiple?count=5&length=12&numbers=true",
      passphrase: "/generate/passphrase?words=4&separator=-",
      strength: "POST /strength with body { \"password\": \"MyP@ssw0rd\" }",
    },
  });
});

// Generate a single password
app.get("/generate", (req, res) => {
  try {
    const options = {
      length: parseInt(req.query.length) || 12,
      uppercase: req.query.uppercase !== "false",
      lowercase: req.query.lowercase !== "false",
      numbers: req.query.numbers !== "false",
      symbols: req.query.symbols === "true",
      excludeSimilar: req.query.excludeSimilar === "true",
    };
    const password = generatePassword(options);
    const strength = checkStrength(password);
    res.json({ success: true, password, strength: strength.strength, options });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Generate multiple passwords
app.get("/generate/multiple", (req, res) => {
  try {
    const count = parseInt(req.query.count) || 5;
    const options = {
      length: parseInt(req.query.length) || 12,
      uppercase: req.query.uppercase !== "false",
      lowercase: req.query.lowercase !== "false",
      numbers: req.query.numbers !== "false",
      symbols: req.query.symbols === "true",
      excludeSimilar: req.query.excludeSimilar === "true",
    };
    const passwords = generateMultiple(count, options);
    res.json({ success: true, count: passwords.length, passwords });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Generate a passphrase
app.get("/generate/passphrase", (req, res) => {
  try {
    const wordCount = parseInt(req.query.words) || 4;
    const separator = req.query.separator || "-";
    const passphrase = generatePassphrase(wordCount, separator);
    const strength = checkStrength(passphrase);
    res.json({ success: true, passphrase, strength: strength.strength });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Check password strength
app.post("/strength", (req, res) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ success: false, error: "Provide a password in the request body." });
    }
    const result = checkStrength(password);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Password Generator server running on http://localhost:${PORT}`);
});

module.exports = app;