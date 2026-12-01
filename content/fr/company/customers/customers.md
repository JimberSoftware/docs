File: company/customers/customers.md

# ![](../../images/menu/menu_customers.png ':size=25') Clients
> [!WARNING]
> Cette section *Clients* est exclusivement réservée aux **partenaires**. Si vous êtes un client final, vous serez directement redirigé vers la configuration ***_<span style="color: darkblue;">Plateforme Jimber SASE</span>_*** de votre entreprise.

Sur notre plateforme, un **client** désigne une entreprise qui souhaite utiliser la ***_<span style="color: darkblue;">Plateforme Jimber SASE</span>_***. Les intégrateurs peuvent gérer ces clients, afin de garantir le bon fonctionnement des opérations et la prestation des services.

Pour illustrer cela, imaginons qu’une entreprise nommée *`Astral Voyage`* souhaite utiliser la ***_<span style="color: darkblue;">Plateforme Jimber SASE</span>_***. Vous devez alors d’abord créer *`Astral Voyage`* en tant que client sur la plateforme avant de pouvoir procéder à toute autre configuration ou prestation de service.

![list_customers.png](./screenshots/list_customers.png ':size=800')

### Créer un client

Pour ajouter un nouveau client à la plateforme, cliquez sur le bouton `+ Create new` situé dans le coin supérieur droit de l’interface.

Selon le forfait choisi, vous pouvez également tenir compte de quelques autres options :

<!-- tabs:start -->

# **SASE**


_![create_customer.png](./screenshots/create_customer_SASE.png ':size=350')_


- Les champs suivants sont obligatoires :	
    - Nom. 
    - Nom d’affichage. Le nom d’affichage peut contenir des lettres et des chiffres.
    - Adresse e-mail du contact principal.
- Activez **_Provisionner le contrôleur cloud_** lorsqu’un contrôleur réseau doit être provisionné.
- Activez **_Activer ZTO_** pour utiliser Zero Trust Outbound. 
  
<!-- - Options that need to be decided on:

    - Which plan: SASE, ViPN or SSE?
    - Toggle on ***Provision Cloud Controller*** when a network controller needs to be provisioned. -->

- Si vous renseignez le site web, une icône apparaîtra devant le nom du client.


# **ViPN**


_![create_customer.png](./screenshots/create_customer_ViPN.png ':size=350')_


- Les champs suivants sont obligatoires :	
    - Nom. 
    - Nom d’affichage. Le nom d’affichage peut contenir des lettres et des chiffres.
    - Adresse e-mail du contact principal.
  
<!-- - Options that need to be decided on:

    - Which plan: SASE, ViPN or SSE?
    - Toggle on ***Provision Cloud Controller*** when a network controller needs to be provisioned. -->

- Si vous renseignez le site web, une icône apparaîtra devant le nom du client.

# **SSE**


_![create_customer.png](./screenshots/create_customer_SSE.png ':size=350')_


- Les champs suivants sont obligatoires :	
    - Nom. 
    - Nom d’affichage. Le nom d’affichage peut contenir des lettres et des chiffres.
    - Adresse e-mail du contact principal.
- Activez **_Activer ZTO_** pour utiliser Zero Trust Outbound. 
  
<!-- - Options that need to be decided on:

    - Which plan: SASE, ViPN or SSE?
    - Toggle on ***Provision Cloud Controller*** when a network controller needs to be provisioned. -->

- Si vous renseignez le site web, une icône apparaîtra devant le nom du client.

<!-- tabs:end -->

> [!WARNING]
> Le nom ne peut contenir que des lettres et des chiffres. Les espaces, caractères spéciaux et symboles ne sont pas autorisés.
>
> Vous pouvez toutefois utiliser ces caractères dans le champ Nom d’affichage.




### Filtrer les clients

Vous pouvez rechercher des clients dans la liste à l’aide de la zone de recherche en haut de la page. Cela vous permet de trouver et de gérer rapidement le client recherché.


- Utilisez la zone de recherche pour saisir des mots-clés et filtrer la liste des clients.

À côté de la zone de recherche se trouve une icône de filtre ![](../../images/icons/icon_filter.png ':size=20'). Cliquez dessus pour afficher des options de filtrage avancées et définir des critères supplémentaires à partir des trois éléments suivants :

- **Propriété** : menu déroulant qui vous permet de choisir le champ sur lequel effectuer le filtrage.
- **Type de correspondance** : menu déroulant qui vous permet de choisir la façon de faire correspondre la valeur (`EQUALS`, `CONTAINS` ou `NOT`).
- **Valeur** : saisissez ou sélectionnez la valeur à faire correspondre, selon la propriété sélectionnée.

![filter_customer.png](./screenshots/filter_customer.png ':size=400' )

Vous pouvez cliquer sur le bouton `+` pour ajouter plusieurs filtres.


> [!TIP]
> Vous pouvez actualiser la liste des clients en cliquant sur l’icône d’actualisation ![](../../images/icons/icon_reload.png ':size=20') en haut de la page.

### Détails du client

Cliquez sur la ligne correspondante d’un client pour ouvrir une vue détaillée contenant des informations supplémentaires.

Vous obtenez un aperçu des ressources créées, de l’activité récente et des appareils en attente d’approbation :

![overview_customer.png](./screenshots/overview_customer.png ':size=700')

> [!NOTE]
> Un client nouvellement créé n’a pas encore de ressources à afficher.

Si aucun cloudcontroller n’est démarré, un avertissement vous indique que vous devez en démarrer un pour activer la connectivité SASE :

![warning_cloudcontroller.png](./screenshots/warning_cloudcontroller.png ':size=800')

![start_networkcontroller.png](./screenshots/start_networkcontroller.png ':size=800')

### Modifier un client
Vous pouvez modifier un client en cliquant sur l’icône de modification ![](../../images/icons/icon_edit.png ':size=20') dans sa ligne.

![edit_customer.png](./screenshots/edit_customer.png ':size=350')

> [!CAUTION]
> Vous serez averti que le changement de partenaire supprimera tous les rôles actuels de consultant en sécurité.



### Supprimer un client

Vous pouvez supprimer un client en cliquant sur l’icône de suppression ![](../../images/icons/icon_delete.png ':size=20') dans sa ligne.

> [!WARNING]
> Toutes les ressources du client seront supprimées lors de la suppression du client. Cette opération est irréversible.

Un avertissement s’affichera avant la suppression définitive du client :

![delete_customer.png](./screenshots/delete_customer.png ':size=400') 

<!-- When `Provision Cloud Controller` is still toggled on, you will get a warning and be unable to delete the customer:

![provisioned_nc.png](./screenshots/provisioned_nc.png ':size=250') -->
