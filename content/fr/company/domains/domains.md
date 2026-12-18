# ![](../../images/menu/menu_domains.png ':size=25') Domaines

Les domaines jouent un rôle essentiel dans la configuration de votre **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_**. Ils constituent la base de la configuration des utilisateurs et des administrateurs et permettent de gérer efficacement vos connexions réseau et leurs modifications.

> [!IMPORTANT]
> Commencez par enregistrer tous les domaines actuellement utilisés par votre organisation. Il s’agit d’une première étape indispensable avant de créer des utilisateurs et des comptes administratifs.

Par exemple, pour créer un utilisateur tel que _'k.janeway@odyssey.com'_, vous devez d’abord enregistrer le domaine _'odyssey.com'_. Cela illustre le rôle des domaines dans la configuration de votre réseau.

![domains.png](./screenshots/domains.png ':size=800')

### Créer un domaine

1. Sélectionnez **+ Créer** et saisissez le domaine, par exemple `example.com`.
2. Copiez le **Nom** et la **Valeur** dans un nouvel enregistrement TXT chez votre fournisseur DNS. Si votre fournisseur ajoute automatiquement `example.com`, saisissez uniquement `_jimber-verification` comme hôte.
3. Enregistrez l’enregistrement DNS, puis sélectionnez **Créer** dans Jimber. Si l’enregistrement n’est pas encore visible, attendez la mise à jour du DNS et réessayez. Vous pouvez supprimer l’enregistrement TXT une fois que Jimber a ajouté le domaine.

La valeur de vérification change chaque jour. Jimber accepte les valeurs du jour en cours et de la veille. Si un ancien enregistrement a expiré, rouvrez le formulaire et publiez la nouvelle valeur.

La configuration d’un partenaire vérifie également le domaine de messagerie du premier utilisateur. Les superadministrateurs peuvent ajouter des domaines et créer des partenaires directement, sans passer par l’étape TXT.

![create_new_domain.png](./screenshots/create_domain.png ':size=350')

### Filtrer les domaines

Vous pouvez rechercher dans la liste des domaines à l’aide du champ de recherche situé en haut de la page. Cela vous permet de trouver et de gérer rapidement le domaine souhaité.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des domaines.

> [!TIP]
> Vous pouvez actualiser la liste des domaines en cliquant sur l’icône d’actualisation ![](../../images/icons/icon_reload.png ':size=20') en haut de la page.

### Supprimer un domaine

Vous pouvez supprimer un domaine en cliquant sur l’icône de suppression ![](../../images/icons/icon_delete.png ':size=20') dans sa ligne.

> [!WARNING]
> Un domaine ne peut pas être supprimé s’il est associé à des utilisateurs. Veillez d’abord à dissocier du domaine tous les utilisateurs qui y sont liés dans la section [**_Utilisateurs_**](/company/users/users.md).

Un avertissement s’affiche avant la suppression définitive du domaine :

![delete-domain.png](./screenshots/delete_domain.png ':size=350')

Un avertissement s’affiche dans le coin supérieur droit si tous les utilisateurs n’ont pas été supprimés :

![warning.png](./screenshots/warning.png ':size=200')
