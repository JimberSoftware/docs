File: devices/niacs/niacs.md

# ![](../../images/menu/menu_niacs.png ':size=25') Client d’accès réseau isolé - NIAC

Un client d’accès réseau isolé (NIAC) est un appareil matériel spécialisé conçu pour établir des connexions réseau sécurisées. Il peut être intégré à un large éventail d’appareils, notamment des imprimantes, des caméras IP, des disques durs et des machines industrielles. En servant de passerelle dédiée à ces appareils, les NIAC améliorent leur accessibilité et garantissent que toutes les données en transit restent chiffrées pour assurer une sécurité optimale.

![niacs.png](./screenshots/niacfront.png ':size=300')

![niacs.png](./screenshots/niacback.png ':size=300')

Un NIAC dispose de quatre ports : un port WAN pour la connexion Internet, deux ports LAN et un port USB. Le port USB n’est actuellement pas pris en charge ; seuls des appareils réseau peuvent donc être connectés.
Un port LAN est généralement utilisé pour connecter des appareils locaux au sein d’un réseau. Voici quelques exemples d’appareils pouvant être connectés à un port LAN :

- Ordinateurs (de bureau, portables)
- Téléviseurs connectés
- Appareils de stockage réseau (NAS)
- Imprimantes réseau
- ...

Une fois un appareil connecté, vous pouvez voir l’adresse IP qui lui a été attribuée via DHCP dans l’aperçu du NIAC. Dans cet aperçu, vous pouvez également supprimer un appareil et activer ou désactiver l’isolation des appareils.

![niac_overview.png](./screenshots/niac_overview.png ':size=800')

> [!INFO]
> Si vous êtes un client final et souhaitez intégrer des NIAC à vos appareils, veuillez contacter l’intégrateur qui vous a été attribué.

> [!INFO]
> Si vous êtes un intégrateur et avez besoin de NIAC, vous pouvez contacter votre distributeur ou joindre directement Jimber par e-mail à l’adresse security@jimber.io.

### Créer un NIAC

> [!WARNING]
> Seuls les **super administrateurs** de Jimber peuvent créer un NIAC.

Pour créer un NIAC sur la plateforme, cliquez sur le bouton `+ Create new` situé dans le coin supérieur droit de l’interface.

![create_niac.png](./screenshots/create_niac.png ':size=400')

> [!INFO]
> Le nom d’hôte doit être une chaîne de caractères en minuscules.

<!-- ![group_details_niac.png](/group_details_niac.png ':size=600') -->

### Filtrer les NIAC

Vous pouvez rechercher des NIAC dans la liste à l’aide du champ de recherche en haut de la page. Cela vous permet de trouver et de gérer rapidement le NIAC recherché.

À côté du champ de recherche se trouve une icône de filtre ![](../../images/icons/icon_filter.png ':size=20'). Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent et vous permettent de définir des conditions supplémentaires à partir des trois éléments suivants :

- **Propriété** : menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à faire correspondre, selon la propriété sélectionnée.

![filter_niac.png](./screenshots/filter_niac.png ':size=600')

Pour ajouter plusieurs filtres, cliquez à nouveau sur l’icône de filtre ![](../../images/icons/icon_filter.png ':size=20'), puis cliquez sur le bouton `+`.

> [!TIP]
> Vous pouvez actualiser la liste des NIAC en cliquant sur l’icône d’actualisation ![](../../images/icons/icon_reload.png ':size=20') en haut de la page.

### Examiner un NIAC

Cliquez sur la ligne correspondante du NIAC pour ouvrir une nouvelle fenêtre. Le premier onglet fournit plus de détails, tandis que le deuxième présente un aperçu des politiques associées au NIAC :

![niac_details.png](./screenshots/niac_details.png ':size=500')

![niac_details_security.png](./screenshots/niac_details_security.png ':size=500')

- #### Libérer un appareil

    Vous pouvez libérer l’un des appareils connectés au NIAC en cliquant sur l’icône de cadenas rouge ![](../../images/icons/icon_lock.png ':size=20') dans sa ligne.

    ![deleting_dhcp_lease.png](./screenshots/deleting_dhcp_lease.png ':size=400')

- #### Mettre à jour un appareil

    Vous pouvez ajouter ou supprimer des alias pour un appareil en cliquant sur l’icône de modification ![](../../images/icons/icon_edit.png ':size=20') dans sa ligne.

    ![update_device.png](./screenshots/update_device.png ':size=400')

> [!ATTENTION]
> Pour ajouter un alias, saisissez son nom et appuyez sur **Entrée ou la barre d’espace** **_avant_** de cliquer sur Submit.

> [!WARNING]
> Un appareil connecté à un NIAC ne pourra pas accéder à Internet, sauf si le NIAC appartient à un groupe pour lequel la passerelle WAN est activée. Par exemple : si un NIAC appartient au groupe WanGateway et que WAN GATEWAY est activé pour ce groupe dans la configuration de groupe, l’appareil connecté pourra accéder à Internet. Vous trouverez des instructions détaillées sur la configuration de groupe [ici](./rules/groupconfiguration/groupconfiguration.md).

![group_config.png](./screenshots/group_config.png ':size=800')

### Modifier un NIAC

Vous pouvez modifier les NIAC en cliquant sur l’icône de modification ![](../../images/icons/icon_edit.png ':size=20') dans leur ligne.

![edit_niac.png](./screenshots/edit_niac.png ':size=400')

### Supprimer un NIAC

Vous pouvez supprimer les NIAC en cliquant sur l’icône de suppression ![](../../images/icons/icon_delete.png ':size=20') dans leur ligne.

Un avertissement s’affiche avant la suppression définitive du NIAC :

![delete_niac.png](./screenshots/delete_niac.png ':size=400')
