// Import the Express library, which is the web server framework
const express = require('express');
// Import the 'path' module, which helps in handling and transforming file paths
const path = require('path');

// Create an instance of an Express application
const app = express();

// Define the port number the server will listen on. 3000 is a common choice for development.
const port = 3000;

// This is the key line for serving your static website!
// It tells Express to serve any files found in the 'public' directory.
// path.join(__dirname, 'public') creates a correct, absolute path to the public folder.
app.use(express.static(path.join(__dirname, 'public')));

// Start the server.
// The app.listen method tells the server to start listening for incoming network requests on the specified port.
// The callback function with console.log is executed once the server is successfully running.
app.listen(port, () => {
  console.log(`Server is running and listening on http://localhost:${port}`);
});

