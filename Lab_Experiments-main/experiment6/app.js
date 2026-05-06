const http = require("http");

const server = http.createServer((req, res) => {

    // Set response type
    res.setHeader("Content-Type", "application/json");

    // 👉 GET request
    if (req.method === "GET" && req.url === "/user") {
        const user = {
            name: "Vichu",
            age: 21,
            role: "Student"
        };

        res.writeHead(200);
        res.end(JSON.stringify({
            message: "User details fetched successfully",
            data: user
        }));
    }

    // 👉 POST request
    else if (req.method === "POST" && req.url === "/user") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString(); // collect data
        });

        req.on("end", () => {
            const userData = JSON.parse(body);

            res.writeHead(201);
            res.end(JSON.stringify({
                message: "User details received successfully",
                data: userData
            }));
        });
    }

    // 👉 Other routes
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

// Start server
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});