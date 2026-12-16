# Connexion automatique à Windows avec Microsoft Entra ID

Jimber SASE vérifie séparément le compte Windows connecté et l’appareil. Sur un ordinateur partagé, un utilisateur peut se connecter même si une autre personne a joint l’appareil à Microsoft Entra ID. Chaque utilisateur doit **ouvrir Jimber SASE manuellement une fois après l’installation**.

## Configurer l’entreprise

1. Dans **Entreprise > Domaines**, enregistrez la partie de chaque nom principal d’utilisateur (UPN) qui suit le `@`. Par exemple, enregistrez `example.com` pour `alex@example.com`. Jimber utilise le nom de connexion Windows, qui peut différer de l’alias de messagerie de l’utilisateur. [Domaines de l’entreprise](/company/domains/domains.md)
2. Dans le locataire Microsoft Entra de l’entreprise, créez une inscription d’application pour l’intégration. Accordez-lui les autorisations **Application** Microsoft Graph `Group.Read.All` et `User.Read.All` pour la synchronisation, ainsi que `Device.Read.All` pour la connexion automatique. Accordez le consentement administrateur à l’échelle du locataire. Notez l’ID de répertoire (locataire), l’ID d’application (client), la **valeur** du secret client et sa date d’expiration. [Guide d’inscription d’application Entra](/advanced/entraid/entraid.md)
3. Dans **Entreprise > Intégrations > Microsoft Entra ID**, saisissez ces trois informations d’identification et le **groupe SASE**. Dans Entra, placez les groupes que vous souhaitez synchroniser dans ce groupe parent et ajoutez les utilisateurs aux groupes membres. Sélectionnez **Tester la synchronisation**, activez **Activer la synchronisation**, puis appliquez les paramètres. Ce test vérifie l’accès au répertoire. La vérification Windows ci-dessous teste l’accès aux appareils pour un utilisateur admissible. Si la synchronisation Active Directory est déjà activée, les commandes Entra sont désactivées. Coordonnez tout changement de source de répertoire avec votre administrateur. [Intégrations de l’entreprise](/company/integrations/integrations.md)
4. Dans **Entreprise > Configuration > Authentification**, activez **Microsoft** et enregistrez. Dans **Entreprise > Utilisateurs** et **Entreprise > Groupes**, vérifiez que l’UPN actuel de l’utilisateur est présent, que le compte est activé et que l’appartenance au groupe attendu a été synchronisée.
5. Dans **Sécurité > Configuration de groupe**, modifiez l’un des groupes de l’utilisateur, activez **Connexion automatique**, puis enregistrez. L’utilisateur doit appartenir à au moins un groupe pour lequel ce paramètre est activé. [Configuration de groupe](/rules/groupconfiguration/groupconfiguration.md)

## Démarrer l’agent Windows avec v2

Démarrez l’agent de notification avec `JimberNetworkIsolation.exe run --device-login-v2`.
Utilisez HTTPS pour la connexion à Signal. Une version de développement locale peut également
utiliser un proxy à l’adresse `127.0.0.1`.
L’agent de notification restaure une session enregistrée ou met à niveau un ancien profil avant de tenter
la connexion automatique. Si vous vous êtes déconnecté, choisissez **Se connecter** dans l’agent de notification.

La connexion automatique nécessite Always On et Endpoint Management dans l’entreprise principale de l’utilisateur.
Seul un groupe de cette entreprise peut l’activer. Signal vérifie
le compte Windows et l’inscription de l’appareil avant que l’agent de notification n’ouvre Edge.
Microsoft peut demander une authentification supplémentaire. Utilisez le même compte que pour Windows. Signal vérifie l’ID du locataire signé, l’ID d’objet de l’utilisateur et une valeur
qui identifie la tentative de connexion. Il sélectionne l’entreprise principale sans afficher de sélecteur
d’entreprise. Les vérifications habituelles de signature de l’appareil, d’approbation et de limite s’appliquent.

Signal utilise Microsoft Graph pour vérifier que l’ID de l’appareil correspond à un appareil activé
joint au locataire Entra de l’entreprise. Cette vérification seule ne prouve pas que l’utilisateur possède l’appareil.
Si la connexion automatique échoue, choisissez **Se connecter** dans l’agent de notification.

## Démarrer l’agent Windows avec v1

1. Connectez-vous à Windows en tant qu’utilisateur de l’entreprise concerné. Dans le locataire Entra de l’entreprise, le type de jonction de l’appareil doit être **Microsoft Entra joint**. Signal vérifie le type d’approbation Graph `AzureAd`. La jonction hybride et l’inscription professionnelle ne satisfont pas à cette vérification.
2. Installez l’agent Windows. Dans le menu **Démarrer** de l’utilisateur connecté, **ouvrez Jimber SASE manuellement une fois**. Cela démarre l’agent de notification dans la session de cet utilisateur et crée sa clé d’appareil Jimber lors du premier lancement.
3. Si la clé d’appareil n’a pas de session existante, l’agent de notification ouvre la page de connexion Microsoft. Suivez les instructions, y compris celles relatives à l’authentification multifacteur, puis vérifiez l’agent de notification Jimber. Si l’approbation de l’appareil est en attente, demandez à l’administrateur Jimber de l’approuver sous **Appareils > Appareils utilisateur**. Si la clé dispose déjà d’une session et que les vérifications réussissent, l’agent de notification ignore la connexion dans le navigateur.

## Vérifier depuis le bureau de l’utilisateur concerné

Ouvrez une fenêtre PowerShell standard dans la même session Windows que l’agent de notification. Exécutez :

```powershell
whoami /upn
dsregcmd /status | Select-String '^\s*(AzureAdJoined|DomainJoined|WorkplaceJoined|DeviceId|TenantId|DeviceAuthStatus|AzureAdPrt)\s*:'
```

Vérifiez l’UPN complet et son suffixe, ainsi que les ID du locataire et de l’appareil, et confirmez que `AzureAdJoined : YES` s’affiche. `DeviceAuthStatus : SUCCESS` signifie qu’Entra reconnaît un appareil activé. `AzureAdPrt : YES` signifie que cette session Windows dispose d’un jeton d’actualisation principal Entra. Si `whoami /upn` échoue, l’agent de notification vérifie également les champs du compte issus de `dsregcmd /status`. Le diagnostic affiche la valeur qu’il sélectionne. [Référence Microsoft de dsregcmd](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd)

Pour vérifier le service Jimber de production et afficher un résumé à transmettre au support, exécutez :

```powershell
& ([scriptblock]::Create((irm https://debug.jimber.io/win-entra)))
```

L’outil de diagnostic envoie `POST https://sase.jimber.io/api/v1/autologin` avec l’UPN Windows (`email`), l’`deviceId` Entra et la `publicKey` Jimber. Une clé vide permet tout de même de vérifier l’admissibilité. Cette vérification ne connecte pas l’utilisateur et n’inscrit pas l’appareil. Copiez la sortie du terminal dans votre demande d’assistance Jimber. Elle comprend les identifiants du compte et de l’appareil, l’heure UTC, la requête réelle ou un aperçu local, ainsi que la réponse du serveur. [Diagnostics Windows](https://debug.jimber.io/windows)

| Résultat                                      | Marche à suivre                                                                                                                                                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Aperçu local uniquement                       | Consultez le résultat local. Exécutez la commande en tant qu’utilisateur Windows concerné et vérifiez la jonction de l’appareil, l’UPN et l’ID de l’appareil.                                                                                     |
| Entreprise manquante ou non configurée        | Comparez le suffixe de l’UPN actuel avec **Entreprise > Domaines** et vérifiez les paramètres d’intégration Entra de l’entreprise.                                                                                                                |
| Aucun groupe activé pour la connexion automatique | Le domaine a été associé, mais Signal n’a pas interrogé Graph. Vérifiez l’UPN synchronisé, l’appartenance au groupe et le paramètre **Connexion automatique**. Un utilisateur non synchronisé produit le même résultat.                         |
| Échec de la requête d’appareil ou privilèges insuffisants | Ouvrez **Supervision > Activité**. Dans **Activité récente**, faites correspondre **Connexion automatique utilisateur** à l’heure du rapport et à l’UPN. Vérifiez le locataire configuré, l’ID de l’application, la valeur et la date d’expiration du secret, ainsi que le consentement administrateur pour les autorisations d’application Graph. |
| Appareil rejeté                                | Recherchez l’ID d’appareil indiqué dans le locataire associé. Vérifiez que le type de jonction est **Microsoft Entra joint**.                                                                                                                     |
| Vérifications Graph réussies                  | Signal a confirmé que l’appareil est joint au locataire. Si l’agent de notification ne parvient toujours pas à se connecter, vérifiez la connexion dans son navigateur, la clé d’appareil de l’utilisateur Windows et l’état d’approbation de l’appareil. |

Après le changement d’un UPN, connectez-vous à Windows en choisissant **Autre utilisateur** et en saisissant le nouvel UPN complet. Comparez **UPN de l’agent de notification** dans la sortie avec l’utilisateur synchronisé de l’entreprise. **Adresse e-mail lors de la jonction** peut toujours afficher l’adresse d’origine. [Conseils Microsoft sur la modification de l’UPN](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/howto-troubleshoot-upn-changes#managed-devices-issues)
