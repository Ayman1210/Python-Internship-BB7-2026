
function extractWebsiteData(selectedCategories) {

    const data = {
        pageInfo: {
            pageUrl: window.location.href,
            pageTitle: document.title,
            extractedAt: new Date().toISOString()
        }
    };

    // Extract headings
    if (selectedCategories.includes("headings")) {

        data.headings = Array.from(
            document.querySelectorAll(
                "h1, h2, h3, h4, h5, h6"
            )
        )
        .map(heading => ({
            type: heading.tagName,
            text: heading.innerText.trim()
        }))
        .filter(item => item.text !== "");
    }

    // Extract links
    if (selectedCategories.includes("links")) {

        data.links = Array.from(
            document.querySelectorAll("a")
        ).map(link => {

            const rawUrl = link.getAttribute("href");
            let fullUrl = "";
            let valid = false;

            try {
                if (rawUrl) {
                    const parsedUrl = new URL(
                        rawUrl,
                        window.location.href
                    );

                    if (
                        parsedUrl.protocol === "http:" ||
                        parsedUrl.protocol === "https:"
                    ) {
                        fullUrl = parsedUrl.href;
                        valid = true;
                    }
                }
            } catch {
                valid = false;
            }

            return {
                text: link.innerText.trim(),
                url: fullUrl,
                valid: valid
            };

        });
    }

    // Extract images
    if (selectedCategories.includes("images")) {

        data.images = Array.from(
            document.querySelectorAll("img")
        )
        .map(image => {

            const rawSrc =
                image.getAttribute("src") ||
                image.getAttribute("data-src");

            let fullSrc = "";

            try {
                if (rawSrc) {
                    fullSrc = new URL(
                        rawSrc,
                        window.location.href
                    ).href;
                }
            } catch {
                fullSrc = "";
            }

            return {
                src: fullSrc,
                alt: image.getAttribute("alt") || ""
            };

        })
        .filter(image => image.src !== "");
    }

    // Extract tables
    if (selectedCategories.includes("tables")) {

        data.tables = Array.from(
            document.querySelectorAll("table")
        ).map((table, index) => ({

            tableNumber: index + 1,

            rows: Array.from(
                table.querySelectorAll("tr")
            ).map(row => {

                return Array.from(
                    row.querySelectorAll("th, td")
                ).map(cell => cell.innerText.trim());

            })

        }))
        .filter(table => table.rows.length > 0);
    }

    return data;
}
