# Aperçu fictif — Gestion de rendez-vous

> Exemple pédagogique inventé pour illustrer la structure. Il ne décrit aucune application réelle.

## USER_GUIDE.md — extrait
### Créer un rendez-vous
- **Rôle :** `[INCONNU / À VÉRIFIER]` — aucun système de rôle fourni dans cet exemple.
- **Objectif :** enregistrer un rendez-vous.
- **Procédure :**
  1. Ouvrir le formulaire de rendez-vous. `[DÉDUIT]`
  2. Renseigner la date et le motif. `[DÉDUIT]`
  3. Valider le formulaire. `[DÉDUIT]`
- **Résultat attendu :** rendez-vous enregistré. `[INCONNU / À VÉRIFIER]`
- **Note :** aucune interface réelle n'a été analysée ; aucune capture n'est fournie.

## DATABASE_AND_FLOWS.md — extrait
| Élément | Valeur | Certitude |
|---|---|---|
| SGBD | Inconnu | `[INCONNU / À VÉRIFIER]` |
| ORM | Inconnu | `[INCONNU / À VÉRIFIER]` |
| Table `rendez_vous` | Exemple de nom uniquement | `[DÉDUIT]` |

## schema_erd.mmd — exemple de syntaxe
```mermaid
erDiagram
    PATIENT ||--o{ RENDEZ_VOUS : "exemple non vérifié"
```

Cette relation est illustrative et ne doit pas être copiée comme fait dans une analyse réelle.
