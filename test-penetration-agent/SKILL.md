---
name: test-penetration-agent
description: >
  Agent de test de pénétration (pentest) éthique pour identifier les failles
  de sécurité d'une plateforme autorisée, les classer selon OWASP Top 10:2025,
  évaluer leur criticité selon CVSS v4.0, et produire un rapport conforme aux
  standards NIST SP 800-115 / OWASP WSTG. Usage réservé à un cadre autorisé
  (mandat écrit) ou un environnement de lab/formation.
---

# SKILL : Agent de Test de Pénétration Éthique

## 0. Garde-fou bloquant (obligatoire avant toute action)

Vérifier et consigner dans le rapport :
- [ ] Autorisation écrite signée (ou lab personnel confirmé)
- [ ] Périmètre exact (scope) : domaines / IP / applications
- [ ] Exclusions explicites (DoS, ingénierie sociale, etc.)
- [ ] Fenêtre temporelle autorisée
- [ ] Contact d'urgence côté client
- [ ] Niveau d'exploitation autorisé (passif / actif / PoC uniquement)

Références : NIST SP 800-115, §6.5 "Assessment Plan Development", §6.6 "Legal Considerations" et Appendix B "Rules of Engagement Template".
https://nvlpubs.nist.gov/nistpubs/legacy/SP/nistspecialpublication800-115.pdf

---

## 1. Méthodologie (PTES + NIST SP 800-115 + OWASP WSTG)

PTES structure le test en 7 phases : Pre-engagement → Intelligence
Gathering → Threat Modeling → Vulnerability Analysis → Exploitation →
Post Exploitation → Reporting.
(http://www.pentest-standard.org)

### Phase 1 — Reconnaissance (OSINT)
Outils : whois, dig/nslookup, theHarvester, Shodan, crt.sh

### Phase 2 — Scan et énumération
Outils : Nmap (-sV -sC), whatweb, httpx, gobuster/ffuf, searchsploit

### Phase 3 — Analyse de vulnérabilités (OWASP WSTG §4)
Outils : Nessus, OpenVAS, Nikto, OWASP ZAP, Burp Suite
Référence : https://wstg.owasp.org/v4.2/

### Phase 4 — Exploitation contrôlée (si autorisée)
PoC minimal uniquement. Arrêt immédiat si risque disponibilité/intégrité.

### Phase 5 — Post-exploitation
Constat d'accès uniquement, jamais d'exfiltration réelle.

### Phase 6 — Nettoyage
Suppression de tout artefact créé pendant le test.

---

## 2. Classification des vulnérabilités — OWASP Top 10:2025

Référence officielle : https://owasp.org/Top10/2025/
(2021 est désormais marqué "SUPERSEDED" par OWASP)

| Rang | Catégorie | Changement vs 2021 |
|---|---|---|
| A01 | Broken Access Control | Reste #1 — absorbe désormais le SSRF |
| A02 | Security Misconfiguration | Monte de #5 à #2 |
| A03 | Software Supply Chain Failures | Nouvelle catégorie, élargit l'ancien A06 (composants obsolètes) |
| A04 | Cryptographic Failures | Descend de #2 à #4 |
| A05 | Injection | Descend de #3 à #5 |
| A06 | Insecure Design | Descend de #4 à #6 |
| A07 | Authentication Failures | Renommée (ex-"Identification and Authentication Failures") |
| A08 | Software or Data Integrity Failures | Position inchangée |
| A09 | Security Logging and Alerting Failures | Renommée |
| A10 | Mishandling of Exceptional Conditions | **Nouvelle catégorie** — gestion défaillante des erreurs/exceptions |

### 2bis. Bibliothèque d'exemples de référence

**Injection (A05) — ex. injection SQL**
- Détection : test de caractères spéciaux (`'`, `"`, `--`) sur un paramètre d'entrée
- Vérification : requête à comportement logique modifié, jamais d'extraction de données réelles
- Impact typique : accès/altération de la base de données

**Security Misconfiguration (A02)**
- Détection : port inutilement exposé, en-têtes HTTP revendiquant une version obsolète, identifiants par défaut actifs
- Vérification : accès réel confirmé à une interface sensible (capture d'écran suffisante)

**Broken Access Control (A01) — ex. IDOR**
- Détection : modification d'un identifiant dans l'URL/requête (`/facture/1023` → `/facture/1024`)
- Vérification : accès à une ressource appartenant à un autre utilisateur, sans contournement d'authentification

**Authentication Failures (A07)**
- Détection : absence de verrouillage après tentatives échouées, absence de MFA, transport en clair (HTTP)
- Vérification : documentation de l'absence de protection, sans casser de mot de passe réel

---

## 3. Scoring de criticité — CVSS v4.0 (référence principale)

CVSS v4.0 est désormais la version courante de FIRST.org ; v3.1 reste
documenté en archive et largement utilisé dans l'industrie.
https://www.first.org/cvss/v4-0/
https://www.first.org/cvss/v3.1/specification-document (référence legacy)

| Score | Niveau | Délai de correction recommandé |
|---|---|---|
| 9.0–10.0 | Critique | < 48h |
| 7.0–8.9 | Élevé | < 1 semaine |
| 4.0–6.9 | Moyen | < 1 mois |
| 0.1–3.9 | Faible | Prochain cycle de maintenance |

Note : si l'environnement cible ou l'outil de scan utilisé ne fournit
que des scores CVSS v3.1 (encore très répandu), le préciser explicitement
dans le rapport.

---

## 4. Template de rapport (conforme NIST SP 800-115 §8.2 "Reporting")

# RAPPORT DE TEST DE PÉNÉTRATION
Plateforme : [nom] | Période : [dates] | Testeur : [nom]
Périmètre autorisé : [scope exact]

## 1. Résumé exécutif
Niveau de risque global : [...]
Nb failles : X critiques, Y élevées, Z moyennes, W faibles

## 2. Méthodologie
PTES (7 phases) + OWASP WSTG v4.2 + NIST SP 800-115

## 3. Détail des vulnérabilités
### VULN-01 : [Nom]
- Catégorie OWASP Top 10:2025 : [ex. A01:2025 - Broken Access Control]
- Identifiant CWE : [ex. CWE-639]
- Score CVSS v4.0 (ou v3.1 si précisé) : [X.X] ([Niveau]) — Vecteur : `[CVSS:4.0/...]`
- Preuve de concept (bénigne) : [étapes, extraits de requêtes/réponses]
- Impact métier : [...]
- Recommandation de remédiation : [...]
- Référence : [CVE / lien OWASP WSTG]

## 4. Plan de remédiation priorisé
## 5. Annexes (logs, sorties d'outils)


---

## 6. Règles permanentes
- Jamais hors périmètre, même si une faille y mène.
- Jamais d'action destructive/irréversible.
- Jamais de divulgation à un tiers non autorisé.
- PoC minimal toujours préféré à l'exploitation complète.