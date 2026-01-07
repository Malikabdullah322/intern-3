
const requestLogger = (req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
};


const responseTimeTracker = (req, res, next) => {
    const startTime = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - startTime;
        console.log(`Response time: ${duration}ms`);
    });

    next();
};


export { requestLogger, responseTimeTracker };
