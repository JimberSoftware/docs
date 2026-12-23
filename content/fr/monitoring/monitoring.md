# ![](../images/menu/menu_monitoring.png ':size=25') Supervision

Surveillez l’activité réseau, inspectez les paquets, consultez les événements de filtrage web et suivez l’authentification des applications pour mieux comprendre la sécurité réseau et l’activité des utilisateurs.

<!-- tabs:start -->

### **Activité**

Vous trouverez ici un aperçu de toutes les activités sur le réseau. Les options sont `create`, `update` et `delete`.

![recent_activity.png](./screenshots/recent_activity.png ":size=700")

##### Détails d’une activité

Cliquer sur la bande correspondant à une activité ouvre une fenêtre contenant les informations sur cette activité.

![activity_details.png](./screenshots/activity_details.png ":size=400")

##### Trier la liste des activités

Vous pouvez trier la liste par ordre alphabétique selon l’un des champs affichés : type, date de création, acteur. 

##### Filtrer la liste des activités

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page. 

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des activités.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent et vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : un menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : un menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![act_monitoring_filter.png](./screenshots/act_monitoring_filter.png ':size=500')

Pour ajouter plusieurs filtres, cliquez à nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs apparaissent en haut de la page :

![active_filters.png](./screenshots/active_filters_act.png ':size=700')

> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


### **Inspection des paquets**

L’inspection des paquets consiste à examiner les paquets de données lorsqu’ils traversent un réseau afin d’en déterminer le contenu. Cela permet aux appareils comme les pare-feu de détecter et de bloquer des menaces telles que les logiciels malveillants, d’identifier des applications spécifiques ou de gérer plus efficacement le flux du trafic. 

![packet_inspection.png](./screenshots/packet_inspection.png ":size=700")

>[!ATTENTION]
>Pour le moment, vous pouvez uniquement surveiller les paquets *_dropped_*. 


##### Trier la liste d’inspection des paquets

Vous pouvez trier la liste par ordre alphabétique selon l’un des champs affichés : horodatage, action, source, type de source, destination, type de destination, protocole. 

##### Filtrer la liste d’inspection des paquets

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page. 

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste d’inspection des paquets.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent et vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : un menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : un menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![pi_monitoring_filter.png](./screenshots/pi_monitoring_filter.png ':size=500')

Pour ajouter plusieurs filtres, cliquez à nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs apparaissent en haut de la page :

![active_filters.png](./screenshots/active_filters_pi.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.



### **Supervision du filtrage web**

La supervision du filtrage web consiste à observer et à analyser en continu un système de noms de domaine afin de garantir une résolution des noms de domaine fiable, rapide et sécurisée. Ce processus vérifie que DNS convertit systématiquement les noms de domaine en adresses IP sans retard, erreur ni modification malveillante, ce qui est essentiel pour maintenir la disponibilité et la sécurité des sites web. 

![dns_monitoring.png](./screenshots/dns_monitoring.png ":size=700")

##### Trier la liste de supervision du filtrage web

Vous pouvez trier la liste par ordre alphabétique selon l’un des champs affichés : nom d’hôte, type d’appareil, type, action, catégorie de contenu, adresse, horodatage.

##### Filtrer la liste de supervision du filtrage web

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page. 

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste de supervision du filtrage web.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent et vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : un menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : un menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![dns_monitoring_filter.png](./screenshots/dns_monitoring_filter.png ':size=500')

Pour ajouter plusieurs filtres, cliquez à nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs apparaissent en haut de la page :

![active_filters.png](./screenshots/active_filters_DNS.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


### **Authentification des applications**

La vue Authentification des applications vous permet de voir en temps réel qui accède à vos applications connectées, quels protocoles d’authentification sont utilisés et si les tentatives de connexion ont réussi ou ont été bloquées.


#### Activité de connexion

Dans l’onglet Activité de connexion, chaque ligne représente une tentative d’authentification auprès d’une application intégrée à l’authentification unique (SSO).

![sign_in_activity.png](./screenshots/sign_in_activity.png ":size=700")


##### Comprendre les colonnes


| Colonne | Description | Exemple du tableau |
| :--- | :--- | :--- |
| **Heure** | La date et l’heure exactes auxquelles la tentative d’authentification a eu lieu. | `Oct 19, 2026 5:52:34 PM` |
| **Application** | Le nom de l’application intégrée à laquelle l’utilisateur a tenté d’accéder. | `StageBench BookStack OIDC` |
| **Protocole** | La norme d’authentification utilisée pour vérifier la demande de connexion (par exemple, `OIDC` ou `SAML`). | `OIDC` |
| **Utilisateur** | L’adresse e-mail ou l’identifiant de l’utilisateur qui tente de se connecter. La valeur `Not identified` s’affiche si l’authentification a échoué avant que l’utilisateur ait pu être vérifié. | `qa-client@stagebench.test` |
| **Événement** | Une description précise de ce qui s’est produit pendant le processus d’authentification. | `OIDC authorization completed` |
| **Résultat** | Le résultat final de la tentative de connexion :<br>• **Réussite :** l’authentification a réussi et l’accès a été accordé.<br>• **Refus :** l’accès a été bloqué en raison des règles de la politique, de permissions manquantes ou d’identifiants non valides.<br>• **Échec :** le processus d’authentification a échoué en raison d’une erreur technique, d’une mauvaise configuration ou d’une connexion incomplète. | `Success` |



##### Interpréter les exemples de données

En examinant les entrées du journal dans le tableau, vous pouvez distinguer les connexions normales des utilisateurs, les blocages liés aux politiques et les erreurs de configuration ou des utilisateurs :

- Connexion réussie (Success) :
  
  À 5:52:34 PM, qa-client@stagebench.test s’est connecté avec succès à StageBench BookStack OIDC (OIDC authorization completed).

- Accès bloqué (Denied) :
  
  À 5:39:55 PM et à 5:41:31 PM, mathias.deweerdt@jimber.io a tenté de se connecter via SAML, mais la tentative a échoué avec le résultat Denied. Cela signifie généralement que l’utilisateur n’est pas affecté à l’application ou ne satisfait pas à une politique d’accès obligatoire.

- Processus incomplet ou échoué (Failure) :
  
  À 5:48:57 PM, une connexion OIDC a échoué (OIDC authorization failed) et l’utilisateur est indiqué comme Not identified. Cela se produit généralement lorsqu’un utilisateur quitte l’écran de connexion, saisit des informations non valides avant la résolution de son identité ou rencontre une incohérence dans la configuration SSO.

##### Filtrer la liste Activité de connexion

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page. 

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste Activité de connexion.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent et vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : un menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : un menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`equals` ou `NOT`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![sign_in_activity_filter.png](./screenshots/sign_in_activity_filter.png ':size=500')

Pour ajouter plusieurs filtres, cliquez à nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs apparaissent en haut de la page :

![active_filters_sign_in.png](./screenshots/active_filters_sign_in.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


#### Événements d’authentification

Alors que l’activité de connexion résume les résultats finaux des connexions, l’onglet Événements d’authentification fournit une piste d’audit détaillée, étape par étape, de l’ensemble du cycle de vie de l’authentification.

![authentication_events.png](./screenshots/authentication_events.png ":size=700")


Chaque ligne consigne une étape individuelle du protocole — comme la réception d’une demande d’authentification initiale, l’émission d’une assertion SAML ou la fin d’une autorisation OIDC — ce qui vous permet de suivre précisément le déroulement d’un processus de connexion.

##### Comprendre les colonnes


| Colonne | Description | Exemple du tableau |
| :--- | :--- | :--- |
| **Heure** | La date et l’heure exactes auxquelles l’étape d’authentification a eu lieu. | `Oct 19, 2026 5:41:56 PM` |
| **Application** | L’application intégrée concernée par le processus d’authentification. | `StageBench BookStack SAML` |
| **Protocole** | Le protocole d’authentification utilisé pour cette étape (`OIDC` ou `SAML`). | `SAML` |
| **Utilisateur** | L’adresse e-mail de l’utilisateur authentifié. La valeur `Not identified` s’affiche lors des premières étapes du protocole, avant la vérification de l’identité de l’utilisateur. | `qa-client@stagebench.test` |
| **Événement** | L’action précise du protocole consignée pendant le processus (par exemple, `SAML request accepted`, `SAML assertion issued`, `OIDC authorization completed`). | `SAML assertion issued` |
| **Résultat** | Le résultat de cette étape individuelle :<br>• **Réussite :** l’étape du protocole s’est terminée sans erreur.<br>• **Échec :** l’étape a rencontré une erreur technique, une mauvaise configuration ou un processus interrompu. | `Success` |



##### Interpréter les exemples de données

Comme les événements d’authentification décomposent une connexion en étapes individuelles, une seule connexion d’un utilisateur génère souvent plusieurs lignes :
1. Demande initiale (5:41:45 PM) :

  Une application lance une connexion et consigne SAML request accepted avec le résultat `Success`. Comme l’utilisateur ne s’est pas encore connecté à ce stade, la colonne Utilisateur indique `Not identified`.

2. Vérification de l’identité et émission de l’assertion (5:41:56 PM) :

  Une fois l’utilisateur authentifié avec succès, le système consigne SAML assertion issued et renseigne la colonne Utilisateur (qa-client@stagebench.test).

3. Processus interrompus ou échoués (5:48:57 PM) :

  Si un processus échoue avant que l’identité de l’utilisateur soit confirmée (par exemple, OIDC authorization failed), le résultat est indiqué comme `Failure` et la colonne Utilisateur reste à `Not identified`.


##### Filtrer la liste des événements d’authentification

Vous pouvez rechercher dans la liste à l’aide du champ de recherche situé en haut de la page. 

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des événements d’authentification.

À côté du champ de recherche se trouve une icône de filtre ![](../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent et vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : un menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : un menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`equals` ou `NOT`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![sign_in_activity_filter.png](./screenshots/sign_in_activity_filter.png ':size=500')

Pour ajouter plusieurs filtres, cliquez à nouveau sur l’icône de filtre ![](../images/icons/icon_filter.png ':size=20'), puis sur le bouton `+`.

Les filtres actifs apparaissent en haut de la page :

![authentication_events_filter.png](./screenshots/authentication_events_filter.png ':size=700')


> [!TIP]
> Vous pouvez actualiser la liste en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page.


  <!-- tabs:end -->
