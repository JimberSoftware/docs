# ![](../../images/menu/menu_devices.png ':size=25') Appareils utilisateur

La section _Appareils utilisateur_ de la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_** offre une vue d’ensemble et une interface de gestion des appareils associés à vos utilisateurs. Les appareils peuvent utiliser différents systèmes d’exploitation, notamment Windows, Mac et Linux, ainsi que des appareils mobiles compatibles.

### Quand les appareils sont-ils visibles ?

Les appareils apparaissent dans la liste _Appareils utilisateur_ dès que :

1. Le logiciel client correspondant au système d’exploitation de l’appareil est correctement installé.
2. L’utilisateur se connecte pour la première fois depuis l’appareil.

> [!INFO]
> Si un appareil n’apparaît pas comme prévu après l’installation, vérifiez qu’il dispose d’une connexion Internet active et que l’utilisateur s’est connecté correctement, puis envisagez de redémarrer le client ou l’appareil.

### Inscription d’un appareil

La connexion ajoute un appareil à **Appareils utilisateur**. L’inscription permet à une entreprise de gérer cet appareil et de l’attribuer à des groupes d’appareils. Les utilisateurs peuvent toujours se connecter à d’autres entreprises. L’inscription ne met pas fin aux sessions actives.

Pour inscrire une installation existante, accédez à **Appareils > Appareils utilisateur**. Ouvrez le menu à trois points de l’appareil et sélectionnez **Inscrire l’appareil**. Vérifiez l’appareil et l’entreprise, sélectionnez éventuellement des groupes d’appareils, puis confirmez. Vous n’avez pas besoin d’un jeton de configuration, de réinstaller le logiciel ni de vous connecter à nouveau.

L’inscription conserve le statut d’approbation actuel de l’appareil, y compris lorsque vous lui attribuez des groupes d’appareils. Un appareil en attente ou rejeté doit toujours faire l’objet d’une approbation distincte.

Une seule entreprise peut gérer un appareil à la fois, même lorsque son approbation est en attente. Dans l’entreprise qui gère l’appareil, ouvrez ses détails et utilisez le menu à trois points à côté de **Géré par** pour **Modifier les groupes** ou **Libérer l’appareil**. La libération de l’appareil supprime ses appartenances aux groupes d’appareils de cette entreprise. Une autre entreprise dans laquelle l’appareil est répertorié peut alors l’inscrire.

### Installation du client de bureau

Ouvrez la page [Téléchargements Jimber SASE](https://sase.jimber.io/downloads) et téléchargez le client correspondant à votre système d’exploitation :

![downloads.png](./screenshots/downloads.png ':size=700')

#### Plateformes

<!-- tabs:start -->

<!-- #### Windows <i class="mdi mdi-microsoft-windows"></i> -->

#### **Windows**

Comme indiqué, téléchargez la dernière version du « Windows Client » depuis [Téléchargements Jimber SASE](https://sase.jimber.io/downloads), ou utilisez le lien direct pour accéder à la version la plus récente pour Windows : [dernière version Windows](https://sase.jimber.io/clients/windows-desktop-latest.msi)

> [!INFO]
> Pour télécharger une autre version spécifique, vous pouvez utiliser ce [lien](https://sase.jimber.io/clients).

Ouvrez le fichier téléchargé pour installer le **_Jimber SASE Service_**.
Lorsqu’une boîte de dialogue apparaît, sélectionnez « Yes » pour continuer.

![windows-popup2.png](./screenshots/windows-popup2.png ':size=300')

Pour lancer le logiciel, recherchez « Jimber » dans le menu Démarrer de Windows ou cliquez simplement sur la nouvelle icône créée sur le bureau.

![windows-search.png](./screenshots/windows-search.png ':size=600')

Au lancement du logiciel, l’icône Jimber de la barre d’état système apparaît en bas à droite de votre écran, indiquant que le **_Jimber SASE Service_** est en cours d’exécution.

![windows-tray-icon.png](./screenshots/windows-tray-icon.png ':size=400')

> [!TIP]
> L’icône Jimber de la barre d’état système peut être masquée. Si nécessaire, utilisez l’icône de flèche vers le haut ![](./screenshots/arrow_up.png ':size=30') pour afficher les icônes masquées.

Cliquez sur l’icône Jimber de la barre d’état système et sélectionnez `Sign in`.

![sign_in.png](./screenshots/sign_in.png ':size=200')

Une page de navigateur s’ouvrira pour vous permettre de vous connecter.

![login.png](./screenshots/login.png ':size=300')

Choisissez une méthode de connexion et un compte avec lequel vous connecter.

> [!IMPORTANT]
> Si vous n’avez pas encore de compte, contactez votre administrateur réseau pour qu’il en configure un pour vous.

Une fois connecté et en ligne, vous recevrez une notification vous indiquant que vous êtes connecté, et un point vert apparaîtra sur l’icône Jimber de la barre d’état système pour le confirmer.

![logged_in.png](./screenshots/logged_in.png ':size=700')

<!-- #### Mac <i class="mdi mdi-apple"></i> -->

#### **Mac**

> [!ATTENTION]
> Notre client Mac ne peut actuellement être installé que sur un système sur lequel l’utilisateur dispose de droits sudo/d’administrateur.

Comme indiqué, téléchargez la dernière version du « Mac Client » depuis [Téléchargements Jimber SASE](https://sase.jimber.io/downloads), ou utilisez le lien direct pour accéder à la version la plus récente pour Mac : [dernière version Mac](https://sase.jimber.io/clients/mac-x64-latest.dmg)"

Dans le dossier Téléchargements, vous trouverez le fichier `SASE-Mac-2.XX.0.pkg`(XX correspond au numéro de version).

![mac_version.png](./screenshots/mac_version.png ':size=100')

> [!INFO]
> Pour télécharger une autre version spécifique, vous pouvez utiliser ce [lien](https://sase.jimber.io/clients).

Double-cliquez sur ce fichier et suivez l’assistant d’installation pour installer le **_Jimber SASE Service_**.

![mac_download.png](./screenshots/mac_download.png ':size=400')

Une fenêtre contextuelle peut vous avertir que vous avez téléchargé un fichier depuis Internet et vous demander si vous souhaitez vraiment l’ouvrir. Vous pouvez répondre sans risque « Open » à cette invite.

![mac_install_1.png](./screenshots/mac_install_1.png ':size=200')

Une fois l’installation terminée, vous trouverez l’icône JimberNetworkIsolation dans votre Launchpad. Recherchez simplement « JimberNetworkIsolation » et appuyez sur `Enter` pour lancer l’application.

![mac-install_2.png](./screenshots/mac_install_2.png ':size=400')

Au lancement du logiciel, l’icône Jimber dans la barre des menus apparaît en haut à droite de votre écran, indiquant que le **_Jimber SASE Service_** est en cours d’exécution.

![mac_launchpad.png](./screenshots/mac_launchpad.png ':size=300')

Cliquez sur l’icône Jimber dans la barre des menus et sélectionnez `Sign in`. Une page de navigateur s’ouvrira pour vous permettre de vous connecter.

![mac-offline-tray.png](./screenshots/mac-offline-tray.png ':size=300').

> [!INFO]
> Une fois connecté et en ligne, un point vert apparaîtra sur l’icône Jimber de la barre des menus pour le confirmer.

![mac-tray-icon-online.png](./screenshots/mac-online-tray.png ':size=300')

Si vous n’avez pas encore de compte, contactez votre administrateur réseau pour qu’il en configure un pour vous.

<!-- #### Linux <i class="mdi mdi-ubuntu"></i> -->

#### **Linux**

> [!IMPORTANT]
> Sous Linux, le remplacement DNS est pris en charge uniquement avec **systemd-resolved**.

> [!ATTENTION]
> La prise en charge est actuellement assurée pour la dernière version LTS d’Ubuntu. Pour les autres distributions de système d’exploitation, veuillez contacter notre équipe d’assistance.

Comme indiqué, téléchargez la dernière version du « Linux Client » depuis [Téléchargements Jimber SASE](https://sase.jimber.io/downloads), ou utilisez le lien direct pour accéder à la version la plus récente pour Linux : [dernière version Linux](https://sase.jimber.io/clients/linux-desktop-latest.deb)

> [!INFO]
> Pour télécharger une autre version spécifique, vous pouvez utiliser ce [lien](https://sase.jimber.io/clients).

![linux-open-deb.png](./screenshots/linux-open-deb.png ':size=300')

Si vous utilisez un programme d’installation par défaut, double-cliquez sur le fichier pour installer le programme, puis choisissez _Install Package_ :

![package_installer.png](./screenshots/package_installer.png ':size=300')

Si aucun programme d’installation par défaut n’est disponible, la fenêtre suivante s’affiche lorsque vous double-cliquez sur le fichier.

![linux_no_defaultinstaller](./screenshots/linux_no_defaultinstaller.png ':size=700')

Fermez la fenêtre et accédez à `Downloads`. Faites un clic droit sur l’icône, sélectionnez `Open With...`, puis choisissez `Software Install` :

![/linux_open_download](./screenshots/linux_open_download.png ':size=300')

Une authentification est requise :

![/authentication](./screenshots/authentication.png ':size=300')

Saisissez le mot de passe pour lancer l’installation :

<!-- Choose `Install` in the next screen: -->

![/linux_install_software](./screenshots/linux_install_software.png ':size=400')

Une fois l’installation terminée, accédez au programme depuis le menu de votre système en recherchant **_Jimber SASE_**.

![linux-search.png](./screenshots/linux-search.png ':size=300')

Au lancement du logiciel, l’icône Jimber de la barre d’état système apparaît en haut à droite de votre écran, indiquant que le **_Jimber SASE Service_** est en cours d’exécution.

![linux-tray-icon.png](./screenshots/linux-tray-icon.png ':size=200')

Cliquez sur l’icône Jimber de la barre d’état système et sélectionnez `Sign in`. Une page de navigateur s’ouvrira pour vous permettre de vous connecter.

> [!IMPORTANT]
> Si vous n’avez pas encore de compte, contactez votre administrateur réseau pour qu’il en configure un pour vous.

Une fois connecté et en ligne, un point vert apparaîtra sur l’icône de la barre d’état système pour le confirmer.

![linux-tray-logged-in.png](./screenshots/linux_signed_in.png ':size=200')

<!-- tabs:end -->

---

### L’icône Jimber de la barre d’état système ![](./screenshots/jimber_icon.png ':size=25')

Après vous être connecté, cliquez sur l’icône pour afficher ce menu :

![jimber_tray.png](./screenshots/jimber_tray.png ':size=250')

- `Security panel` : vous y trouverez une vue d’ensemble des services et de vos appareils. Vous trouverez des informations détaillées sur les services [ici](/./rules/services/services.md).
- Choisissez `Sign out` pour vous déconnecter de l’application. L’avertissement suivant s’affiche :

![logout.png](./screenshots/logout.png ':size=300')

- `Stealth mode` garantit que le trafic est envoyé via HTTP chiffré et permet d’établir des connexions VPN dans des environnements où elles seraient normalement bloquées, comme les points d’accès publics, les aéroports ou les pays soumis à une censure stricte d’Internet. Il fonctionne en déguisant le trafic VPN pour qu’il ressemble à du trafic Internet ordinaire, ce qui vous aide à contourner les restrictions du réseau. Cette fonctionnalité utilise normalement le port 51820.

    > [!ATTENTION]
    > Le **mode furtif** est disponible uniquement dans certaines situations où votre connexion est reconnue comme étant externe à l’environnement cloud Jimber SASE.

- `Disconnect` vous déconnecte de la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_**, mais vous restez connecté à votre compte.
- `Quit` ferme l’application.

### Détails des appareils utilisateur

Dans la vue d’ensemble des appareils utilisateur, vous pouvez déjà voir certaines propriétés :

- Système d’exploitation, indiqué par une icône de système d’exploitation rouge ou verte : ![](../../images/icons/icon_windows_os.png ':size=25'), ![](../../images/icons/icon_ubuntu_os.png ':size=20'), ![](../../images/icons/icon_apple_os.png ':size=20').
- Nom de l’appareil.
- Indique si l’isolation de l’appareil est active, désactivée ou non prise en charge.
- Adresse IP.
- Statut d’approbation.

> [!NOTE]
> La fonctionnalité « Approbation des appareils » de notre plateforme ajoute une couche supplémentaire de sécurité et de contrôle en exigeant une approbation administrative avant qu’un appareil puisse être ajouté au réseau. Ce processus garantit que seuls les appareils autorisés peuvent y accéder, contribuant ainsi à préserver l’intégrité et la sécurité du réseau.

![overview_userdevices.png](./screenshots/overview_userdevices.png ':size=800')

La vue d’ensemble vous permet également de voir quels appareils sont en ligne ou hors ligne :

- Un appareil utilisateur en ligne apparaît en haut de la liste dans la vue d’ensemble, avec une icône de système d’exploitation verte au début de sa ligne.
- Un appareil utilisateur hors ligne apparaît dans la vue d’ensemble avec une icône de système d’exploitation rouge au début de sa ligne.
- Un appareil mobile en ligne apparaît dans la vue d’ensemble avec une icône d’appareil mobile verte ![](../../images/icons/icon_mobile.png ':size=20') au début de sa ligne.
- Un appareil utilisateur nécessitant une mise à jour apparaît dans la vue d’ensemble avec un triangle d’avertissement jaune ![](../../images/icons/icon_deviceupdate.png ':size=20') avant l’icône de suppression ![](../../images/icons/icon_delete.png ':size=20') à la fin de sa ligne.

Cliquez sur la ligne correspondant à l’appareil utilisateur pour ouvrir une nouvelle fenêtre contenant plus de détails :

![user_device_info_details.png](./screenshots/user_device_info_details.png ':size=500')

L’onglet des logiciels affiche les antivirus et le pare-feu installés :

![user_device_info_software.png](./screenshots/user_device_info_software.png ':size=500')

L’onglet de sécurité affiche les politiques installées :

![user_device_info_security.png](./screenshots/user_device_info_security.png ':size=500')

> [!TIP]
> Toutes les informations peuvent être copiées à l’aide du bouton de copie ![](../../images/buttons/button_copy.png ':size=25') situé dans le coin supérieur droit.

### Filtrer les appareils utilisateur

Vous pouvez rechercher des appareils dans la liste à l’aide du champ de recherche en haut de la page. Cela vous permet de trouver et de gérer rapidement l’appareil recherché.

Saisissez des mots-clés dans le champ de recherche pour filtrer la liste des appareils.

À côté du champ de recherche se trouve une icône de filtre ![](../../images/icons/icon_filter.png ':size=20'). Cliquez dessus pour afficher les options de filtrage avancées, qui vous permettent de définir des conditions supplémentaires selon les trois éléments suivants :

- **Propriété** : menu déroulant dans lequel vous choisissez le champ à filtrer.
- **Type de correspondance** : menu déroulant qui vous permet de choisir comment comparer la valeur (`is`, `contains` ou `is not`).
- **Valeur** : saisissez ou sélectionnez la valeur à rechercher, selon la propriété sélectionnée.

![filter_userdevice.png](./screenshots/filter_userdevice.png ':size=400')

Pour ajouter plusieurs filtres, cliquez de nouveau sur l’icône de filtre ![](../../images/icons/icon_filter.png ':size=20'), puis cliquez sur le bouton `+`.

<!-- Once filters are applied:
- The results are updated to reflect your conditions.
- Active filters appear at the top of the page.
- You can remove filters individually by clicking the `X` next to each, or remove all at once by clicking the `Reset Filters` button. -->

> [!TIP]
> Vous pouvez actualiser la liste des appareils utilisateur en cliquant sur l’icône d’actualisation ![](../../images/icons/icon_reload.png ':size=20') en haut de la page.

### Supprimer un appareil utilisateur

Vous pouvez supprimer un appareil utilisateur en cliquant sur l’icône de suppression ![](../../images/icons/icon_delete.png ':size=20') sur sa ligne.

> [!WARNING]
> Lorsqu’un appareil actif est supprimé, il est immédiatement déconnecté de la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_**. Pour ajouter à nouveau l’appareil, l’utilisateur devra s’y connecter et, si cette option est activée, faire approuver l’appareil sur la **_*<span style="color: darkblue;">Plateforme Jimber SASE</span>*_**.

Un avertissement s’affichera avant la suppression de l’appareil :

![delete_device.png](./screenshots/delete_device.png ':size=400')
