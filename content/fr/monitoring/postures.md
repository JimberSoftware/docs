# Postures


### Événements de posture

Les événements de posture sont des enregistrements de télémétrie ou des notifications système qui indiquent un changement de l’état de sécurité global (posture de sécurité) d’un environnement, d’un actif ou d’une organisation.
Contrairement aux événements de sécurité traditionnels, qui consignent les menaces actives, les anomalies ou les comportements malveillants (comme une tentative de connexion par force brute), les événements de posture suivent les états de configuration, l’exposition, la conformité et le niveau de préparation préventive.

![posture_events.png](./screenshots/posture_events.png ':size=800')



##### Comment lire les colonnes



| Colonne | Description | Exemple du tableau |
| :--- | :--- | :--- |
| **Horodatage** | La date et l’heure exactes auxquelles le contrôle de posture a été évalué et consigné. | `Nov 2, 2026 2:43:47 PM` |
| **Appareil** | Le nom d’hôte ou l’identifiant unique du point de terminaison évalué. | `DESKTOP-GGIFL0K` |
| **Type d’appareil** | La catégorie de l’actif (par ex. appareil utilisateur, serveur, appareil mobile). | `User Device` |
| **Politique de posture** | La règle de sécurité ou le contrôle spécifique appliqué à l’appareil. | `User Is Local Administrator` |
| **Groupe** | Le groupe organisationnel ou le segment d’annuaire auquel appartient l’appareil. | `autoentra` |
| **Valeur signalée** | L’état ou le paramètre réellement détecté sur l’appareil lors du contrôle. | `True` *(signifie que l’utilisateur dispose actuellement de droits d’administrateur local)* |
| **Statut** | Indique si la **Valeur signalée** respecte les exigences de votre politique de sécurité :<br>• **Conforme :** l’appareil respecte la règle de la politique.<br>• **Non conforme :** l’appareil enfreint la règle de la politique et peut présenter un risque de sécurité. | `Non-Compliant` |



##### Comment interpréter les exemples de données

En examinant les entrées du journal dans le tableau, vous pouvez suivre l’évolution de l’état de sécurité d’un appareil au fil du temps :
1. État initial conforme (1:47:20 PM) :
DESKTOP-GGIFL0K est contrôlé selon la politique User Is Local Administrator. La valeur signalée est True et le statut est Conforme (selon les paramètres de la politique en vigueur à ce moment-là).

2. Violation de la politique / dérive (à partir de 2:43:28 PM) :
Les contrôles suivants indiquent le même appareil et la même valeur signalée (True), mais le statut devient Non conforme. Cela se produit généralement lorsque les exigences de la politique sont renforcées (par ex. les droits d’administrateur local ne sont plus autorisés pour le groupe autoentra) ou que la configuration d’un appareil n’est plus conforme.

### Conformité des appareils

La conformité d’un appareil signifie qu’il respecte les exigences de sécurité de la **_<span style="color: darkblue;">Plateforme Jimber SASE</span>_**. Cela peut s’appliquer aux serveurs, aux ordinateurs portables, aux smartphones et aux tablettes.

Par exemple, un appareil peut être considéré comme conforme si :
- Son système d’exploitation est à jour.
- L’antivirus ou un autre logiciel de sécurité est actif.
- Son stockage est chiffré, par exemple avec BitLocker.
- Un verrouillage de l’écran par code PIN ou mot de passe est activé.
- Il n’a pas été rooté ou débridé.

Un système de gestion des appareils vérifie ces exigences. Si un appareil n’est pas conforme, l’accès aux données de l’entreprise peut être restreint ou bloqué.

![device_compliance.png](./screenshots/device_compliance.png ':size=800')


| Colonne | Signification |
|---|---|
| **Device: Mac** | Nom de l’appareil |
| **Type: User device** | Il s’agit d’un appareil utilisateur. |
| **Platform: desktop-darwin-arm** | Un Mac équipé de macOS sur un processeur ARM. |
| **Postures: 0 / 1** | 0 contrôle de sécurité sur 1 a réussi. |
| **Status: Non-Compliant** | L’appareil ne respecte pas les conditions de sécurité définies. |
