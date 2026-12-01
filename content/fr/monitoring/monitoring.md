# ![](../images/menu/menu_monitoring.png ':size=25') Supervision

<!-- tabs:start -->

### **Activité**

Vous trouverez ici un aperçu de toute l’activité sur le réseau. Les options sont `create`, `update` et `delete`.

![recent_activity.png](./screenshots/recent_activity.png ":size=700")

##### Détails d’une activité

En cliquant sur la ligne correspondante d’une activité, une fenêtre contenant les informations sur l’activité s’ouvre.

![activity_details.png](./screenshots/activity_details.png ":size=400")

##### Trier la liste des activités

Vous pouvez trier la liste par ordre alphabétique selon n’importe quel champ affiché : type, date de création, acteur.

##### Filtrer la liste des activités

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des activités.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent. Elles vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : menu déroulant permettant de choisir le champ à filtrer.
- **Type de correspondance** : menu déroulant permettant de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![act_monitoring_filter.png](./screenshots/act_monitoring_filter.png ':size=500')

Pour ajouter plusieurs filtres, vous pouvez cliquer de nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs s’affichent en haut de la page :

![active_filters.png](./screenshots/active_filters_act.png ':size=700')

> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


### **Inspection des paquets**

L’inspection des paquets consiste à examiner les paquets de données lorsqu’ils circulent sur un réseau afin d’en déterminer le contenu. Cela permet aux appareils tels que les pare-feu de détecter et de bloquer les menaces comme les logiciels malveillants, d’identifier des applications spécifiques ou de gérer plus efficacement le flux du trafic.

![packet_inspection.png](./screenshots/packet_inspection.png ":size=700")

>[!ATTENTION]
>Pour le moment, vous pouvez uniquement superviser les paquets *_dropped_*.


##### Trier la liste d’inspection des paquets

Vous pouvez trier la liste par ordre alphabétique selon n’importe quel champ affiché : horodatage, action, source, type de source, destination, type de destination, protocole.

##### Filtrer la liste d’inspection des paquets

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste d’inspection des paquets.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent. Elles vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : menu déroulant permettant de choisir le champ à filtrer.
- **Type de correspondance** : menu déroulant permettant de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![pi_monitoring_filter.png](./screenshots/pi_monitoring_filter.png ':size=500')

Pour ajouter plusieurs filtres, vous pouvez cliquer de nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs s’affichent en haut de la page :

![active_filters.png](./screenshots/active_filters_pi.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.



### **Supervision du filtrage web**

La supervision du filtrage web consiste à observer et à analyser en continu un système de noms de domaine afin de garantir que la résolution des noms de domaine est fiable, rapide et sécurisée. Ce processus vérifie que le DNS traduit systématiquement les noms de domaine en adresses IP sans retard, erreur ni modification malveillante, ce qui est essentiel pour préserver la disponibilité et la sécurité des sites web.

![dns_monitoring.png](./screenshots/dns_monitoring.png ":size=700")

##### Trier la liste de supervision du filtrage web

Vous pouvez trier la liste par ordre alphabétique selon n’importe quel champ affiché : nom d’hôte, type d’appareil, type, action, catégorie de contenu, adresse, horodatage.

##### Filtrer la liste de supervision du filtrage web

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste de supervision du filtrage web.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent. Elles vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : menu déroulant permettant de choisir le champ à filtrer.
- **Type de correspondance** : menu déroulant permettant de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![dns_monitoring_filter.png](./screenshots/dns_monitoring_filter.png ':size=500')

Pour ajouter plusieurs filtres, vous pouvez cliquer de nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs s’affichent en haut de la page :

![active_filters.png](./screenshots/active_filters_DNS.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


### **Authentification des applications**

La vue Authentification des applications vous permet de savoir en temps réel qui accède à vos applications connectées, quels protocoles d’authentification sont utilisés et si les tentatives de connexion ont abouti ou ont été bloquées.


#### Activité de connexion

Dans l’onglet Activité de connexion, chaque ligne représente une tentative d’authentification auprès d’une application intégrée à l’authentification unique (SSO).

![sign_in_activity.png](./screenshots/sign_in_activity.png ":size=700")


##### Comprendre les colonnes


| Colonne | Description | Exemple du tableau |
| :--- | :--- | :--- |
| **Heure** | La date et l’heure exactes auxquelles la tentative d’authentification a eu lieu. | `Oct 19, 2026 5:52:34 PM` |
| **Application** | Le nom de l’application intégrée à laquelle l’utilisateur a tenté d’accéder. | `StageBench BookStack OIDC` |
| **Protocole** | La norme d’authentification utilisée pour vérifier la demande de connexion (par ex. `OIDC` ou `SAML`). | `OIDC` |
| **Utilisateur** | L’adresse e-mail ou l’identifiant de l’utilisateur qui tente de se connecter. La valeur `Not identified` s’affiche si l’authentification échoue avant que l’utilisateur puisse être vérifié. | `qa-client@stagebench.test` |
| **Événement** | Une description précise de ce qui s’est passé pendant le processus d’authentification. | `OIDC authorization completed` |
| **Résultat** | Le résultat final de la tentative de connexion :<br>• **Succès :** l’authentification a réussi et l’accès a été accordé.<br>• **Refus :** l’accès a été bloqué en raison des règles de stratégie, d’autorisations manquantes ou d’informations d’identification non valides.<br>• **Échec :** le processus d’authentification a échoué en raison d’une erreur technique, d’une mauvaise configuration ou d’une connexion incomplète. | `Success` |



##### Interpréter les exemples de données

En examinant les entrées du journal dans le tableau, vous pouvez distinguer les connexions normales des utilisateurs, les blocages dus aux stratégies et les erreurs de configuration ou d’utilisateur :

- Connexion réussie (Success) :
  
  À 5:52:34 PM, qa-client@stagebench.test s’est connecté avec succès à StageBench BookStack OIDC (OIDC authorization completed).

- Accès bloqué (Denied) :
  
  À 5:39:55 PM et à 5:41:31 PM, mathias.deweerdt@jimber.io a tenté de se connecter via SAML. Ces tentatives ont donné lieu à l’événement SAML sign-in failed et au résultat Denied. Cela signifie généralement que l’utilisateur n’est pas attribué à l’application ou qu’il ne respecte pas une stratégie d’accès obligatoire.

- Processus incomplet ou échoué (Failure) :
  
  À 5:48:57 PM, une connexion OIDC a échoué (OIDC authorization failed) et l’utilisateur est indiqué comme Not identified. Cela se produit généralement lorsqu’un utilisateur abandonne l’écran de connexion, saisit des informations non valides avant que son identité ne soit établie ou rencontre une incompatibilité dans la configuration SSO.

##### Filtrer la liste d’activité de connexion

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste d’activité de connexion.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent. Elles vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : menu déroulant permettant de choisir le champ à filtrer.
- **Type de correspondance** : menu déroulant permettant de choisir comment faire correspondre la valeur (`equals` ou `NOT`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![sign_in_activity_filter.png](./screenshots/sign_in_activity_filter.png ':size=500')

Pour ajouter plusieurs filtres, vous pouvez cliquer de nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs s’affichent en haut de la page :

![active_filters_sign_in.png](./screenshots/active_filters_sign_in.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


#### Événements d’authentification

Alors que l’activité de connexion récapitule les résultats finaux des connexions, l’onglet Événements d’authentification fournit une piste d’audit détaillée, étape par étape, de l’ensemble du cycle de vie de l’authentification.

![authentication_events.png](./screenshots/authentication_events.png ":size=700")


Chaque ligne consigne une étape individuelle du protocole, par exemple la réception d’une demande d’authentification initiale, l’émission d’une assertion SAML ou la finalisation d’une autorisation OIDC, ce qui vous permet de retracer précisément le déroulement du processus de connexion.

##### Comprendre les colonnes


| Colonne | Description | Exemple du tableau |
| :--- | :--- | :--- |
| **Heure** | La date et l’heure exactes auxquelles l’étape d’authentification a eu lieu. | `Oct 19, 2026 5:41:56 PM` |
| **Application** | L’application intégrée concernée par le processus d’authentification. | `StageBench BookStack SAML` |
| **Protocole** | Le protocole d’authentification utilisé pour l’étape (`OIDC` ou `SAML`). | `SAML` |
| **Utilisateur** | L’adresse e-mail de l’utilisateur authentifié. La valeur `Not identified` s’affiche lors des premières étapes du protocole, avant que l’identité de l’utilisateur ait été vérifiée. | `qa-client@stagebench.test` |
| **Événement** | L’action précise du protocole consignée pendant le processus (par ex. `SAML request accepted`, `SAML assertion issued`, `OIDC authorization completed`). | `SAML assertion issued` |
| **Résultat** | Le résultat de cette étape individuelle :<br>• **Succès :** l’étape du protocole s’est terminée sans erreur.<br>• **Échec :** l’étape a rencontré une erreur technique, une mauvaise configuration ou une interruption du processus. | `Success` |



##### Interpréter les exemples de données

Comme les événements d’authentification décomposent une connexion en étapes individuelles, une seule connexion d’utilisateur génère souvent plusieurs lignes :
1. Demande initiale (5:41:45 PM) :

  Une application lance une connexion, et l’événement SAML request accepted est consigné avec le résultat `Success`. Comme l’utilisateur ne s’est pas encore connecté à cette étape, la colonne Utilisateur affiche `Not identified`.

2. Vérification de l’identité et émission de l’assertion (5:41:56 PM) :

  Une fois l’utilisateur authentifié avec succès, le système consigne l’événement SAML assertion issued et renseigne la colonne Utilisateur (qa-client@stagebench.test).

3. Processus interrompus ou échoués (5:48:57 PM) :

  Si un processus échoue avant que l’identité de l’utilisateur soit confirmée (par exemple avec l’événement OIDC authorization failed), le résultat est indiqué comme `Failure` et la colonne Utilisateur conserve la valeur `Not identified`.


##### Filtrer la liste des événements d’authentification

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des événements d’authentification.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent. Elles vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : menu déroulant permettant de choisir le champ à filtrer.
- **Type de correspondance** : menu déroulant permettant de choisir comment faire correspondre la valeur (`equals` ou `NOT`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![sign_in_activity_filter.png](./screenshots/sign_in_activity_filter.png ':size=500')

Pour ajouter plusieurs filtres, vous pouvez cliquer de nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs s’affichent en haut de la page :

![authentication_events_filter.png](./screenshots/authentication_events_filter.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


  <!-- tabs:end -->
