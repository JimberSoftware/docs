# ![](../../images/menu/menu_integrations.png ':size=25') Intégrations

<!-- ## Identifiants : clé API

Les clés API permettent de s’authentifier et d’accéder aux différentes ressources d’une application ou d’une plateforme via son API. Elles sont généralement utilisées pour faciliter l’interaction entre des logiciels tiers et votre application, permettant ainsi l’automatisation, l’intégration et d’autres fonctionnalités avancées.

![api_key.png](api_key.png) -->

## DNS

Un redirecteur DNS redirige les requêtes DNS d’un serveur vers un autre. Il est utile pour gérer et accélérer les requêtes DNS en redirigeant les demandes vers un serveur DNS plus rapide ou plus à jour que celui configuré par défaut.
Pour cela, saisissez l’adresse IP du serveur DNS et cliquez sur le bouton Appliquer.

![dns_forwarder.png](./screenshots/dns_forwarder.png ':size=500')

## Microsoft Entra ID

Synchronisez facilement vos données utilisateur depuis Microsoft Entra ID vers la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_**. Ainsi, les informations utilisateur restent cohérentes sur les deux plateformes, ce qui facilite la gestion des utilisateurs.

> [!INFO]
> Consultez le [guide d’inscription d’application Entra](/advanced/entraid/entraid.md) et les [instructions de configuration et de vérification de la connexion automatique à Windows](/advanced/entraid/windows-autologin.md).

![micro_entra_id.png](./screenshots/micro_entra_id.png ':size=500')

<!-- >[!IMPORTANT]
>Pour activer **Activer la synchronisation** dans Microsoft Entra ID, vous devez désactiver la synchronisation Active Directory comme indiqué. -->

> [!CAUTION]
> Assurez-vous de disposer des autorisations appropriées dans Microsoft Entra ID pour activer la synchronisation et sauvegardez toujours les données utilisateur dans la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_** avant de commencer.

#### Se connecter avec l’application Jimber

Sélectionnez **Se connecter avec Jimber (recommandé)** pour synchroniser votre annuaire sans créer de secret client. Vous pouvez vous connecter avant de configurer un groupe.

1. Désactivez toute autre synchronisation d’annuaire et cliquez sur **Appliquer**.
2. Cliquez sur **Se connecter à Microsoft Entra ID**. Dans le même onglet, connectez-vous en tant qu’administrateur général ou administrateur de rôle privilégié de votre locataire. Approuvez l’accès en lecture aux utilisateurs et aux appartenances aux groupes dans l’ensemble du locataire.
3. Vérifiez l’ID du locataire connecté. Dans **Groupe SASE**, saisissez le nom unique du groupe de sécurité parent. Ajoutez les groupes à importer en tant que membres de ce groupe parent. Ajoutez les utilisateurs aux groupes membres.
4. Cliquez sur **Tester la synchronisation** pour vérifier les nombres. Le test n’importe aucun utilisateur ni groupe.
5. Activez **Activer la synchronisation** et cliquez sur **Appliquer** pour démarrer l’importation.

Cliquez sur **Déconnecter** pour désactiver la synchronisation et dissocier le locataire. Pour révoquer l’accès dans Microsoft, supprimez l’autorisation sous **Applications d’entreprise** dans votre locataire.

#### Se connecter avec votre propre application

Si **Méthode de configuration** s’affiche, sélectionnez **Saisir manuellement les détails de l’application**. Saisissez les informations suivantes :

1. **Groupe SASE** : nom d’un groupe dans Microsoft Entra ID auquel appartiennent tous les groupes à synchroniser. Tous les groupes membres de ce groupe (et leurs utilisateurs) seront synchronisés avec la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_**.

2. **ID du locataire** : identifiant unique représentant votre organisation Microsoft Entra ID.

3. **ID client** : représente l’inscription de l’application dans Microsoft Entra ID.

4. **Secret client** : mot de passe créé pour l’inscription de l’application dans Microsoft Entra ID. Il sert à authentifier l’application pendant le processus de synchronisation.

> [!TIP]
> Le bouton _Tester la synchronisation_ vous permet de vérifier si l’authentification avec Microsoft Entra ID a réussi.

<!--

> [!INFO]
> Des instructions détaillées sont disponibles dans la section Avancé [ici](/./advanced/ad_integration/ad_integration.md).

![integration_ad.png](./screenshots/integration_ad.png ":size=800")

> [!IMPORTANT]
>Pour activer **Activer la synchronisation** dans Active Directory, vous devez désactiver la synchronisation Microsoft Entra ID comme indiqué.
 -->
