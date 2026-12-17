// Single source of truth for the 12-week plan. Used by tracker/index.html and scripts/build-plan-md.js.
// Day ids (w1d1 …) are storage keys: never renumber them.
const PLAN = {
  weeks: [
    { phase: "Foundations", title: "Networking", goal: "Explain how a packet gets from your laptop to a website, and read it in Wireshark.",
      days: [
        { t: "OSI & TCP/IP models, IP addressing", learn: "Professor Messer N10-009: OSI model + IPv4 addressing videos", lab: "TryHackMe Pre Security: What is Networking?, Intro to LAN", out: "notes/w01/osi.md with your own layer diagram" },
        { t: "Subnetting & CIDR", learn: "Practical Networking: Subnetting Mastery (free series)", lab: "30 problems on subnettingpractice.com until under 60s each", out: "Subnetting cheat sheet from memory" },
        { t: "TCP vs UDP, ports, DNS, DHCP, ARP", learn: "Messer: TCP/UDP, common ports, DNS, DHCP", lab: "THM: Packets & Frames, DNS in Detail", out: "Table of 25 common ports written from memory" },
        { t: "HTTP/S, TLS, NAT, firewalls, proxies", learn: "THM: HTTP in Detail, How Websites Work", lab: "curl -v and openssl s_client against 3 sites; read every header", out: "Essay: what happens when you type a URL and press Enter" },
        { t: "Wireshark fundamentals", learn: "THM: Wireshark: The Basics, Wireshark: Packet Operations", lab: "Capture your own traffic; isolate a TCP handshake, DNS query, HTTP request", out: "Lab write-up with screenshots and display filters used" },
        { t: "Build your home lab", learn: "VirtualBox or VMware Workstation Pro (free) docs", lab: "Ubuntu Server + Kali + Windows 11 Enterprise eval on a host-only/NAT network", out: "lab/README.md with network diagram and IPs" },
        { t: "Weekly review", learn: "Re-read the week's notes; make Anki cards for anything you hesitated on", lab: "Redo the hardest lab without the guide", out: "Weekly review (templates/weekly-review.md)", review: true }
      ] },
    { phase: "Foundations", title: "Linux & Bash", goal: "Live in the terminal: permissions, processes, logs and scripting.",
      days: [
        { t: "Filesystem, navigation, permissions", learn: "THM: Linux Fundamentals 1–3", lab: "OverTheWire Bandit levels 0–5", out: "Notes on chmod/chown/umask with examples" },
        { t: "Users, groups, sudo, processes, systemd", learn: "Linux Journey: Users & Permissions, Processes", lab: "Bandit 6–12; create users and services on Ubuntu VM", out: "Process & service cheat sheet" },
        { t: "Text processing: grep, awk, sed, find, pipes", learn: "Linux Journey: Text-Fu", lab: "Bandit 13–20", out: "20 one-liners you can explain line by line" },
        { t: "Bash scripting", learn: "Bash scripting tutorial (Ryan's tutorials or linuxcommand.org)", lab: "Script that parses auth.log and counts failed SSH logins per IP", out: "scripts/failed_ssh.sh committed with README" },
        { t: "Linux networking & SSH hardening", learn: "ip, ss, tcpdump, ufw, sshd_config man pages", lab: "Harden SSH on Ubuntu: keys only, no root login, ufw, fail2ban", out: "Linux hardening checklist (before/after)" },
        { t: "Linux logs", learn: "journalctl, /var/log/auth.log, syslog, rsyslog basics", lab: "Bandit 21–26; brute-force your own VM with hydra, find it in the logs", out: "Write-up: attack → evidence in logs" },
        { t: "Weekly review", learn: "Anki + re-read notes", lab: "Rewrite failed_ssh.sh in a cleaner way", out: "Weekly review", review: true }
      ] },
    { phase: "Foundations", title: "Windows, Active Directory & Python", goal: "Know where Windows keeps evidence, how AD works, and script small tools.",
      days: [
        { t: "Windows internals: processes, services, registry, UAC", learn: "THM: Windows Fundamentals 1–3", lab: "Sysinternals Process Explorer + Autoruns on your Windows VM", out: "Notes: normal vs suspicious process tree (svchost, lsass, explorer)" },
        { t: "PowerShell", learn: "THM: Windows PowerShell", lab: "Get-Process, Get-Service, Get-WinEvent, Get-LocalUser queries", out: "PowerShell cheat sheet for investigators" },
        { t: "Active Directory concepts", learn: "THM: Active Directory Basics; Kerberos vs NTLM explained", lab: "Draw a Kerberos ticket flow from memory", out: "notes/w03/ad.md with Kerberos diagram" },
        { t: "Build an AD lab", learn: "Windows Server 2022 eval install guide", lab: "Promote a domain controller, join your Windows 11 VM, create users/GPOs", out: "lab/ad.md: build steps you could repeat" },
        { t: "Python basics for security", learn: "Automate the Boring Stuff with Python, ch. 1–7 (free online)", lab: "TCP port checker with socket against your own lab only", out: "scripts/portcheck.py" },
        { t: "Python: regex, files, JSON", learn: "Automate the Boring Stuff ch. 8–10", lab: "IOC extractor: pull IPs, domains, hashes, URLs from a text file", out: "scripts/ioc_extractor.py with tests" },
        { t: "Phase 1 checkpoint", learn: "Explain out loud: subnetting, 3-way handshake, Linux permissions, Kerberos", lab: "Redo one lab per week of Phase 1 with no notes", out: "Weekly review + list of gaps to close", review: true }
      ] },
    { phase: "Security core", title: "Security fundamentals & cryptography", goal: "Speak the language: CIA, risk, attacks, crypto, frameworks.",
      days: [
        { t: "CIA, AAA, risk, controls", learn: "Professor Messer SY0-701 section 1", lab: "THM Cyber Security 101: intro rooms", out: "Glossary of 40 terms in your own words" },
        { t: "Threat actors & attack types", learn: "Messer SY0-701 section 2 (threats, vulnerabilities)", lab: "THM: social engineering and malware intro rooms", out: "Table: attack → indicator → defence" },
        { t: "Cryptography & PKI", learn: "THM: Cryptography Basics, Public Key Cryptography Basics, Hashing Basics", lab: "openssl: generate keys, sign/verify, inspect a cert chain", out: "Crypto notes: when to use symmetric, asymmetric, hashing" },
        { t: "Authentication & password attacks", learn: "MFA, password storage, salting; THM: John the Ripper: The Basics", lab: "Crack hashes you created yourself with john and hashcat", out: "Write-up: why bcrypt beats MD5, with your timings" },
        { t: "MITRE ATT&CK, Kill Chain, Pyramid of Pain", learn: "THM: Cyber Kill Chain, Pyramid of Pain, MITRE", lab: "Read one report on thedfirreport.com; map every step to ATT&CK", out: "ATT&CK mapping of a real intrusion" },
        { t: "Vulnerability management", learn: "CVE, CVSS, patching lifecycle", lab: "Scan Metasploitable 2 (host-only network) with nmap + Greenbone/OpenVAS", out: "Vulnerability report ranked by risk" },
        { t: "Weekly review + book Security+", learn: "Anki + Messer practice questions", lab: "Book your Security+ exam for the end of week 12", out: "Weekly review", review: true }
      ] },
    { phase: "Security core", title: "Attacker mindset for defenders", goal: "Run attacks in your lab so you recognise them in logs.",
      days: [
        { t: "Nmap in depth", learn: "THM: Nmap rooms", lab: "Every scan type against Metasploitable; capture each in Wireshark", out: "Nmap cheat sheet + what each scan looks like on the wire" },
        { t: "Metasploit basics", learn: "THM: Metasploit: Introduction", lab: "Exploit vsftpd 2.3.4 on Metasploitable", out: "Write-up including the logs and packets it produced" },
        { t: "Privilege escalation concepts", learn: "THM: Linux PrivEsc and Windows PrivEsc intro rooms", lab: "Find 3 misconfigurations on a THM box", out: "PrivEsc checklist with detection ideas" },
        { t: "First full box", learn: "THM: Blue (EternalBlue)", lab: "Complete it end to end", out: "Write-up with a 'How would a SOC catch this?' section" },
        { t: "Web attack basics", learn: "THM: OWASP Top 10 room", lab: "Attack DVWA on low security in your lab", out: "Notes on SQLi, XSS, command injection" },
        { t: "Second full box", learn: "THM: Vulnversity or Kenobi", lab: "Complete it end to end", out: "Write-up with detection section" },
        { t: "Weekly review", learn: "Anki + notes", lab: "Explain one box to a friend or record a 5-minute video", out: "Weekly review", review: true }
      ] },
    { phase: "Blue team", title: "Logs & endpoint telemetry", goal: "Read Windows and Linux logs like a story.",
      days: [
        { t: "Windows Event Logs", learn: "THM: Windows Event Logs", lab: "Trigger and find 4624, 4625, 4688, 4720, 4732, 7045, 1102", out: "Event ID cheat sheet with what each means in an incident" },
        { t: "Sysmon", learn: "THM: Sysmon", lab: "Install Sysmon with the olafhartong sysmon-modular or SwiftOnSecurity config", out: "Sysmon event ID cheat sheet (1, 3, 7, 8, 10, 11, 13, 22)" },
        { t: "Atomic Red Team", learn: "Atomic Red Team docs (Red Canary)", lab: "Run 5 techniques on your Windows VM; find each in Sysmon", out: "Detection table: technique → event → query" },
        { t: "Linux auditing", learn: "auditd rules, auth.log, sudo logging", lab: "Write auditd rules for /etc/passwd and sudo; trigger them", out: "auditd rule file committed" },
        { t: "EVTX hunting at speed", learn: "Hayabusa and Chainsaw READMEs", lab: "Run both against sbousseaden/EVTX-ATTACK-SAMPLES", out: "Findings summary: 5 attacks you identified" },
        { t: "Blue team challenge", learn: "CyberDefenders or Blue Team Labs Online (free challenges)", lab: "One log-analysis challenge, no hints", out: "Challenge write-up" },
        { t: "Weekly review", learn: "Anki + notes", lab: "Redo Atomic tests you got wrong", out: "Weekly review", review: true }
      ] },
    { phase: "Blue team", title: "SIEM & detection engineering", goal: "Build a SIEM, write detections, investigate with queries.",
      days: [
        { t: "SIEM concepts & Splunk", learn: "THM: Splunk: Basics; Splunk Free / trial install", lab: "Install Splunk, ingest your Windows and Linux logs", out: "Notes: index, sourcetype, field extraction" },
        { t: "SPL", learn: "Splunk Search Tutorial (docs)", lab: "Load Splunk BOTS v1 dataset; answer 10 questions", out: "10 saved SPL queries in detections/splunk.md" },
        { t: "Wazuh deployment", learn: "Wazuh quickstart docs", lab: "Wazuh server + agents on Ubuntu and Windows VMs", out: "lab/wazuh.md: install steps and screenshots" },
        { t: "Wazuh detections", learn: "Wazuh rules & decoders docs", lab: "Alert on SSH brute force, failed Windows logins, new admin user", out: "Custom rules in detections/wazuh/ + test evidence" },
        { t: "Sigma rules", learn: "SigmaHQ README, sigma-cli", lab: "Write 3 Sigma rules for your Atomic tests; convert to SPL", out: "detections/sigma/*.yml" },
        { t: "Full investigation", learn: "Splunk BOTS scenario", lab: "Investigate one scenario end to end", out: "Investigation report (templates/incident-report.md)" },
        { t: "Weekly review", learn: "Anki + notes", lab: "Tune one noisy rule", out: "Weekly review", review: true }
      ] },
    { phase: "Blue team", title: "Network security monitoring", goal: "Find the attacker in a PCAP.",
      days: [
        { t: "IDS/IPS & Snort", learn: "THM: Snort", lab: "Run Snort on a PCAP; read the alerts", out: "Notes: signature vs anomaly detection" },
        { t: "Zeek", learn: "THM: Zeek", lab: "Generate conn, dns, http, ssl logs from a PCAP", out: "Zeek log field cheat sheet" },
        { t: "Traffic analysis I", learn: "THM: Wireshark: Traffic Analysis", lab: "One malware-traffic-analysis.net exercise", out: "Answers + IOC list" },
        { t: "Traffic analysis II", learn: "Brad Duncan's tutorials on malware-traffic-analysis.net", lab: "Second exercise, timed (90 min)", out: "Incident report from the PCAP" },
        { t: "Suricata custom rules", learn: "Suricata rules docs", lab: "Write a rule that fires on your own nmap scan in the lab", out: "detections/suricata/local.rules + evidence" },
        { t: "Network defence", learn: "Firewalls, segmentation, DNS security, proxies, VPNs", lab: "THM network security rooms in SOC Level 1", out: "Notes on network controls and their logs" },
        { t: "Weekly review", learn: "Anki + notes", lab: "Redo a PCAP exercise faster", out: "Weekly review", review: true }
      ] },
    { phase: "Blue team", title: "Phishing, threat intel, IR & DFIR", goal: "Work an alert from triage to report.",
      days: [
        { t: "Phishing analysis", learn: "THM: Phishing Analysis Fundamentals; SPF, DKIM, DMARC", lab: "Analyse 3 emails from the rf-peixoto/phishing_pot repo", out: "Phishing analysis report x3" },
        { t: "Threat intelligence", learn: "THM: Threat Intelligence Tools", lab: "Enrich your IOCs with VirusTotal, AbuseIPDB, URLScan, MalwareBazaar", out: "IOC enrichment table" },
        { t: "Incident response", learn: "NIST SP 800-61 Rev. 3; THM incident response rooms", lab: "Write a phishing IR playbook (detect → contain → eradicate → recover)", out: "playbooks/phishing.md" },
        { t: "Malware analysis basics", learn: "THM: Intro to Malware Analysis", lab: "Static triage: hashes, strings, PE headers, sandbox report", out: "Malware triage note" },
        { t: "Memory & disk forensics", learn: "THM: Volatility; 13Cubed YouTube", lab: "Volatility 3 on a memory sample; find the malicious process", out: "Forensics write-up" },
        { t: "SOC simulator", learn: "LetsDefend (free tier) SOC alerts", lab: "Work 5 alerts end to end", out: "3 incident reports" },
        { t: "Weekly review", learn: "Anki + notes", lab: "Re-grade your incident reports against the template", out: "Weekly review", review: true }
      ] },
    { phase: "Specialise & prove", title: "Web application security", goal: "Find and explain the OWASP Top 10 in real labs.",
      days: [
        { t: "Web foundations & Burp Suite", learn: "PortSwigger Web Security Academy: getting started", lab: "Proxy traffic through Burp; Repeater and Intruder basics", out: "Burp setup notes" },
        { t: "SQL injection", learn: "Web Security Academy: SQL injection", lab: "All Apprentice SQLi labs", out: "SQLi notes + how it shows in web logs" },
        { t: "Cross-site scripting", learn: "Web Security Academy: XSS", lab: "Apprentice XSS labs (reflected, stored, DOM)", out: "XSS notes + defences (encoding, CSP)" },
        { t: "Access control & authentication", learn: "Web Security Academy: Access control, Authentication", lab: "Apprentice labs in both topics (IDOR included)", out: "Notes + one detailed lab write-up" },
        { t: "SSRF, path traversal, command injection, uploads", learn: "Web Security Academy topics", lab: "Apprentice labs in each", out: "OWASP Top 10 summary table" },
        { t: "Detecting web attacks", learn: "Apache/Nginx log format, WAF basics", lab: "Find SQLi, XSS and traversal attempts in access logs with grep and Splunk", out: "Detection queries for web attacks" },
        { t: "Weekly review", learn: "Anki + notes", lab: "One Practitioner-level lab", out: "Weekly review", review: true }
      ] },
    { phase: "Specialise & prove", title: "Cloud security (AWS)", goal: "Secure an AWS account and show your work.",
      days: [
        { t: "Cloud model & IAM", learn: "AWS Skill Builder: Cloud Practitioner essentials; IAM docs", lab: "New account: root MFA, billing alarm, admin user via IAM Identity Center", out: "notes/w11/iam.md: users, roles, policies, least privilege" },
        { t: "Logging & detection in AWS", learn: "CloudTrail, GuardDuty, CloudWatch, Config docs", lab: "Enable CloudTrail + GuardDuty; generate and find sample findings", out: "AWS logging map: what each service records" },
        { t: "flaws.cloud", learn: "flaws.cloud", lab: "Levels 1–6", out: "Write-up: each misconfiguration and its fix" },
        { t: "flaws2.cloud", learn: "flaws2.cloud", lab: "Attacker path, then defender path", out: "Write-up from the defender's side" },
        { t: "Hardening", learn: "CIS AWS Foundations Benchmark; Prowler", lab: "Run Prowler, fix findings, run it again", out: "Hardening report: before/after scores" },
        { t: "Identity beyond AWS", learn: "Microsoft Learn SC-900 path (Entra ID basics)", lab: "Diagram how your AWS setup would log a compromised key", out: "Architecture diagram + documented guardrails" },
        { t: "Weekly review + teardown", learn: "Anki + notes", lab: "Delete paid resources; check billing", out: "Weekly review", review: true }
      ] },
    { phase: "Specialise & prove", title: "Capstone & job readiness", goal: "Prove it: capstone, certification, CV, interviews.",
      days: [
        { t: "Capstone build", learn: "Plan: initial access → execution → persistence → detection", lab: "Run the attack chain in your lab with Atomic Red Team", out: "capstone/ plan and evidence" },
        { t: "Capstone report", learn: "Templates/incident-report.md", lab: "Detect it in Wazuh/Splunk, write IR report with ATT&CK mapping", out: "Published capstone write-up" },
        { t: "Security+ practice", learn: "Professor Messer practice exams or Jason Dion practice tests", lab: "Two full timed practice exams; review every wrong answer", out: "Weak-area list + targeted revision" },
        { t: "Interview prep", learn: "Common SOC analyst interview questions", lab: "Mock interview: walk through 3 of your projects using STAR", out: "Answers doc for 30 questions" },
        { t: "CV, LinkedIn, GitHub", learn: "Look at 10 SOC analyst job posts; match keywords", lab: "Pin your best repos, write the profile README", out: "CV v1 + LinkedIn updated" },
        { t: "Exam day", learn: "Light revision only", lab: "Sit Security+ (or a final full practice exam)", out: "Result logged" },
        { t: "Retrospective & next 90 days", learn: "Review the whole tracker", lab: "Pick next: TryHackMe SAL1, BTL1 or CySA+", out: "Next-90-days plan", review: true }
      ] }
  ],
  resources: [
    { cat: "Platforms", name: "TryHackMe", url: "https://tryhackme.com", cost: "Free tier; Premium is paid (monthly or annual)", why: "Guided rooms. Do Pre Security → Cyber Security 101 → SOC Level 1." },
    { cat: "Platforms", name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", cost: "Free", why: "The best web security labs anywhere." },
    { cat: "Platforms", name: "LetsDefend", url: "https://letsdefend.io", cost: "Free tier", why: "SOC simulator with realistic alerts to triage." },
    { cat: "Platforms", name: "CyberDefenders", url: "https://cyberdefenders.org", cost: "Free challenges", why: "Blue team investigations: PCAPs, logs, memory." },
    { cat: "Platforms", name: "Blue Team Labs Online", url: "https://blueteamlabs.online", cost: "Free tier", why: "Incident response and forensics challenges." },
    { cat: "Platforms", name: "OverTheWire Bandit", url: "https://overthewire.org/wargames/bandit/", cost: "Free", why: "Linux command line through puzzles." },
    { cat: "Theory", name: "Professor Messer (Security+ SY0-701, Network+ N10-009)", url: "https://www.professormesser.com", cost: "Free videos", why: "Complete cert theory in short videos." },
    { cat: "Theory", name: "Practical Networking", url: "https://www.practicalnetworking.net", cost: "Free", why: "Clearest subnetting and packet-flow explanations." },
    { cat: "Theory", name: "Linux Journey", url: "https://linuxjourney.com", cost: "Free", why: "Short, structured Linux lessons." },
    { cat: "Theory", name: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com", cost: "Free online", why: "Python for scripting and automation." },
    { cat: "Blue team", name: "malware-traffic-analysis.net", url: "https://www.malware-traffic-analysis.net", cost: "Free", why: "Real PCAP exercises with answers." },
    { cat: "Blue team", name: "Splunk Boss of the SOC (BOTS) datasets", url: "https://github.com/splunk/botsv1", cost: "Free", why: "Real attack data to practise SPL." },
    { cat: "Blue team", name: "Wazuh", url: "https://wazuh.com", cost: "Free, open source", why: "SIEM/XDR for your home lab." },
    { cat: "Blue team", name: "Sysmon + sysmon-modular", url: "https://github.com/olafhartong/sysmon-modular", cost: "Free", why: "Endpoint telemetry that SOCs actually use." },
    { cat: "Blue team", name: "Atomic Red Team", url: "https://github.com/redcanaryco/atomic-red-team", cost: "Free", why: "Safely simulate ATT&CK techniques to test detections." },
    { cat: "Blue team", name: "SigmaHQ", url: "https://github.com/SigmaHQ/sigma", cost: "Free", why: "Vendor-neutral detection rules." },
    { cat: "Blue team", name: "EVTX-ATTACK-SAMPLES", url: "https://github.com/sbousseaden/EVTX-ATTACK-SAMPLES", cost: "Free", why: "Windows logs of real attack techniques." },
    { cat: "Blue team", name: "The DFIR Report", url: "https://thedfirreport.com", cost: "Free", why: "Real intrusions, step by step, mapped to ATT&CK." },
    { cat: "Blue team", name: "13Cubed (YouTube)", url: "https://www.youtube.com/@13Cubed", cost: "Free", why: "Windows forensics and memory analysis." },
    { cat: "Reference", name: "MITRE ATT&CK", url: "https://attack.mitre.org", cost: "Free", why: "How attackers operate, technique by technique." },
    { cat: "Reference", name: "CyberChef", url: "https://gchq.github.io/CyberChef/", cost: "Free", why: "Decode, decompress and transform data in seconds." },
    { cat: "Reference", name: "NIST SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", cost: "Free", why: "Incident response guidance." },
    { cat: "Cloud", name: "flaws.cloud / flaws2.cloud", url: "http://flaws.cloud", cost: "Free", why: "Learn AWS misconfigurations hands-on." },
    { cat: "Cloud", name: "Prowler", url: "https://github.com/prowler-cloud/prowler", cost: "Free, open source", why: "Audit AWS against CIS benchmarks." },
    { cat: "Cloud", name: "AWS Skill Builder", url: "https://skillbuilder.aws", cost: "Free tier", why: "Official AWS training." },
    { cat: "Accelerators", name: "Anki", url: "https://apps.ankiweb.net", cost: "Free (desktop, Android)", why: "Spaced repetition: ports, event IDs, terms stick for good." },
    { cat: "Accelerators", name: "Obsidian", url: "https://obsidian.md", cost: "Free", why: "Linked Markdown notes; point it at this repo." }
  ],
  accelerators: [
    ["Labs before videos", "Spend 2× as long doing as watching. If a video runs longer than 20 minutes, pause and try the thing yourself."],
    ["Write it to learn it", "Every lab ends with a write-up. If you can't explain it in plain words, you haven't learned it yet."],
    ["Spaced repetition", "15 minutes of Anki every day. Make cards for ports, event IDs, commands and anything you looked up twice."],
    ["Attack, then detect", "Every attack you run in your lab, find it in the logs afterwards. That habit is the core skill of a SOC analyst."],
    ["Timebox and move on", "Stuck 30 minutes? Take the hint, then write down why you were stuck. Pride costs days."],
    ["Learn in public", "Push notes to GitHub daily and post one LinkedIn update a week. Recruiters find portfolios, not certificates alone."],
    ["Protect sleep", "7+ hours. Memory consolidates during sleep; all-nighters erase the gains."],
    ["Join a community", "TryHackMe Discord, r/cybersecurity, r/SecurityCareerAdvice, local BSides. Ask questions, answer easier ones."]
  ]
};
if (typeof module !== "undefined") module.exports = PLAN;
