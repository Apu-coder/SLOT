// ==UserScript==
// @name         SLOT CUTTER AMIT KHULNA UPDATED - FIXED
// @namespace    http://tampermonkey.net/
// @version      5.4
// @description  Complete SLOT CUTTER LOGIN INFO PAYMENT 3 in 1 with updated payment CAPTCHA - Fixed 403 errors
// @author       Sudiptta Apu & Some
// @match        https://payment.ivacbd.com/*
// @match        https://api-payment.ivacbd.com/*
// @grant        GM_addStyle
// @grant        GM_openInTab
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @connect      payment.ivacbd.com
// @connect      api-payment.ivacbd.com
// @connect      api.capsolver.com
// ==/UserScript==

(function() {
    'use strict';
    // CONFIGURATION SECTION
    const CONFIG = {
        application: {
            highcom: "3",
            webFileId: "BGDRV0598625",
            ivacId: "2",
            visaType: "6",
            familyCount: "0",
            visitPurpose: "PURPOSE FOR BETTER TREATMENT"
        },
        personal: {
            fullName: "EITI RANI PAUL",
            email: "khadijakhanam251@gmail.com",
            phone: "01819496835", //112233
            familyMembers: [
                {
                    name: "DEVDAS PAUL",
                    webFileNo: "BGDKV0598725"
                },
                {
                    name: "SUMON MONDAL",
                    webFileNo: "BGDKV057FB25"
                },
                {
                    name: "GOUTAM MONDAL",
                    webFileNo: "BGDKV0580025"
                },
                {
                    name: "PROVA RANI MONDAL",
                    webFileNo: "BGDKV0580525"
                }
            ]
        },
        captcha: {
            apiKey: "CAP-923EF9B1103A2E23E1E8EF772B2147B57561DFFFBF3B27D41DB24283CF19EB5E",
            siteKey: "0x4AAAAAABpNUpzYeppBoYpe",
            paymentSiteKey: "0x4AAAAAABt10LeownJ9fyBe" // NEW PAYMENT SITE KEY
        }
    };

    // Filter familyMembers based on familyCount at startup
    CONFIG.personal.familyMembers = CONFIG.personal.familyMembers.slice(0, parseInt(CONFIG.application.familyCount));

    // Create the UI container
    const container = document.createElement('div');
    container.className = 'ivac-glass-container';
    container.innerHTML = `
        <h3><strong>🔥 SLOT  CUTTER 🔥</strong></h3>

        <div class="ivac-tabs">
            <div class="ivac-tab" data-tab="LOGIN">LOGIN</div>
            <div class="ivac-tab active" data-tab="INFO">INFO</div>
            <div class="ivac-tab" data-tab="PAY">PAYMENT</div>
        </div>

        <div class="ivac-tab-content active" id="INFO-tab">
            <div class="ivac-input-group">
                <label for="auth-token">Authorization Token <span id="token-status" class="status-indicator status-error"></span></label>
                <input type="text" id="auth-token" placeholder="Bearer token...">
            </div>

            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #c1b30e, #0ca213); flex: 1;" id="submit-app">APP</button>
                <button class="ivac-btn" style="background: linear-gradient(45deg, #2196F3, #0D47A1); flex: 1;" id="submit-personal">PER</button>
                <button class="ivac-btn" style="background: linear-gradient(45deg, #FF9800, #E65100); flex: 1;" id="submit-overview">OVER</button>
            </div>

            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #982dc1, #6b2cd7); flex: 1;" id="auto-submit">AUTO START</button>
            </div>

            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <button class="ivac-btn" style="background: linear-gradient(20deg, #fa960d, #e9ab00); flex: 1;" id="send-otp">OTP</button>
                <button class="ivac-btn" style="background: linear-gradient(45deg, #2776b0, #21936e); flex: 1;" id="resend-otp">Resend</button>
                <button class="ivac-btn cancel-all-btn" style="flex: 1;" id="cancel-all-info">CANCEL</button>
            </div>

            <div class="ivac-input-group">
                <input type="text" id="otp-input" style="display: flex; gap: 10px; margin-bottom: 15px;" placeholder="Enter OTP">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #dc07cc, #e46d4d);" id="verify-otp">Verify OTP</button>
            </div>

            <div class="ivac-response" id="ivac-response"></div>
        </div>

        <div class="ivac-tab-content" id="LOGIN-tab">
            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #05d22d, #04704e); flex: 1;" id="solve-login-captcha">Solve Login CAPTCHA</button>
            </div>
            <div class="ivac-input-group" style="display: flex; gap: 10px; margin-bottom: 15px;">
                <input type="text" id="ivac-mobile" placeholder="017*********" style="flex: 1;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #2196F3, #00BCD4); width: auto;" id="ivac-mobile-btn">Verify Mobile</button>
            </div>

            <div class="ivac-input-group" style="display: flex; gap: 10px; margin-bottom: 15px;">
                <input type="password" id="ivac-password" placeholder="Your password" style="flex: 1;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #2196F3, #00BCD4); width: auto;" id="ivac-password-btn">Login</button>
            </div>

            <div class="ivac-input-group" style="display: flex; gap: 10px; margin-bottom: 15px;">
                <input type="text" id="ivac-otp-auth" placeholder="6-digit OTP" style="flex: 1;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #2196F3, #00BCD4); width: auto;" id="ivac-otp-btn">Verify OTP</button>
            </div>

            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #fd0faf, #daa507); flex: 1;" id="solve-captcha">Solve CAPTCHA</button>
            </div>

            <div class="ivac-response" id="ivac-auth-response"></div>
        </div>

        <div class="ivac-tab-content" id="PAY-tab">
            <div class="ivac-input-group">
                <input type="date" id="appointment-date" class="ivac-date-picker">
            </div>

            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <button class="ivac-btn" style="background: linear-gradient(45deg, #2196F3, #00BCD4); flex: 1;" id="get-time-slots">Time Slots</button>
                <button class="ivac-btn" style="background: linear-gradient(45deg, #9C27B0, #6A1B9A); flex: 1;" id="generate-captcha">CAPTCHA</button>
            </div>

            <div id="time-slots-container" class="time-slot-container" style="display: none;"></div>

            <div id="ivac-captcha-container">
                <div class="captcha-wrapper">
                    <img id="ivac-captcha-image" style="display: none;">
                    <button class="captcha-reload" id="reload-captcha" title="Reload CAPTCHA">
                        <svg width="24" height="24" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M10 11H7.101l.001-.009a5 5 0 0 1 .752-1.787a5.05 5.05 0 0 1 2.2-1.811q.455-.193.938-.291a5.1 5.1 0 0 1 2.018 0a5 5 0 0 1 2.525 1.361l1.416-1.412a7 7 0 0 0-2.224-1.501a7 7 0 0 0-1.315-.408a7.1 7.1 0 0 0-2.819 0a7 7 0 0 0-1.316.409a7.04 7.04 0 0 0-3.08 2.534a7 7 0 0 0-1.054 2.505c-.028.135-.043.273-.063.41H2l4 4zm4 2h2.899l-.001.008a4.98 4.98 0 0 1-2.103 3.138a4.9 4.9 0 0 1-1.787.752a5.1 5.1 0 0 1-2.017 0a5 5 0 0 1-1.787-.752a5 5 0 0 1-.74-.61L7.05 16.95a7 7 0 0 0 2.225 1.5c.424.18.867.317 1.315.408a7.1 7.1 0 0 0 2.818 0a7.03 7.03 0 0 0 4.395-2.945a7 7 0 0 0 1.053-2.503c.027-.135.043-.273.063-.41H22l-4-4z"></path>
                        </svg>
                    </button>
                </div>
                <div class="captcha-input-container">
                    <input type="text" id="captcha-input" placeholder="Enter CAPTCHA text" maxlength="6" pattern="[A-Za-z0-9]{6}">
                    <button class="ivac-btn" id="verify-captcha" style="background: linear-gradient(45deg, #04ffff, #019607);">Verify</button>
                </div>
            </div>

            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                    <button class="ivac-btn" style="background: linear-gradient(45deg, #5575d8, #9428d5); flex: 1;" id="solve-pay-captcha">Solve PAY CAPTCHA</button>
            </div>

            <button class="ivac-btn" style="background: linear-gradient(45deg, #FF9800, #E65100); margin-top: 10px;" id="pay-now">Pay Now</button>

            <div class="ivac-response" id="ivac-pay-response"></div>
        </div>

        <div class="ivac-footer">
            <button class="ivac-btn cancel-all-btn" id="cancel-all">CANCEL ALL REQUESTS</button>
        </div>
    `;

    // ====== DRAG FUNCTIONALITY ======
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    const header = container.querySelector('h3');

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        container.style.top = (container.offsetTop - pos2) + "px";
        container.style.left = (container.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }

    header.onmousedown = dragMouseDown;

    document.body.appendChild(container);

    // Tab functionality
    const tabs = container.querySelectorAll('.ivac-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            document.querySelectorAll('.ivac-tab-content').forEach(content => {
                content.classList.remove('active');
            });

            document.getElementById(`${tab.dataset.tab}-tab`).classList.add('active');
        });
    });

    // Payment-related variables
    let captchaToken = null;
    let paymentCaptchaToken = null; // NEW: Separate token for payment CAPTCHA
    let captchaId = null;
    let verifiedCaptchaId = null;
    let selectedDate = null;
    let selectedTime = null;
    let timeSlots = [];
    let accessToken = '';
    let token;

    // Automation variables
    let isAutoRunning = false;
    let currentStep = 0; // 0=APP, 1=PER, 2=OVER
    const steps = ['submit-app', 'submit-personal', 'submit-overview'];
    let retryCount = 0;
    const maxRetries = 50;

    // Track active requests
    const activeRequests = {
        fetches: new Set(),
        xhrs: new Set(),

        // Cancel all requests
        cancelAll: function() {
            let count = 0;

            // Cancel fetch requests
            this.fetches.forEach(controller => {
                controller.abort();
                count++;
            });
            this.fetches.clear();

            // Cancel XHR requests
            this.xhrs.forEach(xhr => {
                xhr.abort();
                count++;
            });
            this.xhrs.clear();

            return count; // Return number of canceled requests
        }
    };

    // Helper function to display responses
    function displayResponse(responseElement, data) {
        try {
            const formatted = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
            responseElement.textContent = formatted;
        } catch (e) {
            responseElement.textContent = data;
        }
    }

    // Helper function to update token status -indicator
    function updateTokenStatus(valid) {
        const indicator = document.getElementById('token-status');
        indicator.className = valid ? 'status-indicator status-ready' : 'status-indicator status-error';
    }

    // Helper function to make API requests with proper cookie handling
    async function makeApiRequest(url, method, body = null, headers = {}) {
        const defaultHeaders = {
            "accept": "application/json",
            "accept-language": "en-US,en;q=0.9",
            "content-type": "application/json",
            "language": "en",
            "priority": "u=1, i",
            "sec-ch-ua": "\"Not;A=Brand\";v=\"99\", \"Google Chrome\";v=\"139\", \"Chromium\";v=\"139\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-site",
            "referer": window.location.href,
            "origin": window.location.origin
        };

        // Skip authorization header for login endpoints
        if (!url.includes('/mobile-verify') && !url.includes('/login') && !url.includes('/login-otp')) {
            if(!token){token = document.getElementById('auth-token').value.trim();}
            if (!headers.authorization && accessToken) {
                headers.authorization = 'Bearer '+accessToken;
            } else {
                headers.authorization = token;
            }
        }

        const options = {
            method: method,
            headers: { ...defaultHeaders, ...headers },
            body: body ? JSON.stringify(body) : null,
            mode: "cors",
            credentials: "include" // Changed to include to send cookies
        };

        try {
            const response = await fetch(url, options);

            // Check if we got a Cloudflare challenge
            if (response.status === 403 || response.status === 503) {
                const responseText = await response.text();
                if (responseText.includes('Enable JavaScript and cookies to continue') ||
                    responseText.includes('Checking your browser')) {
                    throw new Error('Cloudflare protection detected. Please try again in a moment.');
                }
            }

            const data = await response.json();

            if (!response.ok || data?.status !== "success") {
                const errorMsg = data?.message ||
                      (data?.status === "error" ? "API returned error status" : "API request failed");
                throw new Error(errorMsg);
            }

            return data;
        } catch (error) {
            throw error;
        }
    }

    // ====== CAPTCHA SOLVER FUNCTIONS ======
    async function solveCaptcha() {
        const btn = document.getElementById('solve-captcha');
        const responseElement = document.getElementById('ivac-auth-response');
        const originalText = btn.textContent;
        let isSolving = false;

        if (isSolving) return;
        isSolving = true;

        // Update button state
        btn.textContent = 'Solving...';
        btn.style.background = 'linear-gradient(45deg, #ff0000, #e600a8)';
        btn.style.cursor = 'wait';
        displayResponse(responseElement, 'Starting CAPTCHA solve...');

        try {
            // Create task
            const createResponse = await fetch("https://api.capsolver.com/createTask", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    clientKey: CONFIG.captcha.apiKey,
                    task: {
                        type: "AntiCloudflareTask",
                        websiteURL: window.location.href,
                        websiteKey: CONFIG.captcha.siteKey,
                        metadata: { type: "turnstile" }
                    }
                }),
                credentials: "omit"
            });

            const createResult = await createResponse.json();
            displayResponse(responseElement, 'Task created: ' + JSON.stringify(createResult, null, 2));

            if (!createResult.taskId) throw new Error("No task ID received");

            // Check status until solved
            const solution = await checkTaskStatus(createResult.taskId, responseElement);
            captchaToken = solution.token;
            displayResponse(responseElement, 'CAPTCHA SOLVED! Token: ' + captchaToken);

            // Reset button
            btn.textContent = 'Solved!';
            btn.style.background = 'linear-gradient(45deg, #4CAF50, #2E7D32)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(45deg, #ea6cff, #39b7ff)';
            }, 2000);

            return captchaToken;

        } catch (error) {
            console.error('CAPTCHA solve failed:', error);
            displayResponse(responseElement, 'CAPTCHA solve failed: ' + error.message);
            btn.textContent = 'Error - Try Again';
            btn.style.background = 'linear-gradient(45deg, #F44336, #C62828)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(45deg, #9C27B0, #6A1B9A)';
            }, 2000);
            throw error;
        } finally {
            isSolving = false;
            btn.style.cursor = 'pointer';
        }
    }

    async function checkTaskStatus(taskId, responseElement) {
        let attempts = 0;
        const maxAttempts = 15; // ~30 seconds total with 2s delays
        const delay = 2000;

        while (attempts < maxAttempts) {
            attempts++;
            displayResponse(responseElement, `Checking CAPTCHA status (${attempts}/${maxAttempts})...`);

            const response = await fetch("https://api.capsolver.com/getTaskResult", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    clientKey: CONFIG.captcha.apiKey,
                    taskId: taskId
                }),
                credentials: "omit"
            });

            const result = await response.json();
            displayResponse(responseElement, 'Status check: ' + result.status);

            if (result.status === "ready") {
                return result.solution;
            }
            if (result.status === "failed") {
                throw new Error(result.error || "Task failed");
            }

            await new Promise(resolve => setTimeout(resolve, delay));
        }

        throw new Error("Max status checks reached");
    }

    // Add event listener for the Solve CAPTCHA button
    document.getElementById('solve-captcha').addEventListener('click', solveCaptcha);

    // ====== APPLICATION INFO SUBMIT WITH CAPTCHA ======
    document.getElementById('submit-app').addEventListener('click', async () => {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        // If we don't have a CAPTCHA token yet, try to solve it first
        if (!captchaToken) {
            try {
                displayResponse(responseElement, 'No CAPTCHA token found. Trying to solve CAPTCHA first...');
                await solveCaptcha();
            } catch (error) {
                displayResponse(responseElement, 'Failed to solve CAPTCHA: ' + error.message);
                return;
            }
        }

        const payload = {
            highcom: CONFIG.application.highcom,
            webfile_id: CONFIG.application.webFileId,
            webfile_id_repeat: CONFIG.application.webFileId,
            ivac_id: CONFIG.application.ivacId,
            visa_type: CONFIG.application.visaType,
            family_count: CONFIG.application.familyCount,
            visit_purpose: CONFIG.application.visitPurpose,
            captcha_token_q2s3f4: captchaToken
        };

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/application-info-submit-t7u46y",
                "POST",
                payload
            );
            displayResponse(responseElement, data);
            return {success: true, data};
        } catch (error) {
            displayResponse(responseElement, error.message);
            return {success: false, error};
        }
    });

    // Personal info submit
    document.getElementById('submit-personal').addEventListener('click', async () => {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        // Create family object with only the configured number of members
        const family = {};
        const numMembers = parseInt(CONFIG.application.familyCount);

        for (let i = 0; i < numMembers; i++) {
            if (CONFIG.personal.familyMembers[i]) {
                family[i + 1] = {
                    webfile_no: CONFIG.personal.familyMembers[i].webFileNo,
                    again_webfile_no: CONFIG.personal.familyMembers[i].webFileNo,
                    name: CONFIG.personal.familyMembers[i].name
                };
            }
        }

        const payload = {
            full_name: CONFIG.personal.fullName,
            email_name: CONFIG.personal.email,
            phone: CONFIG.personal.phone,
            webfile_id: CONFIG.application.webFileId,
            family: numMembers > 0 ? family : undefined
        };

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/personal-info-submit",
                "POST",
                payload
            );
            displayResponse(responseElement, data);
            return {success: true, data};
        } catch (error) {
            displayResponse(responseElement, error.message);
            return {success: false, error};
        }
    });

    // Overview submit
    document.getElementById('submit-overview').addEventListener('click', async () => {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/overview-submit",
                "POST",
                null
            );
            displayResponse(responseElement, data);
            return {success: true, data};
        } catch (error) {
            displayResponse(responseElement, error.message);
            return {success: false, error};
        }
    });

    // Send OTP
    document.getElementById('send-otp').addEventListener('click', async () => {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/pay-otp-sent",
                "POST",
                { resend: 0 }
            );
            displayResponse(responseElement, data);
            document.getElementById('otp-input').style.display = 'block';
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // Resend OTP
    document.getElementById('resend-otp').addEventListener('click', async () => {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/pay-otp-sent",
                "POST",
                { resend: 1 }
            );
            displayResponse(responseElement, data);
            document.getElementById('otp-input').style.display = 'block';
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // Verify OTP
    document.getElementById('verify-otp').addEventListener('click', async () => {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const otp = document.getElementById('otp-input').value.trim();
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        if (!otp) {
            displayResponse(responseElement, 'Please enter OTP');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/pay-otp-verify",
                "POST",
                { otp: otp }
            );

            // Store the automatic date but don't override manual selection
            const autoSelectedDate = data.data.slot_dates[0];
            console.log('Auto-selected date:', autoSelectedDate);

            // Only set selectedDate if no manual selection exists
            if (!document.getElementById('appointment-date').value) {
                selectedDate = autoSelectedDate;
                document.getElementById('appointment-date').value = autoSelectedDate;
            }

            displayResponse(responseElement, data);
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // Add event listener for manual date selection
    document.getElementById('appointment-date').addEventListener('change', function() {
        selectedDate = this.value;
        console.log('Manually selected date:', selectedDate);
    });

    // Get time slots
    document.getElementById('get-time-slots').addEventListener('click', async function() {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-pay-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        // Get the selected date from either manual selection or automatic
        const dateInput = document.getElementById('appointment-date').value;
        if (dateInput) {
            selectedDate = dateInput;
        }

        if (!selectedDate) {
            displayResponse(responseElement, 'Please select a date');
            return;
        }

        try {
            displayResponse(responseElement, `Fetching slots for ${selectedDate}...`);
            const result = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/pay-slot-time",
                "POST",
                { appointment_date: selectedDate }
            );

            if(result.data.slot_times){
                selectedTime = result.data.slot_times[0].time_display;
                if(!selectedTime){
                    selectedTime = "09:00 - 09:59";
                }
                console.log('Slot time is : ', selectedTime);
            }else{
                selectedTime = "09:00 - 09:59";
            }

            // Clear previous response and show the exact server message
            responseElement.textContent = result?.message || "Slot information received";

            if (result?.status === "success" && result?.data?.slot_times?.length > 0) {
                timeSlots = result.data.slot_times.map(slot => ({
                    id: slot.id,
                    display: slot.time_display,
                    available: slot.availableSlot
                }));

                renderTimeSlots();

                // Append available slots information
                const slotsInfo = timeSlots.map(slot =>
                                                `${slot.display} (Available: ${slot.available})`
                                               ).join('\n');

                responseElement.textContent += '\n\nAvailable Slots:\n' + slotsInfo;
            } else {
                timeSlots = [];
                renderTimeSlots();
                responseElement.textContent += '\n\n' + (result?.message || "No available time slots for selected date");
            }
        } catch (error) {
            displayResponse(responseElement, 'Error fetching time slots: ' + error.message);
            timeSlots = [];
            renderTimeSlots();
        }
    });

    function renderTimeSlots() {
        const container = document.getElementById('time-slots-container');
        container.innerHTML = '';
        container.style.display = 'block';

        if (timeSlots.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: #bbb; font-size: 12px;">No time slots available</div>';
            return;
        }

        timeSlots.forEach(slot => {
            const slotElement = document.createElement('div');
            slotElement.className = 'time-slot';
            slotElement.textContent = `${slot.display} (Available slots ${slot.available})`;
            slotElement.addEventListener('click', () => {
                document.querySelectorAll('.time-slot').forEach(el => el.classList.remove('selected'));
                slotElement.classList.add('selected');
            });
            container.appendChild(slotElement);
        });
    }

    // Generate CAPTCHA
    document.getElementById('generate-captcha').addEventListener('click', async function() {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-pay-response');
        const captchaImg = document.getElementById('ivac-captcha-image');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        try {
            displayResponse(responseElement, 'Generating 6-digit CAPTCHA...');
            const result = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/captcha/generate-pay",
                "GET"
            );

            if (result?.status === "success" && result.data?.captcha_image) {
                captchaId = result.data.captcha_id;
                console.log('Current Captcha Id is:', captchaId);

                // Set the image source directly from the base64 data
                captchaImg.src = result.data.captcha_image;
                captchaImg.style.display = 'block';
                document.getElementById('captcha-input').value = '';

                displayResponse(responseElement, result.message || '6-digit CAPTCHA generated successfully');
            } else {
                displayResponse(responseElement, result?.message || "CAPTCHA generation failed");
                captchaImg.style.display = 'none';
            }
        } catch (error) {
            displayResponse(responseElement, 'Error generating CAPTCHA: ' + error.message);
            captchaImg.style.display = 'none';
        }
    });

    // Verify CAPTCHA
    document.getElementById('verify-captcha').addEventListener('click', async function() {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const captchaText = document.getElementById('captcha-input').value.trim();
        const responseElement = document.getElementById('ivac-pay-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        if (!captchaText || captchaText.length !== 6) {
            displayResponse(responseElement, 'Please enter exactly 6-digit CAPTCHA code');
            return;
        }

        if (!captchaId) {
            displayResponse(responseElement, 'No CAPTCHA available - please generate one first');
            return;
        }

        try {
            displayResponse(responseElement, 'Verifying CAPTCHA...');
            const result = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/captcha/verify-pay",
                "POST",
                {
                    captcha_input: captchaText,
                    captcha_id: captchaId
                }
            );

            if (result?.status === "success") {
                displayResponse(responseElement, 'CAPTCHA verified successfully! Ready to pay.');
            } else {
                displayResponse(responseElement, result?.message || "CAPTCHA verification failed");
            }
        } catch (error) {
            displayResponse(responseElement, 'Error verifying CAPTCHA: ' + error.message);
        }
    });

    // Reload CAPTCHA
    document.getElementById('reload-captcha').addEventListener('click', function() {
        document.getElementById('generate-captcha').click();
    });

    // Solve PAY CAPTCHA button - UPDATED FOR PAYMENT SITE KEY
    document.getElementById('solve-pay-captcha').addEventListener('click', async () => {
        const btn = document.getElementById('solve-pay-captcha');
        const responseElement = document.getElementById('ivac-pay-response');
        const originalText = btn.textContent;

        btn.textContent = 'Solving...';
        btn.style.background = 'linear-gradient(45deg, #ff0000, #e600a8)';
        btn.style.cursor = 'wait';
        displayResponse(responseElement, 'Starting PAY CAPTCHA solve...');

        try {
            // Create task with payment site key
            const createResponse = await fetch("https://api.capsolver.com/createTask", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    clientKey: CONFIG.captcha.apiKey,
                    task: {
                        type: "AntiCloudflareTask",
                        websiteURL: window.location.href,
                        websiteKey: CONFIG.captcha.paymentSiteKey, // USING PAYMENT SITE KEY
                        metadata: { type: "turnstile" }
                    }
                }),
                credentials: "omit"
            });

            const createResult = await createResponse.json();
            displayResponse(responseElement, 'PAY CAPTCHA task created: ' + JSON.stringify(createResult, null, 2));

            if (!createResult.taskId) throw new Error("No task ID received");

            // Check status until solved
            const solution = await checkPayCaptchaStatus(createResult.taskId, responseElement);
            paymentCaptchaToken = solution.token; // Store payment captcha token separately
            displayResponse(responseElement, 'PAY CAPTCHA SOLVED! Token: ' + paymentCaptchaToken);

            // Reset button
            btn.textContent = 'Solved!';
            btn.style.background = 'linear-gradient(45deg, #4CAF50, #2E7D32)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(45deg, #5d72fb, #ff5c15)';
            }, 2000);

            return paymentCaptchaToken;

        } catch (error) {
            console.error('PAY CAPTCHA solve failed:', error);
            displayResponse(responseElement, 'PAY CAPTCHA solve failed: ' + error.message);
            btn.textContent = 'Error - Try Again';
            btn.style.background = 'linear-gradient(45deg, #F44336, #C62828)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(45deg, #893bfd, #c463ff)';
            }, 2000);
            throw error;
        } finally {
            btn.style.cursor = 'pointer';
        }
    });

    // Add this helper function with your other functions
    async function checkPayCaptchaStatus(taskId, responseElement) {
        let attempts = 0;
        const maxAttempts = 15;
        const delay = 2000;

        while (attempts < maxAttempts) {
            attempts++;
            displayResponse(responseElement, `Checking PAY CAPTCHA status (${attempts}/${maxAttempts})...`);

            const response = await fetch("https://api.capsolver.com/getTaskResult", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    clientKey: CONFIG.captcha.apiKey,
                    taskId: taskId
                }),
                credentials: "omit"
            });

            const result = await response.json();
            displayResponse(responseElement, 'PAY CAPTCHA status: ' + result.status);

            if (result.status === "ready") {
                return result.solution;
            }
            if (result.status === "failed") {
                throw new Error(result.error || "Task failed");
            }

            await new Promise(resolve => setTimeout(resolve, delay));
        }

        throw new Error("Max status checks reached");
    }

    // Pay Now - UPDATED TO USE PAYMENT CAPTCHA TOKEN
    document.getElementById('pay-now').addEventListener('click', async () => {
        console.log('Selected date is : ', selectedDate);
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-pay-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return;
        }

        if (!selectedDate || !selectedTime) {
            displayResponse(responseElement, 'Please select date and time slot');
            return;
        }

        // Check if we have a payment CAPTCHA token
        if (!paymentCaptchaToken) {
            displayResponse(responseElement, 'Please solve PAY CAPTCHA first');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/pay-now-k7h3t9",
                "POST",
                {
                    appointment_date: selectedDate,
                    appointment_time: selectedTime,
                    captcha_token_h7e3g5: paymentCaptchaToken, // USING PAYMENT CAPTCHA TOKEN
                    selected_payment: {
                        name: "VISA",
                        slug: "visacard",
                        link: "https://securepay.sslcommerz.com/gwprocess/v4/image/gw1/visa.png"
                    }
                }
            );

            displayResponse(responseElement, data);

            if (data.status == 'success' && data.data.url) {
                console.log(data.data.url);
                window.open(data.data.url, '_blank');
            }
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // Cancel all requests button
    document.getElementById('cancel-all').addEventListener('click', function() {
        const count = activeRequests.cancelAll();
        const responseElements = document.querySelectorAll('.ivac-response');
        responseElements.forEach(el => {
            el.textContent = `Cancelled ${count} active requests\n${el.textContent}`;
        });
        console.log(`Cancelled ${count} active requests`);
    });

    // Cancel all requests button for INFO tab
    document.getElementById('cancel-all-info').addEventListener('click', function() {
        const count = activeRequests.cancelAll();
        const responseElements = document.querySelectorAll('.ivac-response');
        responseElements.forEach(el => {
            el.textContent = `Cancelled ${count} active requests\n${el.textContent}`;
        });
        console.log(`Cancelled ${count} active requests`);
    });

    // ====== AUTOMATION FUNCTIONS ======
    async function runAutomationStep() {
        if (!isAutoRunning) return;

        // Stop if we've completed all steps
        if (currentStep >= steps.length) {
            displayResponse(document.getElementById('ivac-response'), '✅ All steps completed successfully!');
            stopAutomation();
            return;
        }

        const buttonId = steps[currentStep];
        const button = document.getElementById(buttonId);
        const responseElement = document.getElementById('ivac-response');

        try {
            // Highlight current step button
            document.querySelectorAll('.ivac-btn').forEach(btn => btn.style.boxShadow = 'none');
            button.style.boxShadow = '0 0 10px 2px rgba(255,255,255,0.7)';

            // Execute the current step
            let result;
            if (buttonId === 'submit-app') {
                result = await handleAppStep();
            } else if (buttonId === 'submit-personal') {
                result = await handlePerStep();
            } else if (buttonId === 'submit-overview') {
                result = await handleOverStep();
            }

            if (result && result.status_code === 200) {
                // Success - move to next step
                retryCount = 0;
                currentStep++;
                displayResponse(responseElement, `✅ Step ${buttonId} completed successfully.`);

                // Only continue if there are more steps
                if (currentStep < steps.length) {
                    const delay = 10000 + Math.random() * 5000;
                    setTimeout(runAutomationStep, delay);
                } else {
                    displayResponse(responseElement, '🎉 All steps completed successfully!');
                    stopAutomation();
                }
            } else {
                // Error - retry same step
                handleStepError(buttonId, responseElement);
            }
        } catch (error) {
            handleStepError(buttonId, responseElement, error.message);
        }
    }

    function handleStepError(buttonId, responseElement, errorMessage = null) {
        retryCount++;
        if (retryCount >= maxRetries) {
            displayResponse(responseElement, `❌ Max retries (${maxRetries}) reached for step ${buttonId}. Stopping automation.`);
            stopAutomation();
            return;
        }

        const message = errorMessage
        ? `⚠️ Error in step ${buttonId}: ${errorMessage}. Retrying (${retryCount}/${maxRetries})...`
        : `⚠️ Error in step ${buttonId}. Retrying (${retryCount}/${maxRetries})...`;

        displayResponse(responseElement, message);

        // Random delay before retry (7-10 seconds)
        const delay = 7000 + Math.random() * 3000;
        setTimeout(runAutomationStep, delay);
    }

    async function handleAppStep() {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return null;
        }

        // If we don't have a CAPTCHA token yet, try to solve it first
        if (!captchaToken) {
            try {
                displayResponse(responseElement, 'No CAPTCHA token found. Trying to solve CAPTCHA first...');
                await solveCaptcha();
            } catch (error) {
                displayResponse(responseElement, 'Failed to solve CAPTCHA: ' + error.message);
                return null;
            }
        }

        const payload = {
            highcom: CONFIG.application.highcom,
            webfile_id: CONFIG.application.webFileId,
            webfile_id_repeat: CONFIG.application.webFileId,
            ivac_id: CONFIG.application.ivacId,
            visa_type: CONFIG.application.visaType,
            family_count: CONFIG.application.familyCount,
            visit_purpose: CONFIG.application.visitPurpose,
            captcha_token_q2s3f4: captchaToken
        };

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/application-info-submit-t7u46y",
                "POST",
                payload
            );
            displayResponse(responseElement, data);
            return data;
        } catch (error) {
            displayResponse(responseElement, error.message);
            return null;
        }
    }

    async function handlePerStep() {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return null;
        }

        const family = {};
        CONFIG.personal.familyMembers.forEach((member, index) => {
            family[index + 1] = {
                webfile_no: member.webFileNo,
                again_webfile_no: member.webFileNo,
                name: member.name
            };
        });

        const payload = {
            full_name: CONFIG.personal.fullName,
            email_name: CONFIG.personal.email,
            phone: CONFIG.personal.phone,
            webfile_id: CONFIG.application.webFileId,
            family: family
        };

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/personal-info-submit",
                "POST",
                payload
            );
            displayResponse(responseElement, data);
            return data;
        } catch (error) {
            displayResponse(responseElement, error.message);
            return null;
        }
    }

    async function handleOverStep() {
        if(!token){token = document.getElementById('auth-token').value.trim();}
        const responseElement = document.getElementById('ivac-response');

        if (!token) {
            displayResponse(responseElement, 'Please enter authorization token');
            return null;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/payment/overview-submit",
                "POST",
                null
            );
            displayResponse(responseElement, data);
            return data;
        } catch (error) {
            displayResponse(responseElement, error.message);
            return null;
        }
    }

    function startAutomation() {
        if (isAutoRunning) return;

        isAutoRunning = true;
        currentStep = 0; // Reset to first step
        retryCount = 0;
        document.getElementById('auto-submit').textContent = 'AUTO STOP';
        document.getElementById('auto-submit').style.background = 'linear-gradient(45deg, #f436da, #be0c0f)';
        displayResponse(document.getElementById('ivac-response'), '🚀 Automation started - APP > PER > OVER');
        runAutomationStep();
    }

    function stopAutomation() {
        isAutoRunning = false;
        document.getElementById('auto-submit').textContent = 'AUTO START';
        document.getElementById('auto-submit').style.background = 'linear-gradient(45deg, #08597a, #16a237)';
        document.querySelectorAll('.ivac-btn').forEach(btn => btn.style.boxShadow = 'none');
    }

    // Auto submit button
    document.getElementById('auto-submit').addEventListener('click', function() {
        if (isAutoRunning) {
            stopAutomation();
        } else {
            startAutomation();
        }
    });

    // Add this function with your other functions
    async function solveLoginCaptcha() {
        const btn = document.getElementById('solve-login-captcha');
        const responseElement = document.getElementById('ivac-auth-response');
        const originalText = btn.textContent;
        let isSolving = false;

        if (isSolving) return;
        isSolving = true;

        // Update button state
        btn.textContent = 'Solving...';
        btn.style.background = 'linear-gradient(45deg, #FF9800, #E65100)';
        btn.style.cursor = 'wait';
        displayResponse(responseElement, 'Starting login CAPTCHA solve...');

        try {
            // Create task
            const createResponse = await fetch("https://api.capsolver.com/createTask", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    clientKey: CONFIG.captcha.apiKey,
                    task: {
                        type: "AntiCloudflareTask",
                        websiteURL: window.location.href,
                        websiteKey: CONFIG.captcha.siteKey,
                        metadata: { type: "turnstile" }
                    }
                }),
                credentials: "omit"
            });

            const createResult = await createResponse.json();
            displayResponse(responseElement, 'Login CAPTCHA task created: ' + JSON.stringify(createResult, null, 2));

            if (!createResult.taskId) throw new Error("No task ID received");

            // Check status until solved
            const solution = await checkLoginCaptchaStatus(createResult.taskId, responseElement);
            const loginCaptchaToken = solution.token;
            displayResponse(responseElement, 'LOGIN CAPTCHA SOLVED! Token: ' + loginCaptchaToken);

            // Store the token globally
            window.loginCaptchaToken = loginCaptchaToken;

            // Reset button
            btn.textContent = 'Solved!';
            btn.style.background = 'linear-gradient(45deg, #4CAF50, #2E7D32)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(45deg, #e139fd, #bbff39)';
            }, 2000);

            return loginCaptchaToken;

        } catch (error) {
            console.error('Login CAPTCHA solve failed:', error);
            displayResponse(responseElement, 'Login CAPTCHA solve failed: ' + error.message);
            btn.textContent = 'Error - Try Again';
            btn.style.background = 'linear-gradient(45deg, #F44336, #C62828)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(45deg, #9C27B0, #6A1B9A)';
            }, 2000);
            throw error;
        } finally {
            isSolving = false;
            btn.style.cursor = 'pointer';
        }
    }

    async function checkLoginCaptchaStatus(taskId, responseElement) {
        let attempts = 0;
        const maxAttempts = 15;
        const delay = 2000;

        while (attempts < maxAttempts) {
            attempts++;
            displayResponse(responseElement, `Checking login CAPTCHA status (${attempts}/${maxAttempts})...`);

            const response = await fetch("https://api.capsolver.com/getTaskResult", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    clientKey: CONFIG.captcha.apiKey,
                    taskId: taskId
                }),
                credentials: "omit"
            });

            const result = await response.json();
            displayResponse(responseElement, 'Login CAPTCHA status: ' + result.status);

            if (result.status === "ready") {
                return result.solution;
            }
            if (result.status === "failed") {
                throw new Error(result.error || "Task failed");
            }

            await new Promise(resolve => setTimeout(resolve, delay));
        }

        throw new Error("Max status checks reached");
    }

    // Add this with your other event listeners
    document.getElementById('solve-login-captcha').addEventListener('click', solveLoginCaptcha);


    // Mobile verification
    // Update your existing mobile verification function
    document.getElementById('ivac-mobile-btn').addEventListener('click', async () => {
        const mobileNo = document.getElementById('ivac-mobile').value.trim();
        const responseElement = document.getElementById('ivac-auth-response');

        if (!mobileNo) {
            displayResponse(responseElement, 'Please enter a mobile number');
            return;
        }

        // Check if we have a login captcha token
        if (!window.loginCaptchaToken) {
            displayResponse(responseElement, 'Please solve the login CAPTCHA first');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/mobile-verify",
                "POST",
                {
                    mobile_no4: mobileNo,
                    captcha_token4: window.loginCaptchaToken
                }
            );
            displayResponse(responseElement, data);
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // Password login
    document.getElementById('ivac-password-btn').addEventListener('click', async () => {
        const mobileNo = document.getElementById('ivac-mobile').value.trim();
        const password = document.getElementById('ivac-password').value.trim();
        const responseElement = document.getElementById('ivac-auth-response');

        if (!mobileNo || !password) {
            displayResponse(responseElement, 'Please enter both mobile number and password');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/login",
                "POST",
                { mobile_no: mobileNo, password: password }
            );
            displayResponse(responseElement, data);
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // OTP verification
    document.getElementById('ivac-otp-btn').addEventListener('click', async () => {
        const mobileNo = document.getElementById('ivac-mobile').value.trim();
        const password = document.getElementById('ivac-password').value.trim();
        const otp = document.getElementById('ivac-otp-auth').value.trim();
        const responseElement = document.getElementById('ivac-auth-response');

        if (!mobileNo || !password || !otp) {
            displayResponse(responseElement, 'Please enter mobile number, password and OTP');
            return;
        }

        try {
            const data = await makeApiRequest(
                "https://payment.ivacbd.com/api/v2/login-otp",
                "POST",
                { mobile_no: mobileNo, password: password, otp: otp }
            );
            accessToken = data.data.access_token;
            token = accessToken;
            console.log('Access Token is : ', accessToken);

            displayResponse(responseElement, data);
        } catch (error) {
            displayResponse(responseElement, error.message);
        }
    });

    // Add glass UI styles
    GM_addStyle(`
        .ivac-glass-container {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            width: 320px;
            background: rgba(10, 21, 30, 0.8);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 20px;
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
            border: 1px solid rgba(255, 255, 255, 0.18);
            color: white;
            font-family: 'Arial', sans-serif;
            max-height: 90vh;
            overflow-y: auto;
            cursor: move;
            user-select: none;
        }

        .ivac-glass-container h3 {
            margin-top: 0;
            color: #4fc3f7;
            text-align: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
            padding-bottom: 10px;
            cursor: move;
        }

        .ivac-input-group {
            margin-bottom: 10px;
        }

        .ivac-input-group label {
            display: block;
            margin-bottom: 5px;
            font-size: 14px;
            color: #bbbbbb;
        }
        #LOGIN-tab input[type="text"],
        #LOGIN-tab input[type="password"] {
        height: 46px;
        padding: 8px 10px;
        box-sizing: border-box;
        }
        #LOGIN-tab .ivac-btn {
           height: 45px;
           padding: 0 10px !important;
           line-height: 45px;
           }
        #LOGIN-tab .ivac-input-group {
        align-items: center;
        }

        .ivac-input-group input, .ivac-input-group select {
            width: 100%;
            padding: 10px;
            border-radius: 8px;
            border: none;
            background: rgba(255, 255, 255, 0.07);
            color: white;
            box-sizing: border-box;
        }

        .ivac-input-group input:focus, .ivac-input-group select:focus {
            outline: none;
            background: rgba(255, 255, 255, 0.2);
        }

        .ivac-btn {
            width: 100%;
            padding: 10px;
            border-radius: 8px;
            border: none;
            color: white;
            font-size: 15px !important;
            cursor: pointer;
            margin-top: 5px;
            transition: all 0.3s ease;
        }

        .ivac-btn:hover {
            transform: translateY(-2px);
        }

        .ivac-btn:active {
            transform: translateY(0);
        }

        .ivac-response {
            margin-top: 15px;
            padding: 10px;
            background: rgba(0, 0, 0, 0.4);
            border-radius: 8px;
            max-height: 200px;
            overflow-y: auto;
            font-size: 12px;
            white-space: pre-wrap;
        }
        #LOGIN-tab .ivac-btn {
        width: auto;
        min-width: 120px;
        }

        #LOGIN-tab .ivac-input-group {
        display: flex;
        gap: 10px;
        margin-bottom: 15px;
        }

        #LOGIN-tab .ivac-input-group input {
        flex: 1;
        }

        .ivac-tabs {
            display: flex;
            margin-bottom: 15px;
            font-size: 12px
        }

        .ivac-tab {
            flex: 1;
            text-align: center;
            padding: 8px;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            transition: all 0.3s ease;
        }

        .ivac-tab.active {
            border-bottom: 2px solid #2196F3;
            color: #2196F3;
        }

        .ivac-tab-content {
            display: none;
        }

        .ivac-tab-content.active {
            display: block;
        }

        .ivac-date-picker {
            width: 100%;
            padding: 10px;
            border-radius: 8px;
            border: none;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            margin-bottom: 15px;
        }

        .time-slot-container {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 10px 0;
        }

        .time-slot {
            padding: 8px 12px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 12px;
        }

        .time-slot:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .time-slot.selected {
            background: #2196F3;
            color: white;
        }

        #ivac-captcha-container {
            margin: 10px 0;
            text-align: center;
            background: rgba(255,255,255,0.1);
            padding: 10px;
            border-radius: 8px;
        }

        #ivac-captcha-image {
        width: 200px;
        height: 60px;
        background-color: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        margin: 0 auto;
        display: block;
        }

        #captcha-input {
            width: 100%;
            padding: 8px;
            border-radius: 4px;
            border: 1px solid #ddd;
            margin-bottom: 10px;
            background: rgba(255,255,255,0.9);
            color: #333;
            font-size: 12px;
            letter-spacing: 2px;
            text-align: center;
           }

        .captcha-reload {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 12px;
            margin-left: 10px;
            vertical-align: middle;
        }

        .captcha-reload:hover {
            color: #4fc3f7;
        }

        .captcha-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 10px;
        }

        .captcha-input-container {
            margin-top: 10px;
        }

        .captcha-label {
            display: block;
            margin-bottom: 5px;
            font-size: 14px;
            color: #bbbbbb;
        }

        .payment-method {
            display: none;
        }

        .status-indicator {
            display: inline-block;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            margin-right: 5px;
        }

        .status-ready {
            background-color: #4CAF50;
        }

        .status-pending {
            background-color: #FFC107;
        }

        .status-error {
            background-color: #F44336;
        }

        .ivac-footer {
            margin-top: 15px;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            padding-top: 15px;
        }

        .cancel-all-btn {
            background: linear-gradient(45deg, #ca1818, #ff0101) !important;
            font-weight: bold;
        }
    `);

    // Initialize the UI
    function initializeUI() {
        // Set default date to tomorrow (YYYY-MM-DD format)
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Format date as YYYY-MM-DD
        const formatDate = (date) => date.toISOString().split('T')[0];

        document.getElementById('appointment-date').value = formatDate(tomorrow);
        selectedDate = formatDate(tomorrow);

        // Check for saved token
        const savedToken = GM_getValue('ivac_token', '');
        if (savedToken) {
            document.getElementById('auth-token').value = savedToken;
            updateTokenStatus(true);
        }

        // Update token status on change
        document.getElementById('auth-token').addEventListener('input', () => {
            if(!token){token = document.getElementById('auth-token').value.trim();}
            updateTokenStatus(token.length > 0);
            GM_setValue('ivac_token', token);
        });
    }

    initializeUI();

})();
