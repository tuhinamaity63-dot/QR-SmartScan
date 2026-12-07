
const resultBox = document.getElementById("result");
const categoryBox = document.getElementById("category");
const historyList = document.getElementById("historyList");

let scanner = null;
let isScanning = false;

let scanHistory = JSON.parse(
    localStorage.getItem("qrSmartScanHistory") || "[]"
);

// Detect QR content type
function detectCategory(text) {
    if (/^https?:\/\//i.test(text)) {
        return "Website URL";
    }

    if (/^mailto:/i.test(text)) {
        return "Email";
    }

    if (/^tel:/i.test(text)) {
        return "Phone Number";
    }

    if (/^WIFI:/i.test(text)) {
        return "Wi-Fi Information";
    }

    return "General Text";
}

// Display and save scanned result
function showResult(decodedText) {
    resultBox.textContent = decodedText;

    const category = detectCategory(decodedText);
    categoryBox.textContent = "Category: " + category;

    const alreadyExists = scanHistory.some(
        item => item.text === decodedText
    );

    if (!alreadyExists) {
        const scanData = {
            text: decodedText,
            category: category,
            date: new Date().toLocaleString()
        };

        scanHistory.unshift(scanData);

        // Keep only the latest 50 scans
        scanHistory = scanHistory.slice(0, 50);

        localStorage.setItem(
            "qrSmartScanHistory",
            JSON.stringify(scanHistory)
        );
    }

    displayHistory();
}

// Display scan history
function displayHistory() {
    historyList.innerHTML = "";

    scanHistory.forEach(item => {
        const li = document.createElement("li");

        li.textContent =
            item.text + " (" + item.category + ") - " + item.date;

        historyList.appendChild(li);
    });
}

// Start camera scanner
document.getElementById("startBtn").addEventListener("click", async function () {
    if (isScanning) {
        return;
    }

    try {
        if (!scanner) {
            scanner = new Html5Qrcode("reader");
        }

        await scanner.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: { width: 250, height: 250 }
            },
            function (decodedText) {
                showResult(decodedText);
            },
            function () {
                // Ignore temporary scanning errors
            }
        );

        isScanning = true;

    } catch (error) {
        alert("Camera could not start. Please allow camera permission and try again.");
        console.error(error);
    }
});

// Stop camera scanner
document.getElementById("stopBtn").addEventListener("click", async function () {
    if (scanner && isScanning) {
        try {
            await scanner.stop();
            isScanning = false;
        } catch (error) {
            console.error(error);
        }
    }
});

// Scan QR code from uploaded image
document.getElementById("qrImage").addEventListener("change", async function (event) {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    try {
        const imageScanner = new Html5Qrcode("reader");

        const decodedText = await imageScanner.scanFile(file, true);

        showResult(decodedText);

    } catch (error) {
        alert("No QR code found in this image.");
        console.error(error);
    }

    event.target.value = "";
});

// Copy scanned result
document.getElementById("copyBtn").addEventListener("click", async function () {
    const text = resultBox.textContent;

    if (!text || text === "Your scanned result will appear here.") {
        alert("Please scan a QR code first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        alert("Result copied successfully!");
    } catch (error) {
        alert("Copy failed. Please copy the result manually.");
    }
});

// Generate QR code
document.getElementById("generateBtn").addEventListener("click", function () {
    const text = document.getElementById("qrText").value.trim();
    const qrContainer = document.getElementById("qrcode");

    if (text === "") {
        alert("Please enter some text or a URL.");
        return;
    }

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: text,
        width: 180,
        height: 180,
        correctLevel: QRCode.CorrectLevel.H
    });
});

// Export history as CSV
document.getElementById("exportBtn").addEventListener("click", function () {
    if (scanHistory.length === 0) {
        alert("No scan history available.");
        return;
    }

    const rows = [
        ["Scanned Text", "Category", "Date"],
        ...scanHistory.map(item => [
            item.text,
            item.category,
            item.date
        ])
    ];

    const csvContent = rows.map(row =>
        row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(",")
    ).join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "QR_SmartScan_History.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// Clear history
document.getElementById("clearBtn").addEventListener("click", function () {
    if (confirm("Are you sure you want to clear scan history?")) {
        scanHistory = [];

        localStorage.removeItem("qrSmartScanHistory");

        displayHistory();
    }
});

// Load saved history when page opens
displayHistory();
