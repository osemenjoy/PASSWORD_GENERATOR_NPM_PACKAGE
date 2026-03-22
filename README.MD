# password-generator-pkg

A simple, flexible, and lightweight Node.js package to generate secure passwords, memorable passphrases, and check password strength — with zero dependencies on the core logic.

---

## Installation

```bash
npm install password-generator-pkg
```

```bash
yarn add password-generator-pkg
```

---

## Usage

```js
const {
  generatePassword,
  generateMultiple,
  checkStrength,
  generatePassphrase,
} = require("password-generator-pkg");
```

---

## Functions

### `generatePassword(options)`
Generate a single secure password.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `length` | number | `12` | Length of the password (4–128) |
| `uppercase` | boolean | `true` | Include uppercase letters |
| `lowercase` | boolean | `true` | Include lowercase letters |
| `numbers` | boolean | `true` | Include numbers |
| `symbols` | boolean | `false` | Include symbols (!@#$...) |
| `excludeSimilar` | boolean | `false` | Exclude similar chars (0, O, l, 1) |

```js
generatePassword();
// "ijFv0McZ90Ix"

generatePassword({ length: 16, symbols: true });
// "|H?}3_W7,y$;9iPR"

generatePassword({ length: 8, uppercase: false, lowercase: false, numbers: true });
// "31476617"
```

---

### `generateMultiple(count, options)`
Generate multiple passwords at once.

```js
generateMultiple(3, { length: 10, symbols: true });
// ["0GObr%f?R}", "vdL!:6E?eA", "oyfQ6;}|Nk"]
```

---

### `generatePassphrase(wordCount, separator)`
Generate a memorable passphrase made of random words.

```js
generatePassphrase(4, "-");
// "noble-palace-lemon-unity"

generatePassphrase(3, "_");
// "violet_mango_storm"
```

---

### `checkStrength(password)`
Check how strong a password is. Returns a score, strength label, and improvement suggestions.

```js
checkStrength("abc");
// { score: 1, strength: "Weak", suggestions: ["Add uppercase letters.", ...], length: 3 }

checkStrength("MyP@ssw0rd123!");
// { score: 6, strength: "Strong", suggestions: [], length: 14 }
```

Strength levels: `Weak` → `Fair` → `Strong` → `Very Strong`

---

## Running the Express Demo Server

```bash
npm start
```

Visit `http://localhost:3000` to explore all API endpoints.

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API overview |
| GET | `/generate` | Generate a single password |
| GET | `/generate/multiple` | Generate multiple passwords |
| GET | `/generate/passphrase` | Generate a passphrase |
| POST | `/strength` | Check password strength |

#### Examples
```
GET /generate?length=16&symbols=true
GET /generate/multiple?count=5&length=12
GET /generate/passphrase?words=4&separator=-
POST /strength   body: { "password": "MyP@ssw0rd" }
```

---

## License

MIT