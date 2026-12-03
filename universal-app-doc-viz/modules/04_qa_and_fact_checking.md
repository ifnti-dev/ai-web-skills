# Module 04 — Audit, preuves et contrôle qualité

## Niveaux de certitude
- `[CONFIRMÉ]` : directement établi par le code, un test, une configuration ou une preuve visible.
- `[DÉDUIT]` : interprétation raisonnable, mais non directement établie.
- `[INCONNU / À VÉRIFIER]` : information absente, contradictoire ou non vérifiable.

## Traçabilité
Chaque fait important doit pointer vers un chemin et, si possible, une plage de lignes. Ne jamais inventer de numéros de ligne. Pour une source sans numérotation, citer le chemin et le préciser.

## Contrôles croisés
- Le guide ne décrit que des fonctionnalités repérées.
- Les rôles du guide correspondent aux règles d'accès.
- Les tables du document correspondent aux modèles/migrations identifiés.
- Les relations de l'ERD correspondent aux FK ou annotations ORM.
- Les flux correspondent à des appels repérés.
- Les versions et technologies ont une preuve.
- Les inconnues sont visibles et non masquées.
- Aucun secret ni donnée personnelle n'est reproduit.

## Contrôle final
Produire une liste :
1. éléments confirmés ;
2. éléments déduits ;
3. questions ouvertes ;
4. éléments non analysés ;
5. tests réellement exécutés (ou « aucun ») ;
6. diagrammes rendus ou seulement fournis en source ;
7. vérifications humaines nécessaires.

Ne pas prétendre qu'un audit est exhaustif.
