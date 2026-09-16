document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     1. Mobile Menu & Navigation Scrollspy
     ========================================================================== */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("open");
      mobileMenu.classList.toggle("active");
    });

    // Close mobile menu on link click
    mobileNavLinks.forEach(link => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("open");
        mobileMenu.classList.remove("active");
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        navToggle.classList.remove("open");
        mobileMenu.classList.remove("active");
      }
    });
  }

  // Scrollspy: Highlight active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  const scrollspyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
        mobileNavLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, { threshold: 0.25, rootMargin: "-70px 0px -40% 0px" });

  sections.forEach(sec => scrollspyObserver.observe(sec));

  /* ==========================================================================
     2. CLI Terminal Simulator
     ========================================================================== */
  const termBody = document.getElementById("terminal-output");
  const termInput = document.getElementById("term-input");
  
  const terminalBanner = `======================= SURESH-SECOPS CLI v2.4 =======================
Defensive Cybersecurity & SOC Analyst Portfolio Environment
Type 'help' to inspect available system commands.
=======================================================================`;

  let commandHistory = [];
  let historyIndex = -1;

  function printToTerm(text, type = "info") {
    if (!termBody || !termInput) return;
    const line = document.createElement("div");
    if (type === "prompt") {
      line.className = "term-prompt-line";
      line.innerHTML = `<span class="term-prompt">suresh@secops:~$</span> <span class="term-cmd">${escapeHTML(text)}</span>`;
    } else {
      line.className = `term-out ${type}`;
      line.textContent = text;
    }
    termBody.insertBefore(line, termInput.parentElement);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  const neofetchOutput = `
      /\      OS: Linux Homelab (Ubuntu Server 22.04 LTS / Wazuh SIEM)
     /  \     Host: Suresh-SOC-Virtual-Lab
    /\   \    Kernel: x86_64 Linux 5.15.0-hardened
   /  \   \   Uptime: 38 days, 14 hours, 12 mins
  /    \   \  Shell: zsh 5.8.1 (SecOps profile)
 /  /\  \   \ Status: Seeking SOC Analyst & Cyber Defense Roles
/  /  \  \___\ Target: SOC Tier 1 / Threat Detection / SIEM Engineer
\/_/   \/____/ Education: B.Tech CSE (Rajiv Gandhi College, 2026)
              Current CGPA: 7.2 / 10.0
              Certifications: Google Cybersecurity, Udemy Ethical Hacking
              Flagship Lab: SOC Honeypot using AI + Elastic SIEM Ingestion
`;

  const commands = {
    help: () => {
      printToTerm("Available Commands:", "term-key");
      printToTerm("  neofetch  - Display virtual homelab system specs & ASCII logo.", "info");
      printToTerm("  about     - Professional background & SOC defense philosophy.", "info");
      printToTerm("  skills    - Core competencies across SIEM, honeypots, and network recon.", "info");
      printToTerm("  projects  - List active defensive cybersecurity labs.", "info");
      printToTerm("  soc       - Explain SOC workflows and threat triage philosophy.", "info");
      printToTerm("  certs     - Verified industry credentials and certificates.", "info");
      printToTerm("  sc900     - Detailed Microsoft SC-900 credential breakdown.", "info");
      printToTerm("  tryhackme - TryHackMe global ranking and SOC Level 1 path.", "info");
      printToTerm("  triage    - Guide to the ITSM / SOC Incident Queue simulator.", "info");
      printToTerm("  contact   - Transmission pathways (email, phone, LinkedIn, GitHub).", "info");
      printToTerm("  clear     - Clear terminal buffer.", "info");
    },
    neofetch: () => {
      printToTerm(neofetchOutput, "info");
    },
    about: () => {
      printToTerm("ABOUT SURESH S:", "term-key");
      printToTerm("Computer Science graduate specializing in Threat Detection, SOC Operations, and Security Automation.", "info");
      printToTerm("Experienced in deploying decoys (honeypots), parsing authentication logs (auth.log), configuring Elastic/Wazuh SIEM, and executing containment protocols.", "info");
    },
    skills: () => {
      printToTerm("CORE CYBERSECURITY TOOLING:", "term-key");
      printToTerm("  SIEM / Monitoring : Elastic SIEM, Wazuh Agent, Kibana, Syslog", "info");
      printToTerm("  Network Forensics : Wireshark (PCAP analysis), Nmap, tcpdump", "info");
      printToTerm("  Threat Frameworks : MITRE ATT&CK, NIST CSF, OWASP Top 10", "info");
      printToTerm("  Automation & Script: Python 3, Bash, Regex Parsing, SMTP Alerting", "info");
      printToTerm("  Platforms & OS    : Linux (Ubuntu/Kali), Windows Server, Active Directory", "info");
    },
    projects: () => {
      printToTerm("DEFENSIVE SECURITY LABS & REPOSITORIES:", "term-key");
      printToTerm("  1. SOC Honeypot using AI (Flagship)", "info");
      printToTerm("     - SSH/Telnet decoy; SQLite logging; Elastic & Wazuh SIEM integration.", "info");
      printToTerm("  2. Security Log Monitoring & Alerting Pipeline", "info");
      printToTerm("     - Real-time Linux auth.log triage; sliding-window brute-force detector; SMTP alerts.", "info");
      printToTerm("  3. Automated Network Reconnaissance & CVE Auditor", "info");
      printToTerm("     - Nmap subprocess engine; XML parsing; offline CVE database mapping; JSON/CSV exports.", "info");
      printToTerm("  4. Honeypot Intrusion Monitoring & PCAP Analyzer", "info");
      printToTerm("     - Port 2222 decoy daemon; Scapy packet forensics analyzing TCP sweeps.", "info");
      printToTerm("  5. Full-Stack Attendance Management & Analytics System", "info");
      printToTerm("     - Flask, SQLAlchemy, Bootstrap 5, and multi-tier RBAC access control.", "info");
    },
    soc: () => {
      printToTerm("SOC OPERATIONS PHILOSOPHY:", "term-key");
      printToTerm("  • Mean Time to Detect (MTTD) minimization via automated alert heuristics.", "info");
      printToTerm("  • Mean Time to Respond (MTTR) optimization using predefined containment playbooks.", "info");
      printToTerm("  • Threat hunting mapped strictly to MITRE ATT&CK techniques.", "info");
    },
    certs: () => {
      printToTerm("VERIFIED INDUSTRY CREDENTIALS:", "term-key");
      printToTerm("  ⭐ Microsoft Certified: Security, Compliance & Identity (SC-900)", "ok");
      printToTerm("     - Credential ID: 6F597F3F9B4A192A | Cert No: C6A59F-74EA90", "info");
      printToTerm("     - Earned: August 22, 2026 | Signatory: Satya Nadella", "info");
      printToTerm("  🏆 TryHackMe — Top 9% Globally (SOC Level 1 Path Completed)", "ok");
      printToTerm("  • Google Cybersecurity Professional Certificate - Coursera (2025)", "ok");
      printToTerm("  • Ethical Hacking & Python Malware Analysis - Udemy (2026)", "ok");
      printToTerm("  • Cybersecurity Intern Certification - Novitech R&D (2024)", "ok");
    },
    sc900: () => {
      printToTerm("MICROSOFT SC-900 OFFICIAL CREDENTIAL:", "term-key");
      printToTerm("  Title      : Microsoft Certified: Security, Compliance, and Identity Fundamentals", "ok");
      printToTerm("  Credential : 6F597F3F9B4A192A", "info");
      printToTerm("  Cert Number: C6A59F-74EA90", "info");
      printToTerm("  Issue Date : August 22, 2026", "info");
      printToTerm("  Competencies: Microsoft Sentinel, Defender for Endpoint & Office 365, Entra ID, Zero Trust", "info");
      printToTerm("  Status     : Online Verifiable via Microsoft Learn", "ok");
    },
    tryhackme: () => {
      printToTerm("TRYHACKME GLOBAL BENCHMARK:", "term-key");
      printToTerm("  Ranking : Top 9% Worldwide", "ok");
      printToTerm("  Track   : SOC Level 1 Path Completed", "info");
      printToTerm("  Skills  : SIEM analysis, alert triage, Wireshark packet inspection, incident response", "info");
    },
    triage: () => {
      printToTerm("ITSM INCIDENT SIMULATOR:", "term-key");
      printToTerm("Scroll down to the 'SOC / ITSM Incident Simulator' section! You can triage active security alerts, review log streams, select containment actions, and maintain SLA compliance.", "info");
    },
    contact: () => {
      printToTerm("TRANSMISSION PATHWAYS:", "term-key");
      printToTerm("  Email    : Sureshshankar0016@gmail.com", "info");
      printToTerm("  Phone    : +91 63799 20243", "info");
      printToTerm("  LinkedIn : linkedin.com/in/sureshsshankar", "info");
      printToTerm("  GitHub   : github.com/Suresh-XII", "info");
      printToTerm("  Location : Cuddalore, Tamil Nadu, India", "info");
    },
    clear: () => {
      if (!termBody) return;
      const lines = termBody.querySelectorAll(".term-out, .term-prompt-line");
      lines.forEach(l => l.remove());
    }
  };

  function runCommand(cmdText) {
    const trimmed = cmdText.trim();
    if (!trimmed) return;
    
    printToTerm(trimmed, "prompt");
    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    const lower = trimmed.toLowerCase();
    if (commands[lower]) {
      commands[lower]();
    } else {
      printToTerm(`Command not found: '${trimmed}'. Type 'help' to view available commands.`, "term-err");
    }
    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  }

  if (termInput) {
    termInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const cmd = termInput.value;
        termInput.value = "";
        runCommand(cmd);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          termInput.value = commandHistory[historyIndex];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          termInput.value = commandHistory[historyIndex];
        } else {
          historyIndex = commandHistory.length;
          termInput.value = "";
        }
      }
    });
  }

  if (termBody && termInput) {
    termBody.addEventListener("click", () => {
      termInput.focus();
    });
  }

  // Initial terminal typewriter animation
  async function initTerminal() {
    printToTerm(terminalBanner, "info");
    await new Promise(r => setTimeout(r, 450));
    
    printToTerm("whoami", "prompt");
    await new Promise(r => setTimeout(r, 300));
    printToTerm("suresh_s - Cybersecurity & SOC Defensive Analyst", "ok");
    await new Promise(r => setTimeout(r, 400));

    printToTerm("neofetch", "prompt");
    await new Promise(r => setTimeout(r, 400));
    printToTerm(neofetchOutput, "info");
    
    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  }

  initTerminal();

  /* ==========================================================================
     3. High-DPI Radar Chart (HTML5 Canvas)
     ========================================================================== */
  const canvas = document.getElementById("radar-chart");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    
    const skills = [
      { label: "Threat Detection", val: 0.88 },
      { label: "SIEM & Log Triage", val: 0.85 },
      { label: "Network Forensics", val: 0.82 },
      { label: "Honeypot Defense", val: 0.86 },
      { label: "Python SecOps", val: 0.80 },
      { label: "OS Hardening", val: 0.74 }
    ];

    const count = skills.length;
    const baseSize = 340;
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = baseSize * dpr;
    canvas.height = baseSize * dpr;
    canvas.style.width = `${baseSize}px`;
    canvas.style.height = `${baseSize}px`;
    
    ctx.scale(dpr, dpr);
    
    const cx = baseSize / 2;
    const cy = baseSize / 2;
    const radius = 105;
    let animProgress = 0;
    
    function drawRadar() {
      ctx.clearRect(0, 0, baseSize, baseSize);
      const ease = 1 - Math.pow(1 - animProgress, 3);

      // Concentric rings
      const rings = 4;
      ctx.strokeStyle = "rgba(0, 217, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let r = 1; r <= rings; r++) {
        const ringRad = radius * (r / rings);
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
          const x = cx + ringRad * Math.cos(angle);
          const y = cy + ringRad * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // Spoke axes
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
      }
      ctx.strokeStyle = "rgba(0, 217, 255, 0.12)";
      ctx.stroke();

      // Active radar polygon
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const valRad = radius * skills[i].val * ease;
        const x = cx + valRad * Math.cos(angle);
        const y = cy + valRad * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(0, 217, 255, 0.15)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 217, 255, 0.9)";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "rgba(0, 217, 255, 0.5)";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Data nodes
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const valRad = radius * skills[i].val * ease;
        const x = cx + valRad * Math.cos(angle);
        const y = cy + valRad * Math.sin(angle);
        
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#00ff9c";
        ctx.strokeStyle = "#04080e";
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
      }

      // Axis labels
      ctx.font = "bold 9.5px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#9eb1c9";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const labelRad = radius + 22;
        const x = cx + labelRad * Math.cos(angle);
        const y = cy + labelRad * Math.sin(angle);
        ctx.fillText(skills[i].label, x, y);
      }

      if (animProgress < 1) {
        animProgress += 0.025;
        requestAnimationFrame(drawRadar);
      }
    }

    const radarObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animProgress = 0;
        drawRadar();
        radarObserver.unobserve(canvas);
      }
    }, { threshold: 0.3 });
    radarObserver.observe(canvas);
  }

  /* ==========================================================================
     4. Incident Triage Queue Simulator
     ========================================================================== */
  const incidents = [
    {
      id: "INC-1082",
      priority: "critical",
      summary: "High-Velocity SSH Brute-Force on Honeypot node-01",
      category: "Intrusion Attempt",
      user: "OpenSSH Daemon (Port 2222)",
      urgency: "High",
      severity: "1 - Critical Impact",
      desc: "Honeypot Alert: External host 192.168.10.220 executed 200+ failed authentication requests within a 5-minute sliding window. MITRE Technique: Credential Access (T1110).",
      log: `[ALERT] Auth failure spike tracked from 192.168.10.220 (Attempt 198/5 in 60s)
[ALERT] Auth failure spike tracked from 192.168.10.220 (Attempt 199/5 in 60s)
[CRITICAL] Sliding-window threshold breached: 150+ attempts exceeded!
[INFO] Telemetry serialized to JSON. Forwarding event payload to Wazuh / Elastic SIEM.`,
      actions: [
        { text: "Apply firewall ingress block on source IP 192.168.10.220", correct: true, feedback: "Containment Verified: Blocking attacker IP halts password spraying and preserves node availability under NIST 800-61 procedures." },
        { text: "Restart OpenSSH service daemon on Honeypot", correct: false, feedback: "Failed: Restarting the daemon doesn't block the source IP and disrupts honeypot telemetry ingestion." },
        { text: "Delete auth log history to reset alerting counter", correct: false, feedback: "Malpractice Warning: Purging authentication logs destroys forensic evidence needed for post-incident analysis." }
      ]
    },
    {
      id: "INC-1094",
      priority: "high",
      summary: "Unauthorized Root Sudo Elevation Alert on Web-Node-02",
      category: "Privilege Escalation",
      user: "Service Account: www-data",
      urgency: "High",
      severity: "2 - High Impact",
      desc: "Real-time telemetry monitor detected service account 'www-data' invoking sudo /bin/bash without authorized change ticket. MITRE Technique: T1548.003.",
      log: `[AUTH LOG] Sep 16 04:18:22 web-node-02 sudo: www-data : TTY=unknown ; PWD=/var/www ; USER=root ; COMMAND=/bin/bash
[HIGH ALERT] Unauthorized root shell spawned by non-privileged daemon account!
[ACTION] Triggering incident classification pipeline.`,
      actions: [
        { text: "Isolate Web-Node-02 network interface & inspect process tree", correct: true, feedback: "Containment Verified: Network isolation prevents lateral adversary movement while forensic memory capture proceeds." },
        { text: "Reset the entire domain Active Directory database", correct: false, feedback: "Failed: Resetting entire domain database causes an enterprise-wide catastrophic outage without pinpointing the compromised node." },
        { text: "Ignore event as standard maintenance execution", correct: false, feedback: "Failed: Service accounts spawning interactive root shells represents an active critical web shell compromise." }
      ]
    },
    {
      id: "INC-1105",
      priority: "medium",
      summary: "Active Subnet Port Sweep & Service Enumeration",
      category: "Network Reconnaissance",
      user: "Nmap Subprocess Scanner",
      urgency: "Medium",
      severity: "3 - Moderate Impact",
      desc: "Network IDS alert: Source IP 172.16.45.18 executing aggressive TCP SYN sweeps across subnet 172.16.45.0/24. MITRE Technique: Active Scanning (T1595).",
      log: `[RECON] TCP SYN probe received on port 21, 22, 80, 443, 8080 from 172.16.45.18
[ALERT] Host discovery sweep pattern identified across 254 subnet IPs.
[INFO] Cross-checking findings against offline CVE vulnerability signatures.`,
      actions: [
        { text: "Conduct Wireshark PCAP analysis & update perimeter IDS rule", correct: true, feedback: "Containment Verified: PCAP analysis profiles the adversary scan signatures and enables targeted IDS filtering." },
        { text: "Power off the core network gateway switch", correct: false, feedback: "Failed: Shutting down core network equipment causes complete business disruption, breaching operational SLAs." },
        { text: "Send high-volume ping requests back to source", correct: false, feedback: "Failed: Counter-pinging floods network bandwidth and offers no defensive protection against port sweeps." }
      ]
    },
    {
      id: "INC-1120",
      priority: "low",
      summary: "Log Volume Partition at 92% Capacity Threshold",
      category: "Capacity Warning",
      user: "Syslog-Daemon",
      urgency: "Low",
      severity: "4 - Minor Issue",
      desc: "Storage metric notice: Directory volume /var/log/ reached 92% capacity due to high honeypot telemetry ingestion.",
      log: `[SYS] Disk audit running for mount /var/log/
[WARNING] Partition consumption: 92% (Used: 460GB / Allocated: 500GB)
[INFO] Automated log rotation scheduled in 12 hours.`,
      actions: [
        { text: "Trigger manual log rotation & compress older audit archives", correct: true, feedback: "Resolution Verified: Rotating and compressing historical logs frees disk capacity while retaining compliance audit trails." },
        { text: "Immediately disable all security event logging", correct: false, feedback: "Failed: Disabling security logs blinds the SOC team to live attacks across the network." },
        { text: "Order hardware SAN expansion immediately", correct: false, feedback: "Failed: Ordering new SAN storage is unnecessary for standard routine log maintenance." }
      ]
    }
  ];

  let activeTicket = null;
  let resolvedCount = 0;

  const ticketList = document.getElementById("ticket-list");
  const wsEmpty = document.getElementById("ws-empty");
  const wsDetails = document.getElementById("ws-details");
  const wsId = document.getElementById("ws-id");
  const wsSummary = document.getElementById("ws-summary");
  const wsCategory = document.getElementById("ws-category");
  const wsUser = document.getElementById("ws-user");
  const wsUrgency = document.getElementById("ws-urgency");
  const wsSeverity = document.getElementById("ws-severity");
  const wsDesc = document.getElementById("ws-desc");
  const wsConsole = document.getElementById("ws-console");
  const wsActionOpts = document.getElementById("ws-action-opts");
  const wsSubmit = document.getElementById("ws-submit");
  const closedCounter = document.getElementById("closed-counter");
  const resetBtn = document.getElementById("sim-reset-btn");

  function renderTickets() {
    if (!ticketList) return;
    ticketList.innerHTML = "";
    incidents.forEach((inc, index) => {
      const item = document.createElement("div");
      item.className = `ticket-item p-${inc.priority} ${inc.closed ? "closed" : ""}`;
      item.dataset.index = index;
      
      const statusText = inc.closed ? "🟢 Status: Resolved" : "🔴 SLA: Active (15m window)";
      
      item.innerHTML = `
        <div class="ticket-meta">
          <span class="ticket-id">${inc.id}</span>
          <span class="ticket-pri p-${inc.priority}">${inc.priority}</span>
        </div>
        <div class="ticket-summary">${inc.summary}</div>
        <div class="ticket-sla">${statusText}</div>
      `;
      
      item.addEventListener("click", () => selectTicket(index));
      ticketList.appendChild(item);
    });
  }

  function selectTicket(index) {
    document.querySelectorAll(".ticket-item").forEach(item => item.classList.remove("active"));
    const items = ticketList.querySelectorAll(".ticket-item");
    if (items[index]) items[index].classList.add("active");

    activeTicket = incidents[index];
    
    wsEmpty.style.display = "none";
    wsDetails.style.display = "flex";

    wsId.textContent = activeTicket.id;
    wsSummary.textContent = activeTicket.summary;
    wsCategory.textContent = activeTicket.category;
    wsUser.textContent = activeTicket.user;
    wsUrgency.textContent = activeTicket.urgency;
    wsSeverity.textContent = activeTicket.severity;
    wsDesc.textContent = activeTicket.desc;
    wsConsole.textContent = activeTicket.log;

    wsActionOpts.innerHTML = "";
    activeTicket.actions.forEach((act, actIdx) => {
      const btn = document.createElement("div");
      btn.className = "action-opt";
      if (activeTicket.closed) {
        btn.classList.add("disabled");
      }
      btn.textContent = act.text;
      btn.dataset.actIdx = actIdx;
      
      btn.addEventListener("click", () => {
        if (activeTicket.closed) return;
        document.querySelectorAll(".action-opt").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        wsSubmit.disabled = false;
      });
      wsActionOpts.appendChild(btn);
    });

    if (activeTicket.closed) {
      wsSubmit.disabled = true;
      wsSubmit.textContent = "Resolved & Containment Verified";
      wsSubmit.style.background = "hsl(var(--bg-card))";
      wsSubmit.style.color = "hsl(var(--text-muted))";
    } else {
      wsSubmit.disabled = true;
      wsSubmit.textContent = "Execute Containment";
      wsSubmit.style.background = "linear-gradient(135deg, hsl(var(--emerald)), hsl(var(--cyan)))";
      wsSubmit.style.color = "hsl(var(--bg-dark))";
    }
  }

  if (wsSubmit) {
    wsSubmit.addEventListener("click", () => {
      if (!activeTicket || activeTicket.closed) return;

      const selectedBtn = wsActionOpts.querySelector(".action-opt.selected");
      if (!selectedBtn) return;

      const actIdx = parseInt(selectedBtn.dataset.actIdx);
      const selectedAction = activeTicket.actions[actIdx];

      wsConsole.textContent += `\n\n[ACTION INITIATED] Containment: "${selectedAction.text}"\n`;

      if (selectedAction.correct) {
        activeTicket.closed = true;
        resolvedCount++;
        closedCounter.textContent = `${resolvedCount}/4`;
        
        wsConsole.textContent += `[SUCCESS] ${selectedAction.feedback}\n`;
        wsConsole.textContent += `[SLA AUDIT] MTTR: 2m 45s. Incident marked as CLOSED.`;
        
        renderTickets();
        
        wsSubmit.disabled = true;
        wsSubmit.textContent = "Resolved & Containment Verified";
        wsSubmit.style.background = "hsl(var(--bg-card))";
        wsSubmit.style.color = "hsl(var(--text-muted))";
        
        wsActionOpts.querySelectorAll(".action-opt").forEach(b => b.classList.add("disabled"));
        
        printToTerm(`[RESOLVED] ${activeTicket.id}: ${selectedAction.feedback}`, "ok");
        
        if (resolvedCount === 4 && resetBtn) {
          resetBtn.style.display = "inline-flex";
        }
      } else {
        wsConsole.textContent += `[FAILURE] ${selectedAction.feedback}\n`;
        wsConsole.textContent += `[SECURITY WARNING] Containment rejected. Select an authorized containment measure.`;
        printToTerm(`[CONTAINMENT FAILED] ${activeTicket.id}: ${selectedAction.feedback}`, "term-err");
      }
      
      wsConsole.scrollTop = wsConsole.scrollHeight;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      incidents.forEach(inc => { inc.closed = false; });
      resolvedCount = 0;
      closedCounter.textContent = `0/4`;
      resetBtn.style.display = "none";
      renderTickets();
      wsEmpty.style.display = "flex";
      wsDetails.style.display = "none";
      printToTerm("Incident triage queue reset to initial state.", "info");
    });
  }

  renderTickets();

  /* ==========================================================================
     5. Project Category Filter Tabs
     ========================================================================== */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        if (filter === "all" || card.dataset.category === filter) {
          card.style.display = "flex";
          setTimeout(() => { card.style.opacity = "1"; card.style.transform = "translateY(0)"; }, 20);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => { card.style.display = "none"; }, 250);
        }
      });
    });
  });

  /* ==========================================================================
     6. Interactive Project Live Log Simulators
     ========================================================================== */
  const mockLogFeeds = {
    "log-ai-soc": [
      { t: "[INIT] Starting AI SOC Honeypot Daemon on 0.0.0.0:2222 (Emulating OpenSSH 8.9p1)...", type: "info" },
      { t: "[OK] Bound socket interfaces. SQLite database logging pipeline initialized.", type: "ok" },
      { t: "[CONN] Ingress TCP connection from adversary node: 185.220.101.4:51240", type: "info" },
      { t: "[PAYLOAD] Attacker injected identification: 'SSH-2.0-libssh_0.8.3'", type: "warn" },
      { t: "[AUTH FAIL] Credential attempt: user='root', pass='toor' -> Decoy rejection dispatched.", type: "warn" },
      { t: "[AI DETECT] Anomaly classification model triggered: Score 0.94 (Brute-Force Pattern)", type: "alert" },
      { t: "[MITRE ATT&CK] Mapped behavior: Initial Access (T1078) & Credential Access (T1110)", type: "alert" },
      { t: "[SIEM FORWARD] Serialized incident JSON payload dispatched to Elastic SIEM & Wazuh queue.", type: "ok" }
    ],
    "log-auth-monitor": [
      { t: "[SYS] Security Log Monitor active. Continuously tailing /var/log/auth.log...", type: "info" },
      { t: "[CONFIG] Configured sliding window: 5 attempts within 60s. Admin alert: SMTP active.", type: "info" },
      { t: "[AUTH FAIL] Authentication failure from 185.220.101.4 (Attempt 1/5 in 60s window)", type: "info" },
      { t: "[AUTH FAIL] Authentication failure from 185.220.101.4 (Attempt 2/5 in 60s window)", type: "info" },
      { t: "[AUTH FAIL] Authentication failure from 185.220.101.4 (Attempt 4/5 in 60s window)", type: "warn" },
      { t: "[ALERT] Host 185.220.101.4 reached 5 failures! Sliding window threshold breached!", type: "alert" },
      { t: "[HIGH ALERT] Incident serialized to security_events.json. Severity: HIGH.", type: "alert" },
      { t: "[SMTP] Automated security warning notification dispatched to security-team@homelab.local.", type: "ok" }
    ],
    "log-recon": [
      { t: "[INIT] Launching Automated Network Reconnaissance wrapper...", type: "info" },
      { t: "[NMAP] Executing scan: nmap -sV -sC -O --webxml -oX scan_results.xml 192.168.1.0/24", type: "info" },
      { t: "[DISCOVERY] 3 online nodes discovered via ARP/ICMP sweeps.", type: "ok" },
      { t: "[SERVICE SCAN] Node 192.168.1.105: Port 80/TCP active (Apache 2.4.41)", type: "info" },
      { t: "[CVE MAPPING] Found match: Apache 2.4.41 is susceptible to CVE-2021-41773 (High Severity)", type: "alert" },
      { t: "[SERVICE SCAN] Node 192.168.1.105: Port 21/TCP active (vsftpd 2.3.4 Backdoor CVE-2011-2523)", type: "alert" },
      { t: "[XML PARSE] ElementTree extracted service signatures into vulnerable_assets.json.", type: "ok" },
      { t: "[EXPORT] Executive compliance spreadsheet generated: vulnerable_assets.csv.", type: "ok" }
    ],
    "log-ids": [
      { t: "[INIT] Starting Honeypot Intrusion Daemon on port 2222...", type: "info" },
      { t: "[OK] Capturing live connection telemetry with microsecond timestamps.", type: "ok" },
      { t: "[PCAP] Offline packet analysis tool initialized: pcap_analyzer.py --threshold 10", type: "info" },
      { t: "[SCAPY] Parsed 142 raw packets from capture traffic.pcap.", type: "ok" },
      { t: "[PORT SWEEP] Source IP 127.0.0.1 targeted port 2222 with 12 rapid connections.", type: "alert" },
      { t: "[FORENSICS] Identified high-congestion brute-force signature on port 2222.", type: "alert" },
      { t: "[REPORT] Outputted forensic assessment report. Activity logged for audit.", type: "ok" }
    ]
  };

  const activeLogTimers = {};

  document.querySelectorAll(".btn-view-logs").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const drawer = document.getElementById(targetId);
      if (!drawer) return;

      const logBox = drawer.querySelector(".log-terminal");
      const isOpening = !drawer.classList.contains("active");

      // Close other drawers
      document.querySelectorAll(".project-log-drawer").forEach(d => {
        if (d.id !== targetId) {
          d.classList.remove("active");
          const otherId = d.id;
          if (activeLogTimers[otherId]) {
            clearInterval(activeLogTimers[otherId]);
            delete activeLogTimers[otherId];
          }
        }
      });
      document.querySelectorAll(".btn-view-logs").forEach(b => {
        if (b !== btn) b.textContent = "Simulate Lab Event";
      });

      if (isOpening) {
        drawer.classList.add("active");
        btn.textContent = "Stop Simulation";
        logBox.innerHTML = "";
        
        let index = 0;
        const feed = mockLogFeeds[targetId] || [];
        
        logBox.innerHTML = `<div class="log-line info">[SYS] Connecting to simulation stream...</div>`;
        
        activeLogTimers[targetId] = setInterval(() => {
          if (index < feed.length) {
            const line = document.createElement("div");
            line.className = `log-line ${feed[index].type}`;
            line.textContent = `${new Date().toLocaleTimeString()} ${feed[index].t}`;
            logBox.appendChild(line);
            logBox.scrollTop = logBox.scrollHeight;
            index++;
          } else {
            index = 0;
            const hr = document.createElement("hr");
            hr.style.borderColor = "rgba(255,255,255,0.06)";
            logBox.appendChild(hr);
          }
        }, 1100);
      } else {
        drawer.classList.remove("active");
        btn.textContent = "Simulate Lab Event";
        if (activeLogTimers[targetId]) {
          clearInterval(activeLogTimers[targetId]);
          delete activeLogTimers[targetId];
        }
      }
    });
  });

  /* ==========================================================================
     7. Contact Form Submission (FormSubmit API + Fallback)
     ========================================================================== */
  const contactForm = document.getElementById("contact-form");
  const contactSuccess = document.getElementById("contact-success");
  const submitBtn = document.getElementById("contact-submit-btn");
  const formResetBtn = document.getElementById("success-reset-btn");

  if (contactForm && contactSuccess && submitBtn && formResetBtn) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      submitBtn.disabled = true;
      submitBtn.innerHTML = "<span>Transmitting...</span>";

      fetch("https://formsubmit.co/ajax/Sureshshankar0016@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          subject: subject,
          message: message
        })
      })
      .then(response => response.json())
      .then(data => {
        contactForm.style.display = "none";
        contactSuccess.style.display = "block";
        printToTerm(`[TRANSMISSION DELIVERED] Secure message received from: "${name}" (${email})`, "ok");
      })
      .catch(error => {
        // Fallback simulation (e.g. When testing via file:// or offline)
        contactForm.style.display = "none";
        contactSuccess.style.display = "block";
        printToTerm(`[TRANSMISSION LOGGED] Simulated delivery from "${name}". Note: FormSubmit activates when deployed to Netlify!`, "warn");
      });
    });

    formResetBtn.addEventListener("click", () => {
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = "<span>Send Message</span>";
      contactSuccess.style.display = "none";
      contactForm.style.display = "flex";
    });
  }

  /* ==========================================================================
     8. Visitor Counter Telemetry
     ========================================================================== */
  const visitorCountElement = document.getElementById("visitor-count");
  if (visitorCountElement) {
    fetch("https://api.counterapi.dev/v1/sureshs-portfolio/visits/up", { cache: "no-store" })
      .then(res => res.json())
      .then(data => {
        if (data && data.count) {
          visitorCountElement.textContent = data.count.toLocaleString();
        } else {
          visitorCountElement.textContent = "1,540+";
        }
      })
      .catch(() => {
        visitorCountElement.textContent = "1,540+";
      });
  }

  /* ==========================================================================
     9. Microsoft SC-900 Certificate Modal Controller
     ========================================================================== */
  const certModal = document.getElementById("cert-modal");
  const openModalBtn = document.getElementById("open-cert-modal");
  const previewTrigger = document.getElementById("sc900-preview-trigger");
  const closeModalBtn = document.getElementById("close-cert-modal");
  const modalBackdrop = certModal ? certModal.querySelector(".cert-modal-backdrop") : null;

  function openCertModal() {
    if (!certModal) return;
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openModalBtn) openModalBtn.addEventListener("click", openCertModal);
  if (previewTrigger) previewTrigger.addEventListener("click", openCertModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeCertModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeCertModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal && certModal.classList.contains("open")) {
      closeCertModal();
    }
  });
});
