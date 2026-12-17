# 12-week plan

Generated from `tracker/plan.js`. Tick boxes here or in the tracker page.

## Phase: Foundations

### Week 1: Networking

**Goal:** Explain how a packet gets from your laptop to a website, and read it in Wireshark.

- [ ] **Day 1: OSI & TCP/IP models, IP addressing**
  - Learn: Professor Messer N10-009: OSI model + IPv4 addressing videos
  - Lab: TryHackMe Pre Security: What is Networking?, Intro to LAN
  - Write-up: notes/w01/osi.md with your own layer diagram
- [ ] **Day 2: Subnetting & CIDR**
  - Learn: Practical Networking: Subnetting Mastery (free series)
  - Lab: 30 problems on subnettingpractice.com until under 60s each
  - Write-up: Subnetting cheat sheet from memory
- [ ] **Day 3: TCP vs UDP, ports, DNS, DHCP, ARP**
  - Learn: Messer: TCP/UDP, common ports, DNS, DHCP
  - Lab: THM: Packets & Frames, DNS in Detail
  - Write-up: Table of 25 common ports written from memory
- [ ] **Day 4: HTTP/S, TLS, NAT, firewalls, proxies**
  - Learn: THM: HTTP in Detail, How Websites Work
  - Lab: curl -v and openssl s_client against 3 sites; read every header
  - Write-up: Essay: what happens when you type a URL and press Enter
- [ ] **Day 5: Wireshark fundamentals**
  - Learn: THM: Wireshark: The Basics, Wireshark: Packet Operations
  - Lab: Capture your own traffic; isolate a TCP handshake, DNS query, HTTP request
  - Write-up: Lab write-up with screenshots and display filters used
- [ ] **Day 6: Build your home lab**
  - Learn: VirtualBox or VMware Workstation Pro (free) docs
  - Lab: Ubuntu Server + Kali + Windows 11 Enterprise eval on a host-only/NAT network
  - Write-up: lab/README.md with network diagram and IPs
- [ ] **Day 7: Weekly review** (review)
  - Learn: Re-read the week's notes; make Anki cards for anything you hesitated on
  - Lab: Redo the hardest lab without the guide
  - Write-up: Weekly review (templates/weekly-review.md)

### Week 2: Linux & Bash

**Goal:** Live in the terminal: permissions, processes, logs and scripting.

- [ ] **Day 8: Filesystem, navigation, permissions**
  - Learn: THM: Linux Fundamentals 1–3
  - Lab: OverTheWire Bandit levels 0–5
  - Write-up: Notes on chmod/chown/umask with examples
- [ ] **Day 9: Users, groups, sudo, processes, systemd**
  - Learn: Linux Journey: Users & Permissions, Processes
  - Lab: Bandit 6–12; create users and services on Ubuntu VM
  - Write-up: Process & service cheat sheet
- [ ] **Day 10: Text processing: grep, awk, sed, find, pipes**
  - Learn: Linux Journey: Text-Fu
  - Lab: Bandit 13–20
  - Write-up: 20 one-liners you can explain line by line
- [ ] **Day 11: Bash scripting**
  - Learn: Bash scripting tutorial (Ryan's tutorials or linuxcommand.org)
  - Lab: Script that parses auth.log and counts failed SSH logins per IP
  - Write-up: scripts/failed_ssh.sh committed with README
- [ ] **Day 12: Linux networking & SSH hardening**
  - Learn: ip, ss, tcpdump, ufw, sshd_config man pages
  - Lab: Harden SSH on Ubuntu: keys only, no root login, ufw, fail2ban
  - Write-up: Linux hardening checklist (before/after)
- [ ] **Day 13: Linux logs**
  - Learn: journalctl, /var/log/auth.log, syslog, rsyslog basics
  - Lab: Bandit 21–26; brute-force your own VM with hydra, find it in the logs
  - Write-up: Write-up: attack → evidence in logs
- [ ] **Day 14: Weekly review** (review)
  - Learn: Anki + re-read notes
  - Lab: Rewrite failed_ssh.sh in a cleaner way
  - Write-up: Weekly review

### Week 3: Windows, Active Directory & Python

**Goal:** Know where Windows keeps evidence, how AD works, and script small tools.

- [ ] **Day 15: Windows internals: processes, services, registry, UAC**
  - Learn: THM: Windows Fundamentals 1–3
  - Lab: Sysinternals Process Explorer + Autoruns on your Windows VM
  - Write-up: Notes: normal vs suspicious process tree (svchost, lsass, explorer)
- [ ] **Day 16: PowerShell**
  - Learn: THM: Windows PowerShell
  - Lab: Get-Process, Get-Service, Get-WinEvent, Get-LocalUser queries
  - Write-up: PowerShell cheat sheet for investigators
- [ ] **Day 17: Active Directory concepts**
  - Learn: THM: Active Directory Basics; Kerberos vs NTLM explained
  - Lab: Draw a Kerberos ticket flow from memory
  - Write-up: notes/w03/ad.md with Kerberos diagram
- [ ] **Day 18: Build an AD lab**
  - Learn: Windows Server 2022 eval install guide
  - Lab: Promote a domain controller, join your Windows 11 VM, create users/GPOs
  - Write-up: lab/ad.md: build steps you could repeat
- [ ] **Day 19: Python basics for security**
  - Learn: Automate the Boring Stuff with Python, ch. 1–7 (free online)
  - Lab: TCP port checker with socket against your own lab only
  - Write-up: scripts/portcheck.py
- [ ] **Day 20: Python: regex, files, JSON**
  - Learn: Automate the Boring Stuff ch. 8–10
  - Lab: IOC extractor: pull IPs, domains, hashes, URLs from a text file
  - Write-up: scripts/ioc_extractor.py with tests
- [ ] **Day 21: Phase 1 checkpoint** (review)
  - Learn: Explain out loud: subnetting, 3-way handshake, Linux permissions, Kerberos
  - Lab: Redo one lab per week of Phase 1 with no notes
  - Write-up: Weekly review + list of gaps to close

## Phase: Security core

### Week 4: Security fundamentals & cryptography

**Goal:** Speak the language: CIA, risk, attacks, crypto, frameworks.

- [ ] **Day 22: CIA, AAA, risk, controls**
  - Learn: Professor Messer SY0-701 section 1
  - Lab: THM Cyber Security 101: intro rooms
  - Write-up: Glossary of 40 terms in your own words
- [ ] **Day 23: Threat actors & attack types**
  - Learn: Messer SY0-701 section 2 (threats, vulnerabilities)
  - Lab: THM: social engineering and malware intro rooms
  - Write-up: Table: attack → indicator → defence
- [ ] **Day 24: Cryptography & PKI**
  - Learn: THM: Cryptography Basics, Public Key Cryptography Basics, Hashing Basics
  - Lab: openssl: generate keys, sign/verify, inspect a cert chain
  - Write-up: Crypto notes: when to use symmetric, asymmetric, hashing
- [ ] **Day 25: Authentication & password attacks**
  - Learn: MFA, password storage, salting; THM: John the Ripper: The Basics
  - Lab: Crack hashes you created yourself with john and hashcat
  - Write-up: Write-up: why bcrypt beats MD5, with your timings
- [ ] **Day 26: MITRE ATT&CK, Kill Chain, Pyramid of Pain**
  - Learn: THM: Cyber Kill Chain, Pyramid of Pain, MITRE
  - Lab: Read one report on thedfirreport.com; map every step to ATT&CK
  - Write-up: ATT&CK mapping of a real intrusion
- [ ] **Day 27: Vulnerability management**
  - Learn: CVE, CVSS, patching lifecycle
  - Lab: Scan Metasploitable 2 (host-only network) with nmap + Greenbone/OpenVAS
  - Write-up: Vulnerability report ranked by risk
- [ ] **Day 28: Weekly review + book Security+** (review)
  - Learn: Anki + Messer practice questions
  - Lab: Book your Security+ exam for the end of week 12
  - Write-up: Weekly review

### Week 5: Attacker mindset for defenders

**Goal:** Run attacks in your lab so you recognise them in logs.

- [ ] **Day 29: Nmap in depth**
  - Learn: THM: Nmap rooms
  - Lab: Every scan type against Metasploitable; capture each in Wireshark
  - Write-up: Nmap cheat sheet + what each scan looks like on the wire
- [ ] **Day 30: Metasploit basics**
  - Learn: THM: Metasploit: Introduction
  - Lab: Exploit vsftpd 2.3.4 on Metasploitable
  - Write-up: Write-up including the logs and packets it produced
- [ ] **Day 31: Privilege escalation concepts**
  - Learn: THM: Linux PrivEsc and Windows PrivEsc intro rooms
  - Lab: Find 3 misconfigurations on a THM box
  - Write-up: PrivEsc checklist with detection ideas
- [ ] **Day 32: First full box**
  - Learn: THM: Blue (EternalBlue)
  - Lab: Complete it end to end
  - Write-up: Write-up with a 'How would a SOC catch this?' section
- [ ] **Day 33: Web attack basics**
  - Learn: THM: OWASP Top 10 room
  - Lab: Attack DVWA on low security in your lab
  - Write-up: Notes on SQLi, XSS, command injection
- [ ] **Day 34: Second full box**
  - Learn: THM: Vulnversity or Kenobi
  - Lab: Complete it end to end
  - Write-up: Write-up with detection section
- [ ] **Day 35: Weekly review** (review)
  - Learn: Anki + notes
  - Lab: Explain one box to a friend or record a 5-minute video
  - Write-up: Weekly review

## Phase: Blue team

### Week 6: Logs & endpoint telemetry

**Goal:** Read Windows and Linux logs like a story.

- [ ] **Day 36: Windows Event Logs**
  - Learn: THM: Windows Event Logs
  - Lab: Trigger and find 4624, 4625, 4688, 4720, 4732, 7045, 1102
  - Write-up: Event ID cheat sheet with what each means in an incident
- [ ] **Day 37: Sysmon**
  - Learn: THM: Sysmon
  - Lab: Install Sysmon with the olafhartong sysmon-modular or SwiftOnSecurity config
  - Write-up: Sysmon event ID cheat sheet (1, 3, 7, 8, 10, 11, 13, 22)
- [ ] **Day 38: Atomic Red Team**
  - Learn: Atomic Red Team docs (Red Canary)
  - Lab: Run 5 techniques on your Windows VM; find each in Sysmon
  - Write-up: Detection table: technique → event → query
- [ ] **Day 39: Linux auditing**
  - Learn: auditd rules, auth.log, sudo logging
  - Lab: Write auditd rules for /etc/passwd and sudo; trigger them
  - Write-up: auditd rule file committed
- [ ] **Day 40: EVTX hunting at speed**
  - Learn: Hayabusa and Chainsaw READMEs
  - Lab: Run both against sbousseaden/EVTX-ATTACK-SAMPLES
  - Write-up: Findings summary: 5 attacks you identified
- [ ] **Day 41: Blue team challenge**
  - Learn: CyberDefenders or Blue Team Labs Online (free challenges)
  - Lab: One log-analysis challenge, no hints
  - Write-up: Challenge write-up
- [ ] **Day 42: Weekly review** (review)
  - Learn: Anki + notes
  - Lab: Redo Atomic tests you got wrong
  - Write-up: Weekly review

### Week 7: SIEM & detection engineering

**Goal:** Build a SIEM, write detections, investigate with queries.

- [ ] **Day 43: SIEM concepts & Splunk**
  - Learn: THM: Splunk: Basics; Splunk Free / trial install
  - Lab: Install Splunk, ingest your Windows and Linux logs
  - Write-up: Notes: index, sourcetype, field extraction
- [ ] **Day 44: SPL**
  - Learn: Splunk Search Tutorial (docs)
  - Lab: Load Splunk BOTS v1 dataset; answer 10 questions
  - Write-up: 10 saved SPL queries in detections/splunk.md
- [ ] **Day 45: Wazuh deployment**
  - Learn: Wazuh quickstart docs
  - Lab: Wazuh server + agents on Ubuntu and Windows VMs
  - Write-up: lab/wazuh.md: install steps and screenshots
- [ ] **Day 46: Wazuh detections**
  - Learn: Wazuh rules & decoders docs
  - Lab: Alert on SSH brute force, failed Windows logins, new admin user
  - Write-up: Custom rules in detections/wazuh/ + test evidence
- [ ] **Day 47: Sigma rules**
  - Learn: SigmaHQ README, sigma-cli
  - Lab: Write 3 Sigma rules for your Atomic tests; convert to SPL
  - Write-up: detections/sigma/*.yml
- [ ] **Day 48: Full investigation**
  - Learn: Splunk BOTS scenario
  - Lab: Investigate one scenario end to end
  - Write-up: Investigation report (templates/incident-report.md)
- [ ] **Day 49: Weekly review** (review)
  - Learn: Anki + notes
  - Lab: Tune one noisy rule
  - Write-up: Weekly review

### Week 8: Network security monitoring

**Goal:** Find the attacker in a PCAP.

- [ ] **Day 50: IDS/IPS & Snort**
  - Learn: THM: Snort
  - Lab: Run Snort on a PCAP; read the alerts
  - Write-up: Notes: signature vs anomaly detection
- [ ] **Day 51: Zeek**
  - Learn: THM: Zeek
  - Lab: Generate conn, dns, http, ssl logs from a PCAP
  - Write-up: Zeek log field cheat sheet
- [ ] **Day 52: Traffic analysis I**
  - Learn: THM: Wireshark: Traffic Analysis
  - Lab: One malware-traffic-analysis.net exercise
  - Write-up: Answers + IOC list
- [ ] **Day 53: Traffic analysis II**
  - Learn: Brad Duncan's tutorials on malware-traffic-analysis.net
  - Lab: Second exercise, timed (90 min)
  - Write-up: Incident report from the PCAP
- [ ] **Day 54: Suricata custom rules**
  - Learn: Suricata rules docs
  - Lab: Write a rule that fires on your own nmap scan in the lab
  - Write-up: detections/suricata/local.rules + evidence
- [ ] **Day 55: Network defence**
  - Learn: Firewalls, segmentation, DNS security, proxies, VPNs
  - Lab: THM network security rooms in SOC Level 1
  - Write-up: Notes on network controls and their logs
- [ ] **Day 56: Weekly review** (review)
  - Learn: Anki + notes
  - Lab: Redo a PCAP exercise faster
  - Write-up: Weekly review

### Week 9: Phishing, threat intel, IR & DFIR

**Goal:** Work an alert from triage to report.

- [ ] **Day 57: Phishing analysis**
  - Learn: THM: Phishing Analysis Fundamentals; SPF, DKIM, DMARC
  - Lab: Analyse 3 emails from the rf-peixoto/phishing_pot repo
  - Write-up: Phishing analysis report x3
- [ ] **Day 58: Threat intelligence**
  - Learn: THM: Threat Intelligence Tools
  - Lab: Enrich your IOCs with VirusTotal, AbuseIPDB, URLScan, MalwareBazaar
  - Write-up: IOC enrichment table
- [ ] **Day 59: Incident response**
  - Learn: NIST SP 800-61 Rev. 3; THM incident response rooms
  - Lab: Write a phishing IR playbook (detect → contain → eradicate → recover)
  - Write-up: playbooks/phishing.md
- [ ] **Day 60: Malware analysis basics**
  - Learn: THM: Intro to Malware Analysis
  - Lab: Static triage: hashes, strings, PE headers, sandbox report
  - Write-up: Malware triage note
- [ ] **Day 61: Memory & disk forensics**
  - Learn: THM: Volatility; 13Cubed YouTube
  - Lab: Volatility 3 on a memory sample; find the malicious process
  - Write-up: Forensics write-up
- [ ] **Day 62: SOC simulator**
  - Learn: LetsDefend (free tier) SOC alerts
  - Lab: Work 5 alerts end to end
  - Write-up: 3 incident reports
- [ ] **Day 63: Weekly review** (review)
  - Learn: Anki + notes
  - Lab: Re-grade your incident reports against the template
  - Write-up: Weekly review

## Phase: Specialise & prove

### Week 10: Web application security

**Goal:** Find and explain the OWASP Top 10 in real labs.

- [ ] **Day 64: Web foundations & Burp Suite**
  - Learn: PortSwigger Web Security Academy: getting started
  - Lab: Proxy traffic through Burp; Repeater and Intruder basics
  - Write-up: Burp setup notes
- [ ] **Day 65: SQL injection**
  - Learn: Web Security Academy: SQL injection
  - Lab: All Apprentice SQLi labs
  - Write-up: SQLi notes + how it shows in web logs
- [ ] **Day 66: Cross-site scripting**
  - Learn: Web Security Academy: XSS
  - Lab: Apprentice XSS labs (reflected, stored, DOM)
  - Write-up: XSS notes + defences (encoding, CSP)
- [ ] **Day 67: Access control & authentication**
  - Learn: Web Security Academy: Access control, Authentication
  - Lab: Apprentice labs in both topics (IDOR included)
  - Write-up: Notes + one detailed lab write-up
- [ ] **Day 68: SSRF, path traversal, command injection, uploads**
  - Learn: Web Security Academy topics
  - Lab: Apprentice labs in each
  - Write-up: OWASP Top 10 summary table
- [ ] **Day 69: Detecting web attacks**
  - Learn: Apache/Nginx log format, WAF basics
  - Lab: Find SQLi, XSS and traversal attempts in access logs with grep and Splunk
  - Write-up: Detection queries for web attacks
- [ ] **Day 70: Weekly review** (review)
  - Learn: Anki + notes
  - Lab: One Practitioner-level lab
  - Write-up: Weekly review

### Week 11: Cloud security (AWS)

**Goal:** Secure an AWS account and show your work.

- [ ] **Day 71: Cloud model & IAM**
  - Learn: AWS Skill Builder: Cloud Practitioner essentials; IAM docs
  - Lab: New account: root MFA, billing alarm, admin user via IAM Identity Center
  - Write-up: notes/w11/iam.md: users, roles, policies, least privilege
- [ ] **Day 72: Logging & detection in AWS**
  - Learn: CloudTrail, GuardDuty, CloudWatch, Config docs
  - Lab: Enable CloudTrail + GuardDuty; generate and find sample findings
  - Write-up: AWS logging map: what each service records
- [ ] **Day 73: flaws.cloud**
  - Learn: flaws.cloud
  - Lab: Levels 1–6
  - Write-up: Write-up: each misconfiguration and its fix
- [ ] **Day 74: flaws2.cloud**
  - Learn: flaws2.cloud
  - Lab: Attacker path, then defender path
  - Write-up: Write-up from the defender's side
- [ ] **Day 75: Hardening**
  - Learn: CIS AWS Foundations Benchmark; Prowler
  - Lab: Run Prowler, fix findings, run it again
  - Write-up: Hardening report: before/after scores
- [ ] **Day 76: Identity beyond AWS**
  - Learn: Microsoft Learn SC-900 path (Entra ID basics)
  - Lab: Diagram how your AWS setup would log a compromised key
  - Write-up: Architecture diagram + documented guardrails
- [ ] **Day 77: Weekly review + teardown** (review)
  - Learn: Anki + notes
  - Lab: Delete paid resources; check billing
  - Write-up: Weekly review

### Week 12: Capstone & job readiness

**Goal:** Prove it: capstone, certification, CV, interviews.

- [ ] **Day 78: Capstone build**
  - Learn: Plan: initial access → execution → persistence → detection
  - Lab: Run the attack chain in your lab with Atomic Red Team
  - Write-up: capstone/ plan and evidence
- [ ] **Day 79: Capstone report**
  - Learn: Templates/incident-report.md
  - Lab: Detect it in Wazuh/Splunk, write IR report with ATT&CK mapping
  - Write-up: Published capstone write-up
- [ ] **Day 80: Security+ practice**
  - Learn: Professor Messer practice exams or Jason Dion practice tests
  - Lab: Two full timed practice exams; review every wrong answer
  - Write-up: Weak-area list + targeted revision
- [ ] **Day 81: Interview prep**
  - Learn: Common SOC analyst interview questions
  - Lab: Mock interview: walk through 3 of your projects using STAR
  - Write-up: Answers doc for 30 questions
- [ ] **Day 82: CV, LinkedIn, GitHub**
  - Learn: Look at 10 SOC analyst job posts; match keywords
  - Lab: Pin your best repos, write the profile README
  - Write-up: CV v1 + LinkedIn updated
- [ ] **Day 83: Exam day**
  - Learn: Light revision only
  - Lab: Sit Security+ (or a final full practice exam)
  - Write-up: Result logged
- [ ] **Day 84: Retrospective & next 90 days** (review)
  - Learn: Review the whole tracker
  - Lab: Pick next: TryHackMe SAL1, BTL1 or CySA+
  - Write-up: Next-90-days plan

