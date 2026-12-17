# Cyber security journey

A 12-week, hands-on path from zero to job-ready SOC analyst (defensive security), documented in public. Every lab, detection rule and incident report I produce lives in this repository.

## The plan at a glance

| Phase | Weeks | Focus | Proof of work |
|---|---|---|---|
| Foundations | 1–3 | Networking, Linux, Windows & Active Directory, Python | Home lab, Bash/Python tools, Wireshark analysis |
| Security core | 4–5 | Security fundamentals, cryptography, ATT&CK, attacker techniques | Vulnerability report, box write-ups with detection notes |
| Blue team | 6–9 | Logs, Sysmon, SIEM (Splunk, Wazuh), network monitoring, phishing, IR, DFIR | Custom detections, Sigma rules, incident reports |
| Specialise & prove | 10–12 | Web security (OWASP), AWS cloud security, capstone | PortSwigger labs, AWS hardening report, capstone, Security+ |

Full day-by-day plan: [PLAN.md](PLAN.md) · Resources and study methods: [RESOURCES.md](RESOURCES.md)

## Daily routine (4 hours, 6 days a week)

1. **60 min** concepts: one video or chapter, notes as I go
2. **120 min** labs: hands on keyboard
3. **30 min** write-up committed here
4. **15 min** Anki flashcards
5. **15 min** log hours in the tracker and plan tomorrow

Day 7 of each week is a 2-hour review.

## Repository layout

```
tracker/      Interactive progress tracker (open index.html) and plan data (plan.js)
templates/    Lab write-up, incident report, detection rule, weekly review
notes/wNN/    Notes and write-ups, one folder per week
lab/          Home lab build docs and diagrams
scripts/      Tools I write (Bash, Python) and the plan generator
detections/   Wazuh, Sigma, Splunk and Suricata rules with test evidence
playbooks/    Incident response playbooks
capstone/     Final attack-to-detection project
```

## Rules I follow

- Attacks only against my own lab or platforms built for practice.
- Every attack I run, I also find in the logs.
- Nothing is learned until it is written up here.

## Regenerating the plan

`tracker/plan.js` is the single source of truth. After editing it:

```
node scripts/build-plan-md.js
```
