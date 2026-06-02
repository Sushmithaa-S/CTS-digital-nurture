

// Mock Data Source Array representing dynamic database objects (Exercises 2, 5, 6)
const MOCK_API_DATA = [
    { id: "market", title: "Farmers Market", date: "2026-06-06", category: "market", seats: 45, fee: "Free Entry" },
    { id: "garden", title: "Garden Workday", date: "2026-06-09", category: "garden", seats: 12, fee: "Free Entry" },
    { id: "music", title: "Concert in the Park", date: "2026-06-13", category: "music", seats: 0, fee: "Free Entry" },
    { id: "townhall", title: "Town Hall Meeting", date: "2026-06-16", category: "townhall", seats: 150, fee: "$5.00 Registration Fee" }
];

// Memory state tracking variable using closures pattern logic
const registrationTracker = (function() {
    let totalCount = 0;
    return {
        increment: function() { totalCount++; return totalCount; },
        getCurrentCount: function() { return totalCount; }
    };
})();

// ==========================================================================
// CORE SYSTEM LOADING SETUP (DOMContentLoaded Execution Loop)
// ==========================================================================
document.addEventListener("DOMContentLoaded", function() {
    console.log("Welcome to the Community Portal"); // Task 1 Initialization Log
    
    // Asynchronous Execution Sequence (Exercise 9 Integration)
    loadEventsWorkflow();
    
    // Preference Storage Processing Sequence (Exercise 8 Setup)
    initializeSavedPreferences();
    
    // Event Handler Linkages Configuration Setup
    setupInteractiveListeners();
});

// Notify user via alert when structural assets completely balance out (Task 1)
window.onload = function() {
    // Left empty or commented out to prevent repetitive alert loops upon rapid testing:
    // alert("Portal assets successfully loaded!"); 
};

// ==========================================================================
// ASYNC SERVICE OPERATIONS & DOM PROCESSING (Exercises 6, 7, 9)
// ==========================================================================
async function loadEventsWorkflow() {
    const spinner = document.getElementById('loadingSpinner');
    const container = document.getElementById('dynamicEventsContainer');
    
    try {
        // Simulate a standard Network API fetch delay constraint using a promise rule
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        // Filter elements out using functional array tools to manipulate state data cleanly
        renderEventCards(MOCK_API_DATA);
        
        spinner.style.display = "none"; // Hide spinner asset upon stream resolution
    } catch (err) {
        console.error("Critical stream error: ", err);
        spinner.innerText = "Failed to stream incoming scheduling channels.";
    }
}

function renderEventCards(eventArray) {
    const container = document.getElementById('dynamicEventsContainer');
    container.innerHTML = ""; // Clear active layout frame
    
    // Array Map & Loop iteration structure parsing block cards
    eventArray.forEach(event => {
        // Structural Conditional verification processing logic (Exercise 3 Task)
        if (event.seats === 0) {
            // Skips displaying full events or marks them visually
            return; 
        }
        
        // Formulate presentation strings using target Template Literals notation
        const displayString = `${event.title} — Available Seats: ${event.seats}`;
        
        // Construct standard physical DOM elements (Exercise 7 Task)
        const card = document.createElement('div');
        card.className = "eventCard";
        card.innerHTML = `
            <h4>${event.title}</h4>
            <p class="meta-info">Date: ${event.date}</p>
            <p>Admission tier processing parameters state: <strong>${event.fee}</strong></p>
            <p><small id="seats-${event.id}">Seats Remaining: ${event.seats}</small></p>
            <button class="cta-button" style="margin: 10px 0 0 0; background-color: #2e7d32;" onclick="processQuickSeatReservation('${event.id}')">Quick Register</button>
        `;
        container.appendChild(card);
    });
}

function processQuickSeatReservation(eventId) {
    // Search target matches using functional references
    const matchedEvent = MOCK_API_DATA.find(e => e.id === eventId);
    if (matchedEvent && matchedEvent.seats > 0) {
        try {
            matchedEvent.seats--; // Decrement mathematical seats calculation parameter tracking logic
            document.getElementById(`seats-${eventId}`).innerText = `Seats Remaining: ${matchedEvent.seats}`;
            const globalRegCount = registrationTracker.increment();
            alert(`Reservation captured successfully. Tracked session registration context index: ${globalRegCount}`);
        } catch(err) {
            alert(`Internal execution warning: ${err.message}`);
        }
    }
}

// ==========================================================================
// FORM PROCESSING, DOM HOOKS, AND INTERACTION RULES (Exercises 6, 8, 11)
// ==========================================================================
function setupInteractiveListeners() {
    
    // Dynamic Dropdown Filter Mapping Engine (Exercise 8 JavaScript task requirement)
    document.getElementById('categoryFilter').onchange = function(e) {
        const selectedValue = e.target.value;
        if (selectedValue === "all") {
            renderEventCards(MOCK_API_DATA);
        } else {
            // Apply native .filter method processing arrays array criteria maps
            const filtered = MOCK_API_DATA.filter(evt => evt.category === selectedValue);
            renderEventCards(filtered);
        }
    };

    // Dynamic Search Field Key Listeners
    document.getElementById('eventSearch').onkeydown = function(e) {
        const queryText = e.target.value.toLowerCase();
        const queriedResults = MOCK_API_DATA.filter(evt => evt.title.toLowerCase().includes(queryText));
        renderEventCards(queriedResults);
    };

    // Gallery In-Place Resize Manipulation Logic Engine (Exercise 6 Double-Click Task)
    const pictures = document.querySelectorAll('.event-photo');
    pictures.forEach(img => {
        img.ondblclick = function() {
            this.style.width = "350px"; // Grow element scale inside bounds
            this.focus(); // Pull target active visibility window mapping focus context parameter rules
        };
        img.onkeydown = function(event) {
            if (event.key === 'Enter') {
                this.style.width = "200px"; // Return to original width value configurations instantly
            }
        };
    });

    // Form Blur Trigger Validation Processing Block (Exercise 6 Phone Number checking Task)
    document.getElementById('userPhone').onblur = function() {
        const regexPattern = /^\d{3}-\d{3}-\d{4}$/;
        if (this.value && !regexPattern.test(this.value)) {
            alert("Administrative Format Correction Notice: Please align target phone entries into standard 123-456-7890 structural frames.");
        }
    };

    // Form Event attended Fee Display Change Monitor
    document.getElementById('feedbackEvent').onchange = function() {
        const selectedOption = this.options[this.selectedIndex];
        const financialFee = selectedOption.getAttribute('data-fee') || "$0.00";
        document.getElementById('feeDisplay').innerText = `Event Fee: ${financialFee}`;
    };

    // Feedback Real-Time Key Character tracking infrastructure
    document.getElementById('commentsBox').onkeyup = function() {
        const characterLength = this.value.length;
        document.getElementById('charCounter').innerText = characterLength;
    };

    // Submit Feedback Confirmation Notification (Exercise 6 Click Action Task)
    document.getElementById('submitFeedbackBtn').onclick = function() {
        alert("Verification sequence finalized: Your event experiential logging block was delivered directly to municipal databases.");
    };

    // Video Playback Infrastructure Synchronization Monitoring Engine (Exercise 7 Video Invite Status Task)
    document.getElementById('promoVideo').oncanplay = function() {
        document.getElementById('videoStatus').innerText = "Status: Buffer stabilized. Video assets verified ready to stream.";
    };

    // Geolocation Activation Linking Node (Exercise 9 Geolocation Target Requirements)
    document.getElementById('findLocationBtn').onclick = function() {
        const trackingOutput = document.getElementById('locationDisplay');
        trackingOutput.innerText = "Acquiring localization satellite fixes... Please authenticate the security perimeter prompts.";

        if (!navigator.geolocation) {
            trackingOutput.innerText = "Location tracking unavailable under current application runtime compilation bounds.";
            return;
        }

        const positioningOptions = {
            enableHighAccuracy: true, // Force satellite sensor tracking calculations
            timeout: 8000,            // Constraint evaluation barrier parameters mapped to 8 seconds
            maximumAge: 0             // Eliminate caching references entirely
        };

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                trackingOutput.style.color = "#2e7d32";
                trackingOutput.innerText = `Satellite Sync Verified:\nLatitude Variant Vector: ${pos.coords.latitude}°\nLongitude Variant Vector: ${pos.coords.longitude}°`;
            },
            (err) => {
                trackingOutput.style.color = "#c62828";
                switch(err.code) {
                    case err.PERMISSION_DENIED:
                        trackingOutput.innerText = "Access blocked by user configurations. Please configure browser allowance scopes manually.";
                        break;
                    case err.POSITION_UNAVAILABLE:
                        trackingOutput.innerText = "Environmental communication barrier detected: Positioning reference drops tracked.";
                        break;
                    case err.TIMEOUT:
                        trackingOutput.innerText = "Response network parameters broken: Geolocation calculation time constraints crossed.";
                        break;
                }
            }, 
            positioningOptions
        );
    };

    // Master Form Complete Submission Handling Pipeline
    const registrationForm = document.getElementById('registrationForm');
    registrationForm.onsubmit = function(event) {
        event.preventDefault(); // Terminate natural navigation patterns
        
        // Clear all preceding warning signals
        document.querySelectorAll('.error-msg').forEach(el => el.innerText = "");
        
        let localValidationFlag = true;
        
        // Element Map Traversal Extraction Framework (Exercise 11 Task Requirements)
        const formElements = registrationForm.elements;
        const nameVal = formElements['fullName'].value.trim();
        const emailVal = formElements['userEmail'].value.trim();
        const dateVal = formElements['eventDate'].value;
        const typeVal = formElements['eventType'].value;
        
        // Evaluation constraints
        if (!nameVal) {
            document.getElementById('nameError').innerText = "Full structural tracking identity notation is mandatory.";
            localValidationFlag = false;
        }
        if (!emailVal || !emailVal.includes('@')) {
            document.getElementById('emailError').innerText = "Input structures do not conform to true target routing pathways.";
            localValidationFlag = false;
        }
        if (!dateVal) {
            document.getElementById('dateError').innerText = "Select a clear structural calendar date target block.";
            localValidationFlag = false;
        }
        if (!typeVal) {
            document.getElementById('typeError').innerText = "An administrative category tracking parameter selection is missing.";
            localValidationFlag = false;
        }
        
        if (localValidationFlag) {
            // Render confirmation statement dynamically out via standard structural <output> selectors
            document.getElementById('confirmation').value = `Registration confirmed for "${nameVal}"! Welcome aboard data sync node sequence channels.`;
        }
    };
}

// ==========================================================================
// PREFERENCES CONTROLLERS & STORAGE DRIVERS (Exercise 8 Memory Pipelines)
// ==========================================================================
function initializeSavedPreferences() {
    // Fetch long term browser strings directly out of localStorage blocks
    const userSelectedCachedType = localStorage.getItem('preferredEvent');
    if (userSelectedCachedType) {
        const dropdownNode = document.getElementById('eventType');
        dropdownNode.value = userSelectedCachedType;
    }
}

function savePreference(selectedValue) {
    if(selectedValue) {
        localStorage.setItem('preferredEvent', selectedValue);
        sessionStorage.setItem('sessionInstanceActive', 'true'); // Exercise objectives state session monitoring logging
    }
}

// Map preference saving changes instantly down to individual action selectors
document.getElementById('eventType').addEventListener('change', function() {
    savePreference(this.value);
});

function clearPreferences() {
    localStorage.clear();
    sessionStorage.clear();
    
    // Clear functional visualization values instantly inside active views
    document.getElementById('eventType').value = "";
    document.getElementById('confirmation').value = "";
    alert("Application storage registries completely reset.");
}

document.getElementById('clearPrefBtn').onclick = clearPreferences;

// Prevent random browser exiting patterns when inputs stand volatile (Exercise 7 Task)
window.onbeforeunload = function(e) {
    const inputSnapshot = document.getElementById('fullName').value;
    if (inputSnapshot && inputSnapshot.length > 0) {
        e.preventDefault();
        return "Unfinished form actions logged inside application layers. Proceed with reset?";
    }
};