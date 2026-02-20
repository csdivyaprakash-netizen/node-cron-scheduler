const cron = require('node-cron');
const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, 'execution-logs.txt');

// Helper to log execution results
const logResult = (taskName, status, message) => {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] TASK: ${taskName} | STATUS: ${status} | MSG: ${message}\n`;
    
    // Append to log file and output to console
    fs.appendFileSync(logPath, logEntry, 'utf8');
    console.log(logEntry.trim());
};

// Task 1: Delete Stale Records
const deleteStaleRecords = () => {
    try {
        // Simulating database/file cleanup logic
        logResult("DeleteStaleRecords", "SUCCESS", "Cleared 5 stale entries older than 180 days.");
    } catch (error) {
        logResult("DeleteStaleRecords", "FAILURE", error.message);
    }
};

// Task 2: Send Email Summary
const sendEmailSummary = () => {
    try {
        // Simulating email sending logic
        logResult("EmailSummary", "SUCCESS", "Daily digest sent to admin@example.com.");
    } catch (error) {
        logResult("EmailSummary", "FAILURE", error.message);
    }
};

// Schedule intervals
// Running every minute for testing purposes (Change to '0 0 * * *' for daily midnight runs later)
const staleJob = cron.schedule('* * * * *', deleteStaleRecords);

// Running at 9:00 AM every day
const emailJob = cron.schedule('0 9 * * *', sendEmailSummary);

module.exports = { 
    staleJob, 
    emailJob, 
    deleteStaleRecords, 
    sendEmailSummary 
};