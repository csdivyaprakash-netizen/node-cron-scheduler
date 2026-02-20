const express = require('express');
const fs = require('fs');
const path = require('path');

// Import jobs and tasks from the scheduler
const { staleJob, emailJob, deleteStaleRecords, sendEmailSummary } = require('./scheduler');

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint 1: List scheduled jobs
app.get('/jobs', (req, res) => {
    res.json({
        staleRecordsJob: {
            schedule: '* * * * * (Every minute)',
            // node-cron doesn't natively expose a simple boolean status, but the object exists if active
            isActive: !!staleJob 
        },
        emailSummaryJob: {
            schedule: '0 9 * * * (Daily at 9 AM)',
            isActive: !!emailJob
        }
    });
});

// Endpoint 2: Trigger a job manually
app.post('/jobs/trigger/:task', (req, res) => {
    const taskName = req.params.task;

    try {
        if (taskName === 'stale') {
            deleteStaleRecords(); 
            return res.status(200).json({ message: "Manual trigger: Stale records cleanup executed." });
        } 
        
        if (taskName === 'email') {
            sendEmailSummary();
            return res.status(200).json({ message: "Manual trigger: Email summary executed." });
        }

        res.status(404).json({ error: "Task not found. Use '/jobs/trigger/stale' or '/jobs/trigger/email'." });
    } catch (error) {
        res.status(500).json({ error: "Manual trigger failed", details: error.message });
    }
});

// Endpoint 3: View execution logs
app.get('/logs', (req, res) => {
    const logPath = path.join(__dirname, 'execution-logs.txt');
    
    fs.readFile(logPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(404).send("No logs found. Wait for a job to run or trigger one manually.");
        }
        // Return logs formatted for browser readability
        res.send(`<pre>${data}</pre>`);
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server and Scheduler running on http://localhost:${PORT}`);
});