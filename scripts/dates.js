/**
 * Date functionality for dynamic footer content
 * Handles current year and last modified date display
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Update current year in footer
    function updateCurrentYear() {
        const currentYearElement = document.getElementById('currentyear');
        
        if (currentYearElement) {
            const currentYear = new Date().getFullYear();
            currentYearElement.textContent = currentYear;
        }
    }
    
    // Update last modified date in footer
    function updateLastModified() {
        const lastModifiedElement = document.getElementById('lastModified');
        
        if (lastModifiedElement) {
            // Get the last modified date from the document
            const lastModified = document.lastModified;
            
            // Format: "Last Modification: MM/DD/YYYY HH:MM:SS"
            lastModifiedElement.textContent = `Last Modification: ${lastModified}`;
        }
    }
    
    // Alternative method using more readable date formatting
    function updateLastModifiedFormatted() {
        const lastModifiedElement = document.getElementById('lastModified');
        
        if (lastModifiedElement) {
            try {
                // Parse the document.lastModified string
                const lastModifiedDate = new Date(document.lastModified);
                
                // Check if date is valid
                if (!isNaN(lastModifiedDate.getTime())) {
                    // Format the date using Intl.DateTimeFormat for better readability
                    const formattedDate = new Intl.DateTimeFormat('en-US', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: false
                    }).format(lastModifiedDate);
                    
                    lastModifiedElement.textContent = `Last Modification: ${formattedDate}`;
                } else {
                    // Fallback to the raw string if parsing fails
                    lastModifiedElement.textContent = `Last Modification: ${document.lastModified}`;
                }
            } catch (error) {
                // Error handling - fallback to raw string
                console.warn('Error formatting last modified date:', error);
                lastModifiedElement.textContent = `Last Modification: ${document.lastModified}`;
            }
        }
    }
    
    // Initialize date updates
    updateCurrentYear();
    updateLastModified(); // Use simple version as required by assignment
    
    // Optional: Update current year automatically at midnight
    function scheduleYearUpdate() {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        
        const timeUntilMidnight = tomorrow.getTime() - now.getTime();
        
        setTimeout(function() {
            updateCurrentYear();
            // Schedule next update
            scheduleYearUpdate();
        }, timeUntilMidnight);
    }
    
    // Start automatic year updates
    scheduleYearUpdate();
    
    // Utility function to get formatted current date (for potential future use)
    function getCurrentFormattedDate() {
        const today = new Date();
        
        return {
            full: new Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(today),
            short: new Intl.DateTimeFormat('en-US', { dateStyle: 'short' }).format(today),
            medium: new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(today),
            year: today.getFullYear(),
            month: today.getMonth() + 1, // Adding 1 because getMonth() returns 0-based month
            day: today.getDate(),
            dayOfWeek: today.getDay()
        };
    }
    
    // Export utility function to global scope if needed
    window.getCurrentFormattedDate = getCurrentFormattedDate;
});