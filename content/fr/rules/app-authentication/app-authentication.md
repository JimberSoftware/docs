# Authentification des applications (SAML et OIDC)

L’authentification des applications permet à la **_<span style="color: darkblue;">Plateforme Jimber SASE</span>_** d’agir comme fournisseur d’identité pour les applications internes et tierces. Les utilisateurs se connectent avec leur identité Jimber, tandis que les responsables des applications continuent d’utiliser l’intégration standard SAML 2.0 ou OpenID Connect (OIDC) proposée par leur application.

## Pourquoi utiliser l’authentification des applications ?

- **Une identité pour davantage d’applications :** les utilisateurs n’ont pas besoin d’un autre mot de passe propre à chaque application.
- **Contrôle d’accès centralisé :** accordez l’accès à des utilisateurs ou à des groupes et révoquez-le au même endroit lorsque les responsabilités changent.
- **Protection tenant compte des appareils :** exigez éventuellement qu’un appareil approuvé exécutant l’agent Jimber soit utilisé avant d’autoriser l’authentification.
- **Intégration basée sur des normes :** connectez des fournisseurs de services SAML et des parties de confiance OIDC sans protocole d’authentification propriétaire.
- **Exposition réduite des données :** ne transmettez que les attributs, les portées et les revendications dont l’application a besoin.
- **Accès vérifiable :** consultez les connexions des utilisateurs et les événements de protocole depuis l’interface de supervision SASE.

> [!NOTE]
> L’authentification des applications contrôle les personnes autorisées à s’authentifier auprès d’une application. Si l’application est hébergée sur un réseau privé, configurez séparément le service requis et la politique de pare-feu.

## Avant de commencer

Rassemblez les valeurs d’intégration fournies par l’application :

- Pour SAML : l’ID d’entité du fournisseur de services, l’URL du service consommateur d’assertion (ACS), l’URL facultative de déconnexion unique, le format NameID attendu et tous les attributs requis.
- Pour OIDC : l’URI de redirection, le type d’application, la méthode d’authentification prise en charge pour le point de terminaison de jetons, les portées demandées et l’URI facultative de redirection après déconnexion.

Assurez-vous que les utilisateurs qui se connecteront disposent des données de profil requises, telles qu’une adresse e-mail, un prénom, un nom et un nom d’affichage.

Dans la plateforme SASE, accédez à **Sécurité > Authentification des applications**. Sélectionnez **Afficher les détails de l’IdP** pour obtenir les métadonnées SAML et l’URL de découverte OIDC. Privilégiez les métadonnées ou la découverte plutôt que la copie des points de terminaison individuellement, afin que les applications puissent détecter les points de terminaison et les clés de signature appropriés.

## Créer une application

![create_authentication](./screenshots/create_authentication.png ":size=600")

1. Accédez à **Sécurité > Authentification des applications**.
2. Sélectionnez **Créer**.

    ![create_authentication](./screenshots/create_authentication2.png ":size=600")

3. Choisissez **SAML 2.0** ou **OpenID Connect (OIDC)**. Le protocole ne peut pas être modifié après la création de l’application.
4. Saisissez un nom de service reconnaissable (obligatoire), une courte description et l’URL de l’application.
5. Configurez les paramètres propres au protocole, comme décrit ci-dessous.
6. Ajoutez au moins une attribution.
7. Sélectionnez **Enregistrer les modifications**.

>[!ATTENTION]
>L’URL de l’application est la destination ouverte depuis le panneau de sécurité. Elle n’est pas utilisée comme URL ACS SAML ou URI de redirection OIDC, sauf si l’application indique explicitement que la même URL doit servir à ces deux fins.

## Configurer une application SAML

#### Paramètres de base

Saisissez les valeurs fournies par le fournisseur de services :

- **ID d’entité du SP :** l’identifiant unique du fournisseur de services (obligatoire).
- **URL ACS principale :** le point de terminaison exact qui reçoit la réponse SAML (obligatoire).
- **URL de déconnexion unique du SP :** point de terminaison facultatif pour les réponses de déconnexion initiées par le SP.
- **Format NameID** définit la manière dont le fournisseur de services interprète l’identifiant.
- **Source NameID** détermine la valeur envoyée par Jimber. L’identifiant généré par défaut est unique à chaque utilisateur et application. Pour la fédération Microsoft 365, sélectionnez **Persistent** comme format et **Entra immutable ID** comme source. La synchronisation Entra lit la valeur `onPremisesImmutableId` existante de l’utilisateur. La connexion avec ce mappage nécessite cette valeur.

#### Accès à l’application

Vous pouvez ici choisir d’afficher une vignette de lancement dans votre panneau de sécurité et de refuser toute connexion sans appareil inscrit et approuvé.

#### Sécurité SAML

Les assertions SAML sont signées avec RSA-SHA256. Laissez **Signer l’assertion** activé, sauf si le fournisseur de services exige explicitement que seule la réponse complète soit signée. Activez la signature des requêtes d’authentification ou le chiffrement des assertions uniquement si le fournisseur de services les prend en charge, et fournissez le certificat correspondant du fournisseur de services.

#### Points de terminaison ACS supplémentaires

Utilisez **Points de terminaison ACS supplémentaires** uniquement pour les points de terminaison de basculement, régionaux ou de connectivité privée documentés. SASE n’accepte que les points de terminaison enregistrés.

#### Attributs

Dans l’onglet **Attributs**, mappez chaque attribut requis par le fournisseur de services au champ utilisateur Jimber approprié. Évitez d’envoyer des attributs dont l’application n’a pas besoin.

 ![attributes](./screenshots/attributes.png ":size=600")

> [!TIP]
> Si possible, importez les métadonnées SAML SASE dans le fournisseur de services. Elles contiennent l’ID d’entité, le point de terminaison de connexion, le point de terminaison de déconnexion et le certificat de signature.

## Configurer une application OIDC

#### Options

Choisissez les paramètres client correspondant à l’application :

- **Client public :** navigateur, application mobile ou de bureau, ou autre logiciel incapable de conserver un secret en toute sécurité. L’authentification du point de terminaison de jetons est limitée à **None-PKCE**.
- **Client confidentiel :** logiciel côté serveur capable de protéger un secret client. Sélectionnez la méthode d’authentification du point de terminaison de jetons indiquée par la documentation de l’application.
- **Type d’application :** sélectionnez web ou native selon l’environnement d’exécution du client.
- **Identifiant du sujet :** utilisez le sujet pairwise recommandé, sauf si l’application a un besoin documenté d’un autre identifiant.
- **URI de redirection :** enregistrez chaque rappel exactement. Les caractères génériques ne sont pas acceptés.
- **URI de redirection après déconnexion :** destinations exactes facultatives pouvant être utilisées après la déconnexion.
- **Durée de vie des jetons et jetons d’actualisation :** choisissez une durée de vie courte pour les jetons d’accès et activez les jetons d’actualisation uniquement si l’application a besoin d’un accès de longue durée.

![OIDC application settings in Jimber SASE](./screenshots/oidc-settings.png ':size=800')

Après l’enregistrement, copiez l’ID client généré dans l’application. Un secret client confidentiel n’est affiché que lors de sa création ou de sa régénération. **Copiez-le immédiatement** et stockez-le dans le coffre de secrets de l’application.

> [!IMPORTANT]
> Les clients publics doivent utiliser le flux Authorization Code avec PKCE. Utilisez la méthode de challenge de code `S256` et ne placez jamais de secret client dans le code d’une application de navigateur ou installée.

#### Sélectionner les portées et les revendications

La portée _**openid**_ est toujours activée. N’activez que les données supplémentaires dont l’application a besoin :

- _**profile**_ fournit _*name*_, _*given_name*_, _*family_name*_ et _*preferred_username*_.
- _**email**_ fournit _email_ et *email_verified*.
- _**groups**_ fournit les *appartenances aux groupes de l’annuaire*.
- <b>offline_access</b> est activé lorsque les jetons d’actualisation sont autorisés.

Vérifiez la source de chaque revendication. L’ID utilisateur immuable est toujours utilisé pour `sub`. Les autres revendications peuvent être mappées aux valeurs de profil utilisateur correspondantes.

![OIDC scopes and claim mappings in Jimber SASE](./screenshots/scopes-and-claims.png ':size=800')

## Attribuer l’accès et appliquer la protection des appareils

Ouvrez **Attributions**, sélectionnez **Ajouter des attributions**, puis choisissez les utilisateurs ou les groupes autorisés à se connecter. Un utilisateur doit être couvert par une attribution pour que SASE autorise l’accès à l’application.

![An assigned user in Jimber SASE](./screenshots/assignments.png ':size=800')

Les options de l’application proposent également deux contrôles d’accès :

- **Afficher dans le panneau de sécurité :** affiche une vignette de lancement aux utilisateurs auxquels l’application est attribuée.
- **Exiger l’agent Jimber :** refuse la connexion si l’utilisateur n’utilise pas un appareil inscrit et approuvé. Utilisez cette option lorsque l’accès à l’application doit être lié à la confiance accordée à l’appareil.

## Tester la connexion

Après avoir enregistré l’application, sélectionnez **Lancer un test de connexion**. Terminez le flux d’authentification de l’application et vérifiez les éléments suivants :

- Les réponses SAML arrivent au point de terminaison ACS enregistré, ou l’autorisation OIDC renvoie vers l’URI de redirection exacte.
- L’application reconnaît l’identifiant utilisateur attendu.
- Les attributs ou revendications requis contiennent les valeurs de profil attendues.
- Les clients OIDC publics échangent le code d’autorisation avec le vérificateur PKCE d’origine et sans secret client.

>[!NOTE]
>Le test confirme que l’échange d’identité fonctionne. L’application reste responsable de la création de sa session locale et de l’application de ses propres règles d’autorisation.

## Superviser les connexions

Sélectionnez **Afficher l’activité de connexion** depuis une application, ou accédez à **Supervision > Authentification des applications**.

- **Activité de connexion** affiche les tentatives de connexion des utilisateurs par heure, application, protocole et utilisateur.

![OIDC sign-in activity in Jimber SASE](./screenshots/sign-in-activity.png ':size=800')


- **Événements d’authentification** affiche les événements de protocole SAML ou OIDC individuels et les échecs qui permettent de résoudre les problèmes rencontrés lors d’une tentative.

![OIDC Authentication Events in Jimber SASE](./screenshots/authentication.png ':size=800')

- **Détails**

Cliquez sur la bande correspondante d’une ligne pour ouvrir une vue détaillée contenant des informations supplémentaires :


![details.png](./screenshots/details.png ':size=600')


## Résolution des problèmes

| Symptôme                                           | Vérifications à effectuer                                                                                                   |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| L’utilisateur n’a aucune attribution              | Attribuez l’application directement à l’utilisateur ou par l’intermédiaire d’un groupe dans le même contexte d’entreprise. |
| L’application signale une incompatibilité de redirection ou d’ACS | Copiez l’URL enregistrée exacte, y compris le schéma, l’hôte, le chemin, le port et la barre oblique finale. |
| Un rappel OIDC ne contient aucun code d’autorisation | Examinez l’échec d’autorisation dans **Événements d’authentification**, l’attribution du client, l’URI de redirection et les paramètres PKCE. |
| Un client OIDC public demande un secret client      | Configurez-le comme client public et utilisez Authorization Code avec PKCE au lieu d’un secret.                              |
| Une revendication ou un attribut SAML est vide      | Activez le mappage de portée ou d’attribut requis et vérifiez que la source sélectionnée existe dans le profil de l’utilisateur. |
| La connexion est refusée parce qu’un agent est requis | Utilisez un appareil inscrit et approuvé exécutant l’agent Jimber, ou désactivez cette exigence si la confiance de l’appareil n’est pas nécessaire. |

## Recommandations de sécurité

- Utilisez des URL HTTPS pour les rappels, les ACS, les déconnexions et les applications en production.
- Privilégiez les métadonnées SAML et la découverte OIDC afin de maintenir à jour les points de terminaison et les clés de signature.
- Utilisez des sujets OIDC pairwise et des identifiants SAML persistants lorsque cela est pris en charge.
- Utilisez PKCE avec `S256`, en particulier pour les clients publics.
- Conservez les secrets des clients confidentiels dans un coffre de secrets côté serveur et faites-les tourner s’ils sont exposés.
- Accordez l’accès à l’aide de l’attribution d’utilisateur ou de groupe la plus limitée qui convienne.
- Ne transmettez que les attributs, les portées et les revendications nécessaires à l’application.
- Consultez **Événements d’authentification** après les changements de configuration et lorsque vous examinez des échecs de connexion.
