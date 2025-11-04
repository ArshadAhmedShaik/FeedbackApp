# FeedbackApp


## 📝 Overview

**FeedbackApp** is a simple, full-stack web application built with **Node.js**, **Express.js**, and **EJS** (Embedded JavaScript Templating). It provides a straightforward platform for users to submit feedback through a form, which is then dynamically displayed on a separate page.

This project serves as an excellent starting point for those looking to understand the fundamentals of:
*   Building a server-side application with **Express.js**.
*   Using **EJS** for dynamic server-side rendering.
*   Handling form submissions and managing application state (in-memory for this simple version).

## ✨ Features

*   **Feedback Submission:** A simple, user-friendly form to submit new feedback.
*   **Dynamic Display:** All submitted feedback is instantly displayed on a dedicated "View Feedback" page.
*   **Minimalist Design:** Clean and simple interface using basic CSS.

## 🛠️ Tech Stack

*   **Backend:** Node.js, Express.js
*   **Templating:** EJS (Embedded JavaScript)
*   **Frontend:** HTML, CSS, JavaScript

## 🚀 Getting Started

Follow these steps to get a local copy of the project up and running.

### Prerequisites

You will need the following software installed on your machine:

*   [Node.js](https://nodejs.org/) (which includes npm)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ArshadAhmedShaik/FeedbackApp.git
    cd FeedbackApp
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the application:**
    ```bash
    node index.js
    ```

4.  **Access the application:**
    Open your web browser and navigate to:
    ```
    http://localhost:3000
    ```
    *(The default port is 3000, as is common for Express applications. Check `index.js` if you need to confirm or change the port.)*

## 📂 Project Structure

The application follows a standard Express/Node.js structure:

```
FeedbackApp/
├── node_modules/       # Project dependencies
├── public/             # Static assets (CSS, client-side JS, images)
│   └── css/            # Stylesheets
├── views/              # EJS template files
├── index.js            # Main application entry point (Express server setup and routes)
├── package.json        # Project metadata and dependency list
└── package-lock.json   # Exact dependency tree
```






