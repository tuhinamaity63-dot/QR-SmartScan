
# QR SmartScan – Smart QR Code Scanner and Generator

## Project Overview

QR SmartScan is a web-based application that allows users to scan QR codes using a camera or uploaded image and generate QR codes from text or website URLs.

## Features

- Live QR code scanning using a camera
- QR code scanning from uploaded images
- QR code generation
- Automatic content classification
- Duplicate scan detection
- Scan history using LocalStorage
- Copy scanned results
- Export scan history to CSV
- Responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML5 QR Code Library
- QRCode.js Library
- Browser LocalStorage

## Project Structure

QR_SmartScan/
|
|-- index.html
|-- style.css
|-- script.js
|-- README.md

## How to Run

1. Download or clone the repository.
2. Open the project folder in Sublime Text.
3. Start a local server in the project folder.
4. Open http://localhost:8000 in your browser.
5. Allow camera permission to scan QR codes.

For example, run:

python -m http.server 8000

## How to Use

1. Click Start Camera to scan a QR code.
2. Upload an image to scan a QR code from a picture.
3. View the scanned result and its category.
4. Enter text or a URL to generate a QR code.
5. View your scan history.
6. Export scan history as a CSV file.

## Future Improvements

- QR code security and suspicious-link detection
- User login and authentication
- Cloud-based scan history
- Advanced analytics dashboard
- Download generated QR codes

## Developer

Web Development Project – QR SmartScan
