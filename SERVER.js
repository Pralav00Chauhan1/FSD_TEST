import http from 'http';

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'text/html');

    // Home / Root URL
    if (req.url === '/') {

        res.statusCode = 200;

        res.end(`
            <html>
                <body>
                    <h1>Welcome to My College</h1>
                    <p>Welcome to our college website.</p>

                    <a href="/home">Home</a>
                    <br>
                    <a href="/about">About</a>
                </body>
            </html>
        `);
    }

    // Home Page
    else if (req.url === '/home') {

        res.statusCode = 200;

        res.end(`
            <html>
                <body>
                    <h1>Home Page</h1>
                    <p>This is the home page of our college.</p>

                    <a href="/">Welcome</a>
                    <br>
                    <a href="/about">About</a>
                </body>
            </html>
        `);
    }

    // About Page
    else if (req.url === '/about') {

        res.statusCode = 200;

        res.end(`
            <html>
                <body>
                    <h1>About Computer Science Department</h1>
                    <p>
                        Our Computer Science Department provides
                        quality education in computer science and technology.
                    </p>

                    <a href="/">Welcome</a>
                    <br>
                    <a href="/home">Home</a>
                </body>
            </html>
        `);
    }

    // Invalid URL
    else {

        res.statusCode = 404;

        res.end(`
            <html>
                <body>
                    <h1>404 - Page Not Found</h1>
                    <p>The requested page does not exist.</p>

                    <a href="/">Go to Home</a>
                </body>
            </html>
        `);
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});