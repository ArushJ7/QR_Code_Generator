# 📱 QR Code Generator

A simple command-line QR Code Generator built with Node.js. Enter any URL, and the application generates a QR code image that can be scanned to open the link instantly.

## 🚀 Features

- 🔗 Accepts any URL as input
- 📷 Generates a QR code image automatically
- 💻 Interactive command-line interface
- ⚡ Built with Node.js and npm packages

## 🛠️ Technologies Used

- Node.js
- Inquirer
- qr-image
- fs (built-in Node.js module)

## 📂 Project Structure

```
QR_Code_generator/
│
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── node_modules/ (ignored)
```

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/ArushJ7/QR_Code_generator.git
```

Navigate to the project directory:

```bash
cd QR_Code_generator
```

Install dependencies:

```bash
npm install
```

## ▶️ Usage

Run the application:

```bash
node index.js
```

Enter a URL when prompted:

```text
? Enter a URL: https://github.com/ArushJ7
```

The program will generate a QR code image and display:

```text
QR code generated successfully!
```

## 📸 Example

Input:

```text
https://github.com/ArushJ7
```

Output:

A file named `qr.png` containing the QR code for the provided URL.

## 📚 Dependencies

- inquirer
- qr-image

## 🔮 Future Improvements

- Save entered URLs to a text file
- Allow custom output file names
- Support SVG and JPEG formats
- Add URL validation
- Build a web-based version using HTML, CSS, and JavaScript

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

## ⭐ Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.

---

Made with ❤️ using Node.js