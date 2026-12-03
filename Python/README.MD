# Website Data Extractor

## About the Project

Website Data Extractor is a browser extension. It helps users collect
information from the webpage they are currently viewing.

Users can click the extension, choose what information they want, check
a preview, and download the data as a CSV or JSON file.

## Student Details

-   **Student Name:** Ayman DinMahammadbhai Vhora
-   **SPU ID:** 2024008411
-   **Project Type:** Browser Extension

## Main Features

-   Collect information from the active webpage.
-   Collect headings, links, images, and tables.
-   Show how many items were found.
-   Show a preview before downloading.
-   Let users choose which data they want.
-   Export data as CSV or JSON.
-   Show a message if the download succeeds or fails.

## Technologies Used

  Technology                    Purpose
  ----------------------------- ---------------------------------------------
  HTML                          To create the extension popup
  CSS                           To design the popup
  JavaScript                    To collect webpage data and create files
  Browser Extension APIs        To access the active tab and download files
  Python 3 (Optional)           To process data using a local service
  Flask (Optional)              To connect the extension with Python
  Beautiful Soup 4 (Optional)   To read HTML in Python
  CSV and JSON                  To save collected data



## How to Use the Extension

1.  Open a webpage in Chrome or Edge.
2.  Click the Website Data Extractor icon.
3.  Select the categories you want: headings, links, images, or tables.
4.  Start the extraction.
5.  The extension collects the selected information from the active
    page.
6.  Check the preview and the number of items found.
7.  Choose CSV or JSON.
8.  Click Download to save the file.

## Project Parts

### 1. Popup

The popup is the small window that opens when the user clicks the
extension. It contains the category options, file format choice,
preview, and download button.

### 2. Content Script

The content script reads information from the active webpage.

-   **Headings:** Heading text and type, such as H1, H2, and H3.
-   **Links:** Link text and web address.
-   **Images:** Image address and alt text.
-   **Tables:** Rows and cell values.

Relative links and image addresses should be changed into full web
addresses.

### 3. Python Service (Optional)

If Python is used, the extension sends the selected data to a local
Flask service. Python checks the data and prepares the requested file.
The extension should send only the data it needs, not the complete
webpage.




## How to Install the Extension

For Google Chrome:

1.  Download or clone the project folder.
2.  Open Chrome.
3.  Enter `chrome://extensions` in the address bar.
4.  Turn on **Developer mode**.
5.  Click **Load unpacked**.
6.  Select the folder containing `manifest.json`.
7.  The extension will appear in the extensions list. You can pin it to
    the toolbar.

For Microsoft Edge, open `edge://extensions` and follow the same steps.

## Permissions

Depending on the code, the extension may need:

-   **activeTab:** To access the current webpage after the user clicks
    the extension.
-   **scripting:** To run the extraction script.
-   **downloads:** To download the output file.

The extension should read the active page only after the user starts
extraction. It should collect only the categories selected by the user.

## Saving the File

1.  Select the categories.
2.  Choose CSV or JSON.
3.  Click Download.
4.  The browser will save the file in its Downloads folder.

If the browser is set to ask where to save files, you can choose a
folder yourself.

Example file names:

-   `website_data_2026-12-02.csv`
-   `website_data_2026-12-02.json`



## Project Flow

``` mermaid
flowchart TD
    A[Open a webpage] --> B[Click the extension]
    B --> C[Select data categories]
    C --> D[Collect webpage data]
    D --> E[Show preview]
    E --> F[Choose CSV or JSON]
    F --> G[Download the file]
```

## Where Can This Project Be Used?

-   Students can collect headings and links for their studies.
-   Users can save website tables as CSV files.
-   Website editors can collect image links and alt text.
-   Researchers can save webpage information as JSON.


## Common Problems

  -----------------------------------------------------------------------
  Problem                             What to do
  ----------------------------------- -----------------------------------
  Extension does not work on a page   Try another normal webpage. Some
                                      browser pages do not allow
                                      extensions to read them.

  Some information is missing         Wait until the webpage finishes
                                      loading and try again.

  No images or tables are found       The page may not contain images or
                                      tables.

  Links are not correct               Check that relative addresses are
                                      converted into full URLs.

  File does not download              Check browser download settings and
                                      extension permissions.

  Python service does not connect     Make sure Flask is running and the
                                      address is correct.
  -----------------------------------------------------------------------

## Future Improvements

I may add these features in the future:

-   Search and filter in the preview.
-   Select a particular table.
-   Choose a custom file name.
-   Copy collected data to the clipboard.
-   Improve error messages.

## Conclusion

This project makes it easier to collect information from a webpage.
Users can select the data they need, check it before downloading, and
save it as a CSV or JSON file. While making this project, I can practise
HTML, CSS, JavaScript, and browser extension development.
