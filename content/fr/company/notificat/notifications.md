# ![](../../images/menu/menu_notifications.png ':size=25') Notifications

Dans cette section, vous pouvez déterminer qui peut recevoir quelles notifications.

- Dans les **_Paramètres des notifications de l’entreprise_**, les paramètres de notification peuvent être définis pour toute personne de l’entreprise.
- Dans les **_Paramètres des notifications de l’utilisateur_**, les paramètres de notification peuvent être définis pour l’utilisateur **_connecté_**.

### Paramètres des notifications de l’entreprise

![company_not.png](./screenshots/company_notificat.png ':size=600')

Dans le champ des adresses e-mail, vous pouvez saisir les adresses e-mail des personnes qui doivent recevoir les notifications.

- **Notifications du serveur**  
    - Les notifications sont envoyées lorsqu’un serveur est hors service depuis plus de 3 minutes et lorsqu’il est de nouveau en ligne.
- **Notifications NIAC**
    - Les notifications sont envoyées lorsqu’un NIAC est hors service depuis plus de 3 minutes et lorsqu’il est de nouveau en ligne.
- **Notifications du contrôleur réseau**
    - Les notifications sont envoyées lorsqu’un contrôleur réseau est hors service depuis plus de 3 minutes et lorsqu’il est de nouveau en ligne.
- **Notifications de haute disponibilité**
    - Recevez un e-mail lorsque le contrôleur réseau secondaire prend le relais du contrôleur principal.
- **Notifications de synchronisation Microsoft Entra ID**
    - Les notifications sont envoyées lorsque la plateforme ne parvient pas à se synchroniser correctement avec Microsoft Entra ID.
- **Notifications d’approbation des appareils**
    - Les notifications sont envoyées lorsqu’un utilisateur appartenant à un groupe pour lequel l’approbation des appareils est requise tente de se connecter et attend l’approbation pour se connecter.
- **Notifications EDR**
    - Les notifications sont envoyées lorsqu’un fichier malveillant ou une activité réseau anormale est détecté et que l’accès SASE est automatiquement désactivé pour un utilisateur.
- **Notifications d’expiration du certificat**
    - Les notifications rappellent aux administrateurs de demander un nouveau certificat racine avant l’expiration du certificat actuel.

### Paramètres des notifications de l’utilisateur

![user_not.png](./screenshots/user_not.png ':size=600')

Ici, l’adresse e-mail est celle de l’utilisateur **_connecté_**.
Les notifications disponibles sont les mêmes que ci-dessus.

Chaque ensemble de notifications peut être activé ou désactivé.

> [!IMPORTANT] 
> N’oubliez pas de cliquer sur le bouton **_Appliquer_** pour enregistrer vos modifications après avoir modifié un paramètre de configuration. **Aucun avertissement ne s’affiche si vous ne le faites pas**.
