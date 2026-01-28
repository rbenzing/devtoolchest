# 🧰 DevToolChest

A beautiful, offline-capable collection of 25 essential developer tools built with vanilla JavaScript and CSS3. No dependencies, no build process, no tracking—just open and use.

## ✨ Features

- **Zero Dependencies** - Pure vanilla JavaScript and CSS3
- **Offline First** - Works completely offline, no internet required
- **Privacy Focused** - All processing happens client-side, nothing sent to servers
- **One File Per Tool** - Simple architecture, easy to understand and modify
- **Keyboard Shortcuts** - Optimized for keyboard-first workflows
- **Dark Theme** - Easy on the eyes with a modern dark UI
- **Responsive Design** - Works on desktop, tablet, and mobile

## 🚀 Quick Start

1. Clone the repository:
```bash
git clone https://github.com/rbenzing/devtoolchest.git
cd devtoolchest
```

2. Open `index.html` in your browser - that's it!

No build process, no npm install, no configuration needed.

## 🛠️ Tools

### Encoding & Crypto
- **Universal Encoder/Decoder** - Base64, URL, Hex, Binary encoding with auto-detection
- **JWT Inspector** - Decode and analyze JSON Web Tokens
- **Hash Generator** - MD5, SHA-1, SHA-256, SHA-384, SHA-512 for text and files
- **Password Strength** - Analyze password strength with entropy calculations
- **Secure Random** - Generate cryptographically secure random strings, UUIDs, and numbers

### Data & Formatting
- **JSON Formatter** - Validate, format, and minify JSON with syntax highlighting
- **JSON ↔ CSV** - Convert between JSON and CSV formats
- **YAML ↔ JSON** - Convert YAML to JSON and vice versa
- **Text & JSON Diff** - Compare text or JSON with side-by-side highlighting
- **Timestamp Converter** - Convert Unix timestamps to dates and vice versa

### Web & Network
- **URL Parser** - Parse and build URLs with query parameter editor
- **HTTP Header Builder** - Create HTTP headers with presets for common scenarios
- **CORS & CSP Analyzer** - Analyze CORS and Content Security Policy headers
- **MIME Type Lookup** - Look up MIME types by file extension
- **Web Storage Inspector** - View and manage localStorage and sessionStorage

### Math & Logic
- **Number Base Converter** - Convert between binary, octal, decimal, and hexadecimal
- **Color Tool** - Convert color formats and check WCAG contrast ratios
- **Regex Tester** - Test regular expressions with live matching and capture groups
- **IP/CIDR Calculator** - Calculate subnet masks, network ranges, and host counts

### Code & Productivity
- **Code Minifier/Beautifier** - Minify or beautify JavaScript, HTML, CSS, and JSON
- **Markdown Previewer** - Live markdown preview with GFM support
- **API Mock Generator** - Generate fake JSON data for API testing
- **License Generator** - Create open source license files (MIT, Apache, GPL, BSD, ISC)
- **.gitignore Builder** - Generate .gitignore files from common templates
- **Environment Variable Manager** - Manage and export environment variables

## 🎨 Design Philosophy

DevToolChest follows a simple philosophy:

- **CyberChef meets DevTools** - Inspired by CyberChef's simplicity and browser DevTools' utility
- **One tool, one file** - Each tool is self-contained in a single HTML file
- **No build step** - Open any tool directly in your browser
- **Keyboard first** - Optimized for developers who love keyboard shortcuts
- **Dark by default** - Professional dark theme that's easy on the eyes

## 🏗️ Architecture

```
devtoolchest/
├── index.html          # Main landing page with tool launcher
├── css/
│   └── main.css       # Shared design system
├── js/
│   ├── tools.js       # Tool definitions and metadata
│   └── utils.js       # Shared utility functions
└── tools/
    ├── encoder.html   # Each tool is a standalone HTML file
    ├── jwt.html
    ├── json.html
    └── ...            # 25 tools total
```

## 🔧 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **Vanilla JavaScript** - ES6+, Web Crypto API, FileReader API
- **No frameworks** - No React, Vue, or Angular
- **No build tools** - No Webpack, Vite, or Parcel
- **No dependencies** - Nothing from npm

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report bugs** - Open an issue with reproduction steps
2. **Suggest tools** - Propose new tools that fit the philosophy
3. **Submit PRs** - Add features or fix bugs (please follow the existing patterns)
4. **Improve docs** - Help make the documentation better

### Development Guidelines

- Keep tools self-contained in single HTML files
- Use the shared CSS design system (css/main.css)
- Leverage shared utilities (js/utils.js)
- Maintain the two-pane layout pattern where appropriate
- Add keyboard shortcuts for common actions
- Test offline functionality
- No external dependencies

## 📄 License

GPLv3 License - see [LICENSE](LICENSE) file for details

## 📞 Contact

Created by [@rbenzing](https://github.com/rbenzing)

Found this useful? Give it a ⭐️ on GitHub!

---

**Made with ❤️ for developers who love simple, powerful tools**
