File: rules/webfiltering/webfiltering.md

# ![](../../images/menu/menu_webfiltering.png ':size=28') Filtrage DNS

Le filtrage DNS vous permet de contrôler et de gérer les sites web auxquels un groupe spécifique peut accéder sur le réseau. Vous pouvez bloquer des catégories de contenus telles que les contenus pour adultes, les fausses informations, les jeux d’argent, les logiciels malveillants/publicitaires et les réseaux sociaux.

Vous pouvez également configurer des restrictions horaires, non seulement pour certaines heures de la journée, mais aussi pour certains jours de la semaine. Vous pouvez ainsi personnaliser plus précisément l’accès en limitant les contenus uniquement à certaines heures ou certains jours de la semaine.

Le trafic vers les sites bloqués peut être supervisé, ce qui permet de savoir quels utilisateurs ont tenté d’accéder à des contenus restreints. Vous pouvez personnaliser davantage le filtrage DNS à l’aide d’une liste de blocage pour bloquer des sites spécifiques ou d’une liste d’autorisation pour permettre l’accès à certains sites web. Tous ces paramètres sont configurables par groupe, ce qui vous permet d’appliquer différentes règles selon les besoins de chaque groupe de votre réseau.

Le filtrage DNS utilise des listes régulièrement mises à jour pour chaque catégorie afin de détecter et de bloquer automatiquement les nouvelles menaces et les contenus indésirables dès leur apparition.

![Capture d’écran de la page Filtrage DNS](./screenshots/webfiltering.png ':size=800')

> [!WARNING]
> Le filtrage DNS ne sera appliqué que si le _remplacement DNS_ **et/ou** l’_inspection SSL_ sont activés pour le groupe choisi. Sans l’un ou l’autre, les règles de filtrage ne seront pas appliquées.

![dns_override_ssl_inspection.png](./screenshots/dns_override_ssl_inspection.png ':size=300')

### Configurer le filtrage DNS

Pour configurer le filtrage DNS d’un groupe, suivez ces étapes :

1. **Sélectionner un groupe** : commencez par sélectionner le groupe pour lequel vous souhaitez configurer des règles de filtrage.

> [!INFO]
> Si un utilisateur appartient à plusieurs groupes dont les règles de filtrage DNS sont contradictoires, le blocage prévaut sur l’autorisation. Ainsi, si un groupe bloque un site et qu’un autre l’autorise, ce site sera bloqué pour cet utilisateur.

2. **Bloquer des catégories** : choisissez et bloquez des catégories de contenus spécifiques (par exemple, les contenus pour adultes, les logiciels malveillants ou les jeux d’argent) afin d’en restreindre l’accès pour le groupe sélectionné. Utilisez le bouton bascule correspondant pour activer ou désactiver chaque catégorie.

    ![block.png](./screenshots/block.png ':size=350')

3. **Gérer les sites web** :
    - **Liste de blocage** : ajoutez les sites web que vous souhaitez bloquer en saisissant leurs URL dans la liste de blocage. Cliquez sur + pour ajouter un site web. Vous pouvez configurer une plage horaire :

        ![blocklist.png](./screenshots/blocklist.png ':size=350')

    - **Liste d’autorisation** : ajoutez des sites web de confiance à la liste d’autorisation pour qu’ils restent accessibles, même s’ils appartiennent à une catégorie bloquée. Vous pouvez également ajouter des sites web et configurer une plage horaire.

        ![allowlist.png](./screenshots/allowlist.png ':size=350')

    - **Supprimer des sites web** : pour supprimer un site web de l’une ou l’autre liste, cliquez sur l’icône de corbeille rouge ![](../../images/icons/icon_delete.png ':size=15') à côté du nom du site web.

<!-- 4. **Time-based Rules**: Set time-based rules to control access (block) to certain sites during specific time slots. Click the clock icon to define when the restrictions should apply. The schedule can be set per day and with multiple time slots. Click + to add an additional time slot:

    ![weekly_schedule.png](./screenshots/weekly_schedule.png ':size=350')

   To delete a time slot, click the recycle bin ![](../../images/icons/icon_delete.png ':size=15') next to the time slot you want to delete.  -->


4. **Superviser le trafic** : vous pouvez également superviser le trafic vers les sites web bloqués ou autorisés afin de suivre les habitudes d’utilisation et de vérifier que les règles de filtrage sont respectées. Utilisez le bouton bascule correspondant pour activer ou désactiver chaque catégorie.

    ![monitor.png](./screenshots/monitor.png ':size=350')

5. **Activer les modifications** en cliquant sur le bouton `➢ Submit`. Les règles sont alors activées.

> [!WARNING]
> Vérifiez toujours attentivement les règles avant de les envoyer afin de vous assurer que la configuration est correcte. Si vous effectuez des modifications que vous ne souhaitez pas conserver, utilisez le bouton `Clear changes` pour revenir à la version précédemment enregistrée.

> [!INFO]
> Si vous quittez la page alors que des modifications n’ont pas été enregistrées, un message d’avertissement s’affichera.
>
> ![Capture d’écran de l’avertissement concernant les modifications non enregistrées](../../images/notifications/unsaved_changes.png ':size=300')
