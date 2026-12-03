
const extractBtn = document.getElementById("extractBtn");
const downloadBtn = document.getElementById("downloadBtn");

const preview = document.getElementById("preview");
const statusBox = document.getElementById("status");

let extractedData = null;

// Display messages
function showStatus(message, type = "") {
    statusBox.textContent = message;
    statusBox.className = type;
}

// Count extracted data
function updateCounts(data) {

    document.getElementById("headingCount").textContent =
        data.headings?.length || 0;

    document.getElementById("linkCount").textContent =
        data.links?.length || 0;

    document.getElementById("imageCount").textContent =
        data.images?.length || 0;

    document.getElementById("tableCount").textContent =
        data.tables?.length || 0;
}

// Show preview
function showPreview(data) {

    preview.innerHTML = "";

    const categories = [
        "headings",
        "links",
        "images",
        "tables"
    ];

    categories.forEach(category => {

        if (!data[category]) return;

        const items = data[category];

        const group = document.createElement("div");
        group.className = "preview-group";

        const heading = document.createElement("h3");

        heading.textContent =
            `${category.toUpperCase()} (${items.length})`;

        group.appendChild(heading);

        if (items.length === 0) {

            const empty = document.createElement("p");
            empty.textContent = "No data found.";
            group.appendChild(empty);

        } else {

            items.slice(0, 5).forEach(item => {

                const line = document.createElement("div");

                line.className = "preview-item";

                line.textContent = JSON.stringify(item);

                group.appendChild(line);

            });

            if (items.length > 5) {
                const more = document.createElement("p");
                more.textContent = `And ${items.length - 5} more items`;
                group.appendChild(more);
            }
        }

        preview.appendChild(group);
    });

    if (preview.innerHTML === "") {
        preview.textContent = "No data available.";
    }
}

// Extract data
extractBtn.addEventListener("click", async () => {

    const selectedCategories = [
        ...document.querySelectorAll(
            'input[name="category"]:checked'
        )
    ].map(input => input.value);

    if (selectedCategories.length === 0) {
        showStatus("Please select at least one category.", "error");
        return;
    }

    extractBtn.disabled = true;
    downloadBtn.disabled = true;

    showStatus("Extracting webpage information...");

    try {

        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tab || !tab.id) {
            throw new Error("Active tab not found.");
        }

        // Load the extraction script into the active tab
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ["content.js"]
        });

        // Run the extraction function
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: (categories) => extractWebsiteData(categories),
            args: [selectedCategories]
        });

        extractedData = results[0].result;

        if (!extractedData) {
            throw new Error("Could not collect webpage data.");
        }

        updateCounts(extractedData);
        showPreview(extractedData);

        downloadBtn.disabled = false;

        showStatus(
            "Data extracted successfully. Check the preview.",
            "success"
        );

    } catch (error) {

        extractedData = null;

        updateCounts({});

        preview.textContent = "No preview available.";

        showStatus(
            "Extraction failed: " + error.message,
            "error"
        );

    } finally {

        extractBtn.disabled = false;

    }

});


// Convert nested data to CSV rows
function convertToCSV(data) {

    const rows = [
        ["Page URL", data.pageInfo.pageUrl],
        ["Page Title", data.pageInfo.pageTitle],
        ["Extraction Time", data.pageInfo.extractedAt],
        [],
        ["Category", "Item", "Details"]
    ];

    ["headings", "links", "images", "tables"].forEach(category => {

        if (!data[category]) return;

        data[category].forEach((item, index) => {

            rows.push([
                category,
                index + 1,
                JSON.stringify(item)
            ]);

        });

    });

    return rows.map(row => {

        return row.map(value => {

            return `"${String(value ?? "").replace(/"/g, '""')}"`;

        }).join(",");

    }).join("\r\n");
}


// Download data
downloadBtn.addEventListener("click", async () => {

    if (!extractedData) return;

    const format = document.getElementById("format").value;

    const content = format === "csv"
        ? convertToCSV(extractedData)
        : JSON.stringify(extractedData, null, 4);

    const mimeType = format === "csv"
        ? "text/csv;charset=utf-8"
        : "application/json";

    const blob = new Blob(
        [content],
        { type: mimeType }
    );

    const url = URL.createObjectURL(blob);

    const date = new Date().toISOString().slice(0, 10);

    const filename =
        `website_data_${date}.${format}`;

    try {

        await chrome.downloads.download({
            url: url,
            filename: filename,
            saveAs: true
        });

        showStatus(
            `Download started: ${filename}`,
            "success"
        );

    } catch (error) {

        showStatus(
            "Download failed: " + error.message,
            "error"
        );

    } finally {

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 30000);

    }

});
