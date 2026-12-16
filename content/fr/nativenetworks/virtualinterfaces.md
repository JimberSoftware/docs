# ![native_networks](../images/menu/menu_virtualinterfaces.png ':size=25') Interfaces virtuelles

Une interface virtuelle est une connexion réseau logique basée sur un logiciel, qui agit comme un point de terminaison distinct sans nécessiter son propre port matériel dédié.

### Créer une interface virtuelle

![create_virtual_interface.png](./screenshots/create_virtual_interface.png ':size=600')


- **Interface**
    - Choisissez le type d’interface. Pour le moment, vous ne pouvez choisir que IPSec.
    - Choisissez un contrôleur réseau (obligatoire).
    - Saisissez le point de terminaison local et le point de terminaison distant (obligatoire).
- **Sécurité**
    - Choisissez les paramètres IKE. Pour le moment, vous ne pouvez choisir que IKEv2.
    - Choisissez une proposition IKE.
    - Choisissez une méthode d’authentification : clé prépartagée ou basée sur un certificat.
    - Recherchez des propositions ESP ou saisissez une proposition personnalisée (obligatoire).
- **Authentification**
    - Si l’authentification utilise une clé prépartagée :
        ![authentication_pre-shared.png ](./screenshots/authentication_pre-shared.png ':size=500')
        - Saisissez l’ID local et l’ID distant.
        - Saisissez la clé prépartagée (obligatoire).
        
    - Si l’authentification est basée sur un certificat :
        ![authentication_certificate.png](./screenshots/authentication_certificate.png ':size=500')
        - Saisissez l’ID local.
        - Saisissez l’ID distant (obligatoire).
        - Collez le certificat CA (obligatoire).
        - Collez le certificat local (obligatoire).
        - Collez la clé privée (obligatoire).



### Filtrer les interfaces virtuelles

Vous pouvez rechercher dans la liste des interfaces à l’aide du champ de recherche en haut de la page. Cela vous permet de trouver et de gérer rapidement l’interface recherchée.

À côté du champ de recherche se trouve une icône de filtre ![](../../images/icons/icon_filter.png ':size=20'). Cliquez dessus pour afficher les options de filtrage avancées, qui vous permettent de définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : menu déroulant qui vous permet de choisir comment faire correspondre la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété choisie.

![filter_interface.png](./screenshots/filter_interface.png ':size=500')

Pour ajouter plusieurs filtres, cliquez de nouveau sur l’icône de filtre ![](../../images/icons/icon_filter.png ':size=20'), puis cliquez sur le bouton `+`.

> [!TIP]
> Vous pouvez actualiser la liste des interfaces en cliquant sur l’icône d’actualisation ![](../../images/icons/icon_reload.png ':size=20') en haut de la page.

### Détails de l’interface virtuelle

Cliquez sur la ligne correspondante de l’interface virtuelle pour ouvrir une nouvelle fenêtre contenant deux onglets.

Le premier onglet affiche les détails de l’interface virtuelle :

![details_interface.png](./screenshots/details_interface.png ':size=400')

Le deuxième onglet affiche un fichier journal :

![virtual_interface_log.png](./screenshots/virtual_interface_log.png ':size=400')


### Modifier une interface virtuelle

Vous pouvez modifier une interface virtuelle en cliquant sur l’icône de modification ![](../../images/icons/icon_edit.png ':size=20') dans sa ligne.

![update_virtual_interface.png](./screenshots/update_virtual_interface.png ':size=500')


Toutes les options sont identiques à celles proposées lors de la création d’une interface virtuelle.

### Supprimer une interface virtuelle

![delete_virtual_interface.png](./screenshots/delete_virtual_interface.png ':size=300')
