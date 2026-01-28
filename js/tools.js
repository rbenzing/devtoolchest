const TOOLS = [
  // === Encoding, Crypto & Text Utilities ===
  {
    id: "encoder",
    name: "Universal Encoder / Decoder",
    description: "Encode and decode Base64, URL, Hex, Binary, ASCII with auto-detection.",
    category: "Encoding & Crypto",
    tags: ["base64", "url", "hex", "binary", "encode", "decode"],
    path: "tools/encoder.html",
    featured: true
  },
  {
    id: "jwt",
    name: "JWT Inspector",
    description: "Decode and inspect JSON Web Tokens offline (no signature verification).",
    category: "Encoding & Crypto",
    tags: ["jwt", "auth", "token", "security"],
    path: "tools/jwt.html",
    featured: true
  },
  {
    id: "hash",
    name: "Hash Generator",
    description: "Generate MD5, SHA-1, SHA-256, SHA-512 hashes from text or files.",
    category: "Encoding & Crypto",
    tags: ["hash", "md5", "sha256", "checksum", "file"],
    path: "tools/hash.html"
  },
  {
    id: "password",
    name: "Password Strength Calculator",
    description: "Analyze password strength, entropy, and brute-force time estimates.",
    category: "Encoding & Crypto",
    tags: ["password", "security", "entropy", "strength"],
    path: "tools/password.html"
  },
  {
    id: "random",
    name: "Secure Random Generator",
    description: "Generate cryptographically secure random strings, UUIDs, and tokens.",
    category: "Encoding & Crypto",
    tags: ["random", "uuid", "token", "crypto", "generator"],
    path: "tools/random.html"
  },

  // === JSON, Data & Formatting ===
  {
    id: "json",
    name: "JSON Formatter & Validator",
    description: "Format, minify, and validate JSON with syntax highlighting.",
    category: "Data & Formatting",
    tags: ["json", "format", "validate", "minify", "pretty"],
    path: "tools/json.html",
    featured: true
  },
  {
    id: "json-csv",
    name: "JSON \u2194 CSV Converter",
    description: "Convert between JSON and CSV formats with preview.",
    category: "Data & Formatting",
    tags: ["json", "csv", "convert", "table", "data"],
    path: "tools/json-csv.html"
  },
  {
    id: "diff",
    name: "Text & JSON Diff",
    description: "Compare text or JSON side-by-side with highlighted differences.",
    category: "Data & Formatting",
    tags: ["diff", "compare", "text", "json", "merge"],
    path: "tools/diff.html"
  },
  {
    id: "yaml",
    name: "YAML \u2194 JSON Converter",
    description: "Convert between YAML and JSON formats.",
    category: "Data & Formatting",
    tags: ["yaml", "json", "convert", "config"],
    path: "tools/yaml.html"
  },
  {
    id: "regex",
    name: "Regex Tester & Explainer",
    description: "Test regular expressions with live highlighting and plain-English explanations.",
    category: "Data & Formatting",
    tags: ["regex", "regexp", "pattern", "match", "test"],
    path: "tools/regex.html",
    featured: true
  },

  // === Web & Network Dev Tools ===
  {
    id: "url",
    name: "URL Parser & Builder",
    description: "Parse, build, and manipulate URLs with component breakdown.",
    category: "Web & Network",
    tags: ["url", "parse", "query", "params", "encode"],
    path: "tools/url.html"
  },
  {
    id: "headers",
    name: "HTTP Header Builder",
    description: "Build and format HTTP headers with common presets.",
    category: "Web & Network",
    tags: ["http", "headers", "curl", "fetch", "request"],
    path: "tools/headers.html"
  },
  {
    id: "cors",
    name: "CORS & CSP Analyzer",
    description: "Analyze CORS and CSP headers for security issues.",
    category: "Web & Network",
    tags: ["cors", "csp", "security", "headers", "policy"],
    path: "tools/cors.html"
  },
  {
    id: "mime",
    name: "MIME Type Lookup",
    description: "Look up MIME types by extension and detect file types.",
    category: "Web & Network",
    tags: ["mime", "content-type", "file", "extension"],
    path: "tools/mime.html"
  },
  {
    id: "storage",
    name: "Web Storage Inspector",
    description: "View, edit, and export localStorage and sessionStorage.",
    category: "Web & Network",
    tags: ["localstorage", "sessionstorage", "storage", "browser"],
    path: "tools/storage.html"
  },

  // === Dev Math & Logic ===
  {
    id: "timestamp",
    name: "Timestamp Converter",
    description: "Convert between Unix timestamps and human-readable dates.",
    category: "Math & Logic",
    tags: ["timestamp", "unix", "date", "time", "epoch"],
    path: "tools/timestamp.html",
    featured: true
  },
  {
    id: "baseconv",
    name: "Number Base Converter",
    description: "Convert between binary, octal, decimal, and hexadecimal.",
    category: "Math & Logic",
    tags: ["binary", "hex", "decimal", "octal", "base"],
    path: "tools/baseconv.html"
  },
  {
    id: "ip",
    name: "IP Address Calculator",
    description: "Calculate CIDR ranges, subnets, and network information.",
    category: "Math & Logic",
    tags: ["ip", "cidr", "subnet", "network", "calculator"],
    path: "tools/ip.html"
  },
  {
    id: "color",
    name: "Color Tool",
    description: "Convert color formats and check contrast (WCAG compliance).",
    category: "Math & Logic",
    tags: ["color", "hex", "rgb", "hsl", "contrast", "wcag"],
    path: "tools/color.html"
  },

  // === Code & Productivity ===
  {
    id: "minify",
    name: "Code Minifier / Beautifier",
    description: "Minify or beautify JavaScript, HTML, and CSS code.",
    category: "Code & Productivity",
    tags: ["minify", "beautify", "format", "js", "css", "html"],
    path: "tools/minify.html"
  },
  {
    id: "license",
    name: "License Generator",
    description: "Generate open source licenses (MIT, Apache, GPL, BSD).",
    category: "Code & Productivity",
    tags: ["license", "mit", "apache", "gpl", "opensource"],
    path: "tools/license.html"
  },
  {
    id: "gitignore",
    name: ".gitignore Builder",
    description: "Build .gitignore files with language and framework presets.",
    category: "Code & Productivity",
    tags: ["gitignore", "git", "ignore", "template"],
    path: "tools/gitignore.html"
  },
  {
    id: "api-mock",
    name: "API Mock Generator",
    description: "Generate fake JSON data for API mocking and testing.",
    category: "Code & Productivity",
    tags: ["api", "mock", "json", "fake", "data", "test"],
    path: "tools/api-mock.html"
  },
  {
    id: "markdown",
    name: "Markdown Previewer",
    description: "Preview GitHub-flavored Markdown in real-time.",
    category: "Code & Productivity",
    tags: ["markdown", "preview", "gfm", "render"],
    path: "tools/markdown.html"
  },
  {
    id: "env",
    name: "Environment Variable Manager",
    description: "Manage and export environment variables to multiple formats.",
    category: "Code & Productivity",
    tags: ["env", "environment", "variables", "dotenv", "config"],
    path: "tools/env.html"
  }
];
