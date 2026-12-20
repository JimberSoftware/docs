# ![](../images/menu/menu_security.png ':size=28') Zero Trust Outbound

Zero Trust Outbound (ZTO) contrôle l’accès à Internet des appareils utilisateurs, des serveurs et des NIAC. Lorsque ZTO est activé, le trafic Internet sortant de ces terminaux est bloqué, sauf si une politique sortante activée l’autorise.

Chaque entreprise dispose d’un service **Standard Internet** utilisable dans les politiques de pare-feu, même si son forfait n’inclut pas ZTO. Ce service définit le trafic courant, comme HTTP, HTTPS, NTP, les e-mails et ICMP. Le service à lui seul n’accorde aucun accès.

> [!IMPORTANT]
> L’activation de ZTO fait passer l’entreprise d’un accès Internet sans restriction pour les terminaux à un accès contrôlé par des politiques. Assurez-vous que les politiques sortantes requises sont activées avant que les utilisateurs et les appareils aient besoin d’un accès à Internet.

> [!NOTE]
> L’accès à Internet du réseau natif est contrôlé par ses propres politiques sortantes, indépendamment du paramètre ZTO. Les politiques automatiques décrites sur cette page couvrent les utilisateurs, les serveurs et les NIAC.

## Que crée-t-on automatiquement ?

Lorsque vous activez ZTO pour la première fois, la plateforme réutilise le service et ses règles actuelles pour ces politiques sortantes.

- **Standard Internet - Users**, avec `All Users` comme source.
- **Standard Internet - Servers**, avec `All Servers` comme source.
- **Standard Internet - NIACs**, avec `All NIACs` comme source, pour les forfaits avec Cloud Controller.

La destination de chaque politique est `Internet`.

![Politiques Standard Internet](./screenshots/standard-internet-policies.png ':size=1000')

## Activer ZTO lors de la création d’un client

Utilisez cette option lorsque ZTO doit être actif dès la création d’un nouveau client.

1. Ouvrez **Clients** et cliquez sur **+ Créer**.
2. Saisissez les détails du client.
3. Sélectionnez un forfait qui inclut le module **Zero Trust Outbound**.
4. Activez **Activer ZTO**.
5. Cliquez sur **Créer**.

![Activer ZTO lors de la création d’un client](./screenshots/enable-zto-during-customer-creation.png ':size=420')

La plateforme active ZTO et les politiques sortantes par défaut afin que les terminaux concernés conservent l’accès aux services Internet standard.

> [!INFO]
> L’option **Activer ZTO** s’affiche uniquement lorsque le forfait sélectionné inclut le module Zero Trust Outbound. Si vous sélectionnez un forfait sans ce module, l’option est masquée et ZTO reste désactivé.

## Activer ZTO pour un client existant

Utilisez la configuration de l’entreprise si le client existe déjà ou si ZTO n’a pas été activé lors de sa création.

1. Ouvrez le client.
2. Accédez à **Entreprise** > **Configuration**.
3. Dans la section **Divers**, activez **Zero Trust Outbound**.
4. Confirmez l’avertissement Zero Trust Outbound.
5. Choisissez si vous souhaitez laisser **Autoriser Internet** activé.
    - Laissez cette option activée pour créer et activer les politiques par défaut.
    - Désactivez-la pour créer les politiques sans les activer. L’accès à Internet reste bloqué jusqu’à ce que vous activiez une politique sortante appropriée.
6. Cliquez sur **Appliquer**.

![Activer ZTO dans la configuration de l’entreprise](./screenshots/enable-zto-in-company-configuration.png ':size=1000')

La désactivation puis la réactivation de ZTO préservent le service et les politiques, y compris toutes les personnalisations.

> [!TIP]
> Si ZTO est activé sans **Autoriser Internet**, examinez immédiatement les politiques et activez uniquement les accès requis par le client.

## Examiner et ajuster l’accès à Internet

Après avoir activé ZTO, ouvrez **Sécurité** > **Politiques**. Vous pouvez alors :

- Activer ou désactiver chaque politique Standard Internet.
- Modifier une politique pour restreindre ses sources.
- Modifier le service Standard Internet pour changer les ports et protocoles autorisés.
- Créer d’autres services et politiques sortants pour un accès plus précis.

Consultez [Politiques](/./rules/firewall-policies/firewall-policies.md) pour savoir comment créer et gérer des politiques.

## Accès attendu

| Paramètre ZTO | Politique sortante correspondante activée | Résultat                                                |
| ------------- | ----------------------------------------- | ------------------------------------------------------- |
| Désactivé     | Non requise pour ZTO sur les terminaux    | ZTO ne limite pas l’accès Internet des terminaux.       |
| Activé        | Oui                                       | Le trafic couvert par la politique et le service est autorisé. |
| Activé        | Non                                       | Le trafic Internet sortant est bloqué.                  |

Si un utilisateur, un serveur ou un NIAC perd l’accès à Internet après l’activation de ZTO, vérifiez que :

- La politique sortante concernée est activée.
- La source de la politique inclut l’entité concernée.
- La politique utilise un service contenant le protocole et le port requis.
- La destination de la politique est `Internet`.
