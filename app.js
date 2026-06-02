const seededSources = [
  {
    id: "src-1", name: "Vendor Master Services Agreements", type: "PDF", category: "LEGAL", updated: "Updated 2h ago", pages: "142 pages",
    content: "Vendor Master Services Agreements. Snowcrest Cloud renewal date: September 30, 2026. Annual value: $1.8M. Notice period: 90 days. Auto-renewal: yes. Commercial owner: Infrastructure. Negotiation note: pricing uplift capped at 7%. Data residency addendum remains outstanding.\n\nAperture Analytics renewal date: August 15, 2026. Annual value: $640K. Notice period: 60 days. Auto-renewal: no. Commercial owner: Growth. Security review is required before renewal because the vendor processes customer behavioral data.\n\nMeridian Support renewal date: October 12, 2026. Annual value: $310K. Notice period: 30 days. Auto-renewal: yes. Commercial owner: CX. The service has 18 unused seats."
  },
  {
    id: "src-2", name: "Q3 Procurement Renewal Tracker", type: "XLS", category: "FINANCE", updated: "Updated 1d ago", pages: "86 rows",
    content: "Q3 procurement renewal tracker. Snowcrest Cloud: status at risk; owner Jordan Lee; annual contract value $1.8M; renewal Sep 30 2026; action begin negotiation by Jul 2; note 90-day termination window. Aperture Analytics: status review required; owner Priya Shah; annual contract value $640K; renewal Aug 15 2026; security assessment pending; pricing proposal received. Meridian Support: status optimize; owner Cameron Diaz; annual contract value $310K; renewal Oct 12 2026; reduce 18 unused seats. Total addressable contract value this quarter: $2.75M."
  },
  {
    id: "src-3", name: "Information Security Policy v4.2", type: "PDF", category: "POLICY", updated: "Updated May 28", pages: "38 pages",
    content: "Information Security Policy v4.2. Remote access to company systems must use the corporate identity provider, multi-factor authentication, and an approved endpoint enrolled in device management. Privileged production access requires phishing-resistant MFA and a managed workstation. Sessions must be logged. Contractors require a sponsor and quarterly access review."
  },
  {
    id: "src-4", name: "FY26 Security Audit Findings", type: "DOC", category: "SECURITY", updated: "Updated May 26", pages: "24 pages",
    content: "FY26 Security Audit Findings. Critical finding SEC-01: privileged access reviews are not completed consistently for production systems. Remediation: automate quarterly certifications and assign application owners. High finding SEC-07: 14 percent of vendor records lack current security assessments. High finding SEC-11: log retention in two customer-facing services is below the required 365 days. Medium finding SEC-14: endpoint exception inventory needs consolidation."
  },
  {
    id: "src-5", name: "Remote Work Handbook", type: "PDF", category: "PEOPLE", updated: "Updated May 21", pages: "19 pages",
    content: "Remote Work Handbook. Employees may work remotely from approved locations. Use company-managed devices for confidential information. Public Wi-Fi requires the corporate VPN. Store documents in approved cloud storage only. Report lost devices immediately to the service desk. Managers review remote arrangements every six months."
  },
  {
    id: "src-6", name: "Data Processing Addendum Template", type: "DOC", category: "LEGAL", updated: "Updated May 17", pages: "12 pages",
    content: "Data Processing Addendum Template. Subprocessors require written notice. Customer data may be processed only in approved regions. Security incidents must be reported without undue delay and within 48 hours of confirmation. Data deletion certification is required within 30 days of contract termination."
  },
  {
    id: "src-7", name: "Enterprise Architecture Overview", type: "PPT", category: "TECH", updated: "Updated May 12", pages: "31 slides",
    content: "Enterprise Architecture Overview. Customer-facing workloads run on Snowcrest Cloud. Identity federation is provided by corporate SSO. The analytics pipeline sends pseudonymized product events to Aperture Analytics. Audit logs flow to the central security data lake with 365-day hot retention."
  },
  {
    id: "src-8", name: "Supplier Risk Register", type: "XLS", category: "RISK", updated: "Updated May 08", pages: "54 rows",
    content: "Supplier Risk Register. Snowcrest Cloud: medium residual risk; open item data residency addendum; tier one critical supplier. Aperture Analytics: medium-high residual risk; security review overdue by 21 days; tier two data processor. Meridian Support: low residual risk; seat utilization issue. Supplier owners must close renewal risks before commercial approval."
  }
];

let sources = [...seededSources];
let lastResults = [];

const els = {
  chat: document.querySelector("#chat"),
  input: document.querySelector("#questionInput"),
  ask: document.querySelector("#askButton"),
  sourceList: document.querySelector("#sourceList"),
  sourceFilter: document.querySelector("#sourceFilter"),
  sourceCount: document.querySelector("#sourceCount"),
  navDocCount: document.querySelector("#navDocCount"),
  fileInput: document.querySelector("#fileInput"),
  dialog: document.querySelector("#sourceDialog"),
  dialogTitle: document.querySelector("#dialogTitle"),
  dialogType: document.querySelector("#dialogType"),
  dialogMeta: document.querySelector("#dialogMeta"),
  dialogContent: document.querySelector("#dialogContent"),
  threadTitle: document.querySelector("#threadTitle")
};

const stopWords = new Set("the a an and or to of in for on with is are be this that our from what which do does by as at it".split(" "));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function terms(text) {
  return [...new Set(text.toLowerCase().replace(/[^a-z0-9$]+/g, " ").split(/\s+/).filter((word) => word.length > 2 && !stopWords.has(word)))];
}

function retrieve(query) {
  const queryTerms = terms(query);
  return sources.map((source) => {
    const haystack = `${source.name} ${source.category} ${source.content}`.toLowerCase();
    let score = queryTerms.reduce((total, term) => total + (haystack.includes(term) ? (source.name.toLowerCase().includes(term) ? 3 : 1) : 0), 0);
    if (/vendor|contract|renewal|procurement|supplier/.test(query.toLowerCase()) && /vendor|renewal|supplier/.test(haystack)) score += 4;
    if (/remote|access|vpn|mfa|work/.test(query.toLowerCase()) && /remote|access|mfa|vpn/.test(haystack)) score += 4;
    if (/security|audit|finding|critical/.test(query.toLowerCase()) && /security|audit|finding/.test(haystack)) score += 4;
    return { source, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
}

function cite(number) {
  return `<button class="citation" type="button" data-cite="${number}">${number}</button>`;
}

function makeAnswer(query, results) {
  const q = query.toLowerCase();
  if (/vendor|contract|renewal|procurement|supplier/.test(q)) {
    return `<p>Three vendor renewals need attention this quarter, representing <strong>$2.75M in addressable contract value</strong>. The most time-sensitive item is Snowcrest Cloud because its 90-day notice window closes first. ${cite(1)} ${cite(2)}</p>
      <ul>
        <li><strong>Snowcrest Cloud — $1.8M:</strong> renewal is September 30. Begin negotiation by July 2 to avoid the auto-renewal window. The open data residency addendum should be resolved before approval. ${cite(1)} ${cite(3)}</li>
        <li><strong>Aperture Analytics — $640K:</strong> renewal is August 15. Commercial terms are in progress, but the security assessment is overdue and should be completed before renewal. ${cite(2)} ${cite(3)}</li>
        <li><strong>Meridian Support — $310K:</strong> renewal is October 12. The current plan includes 18 unused seats, creating a straightforward optimization opportunity. ${cite(1)} ${cite(2)}</li>
      </ul>
      <p><strong>Recommended next step:</strong> prioritize Snowcrest this week, then route Aperture through the pending security review before commercial approval.</p>`;
  }
  if (/remote|access|vpn|mfa|work/.test(q)) {
    return `<p>Remote access is allowed only through approved controls. Employees should use a company-managed device, corporate identity provider, and multi-factor authentication. Public Wi-Fi also requires the corporate VPN. ${cite(1)} ${cite(2)}</p>
      <ul><li>Privileged production access has a higher bar: phishing-resistant MFA, a managed workstation, and logged sessions. ${cite(1)}</li><li>Contractor access requires a sponsor and quarterly access review. ${cite(1)}</li><li>Confidential documents must remain in approved cloud storage. ${cite(2)}</li></ul>`;
  }
  if (/security|audit|finding|critical/.test(q)) {
    return `<p>The FY26 audit identified one critical issue and several high-priority gaps. The central risk is inconsistent privileged-access certification for production systems. ${cite(1)}</p>
      <ul><li><strong>Critical:</strong> automate quarterly privileged-access certifications and assign application owners. ${cite(1)}</li><li><strong>High:</strong> 14% of vendor records lack current security assessments. ${cite(1)} ${cite(2)}</li><li><strong>High:</strong> two customer-facing services retain logs for less than the required 365 days. ${cite(1)} ${cite(3)}</li></ul>`;
  }
  const top = results.slice(0, 3);
  if (!top.length) return "<p>I could not find a grounded answer in the indexed sources. Try using a more specific phrase, or add a relevant document to the knowledge base.</p>";
  return `<p>I found ${top.length} relevant sources. The strongest match is <strong>${escapeHtml(top[0].source.name)}</strong>.</p>
    <ul>${top.map((item, index) => `<li>${escapeHtml(item.source.content.split(". ").slice(0, 2).join(". "))}. ${cite(index + 1)}</li>`).join("")}</ul>`;
}

function renderSources(results = lastResults) {
  const filter = els.sourceFilter.value.trim().toLowerCase();
  const resultMap = new Map(results.map((item, index) => [item.source.id, { ...item, rank: index + 1 }]));
  const visible = sources.filter((source) => `${source.name} ${source.category}`.toLowerCase().includes(filter));
  els.sourceCount.textContent = sources.length;
  els.navDocCount.textContent = sources.length;
  els.sourceList.innerHTML = visible.map((source) => {
    const result = resultMap.get(source.id);
    return `<button class="source-card ${result ? "relevant" : ""}" type="button" data-source="${source.id}">
      <span class="source-icon">${escapeHtml(source.type)}</span>
      <span class="source-copy">
        <strong>${escapeHtml(source.name)}</strong>
        <small>${escapeHtml(source.category)} · ${escapeHtml(source.updated)}</small>
        ${result ? `<span class="source-score">MATCH ${Math.min(98, 68 + result.score * 2)}%</span>` : ""}
      </span>
    </button>`;
  }).join("");
}

function openSource(id) {
  const source = sources.find((item) => item.id === id);
  if (!source) return;
  els.dialogTitle.textContent = source.name;
  els.dialogType.textContent = `${source.category} / SOURCE PREVIEW`;
  els.dialogMeta.innerHTML = `<span class="meta-chip">${escapeHtml(source.type)}</span><span class="meta-chip">${escapeHtml(source.pages)}</span><span class="meta-chip">${escapeHtml(source.updated)}</span>`;
  els.dialogContent.textContent = source.content;
  els.dialog.showModal();
}

function answerQuestion(question) {
  if (!question.trim()) return;
  els.chat.querySelector(".welcome")?.remove();
  els.threadTitle.textContent = question.length > 42 ? `${question.slice(0, 42)}...` : question;
  const user = document.createElement("article");
  user.className = "message user";
  user.innerHTML = `<div class="user-bubble">${escapeHtml(question)}</div>`;
  els.chat.append(user);

  const pending = document.createElement("article");
  pending.className = "message";
  pending.innerHTML = `<div class="assistant-heading"><span class="assistant-mark">N</span><strong>Northstar</strong></div><div class="retrieving">Searching indexed sources and ranking evidence...</div>`;
  els.chat.append(pending);
  els.chat.scrollTop = els.chat.scrollHeight;
  els.input.value = "";

  setTimeout(() => {
    lastResults = retrieve(question);
    renderSources(lastResults);
    pending.innerHTML = `<div class="assistant-heading"><span class="assistant-mark">N</span><strong>Northstar</strong><span>${lastResults.length} SOURCES RETRIEVED</span></div>
      <div class="answer-card">${makeAnswer(question, lastResults)}
        <div class="answer-footer"><span class="confidence"><i></i> High confidence</span><button class="answer-action" type="button">Helpful</button><button class="answer-action" type="button">Copy</button></div>
      </div>`;
    pending.querySelectorAll("[data-cite]").forEach((button) => button.addEventListener("click", () => {
      const result = lastResults[Number(button.dataset.cite) - 1];
      if (result) openSource(result.source.id);
    }));
    els.chat.scrollTop = els.chat.scrollHeight;
  }, 620);
}

els.ask.addEventListener("click", () => answerQuestion(els.input.value));
els.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    answerQuestion(els.input.value);
  }
});
els.sourceFilter.addEventListener("input", () => renderSources());
els.sourceList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-source]");
  if (button) openSource(button.dataset.source);
});
document.querySelectorAll(".suggestion").forEach((button) => button.addEventListener("click", () => answerQuestion(button.textContent)));
document.querySelector("#addSource").addEventListener("click", () => els.fileInput.click());
document.querySelector("#closeDialog").addEventListener("click", () => els.dialog.close());
document.querySelector("#newThread").addEventListener("click", () => {
  els.chat.innerHTML = `<div class="welcome"><span class="welcome-icon"><svg viewBox="0 0 24 24"><path d="M12 3 14.7 9.3 21 12l-6.3 2.7L12 21l-2.7-6.3L3 12l6.3-2.7L12 3Z"/></svg></span><p class="kicker">NEW INQUIRY</p><h2>What would you like<br>to understand?</h2><p>Ask a question and Northstar will search your indexed sources for a grounded answer.</p></div>`;
  els.threadTitle.textContent = "New inquiry";
  lastResults = [];
  renderSources();
  els.input.focus();
});
els.fileInput.addEventListener("change", async () => {
  for (const file of els.fileInput.files) {
    const content = await file.text();
    sources.unshift({ id: `src-${Date.now()}-${Math.random()}`, name: file.name, type: file.name.split(".").pop().toUpperCase(), category: "UPLOADED", updated: "Added just now", pages: `${Math.max(1, content.split(/\n/).length)} lines`, content });
  }
  els.fileInput.value = "";
  renderSources();
});

renderSources();
