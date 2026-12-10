// ==================== IT 314 STUDY DATA (FROM PDF) ====================
const httpMethods = [
  {
    method: "GET",
    action: "Retrieve / view",
    example: "View a product listing.",
    justification: "Safe (read-only; does not alter server data) and Idempotent (repeated identical requests return the exact same result without side effects)."
  },
  {
    method: "POST",
    action: "Create / submit",
    example: "Submit a new support ticket.",
    justification: "Creates a brand-new resource on the server where the server generates the ID. Not Idempotent (submitting twice creates duplicate records)."
  },
  {
    method: "PUT",
    action: "Replace the resource",
    example: "Replace all details of a supplier record.",
    justification: "Performs a full replacement of an existing resource. Idempotent (sending the complete payload multiple times results in the exact same state)."
  },
  {
    method: "PATCH",
    action: "Partially update",
    example: "Change only a delivery date.",
    justification: "Modifies only the specific fields sent in the request without affecting or overwriting the rest of the existing record."
  },
  {
    method: "DELETE",
    action: "Remove",
    example: "Delete an outdated announcement.",
    justification: "Instructs the server to remove a specific existing resource. Idempotent (repeating the request keeps the resource in the same deleted state)."
  }
];

const sampleScenarios = [
  {
    title: "Scenario 1 (PDF Example)",
    prompt: "A customer opens an online store and clicks on a product to view its listing details.",
    method: "GET",
    justification: "Purpose: Retrieve existing data. Process: The client requests product information without modifying server data, making it a safe and idempotent operation."
  },
  {
    title: "Scenario 2 (PDF Example)",
    prompt: "A user fills out a helpdesk form and submits a new support ticket.",
    method: "POST",
    justification: "Purpose: Create a new resource. Process: The client submits form data so the server can generate and store a brand-new ticket record. It is not idempotent."
  },
  {
    title: "Scenario 3 (PDF Example)",
    prompt: "An admin updates a supplier profile by submitting a form with all supplier details (company name, contact, address, terms) to replace the existing supplier record.",
    method: "PUT",
    justification: "Purpose: Full replacement. Process: The entire existing supplier resource is overwritten with a complete new representation. It is idempotent."
  },
  {
    title: "Scenario 4 (PDF Example)",
    prompt: "A logistics coordinator updates only the delivery date of an existing order without changing the items or customer address.",
    method: "PATCH",
    justification: "Purpose: Partial update. Process: Only the deliveryDate field of the existing resource is modified, leaving all other fields untouched."
  },
  {
    title: "Scenario 5 (PDF Example)",
    prompt: "A portal moderator clicks remove to delete an outdated announcement from the dashboard.",
    method: "DELETE",
    justification: "Purpose: Remove a resource. Process: The client requests the permanent removal of a specific existing announcement. It is idempotent."
  }
];

// Exact 10 HTTP Status Codes from IT 314 PDF Section 1.2
const statusCodes = [
  { group: "2xx", label: "2xx — Success Responses", code: "200 OK", meaning: "The request succeeded." },
  { group: "2xx", label: "2xx — Success Responses", code: "201 Created", meaning: "A resource was created (standard response for a successful POST request)." },
  { group: "2xx", label: "2xx — Success Responses", code: "204 No Content", meaning: "The request succeeded; there is no response body (common for DELETE requests)." },

  { group: "4xx", label: "4xx — Client or Request-Related Errors", code: "400 Bad Request", meaning: "The request is invalid or malformed." },
  { group: "4xx", label: "4xx — Client or Request-Related Errors", code: "401 Unauthorized", meaning: "Authentication is missing or has failed." },
  { group: "4xx", label: "4xx — Client or Request-Related Errors", code: "403 Forbidden", meaning: "The user is authenticated, but is not permitted to access the resource." },
  { group: "4xx", label: "4xx — Client or Request-Related Errors", code: "404 Not Found", meaning: "The requested resource cannot be found." },
  { group: "4xx", label: "4xx — Client or Request-Related Errors", code: "409 Conflict", meaning: "The request conflicts with the current state of a resource." },
  { group: "4xx", label: "4xx — Client or Request-Related Errors", code: "422 Unprocessable Content", meaning: "The request is understood, but its content cannot be processed, often due to validation." },

  { group: "5xx", label: "5xx — Server-Side Errors", code: "500 Internal Server Error", meaning: "The server encountered an unexpected problem." }
];

const bonusModules = [
  {
    title: "Module 02: Data Foundations (Relational Databases & SQL)",
    content: "Tables store rows (records) and columns (fields), linked via Primary Keys (unique ID) and Foreign Keys (link to another table). Key SQL commands: SELECT (retrieve), INSERT (add), UPDATE (change), DELETE (remove), WHERE (filter by condition), ORDER BY (sort)."
  },
  {
    title: "Module 03: Server-Side JavaScript with Node.js",
    content: "Node.js runs JavaScript on the server to build APIs. Request-Response Flow: 1. Frontend user action → 2. API Request → 3. Node.js processes logic → 4. Database reads/saves → 5. API Response (result/status code) → 6. Frontend displays result."
  },
  {
    title: "Module 04: Database Modeling with Prisma ORM",
    content: "Prisma Schema defines Models (tables) and Fields (columns). Prisma Client lets app code query/modify records. Migrations (npx prisma migrate dev) track and apply structural schema changes to the database."
  },
  {
    title: "Module 05: Building Reliable & Secure Apps",
    content: "Authentication asks 'Who are you?' (login credentials). Authorization asks 'What are you allowed to do?' (permissions/roles). Request states: Loading (show spinner, prevent duplicate submits), Success (show confirmation), Failure (stop loading, show clear error)."
  }
];

// ==================== QUICK MCQ QUIZ DATA ====================
const quizQuestions = [
  {
    part: "part1",
    tag: "Part 1 — HTTP Method Scenario (PDF 1.1)",
    question: "A logistics coordinator changes ONLY a delivery date on an existing order. Which HTTP method applies?",
    options: ["GET", "POST", "PUT", "PATCH"],
    answer: "PATCH",
    explanation: "PATCH performs a partial update on an existing resource—modifying only the delivery date without replacing the entire order."
  },
  {
    part: "part1",
    tag: "Part 1 — HTTP Method Scenario (PDF 1.1)",
    question: "An admin submits a form to replace ALL details of a supplier record. Which HTTP method applies?",
    options: ["POST", "PUT", "PATCH", "GET"],
    answer: "PUT",
    explanation: "PUT replaces the entire existing resource with a complete new payload and is idempotent."
  },
  {
    part: "part1",
    tag: "Part 1 — HTTP Method Scenario (PDF 1.1)",
    question: "A customer submits a brand-new support ticket through a web form. Which HTTP method applies?",
    options: ["POST", "PUT", "GET", "DELETE"],
    answer: "POST",
    explanation: "POST submits data to create a brand-new resource on the server and is not idempotent."
  },
  {
    part: "part1",
    tag: "Part 1 — HTTP Method Scenario (PDF 1.1)",
    question: "A user views a product listing on an e-commerce page without modifying any data. Which HTTP method applies?",
    options: ["GET", "POST", "PATCH", "PUT"],
    answer: "GET",
    explanation: "GET retrieves/views existing data without changing server state, making it both Safe and Idempotent."
  },
  {
    part: "part1",
    tag: "Part 1 — HTTP Method Scenario (PDF 1.1)",
    question: "An administrator removes an outdated announcement from the portal. Which HTTP method applies?",
    options: ["POST", "PATCH", "DELETE", "GET"],
    answer: "DELETE",
    explanation: "DELETE removes a specific existing resource from the server and is idempotent."
  },
  {
    part: "part2",
    tag: "Part 2 — HTTP Status Code (PDF 1.2)",
    question: "What is the meaning of 422 Unprocessable Content?",
    options: [
      "The request syntax is invalid or malformed",
      "The request is understood, but its content cannot be processed, often due to validation",
      "Authentication is missing or has failed",
      "The server encountered an unexpected problem"
    ],
    answer: "The request is understood, but its content cannot be processed, often due to validation",
    explanation: "Unlike 400 Bad Request (malformed syntax), 422 means the JSON/request is understood, but fails validation rules."
  },
  {
    part: "part2",
    tag: "Part 2 — HTTP Status Code (PDF 1.2)",
    question: "What is the difference between 401 Unauthorized and 403 Forbidden?",
    options: [
      "401 means missing/failed authentication; 403 means authenticated but not permitted",
      "401 means resource not found; 403 means server error",
      "401 means validation failed; 403 means duplicate conflict",
      "401 means no content returned; 403 means resource created"
    ],
    answer: "401 means missing/failed authentication; 403 means authenticated but not permitted",
    explanation: "401 asks 'Who are you?' (not logged in). 403 says 'I know who you are, but you lack permission.'"
  },
  {
    part: "part2",
    tag: "Part 2 — HTTP Status Code (PDF 1.2)",
    question: "What is the meaning of 204 No Content?",
    options: [
      "A new resource was created",
      "The request succeeded; there is no response body",
      "The requested resource cannot be found",
      "The request conflicts with current resource state"
    ],
    answer: "The request succeeded; there is no response body",
    explanation: "204 No Content indicates success when the server does not need to return any data in the response body (such as after DELETE)."
  },
  {
    part: "part2",
    tag: "Part 2 — HTTP Status Code (PDF 1.2)",
    question: "What is the meaning of 409 Conflict?",
    options: [
      "The request conflicts with the current state of a resource",
      "The server encountered an unexpected problem",
      "Authentication is missing or has failed",
      "The request is invalid or malformed"
    ],
    answer: "The request conflicts with the current state of a resource",
    explanation: "409 Conflict occurs when a request clashes with the existing state of a resource (e.g., duplicate record or version mismatch)."
  },
  {
    part: "part2",
    tag: "Part 2 — HTTP Status Code (PDF 1.2)",
    question: "What is the meaning of 500 Internal Server Error?",
    options: [
      "The requested resource cannot be found",
      "The user is not permitted to access the resource",
      "The server encountered an unexpected problem",
      "The request succeeded"
    ],
    answer: "The server encountered an unexpected problem",
    explanation: "500 is a 5xx server-side error indicating an unexpected failure on the backend server."
  }
];

// ==================== WRITTEN EXAM SIMULATOR DATA ====================
let examQuestions = [
  // Part 1: Scenarios & Justification
  {
    id: "p1-1",
    part: "part1",
    tag: "Part 1 — Scenario & Justification",
    prompt: "A user opens a web app to view a product listing and its current price. Identify the HTTP method to use and write your justification.",
    correctMethod: "GET",
    modelAnswer: "GET is used to retrieve or view existing product data from the server. It does not modify server state, making it a safe and idempotent operation.",
    keywords: ["retrieve", "view", "safe", "idempotent", "not modify"]
  },
  {
    id: "p1-2",
    part: "part1",
    tag: "Part 1 — Scenario & Justification",
    prompt: "A customer fills out a form and submits a new support ticket to the helpdesk system. Identify the HTTP method to use and write your justification.",
    correctMethod: "POST",
    modelAnswer: "POST is used to submit data and create a brand-new support ticket resource on the server. It is not idempotent because submitting twice creates duplicate tickets.",
    keywords: ["create", "new", "submit", "not idempotent"]
  },
  {
    id: "p1-3",
    part: "part1",
    tag: "Part 1 — Scenario & Justification",
    prompt: "An operations manager edits a supplier record by submitting all details of the supplier to completely replace the existing record. Identify the HTTP method to use and write your justification.",
    correctMethod: "PUT",
    modelAnswer: "PUT is used to completely replace an existing resource with a full new representation. It is idempotent because repeating the request with the same full payload produces the exact same state.",
    keywords: ["replace", "all", "entire", "full", "idempotent"]
  },
  {
    id: "p1-4",
    part: "part1",
    tag: "Part 1 — Scenario & Justification",
    prompt: "A warehouse clerk updates only the delivery date of an existing shipment without modifying any other fields. Identify the HTTP method to use and write your justification.",
    correctMethod: "PATCH",
    modelAnswer: "PATCH is used to partially update an existing resource, modifying only the specific delivery date field without affecting the rest of the record.",
    keywords: ["partial", "only", "specific", "existing", "field"]
  },
  {
    id: "p1-5",
    part: "part1",
    tag: "Part 1 — Scenario & Justification",
    prompt: "A school administrator removes an outdated announcement from the student portal. Identify the HTTP method to use and write your justification.",
    correctMethod: "DELETE",
    modelAnswer: "DELETE is used to remove a specific existing resource from the server. It is idempotent because repeating the request keeps the resource in the same deleted state.",
    keywords: ["remove", "delete", "existing", "idempotent"]
  },

  // Part 2: Exact 10 Status Codes from PDF Section 1.2
  {
    id: "p2-200",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 200 OK",
    modelAnswer: "The request succeeded (2xx success response).",
    keywords: ["succeeded", "success"]
  },
  {
    id: "p2-201",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 201 Created",
    modelAnswer: "A resource was created (standard 2xx success response after a POST request).",
    keywords: ["resource", "created"]
  },
  {
    id: "p2-204",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 204 No Content",
    modelAnswer: "The request succeeded; there is no response body.",
    keywords: ["succeeded", "no response body", "no content"]
  },
  {
    id: "p2-400",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 400 Bad Request",
    modelAnswer: "The request is invalid or malformed (client-side syntax/request error).",
    keywords: ["invalid", "malformed"]
  },
  {
    id: "p2-401",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 401 Unauthorized",
    modelAnswer: "Authentication is missing or has failed.",
    keywords: ["authentication", "missing", "failed"]
  },
  {
    id: "p2-403",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 403 Forbidden",
    modelAnswer: "The user is authenticated, but is not permitted to access the resource (lacks permission).",
    keywords: ["not permitted", "permission", "access"]
  },
  {
    id: "p2-404",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 404 Not Found",
    modelAnswer: "The requested resource cannot be found.",
    keywords: ["resource", "cannot be found", "not found"]
  },
  {
    id: "p2-409",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 409 Conflict",
    modelAnswer: "The request conflicts with the current state of a resource.",
    keywords: ["conflicts", "current state", "resource"]
  },
  {
    id: "p2-422",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 422 Unprocessable Content",
    modelAnswer: "The request is understood, but its content cannot be processed, often due to validation.",
    keywords: ["understood", "cannot be processed", "validation"]
  },
  {
    id: "p2-500",
    part: "part2",
    tag: "Part 2 — HTTP Status Code Meaning",
    prompt: "Identify the meaning of HTTP Status Code: 500 Internal Server Error",
    modelAnswer: "The server encountered an unexpected problem (5xx server-side error).",
    keywords: ["server", "unexpected problem"]
  },

  // Bonus: Modules 02 - 05 Quick Recall from PDF
  {
    id: "b-1",
    part: "bonus",
    tag: "Bonus — Module 02 (Data Foundations)",
    prompt: "How is a row different from a column in a relational database, and why is a primary key important?",
    modelAnswer: "A row (record) represents one complete entry (like one customer), while a column (field) represents one attribute (like email). A primary key is a unique value that identifies each record.",
    keywords: ["record", "entry", "attribute", "unique", "identifies"]
  },
  {
    id: "b-2",
    part: "bonus",
    tag: "Bonus — Module 04 (Prisma ORM)",
    prompt: "What is the role of Prisma Client, and why should database changes be tracked through migrations?",
    modelAnswer: "Prisma Client provides application code with methods to read and change database records. Migrations record and apply structural schema changes so the application model and database structure stay in sync.",
    keywords: ["read", "change", "record", "apply", "structure"]
  },
  {
    id: "b-3",
    part: "bonus",
    tag: "Bonus — Module 05 (Reliable & Secure Apps)",
    prompt: "How are authentication and authorization different, and what must happen when a server returns an error?",
    modelAnswer: "Authentication verifies 'Who are you?' (signing in with credentials), while authorization checks 'What are you allowed to do?' (permissions). On error, the UI must stop loading and show a useful error message.",
    keywords: ["who are you", "allowed", "permission", "stop loading", "error message"]
  }
];

// ==================== RENDER STUDY NOTES ====================
function renderMethods() {
  const tbody = document.getElementById("methods-table-body");
  tbody.innerHTML = httpMethods.map(item => `
    <tr>
      <td><span class="method-badge method-${item.method}">${item.method}</span></td>
      <td><strong>${item.action}</strong></td>
      <td><em>"${item.example}"</em></td>
      <td>${item.justification}</td>
    </tr>
  `).join("");

  const scenariosList = document.getElementById("scenarios-list");
  scenariosList.innerHTML = sampleScenarios.map(sc => `
    <div class="scenario-item">
      <div class="scenario-prompt">${sc.title}: "${sc.prompt}"</div>
      <div class="scenario-answer">
        <span class="method-badge method-${sc.method}">${sc.method}</span> &nbsp;
        <strong>Justification:</strong> ${sc.justification}
      </div>
    </div>
  `).join("");

  const bonusContainer = document.getElementById("bonus-modules-container");
  bonusContainer.innerHTML = bonusModules.map(mod => `
    <div class="scenario-item">
      <div class="scenario-prompt">${mod.title}</div>
      <div class="scenario-answer">${mod.content}</div>
    </div>
  `).join("");
}

function renderStatusCodes(filterGroup = "all", searchTerm = "") {
  const container = document.getElementById("status-codes-container");
  const query = searchTerm.trim().toLowerCase();

  const filtered = statusCodes.filter(item => {
    const matchesGroup = filterGroup === "all" || item.group === filterGroup;
    const matchesSearch =
      item.code.toLowerCase().includes(query) ||
      item.meaning.toLowerCase().includes(query);
    return matchesGroup && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color: var(--muted); padding: 12px 0;">No matching status codes found.</p>`;
    return;
  }

  const grouped = {};
  filtered.forEach(item => {
    if (!grouped[item.label]) grouped[item.label] = [];
    grouped[item.label].push(item);
  });

  container.innerHTML = Object.entries(grouped).map(([label, items]) => `
    <div class="status-group">
      <h3>${label}</h3>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th style="width: 240px;">Status Code</th>
              <th>Meaning in Brief (IT 314 PDF)</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(c => `
              <tr>
                <td><span class="code-tag">${c.code}</span></td>
                <td>${c.meaning}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `).join("");
}

// ==================== RENDER & HANDLE QUICK QUIZ ====================
let currentQuizFilter = "all";
let userAnswers = {};

function renderQuiz() {
  const container = document.getElementById("quiz-container");
  const filtered = quizQuestions.filter(q =>
    currentQuizFilter === "all" ? true : q.part === currentQuizFilter
  );

  document.getElementById("total-count").textContent = filtered.length;
  updateScore(filtered);

  container.innerHTML = filtered.map((q, index) => {
    const qKey = `${currentQuizFilter}-${index}`;
    const chosen = userAnswers[qKey];

    return `
      <div class="quiz-card">
        <span class="quiz-tag">${q.tag}</span>
        <div class="quiz-question">${index + 1}. ${q.question}</div>
        <div class="options-grid">
          ${q.options.map(opt => {
            let btnClass = "option-btn";
            if (chosen !== undefined) {
              if (opt === q.answer) btnClass += " correct";
              else if (opt === chosen) btnClass += " wrong";
            }
            return `
              <button 
                class="${btnClass}" 
                ${chosen !== undefined ? "disabled" : ""}
                onclick="handleAnswer('${qKey}', '${opt.replace(/'/g, "\\'")}')">
                ${opt}
              </button>
            `;
          }).join("")}
        </div>
        <div class="feedback-box ${chosen !== undefined ? "visible" : ""}">
          <strong>${chosen === q.answer ? "✅ Correct!" : "❌ Incorrect."}</strong> ${q.explanation}
        </div>
      </div>
    `;
  }).join("");
}

function handleAnswer(qKey, selectedOption) {
  userAnswers[qKey] = selectedOption;
  renderQuiz();
}

function updateScore(filteredQuestions) {
  let score = 0;
  filteredQuestions.forEach((q, idx) => {
    const qKey = `${currentQuizFilter}-${idx}`;
    if (userAnswers[qKey] === q.answer) score++;
  });
  document.getElementById("score-count").textContent = score;
}

// ==================== RENDER & HANDLE WRITTEN EXAM SIMULATOR ====================
let currentExamFilter = "all";
let examSubmissions = {};

function renderExamSimulator() {
  const container = document.getElementById("exam-container");
  const filtered = examQuestions.filter(q => {
    if (currentExamFilter === "all") return q.part === "part1" || q.part === "part2";
    return q.part === currentExamFilter;
  });

  const completedCount = filtered.filter(q => examSubmissions[q.id]?.checked).length;
  document.getElementById("exam-completed-count").textContent = completedCount;
  document.getElementById("exam-total-count").textContent = filtered.length;

  container.innerHTML = filtered.map((q, idx) => {
    const state = examSubmissions[q.id] || { selectedMethod: "", writtenText: "", checked: false };
    const methodsList = ["GET", "POST", "PUT", "PATCH", "DELETE"];

    let resultHTML = "";
    if (state.checked) {
      const userLower = state.writtenText.toLowerCase();
      const keywordBadges = q.keywords.map(kw => {
        const matched = userLower.includes(kw.toLowerCase());
        return `<span class="kw-chip ${matched ? "kw-hit" : "kw-miss"}">${matched ? "✓" : "•"} ${kw}</span>`;
      }).join("");

      let methodVerdict = "";
      if (q.part === "part1") {
        const isRightMethod = state.selectedMethod === q.correctMethod;
        methodVerdict = isRightMethod
          ? `<div class="result-status pass">✅ HTTP Method Correct: ${q.correctMethod}</div>`
          : `<div class="result-status fail">❌ Selected Method: ${state.selectedMethod || "None"} — Correct Method: ${q.correctMethod}</div>`;
      } else {
        methodVerdict = `<div class="result-status pass">📋 Answer Checked — Compare your explanation below:</div>`;
      }

      resultHTML = `
        <div class="exam-result-panel">
          ${methodVerdict}
          <div class="model-answer-box">
            <strong>Model Answer (IT 314 PDF):</strong> ${q.modelAnswer}
          </div>
          <div class="keyword-chips">
            <strong>Key Exam Terms Check:</strong> ${keywordBadges}
          </div>
        </div>
      `;
    }

    return `
      <div class="quiz-card">
        <span class="quiz-tag">${q.tag}</span>
        <div class="quiz-question">${idx + 1}. ${q.prompt}</div>

        ${q.part === "part1" ? `
          <div class="exam-form-group">
            <label class="exam-label">Step 1: Choose the HTTP Method</label>
            <div class="method-selector">
              ${methodsList.map(m => `
                <button type="button"
                  class="method-choice-btn ${state.selectedMethod === m ? "selected" : ""}"
                  onclick="selectExamMethod('${q.id}', '${m}')">
                  ${m}
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="exam-form-group">
          <label class="exam-label">
            ${q.part === "part1"
              ? "Step 2: Write Your Justification (Purpose + Process + Scenario)"
              : q.part === "part2"
                ? "Write the Meaning of this Status Code"
                : "Write Your Explanation"}
          </label>
          <textarea 
            class="exam-textarea" 
            placeholder="${q.part === 'part1'
              ? 'State the action/purpose, whether it is safe/idempotent or partial/full update, and tie it to the scenario...'
              : 'Type the exact meaning of this status code...'}"
            oninput="updateExamText('${q.id}', this.value)"
          >${state.writtenText}</textarea>
        </div>

        <div class="exam-actions">
          <button type="button" class="btn-primary" onclick="checkExamAnswer('${q.id}')">
            ${state.checked ? "Re-check Answer" : "Check Answer"}
          </button>
        </div>

        ${resultHTML}
      </div>
    `;
  }).join("");
}

function selectExamMethod(id, method) {
  if (!examSubmissions[id]) examSubmissions[id] = { selectedMethod: "", writtenText: "", checked: false };
  examSubmissions[id].selectedMethod = method;
  renderExamSimulator();
}

function updateExamText(id, text) {
  if (!examSubmissions[id]) examSubmissions[id] = { selectedMethod: "", writtenText: "", checked: false };
  examSubmissions[id].writtenText = text;
}

function checkExamAnswer(id) {
  if (!examSubmissions[id]) examSubmissions[id] = { selectedMethod: "", writtenText: "", checked: false };
  examSubmissions[id].checked = true;
  renderExamSimulator();
}

// ==================== EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", () => {
  renderMethods();
  renderStatusCodes();
  renderQuiz();
  renderExamSimulator();

  // Top Navigation Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.tab;
      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      document.getElementById(`${target}-view`).classList.add("active");
    });
  });

  // Status Code Class Filter & Search
  let activeStatusGroup = "all";
  const searchInput = document.getElementById("status-search");

  document.querySelectorAll("#status-filters .pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#status-filters .pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeStatusGroup = pill.dataset.filter;
      renderStatusCodes(activeStatusGroup, searchInput.value);
    });
  });

  searchInput.addEventListener("input", () => {
    renderStatusCodes(activeStatusGroup, searchInput.value);
  });

  // Quick Quiz Filter & Reset
  document.querySelectorAll("[data-quiz-filter]").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-quiz-filter]").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentQuizFilter = pill.dataset.quizFilter;
      renderQuiz();
    });
  });

  document.getElementById("reset-quiz-btn").addEventListener("click", () => {
    userAnswers = {};
    renderQuiz();
  });

  // Written Exam Simulator Filter, Shuffle & Reset
  document.querySelectorAll("[data-exam-filter]").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-exam-filter]").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentExamFilter = pill.dataset.examFilter;
      renderExamSimulator();
    });
  });

  document.getElementById("shuffle-exam-btn").addEventListener("click", () => {
    examQuestions = [...examQuestions].sort(() => Math.random() - 0.5);
    renderExamSimulator();
  });

  document.getElementById("reset-exam-btn").addEventListener("click", () => {
    examSubmissions = {};
    renderExamSimulator();
  });
});