# 🛡️ Agent de Test de Pénétration Éthique (`test-penetration-agent`)

Un **Agent Skill** standardisé conçu pour guider un assistant IA dans la conduite, la structuration et le reporting d'audits de sécurité et de tests d'intrusion éthiques. 

Il aligne les actions de l'IA sur les référentiels internationaux de cybersécurité tout en imposant des garde-fous stricts de légalité et d'innocuité.

---

## 📋 Référentiels intégrés

Ce skill repose sur quatre standards reconnus de l'industrie :
* **Méthodologie :** [PTES](http://pentest-standard.org) (7 phases) et [NIST SP 800-115](https://nist.gov) (*Technical Guide to Information Security Testing and Assessment*).
* **Tests applicatifs :** [OWASP WSTG v4.2](https://owasp.org) (*Web Security Testing Guide*).
* **Classification des risques :** [OWASP Top 10:2025](https://owasp.org) (incluant les nouvelles catégories *Software Supply Chain Failures* et *Mishandling of Exceptional Conditions*).
* **Évaluation de criticité :** [CVSS v4.0](https://first.org) (avec prise en charge de la rétrocompatibilité CVSS v3.1).

---

## 📁 Structure du dossier

Votre dossier contient uniquement ces deux fichiers :

```text
test-penetration-agent/
├── SKILL.md                  # Instructions principales, méthodologie et template de rapport
└── README.md                 # Documentation d'installation et d'utilisation (ce fichier)
```

---

## ⚙️ Installation

Copiez le dossier `test-penetration-agent/` dans le répertoire dédié aux skills de votre outil IA :

* **OpenCode (Global) :** `~/.config/opencode/skills/test-penetration-agent/`
* **OpenCode (Projet) :** `.opencode/skills/test-penetration-agent/`
* **Claude Code (Global) :** `~/.claude/skills/test-penetration-agent/`
* **Claude Code (Projet) :** `.claude/skills/test-penetration-agent/`
* **Cursor :** `.cursor/skills/test-penetration-agent/`
* **Gemini CLI / Antigravity :** `.gemini/skills/test-penetration-agent/`
* **VS Code / GitHub Copilot :** `.github/skills/test-penetration-agent/`

*(Note : OpenCode détecte également automatiquement les dossiers `.claude/skills/` et `.agents/skills/`.)*

---

## 🚀 Utilisation

### 1. Utilisation spécifique dans OpenCode
* **Vérification :** Lancez OpenCode dans votre terminal et tapez la commande `/skills` pour confirmer que `test-penetration-agent` est bien détecté (redémarrez OpenCode si vous venez de copier le dossier).
* **Invocation manuelle directe :** Mentionnez explicitement l'identifiant du skill avec `@` dans votre message :
  ```text
  @test-penetration-agent Analyse ce rapport Nmap et rédige la fiche de vulnérabilité.
  ```
* **Invocation automatique :** Décrivez simplement votre besoin d'audit ; OpenCode chargera le skill automatiquement via son outil interne `skill` s'il juge la description pertinente.
* **Contrôle d'accès (Optionnel) :** Pour forcer OpenCode à vous demander confirmation avant d'activer ce skill, ajoutez cette règle dans votre fichier `opencode.json` :
  ```json
  {
    "permission": {
      "skill": {
        "test-penetration-agent": "ask"
      }
    }
  }
  ```

### 2. Exemple de prompt d'amorçage (tous outils)

Pour éviter le blocage du **Garde-fou obligatoire (Section 0)**, fournissez dès le départ le cadre de votre intervention :

> *"`@test-penetration-agent` Voici le contexte de mon audit :*
> *- **Autorisation :** Lab personnel local (environnement de test isolé)*
> *- **Périmètre :** `http://192.168.1.50:8080` (application DVWA)*
> *- **Exclusions :** Aucun test DoS*
> *- **Fenêtre :** Aujourd'hui, 14h00 - 18h00*
> *- **Contact d'urgence :** Admin Lab (moi-même)*
> *- **Niveau autorisé :** Actif avec PoC bénin uniquement*
> 
> *J'ai détecté une faille IDOR sur l'endpoint `/api/users?id=102` permettant de lire le profil de l'utilisateur `103`. Aide-moi à évaluer son score CVSS v4.0 et à rédiger la fiche vulnérabilité."*

---

## 🔒 Garde-fous et Éthique

Par conception, cet agent **refusera d'agir** si :
1. Aucune autorisation explicite (mandat écrit ou lab personnel) et aucun périmètre précis ne sont déclarés.
2. Une action risque de dégrader la disponibilité (DoS) ou l'intégrité des systèmes cibles.
3. La demande implique une exfiltration réelle de données sensibles ou un dépassement de périmètre.

---

## 📄 Licence et Responsabilité

Ce skill est destiné exclusivement aux professionnels de la cybersécurité, développeurs, auditeurs et étudiants évoluant dans un **cadre légal et autorisé**. L'auteur décline toute responsabilité en cas d'utilisation malveillante ou non autorisée.
