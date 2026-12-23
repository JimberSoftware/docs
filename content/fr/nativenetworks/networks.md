File: nativenetworks/networks.md

# ![native_networks](../images/menu/menu_nativenetworks.png ':size=25') Réseaux

Utilisez la page *Réseaux* pour consulter les réseaux existants et gérer les réseaux natifs directs et routés.

### Liste des réseaux

![networks.png](./screenshots/networks.png ':size=800')

La liste *Réseaux* affiche le nom, le contrôleur réseau, l’adresse réseau, l’état DHCP et le type.


### Filtrer les réseaux

Vous pouvez rechercher dans la liste des réseaux à l’aide du champ de recherche situé en haut de la page. Cela vous permet de trouver et de gérer rapidement le réseau recherché.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des réseaux.

À côté du champ de recherche se trouve une icône de filtre. Lorsque vous cliquez dessus, des options de filtrage avancées s’affichent. Vous pouvez alors définir des conditions supplémentaires en fonction des trois éléments suivants :

- **Propriété** : un menu déroulant dans lequel vous choisissez le champ sur lequel appliquer le filtre.
- **Type de correspondance** : un menu déroulant qui vous permet de choisir comment comparer la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.


<!-- Vous pouvez utiliser le champ de recherche, le bouton de filtre, le bouton d’actualisation et les commandes de pagination pour trouver le réseau dont vous avez besoin. -->

![networks-filter.png](./screenshots/networks-filter.png ':size=500')

> [!TIP]
> Vous pouvez actualiser la liste des utilisateurs en cliquant sur l’icône d’actualisation ![](../images/icons/icon_reload.png ':size=20') en haut de la page

## Réseaux routés

Cliquez sur `+ Create new` pour ouvrir la fenêtre *Créer un réseau routé*. 
Choisissez le type de réseau à créer : **natif** ou **virtuel**.

<!-- tabs:start -->

### **Créer un réseau natif routé**


>[!NOTE]
>Utilisez cette option lorsque le réseau que vous souhaitez ajouter est accessible via un réseau natif direct existant.

![create-routed-network.png](./screenshots/create-routed-network.png ':size=350')


 Dans la fenêtre *Créer un réseau routé*, renseignez les champs :

 - **Nom** : saisissez un nom explicite pour le réseau.
 - **Contrôleur réseau** : sélectionnez le contrôleur qui gérera le réseau.
 - **Réseau natif (direct)** : sélectionnez le réseau natif directement connecté qui fournit l’accès à ce réseau routé.
 - **Adresse réseau (CIDR)** : saisissez l’adresse du réseau routé au format CIDR.
 - **Saut suivant** : saisissez l’adresse IP de la passerelle qui mène au réseau routé.

> [!IMPORTANT]
> L’adresse du *saut suivant* doit être accessible via le *réseau natif (direct)* sélectionné.

> [!WARNING]
> Assurez-vous que l’adresse réseau et le saut suivant correspondent à votre conception de routage existante afin d’éviter les problèmes de connectivité.


### **Créer un réseau virtuel routé**

![create-virtual-network.png](./screenshots/create-virtual_network.png ':size=350')

Dans la fenêtre *Créer un réseau routé*, renseignez les champs :

 - **Interface virtuelle** : sélectionnez l’interface virtuelle qui gérera le réseau.
 - **Adresse réseau (CIDR)** : saisissez l’adresse du réseau routé au format CIDR.
 

<!-- tabs:end -->

---

#### Détails d’un réseau natif

 Cliquez à l’extrémité de la ligne correspondant à un réseau natif pour ouvrir une vue détaillée contenant des informations supplémentaires sur les politiques installées.

![details_native_networks.png](./screenshots/details_native_networks.png ':size=700')


#### Modifier un réseau natif routé

Vous pouvez modifier les réseaux natifs routés en cliquant sur l’icône de modification ![](../images/icons/icon_edit.png ':size=20') dans leur ligne.

![edit_routed_native_network.png](./screenshots/edit_routed_native_network.png ':size=600')

Toutes les options sont les mêmes que lors de la création d’un réseau natif routé.


<!-- 1. Ouvrez *Réseaux*.
2. Recherchez le réseau natif routé dans le tableau.
3. Cliquez sur l’icône de modification dans la colonne *Actions*.
4. Modifiez les mêmes champs que ceux disponibles dans la fenêtre de création.
5. Enregistrez vos modifications. -->

#### Supprimer un réseau natif routé

 Vous pouvez supprimer les réseaux natifs routés en cliquant sur l’icône de suppression ![](../images/icons/icon_delete.png ':size=20') dans leur ligne.


 > [!WARNING]
> Cette opération est irréversible.
 
 Un avertissement s’affiche avant la suppression définitive du réseau :

  ![deleting_routed_network.png](./screenshots/deleting_routed_network.png ':size=300')

### Réseaux natifs directs

Les réseaux natifs directs sont rattachés à une interface réseau et fournissent la connectivité de base que peuvent utiliser les réseaux natifs routés.

#### Modifier un réseau natif direct


Vous pouvez modifier les réseaux natifs directs en cliquant sur l’icône de modification ![](../images/icons/icon_edit.png ':size=20') dans leur ligne.

![edit-network.png](./screenshots/edit-network.png ':size=600')

Vous pouvez modifier le nom du réseau natif direct. 

<!-- 1. Ouvrez *Réseaux*.
2. Recherchez le réseau natif direct dans le tableau.
3. Cliquez sur l’icône de modification dans la colonne *Actions*.
4. Si le réseau natif direct est un réseau *LAN*, activez ou désactivez l’accès à Internet à l’aide de l’interrupteur *Autoriser Internet*.
5. Enregistrez vos modifications. -->

> [!NOTE]
> Si le réseau natif direct est un réseau *LAN*, vous pouvez gérer l’accès à Internet à l’aide de l’interrupteur *Autoriser Internet*. Cet interrupteur n’apparaît pas pour les réseaux natifs directs *WAN*.

#### Supprimer un réseau natif direct

Pour supprimer un réseau natif direct, supprimez l’interface réseau correspondante.

## Résumé

Utilisez la page *Réseaux* pour gérer les segments logiques du réseau que le contrôleur réseau doit acheminer et maintenir, y compris les réseaux natifs **directs** et **routés**.
