const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const SIMILAR = /[ilLI|`oO0]/g;


/**
 * Generate a single password
 * @param {Object} options
 * @param {number} options.length - password length (default: 12)
 * @param {boolean} options.uppercase - include uppercase letters (default: true)
 * @param {boolean} options.lowercase - include lowercase letters (default: true)
 * @param {boolean} options.numbers - include numbers (default: true)
 * @param {boolean} options.symbols - include symbols (default: false)
 * @param {boolean} options.excludeSimilar - exclude similar characters like 0, O, l, 1 (default: false)
 */
function generatePassword(options = {}) {
  const {
    length = 12,
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = false,
    excludeSimilar = false,
  } = options;

  if (length < 4 || length > 128) {
    throw new Error("Password length must be between 4 and 128.");
  }

  let charset = "";
  const required = [];

  if (uppercase) {
    let chars = UPPERCASE;
    if (excludeSimilar) chars = chars.replace(SIMILAR, "");
    charset += chars;
    required.push(chars[Math.floor(Math.random() * chars.length)]);
  }
  if (lowercase) {
    let chars = LOWERCASE;
    if (excludeSimilar) chars = chars.replace(SIMILAR, "");
    charset += chars;
    required.push(chars[Math.floor(Math.random() * chars.length)]);
  }
  if (numbers) {
    let chars = NUMBERS;
    if (excludeSimilar) chars = chars.replace(SIMILAR, "");
    charset += chars;
    required.push(chars[Math.floor(Math.random() * chars.length)]);
  }
  if (symbols) {
    charset += SYMBOLS;
    required.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
  }

  if (!charset) {
    throw new Error("At least one character type must be selected.");
  }

  // Fill rest of password
  const remaining = Array.from(
    { length: length - required.length },
    () => charset[Math.floor(Math.random() * charset.length)]
  );

  // Merge and shuffle
  const all = [...required, ...remaining];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  return all.join("");
}


/**
 * Generate multiple passwords at once
 * @param {number} count - how many passwords to generate (default: 5)
 * @param {Object} options - same options as generatePassword
 */
function generateMultiple(count = 5, options = {}) {
  if (count < 1 || count > 50) {
    throw new Error("Count must be between 1 and 50.");
  }
  return Array.from({ length: count }, () => generatePassword(options));
}


/**
 * Check the strength of a password
 * @param {string} password
 * @returns {Object} - { score, strength, suggestions }
 */
function checkStrength(password) {
  if (!password || typeof password !== "string") {
    throw new Error("Please provide a valid password string.");
  }

  let score = 0;
  const suggestions = [];

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[A-Z]/.test(password)) score++;
  else suggestions.push("Add uppercase letters.");
  if (/[a-z]/.test(password)) score++;
  else suggestions.push("Add lowercase letters.");
  if (/[0-9]/.test(password)) score++;
  else suggestions.push("Add numbers.");
  if (/[^A-Za-z0-9]/.test(password)) score++;
  else suggestions.push("Add symbols (e.g. !@#$) for extra strength.");
  if (password.length < 8) suggestions.push("Use at least 8 characters.");

  let strength;
  if (score <= 2) strength = "Weak";
  else if (score <= 4) strength = "Fair";
  else if (score <= 6) strength = "Strong";
  else strength = "Very Strong";

  return { score, strength, suggestions, length: password.length };
}



/**
 * Generate a memorable passphrase using random words
 * @param {number} wordCount - number of words (default: 4)
 * @param {string} separator - separator between words (default: "-")
 */
function generatePassphrase(wordCount = 4, separator = "-") {
  const words = [
    "apple", "bridge", "castle", "dragon", "ember", "forest", "globe",
    "harbor", "island", "jungle", "knight", "lemon", "mango", "noble",
    "ocean", "palace", "queen", "river", "silver", "tiger", "ultra",
    "violet", "winter", "xenon", "yellow", "zephyr", "brave", "cloud",
    "delta", "eagle", "flame", "grace", "honey", "ivory", "jewel",
    "karma", "lunar", "maple", "nexus", "orbit", "pearl", "quartz",
    "rocky", "storm", "torch", "unity", "venus", "waves", "pixel",
  ];

  if (wordCount < 2 || wordCount > 10) {
    throw new Error("Word count must be between 2 and 10.");
  }

  const selected = Array.from(
    { length: wordCount },
    () => words[Math.floor(Math.random() * words.length)]
  );

  return selected.join(separator);
}

module.exports = {
  generatePassword,
  generateMultiple,
  checkStrength,
  generatePassphrase,
};