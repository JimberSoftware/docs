# ![](../images/menu/menu_monitoring.png ':size=25') Monitoring

Monitor network activity, inspect packets, review web filtering events, and track application authentication to gain insight into network security and user activity.

<!-- tabs:start -->

### **Activity**

Here you find an overview of all activity on the network. Options are `create`, `update`, and `delete`.

![recent_activity.png](./screenshots/recent_activity.png ":size=700")

##### Details of an activity

Clicking on the corresponding strip of a activity opens a window with the activity information.

![activity_details.png](./screenshots/activity_details.png ":size=400")

##### Sorting the Activity list

You can sort the list alphabetically by any listed field: type, created at, actor. 

##### Filter the Activity list

You can search the list using the search box at the top of the page. 

Use the search box to enter keywords and filter the activity list.

Next to the search box, there is a filter icon ![](../images/icons/icon_filter.png ':size=20'). When clicked, it reveals advanced filtering options where you can define additional conditions based on the following three elements:

- **Property**: A dropdown menu where you choose the field to filter on.
- **Match type**: A dropdown that allows you to select how to match the value (`is`, `contains`, or `is not`).
- **Value**: Enter or select the value to match, depending on the selected property.

![act_monitoring_filter.png](./screenshots/act_monitoring_filter.png ':size=500')

To add multiple filters you can press the filter icon ![](../images/icons/icon_filter.png ':size=20') again and then press the `+` button.

Active filters appear at the top of the page:

![active_filters.png](./screenshots/active_filters_act.png ':size=700')

> [!TIP]
> You can refresh the list by pressing the refresh icon ![](../images/icons/icon_reload.png ':size=20') at the top of the page.


### **Packet Inspection**

Packet inspection is the process of examining data packets as they travel across a network to determine their contents. This allows devices like firewalls to detect and block threats like malware, identify specific applications, or manage traffic flow more effectively. 

![packet_inspection.png](./screenshots/packet_inspection.png ":size=700")

>[!ATTENTION]
>For the moment, you can only monitor *_dropped_* packets. 


##### Sorting the Packet Inspection list

You can sort the list alphabetically by any listed field: timestamp, action, source, source type, destination, destination type, protocol. 

##### Filter the Packet Inspection list

You can search the list using the search box at the top of the page. 

Use the search box to enter keywords and filter the packet inspection list.

Next to the search box, there is a filter icon ![](../images/icons/icon_filter.png ':size=20'). When clicked, it reveals advanced filtering options where you can define additional conditions based on the following three elements:

- **Property**: A dropdown menu where you choose the field to filter on.
- **Match type**: A dropdown that allows you to select how to match the value (`is`, `contains`, or `is not`).
- **Value**: Enter or select the value to match, depending on the selected property.

![pi_monitoring_filter.png](./screenshots/pi_monitoring_filter.png ':size=500')

To add multiple filters you can press the filter icon ![](../images/icons/icon_filter.png ':size=20') again and then press the `+` button.

Active filters appear at the top of the page:

![active_filters.png](./screenshots/active_filters_pi.png ':size=700')


> [!TIP]
> You can refresh the list by pressing the refresh icon ![](../images/icons/icon_reload.png ':size=20') at the top of the page.



### **Web Filter Monitoring**

Web Filter Monitoring is the continuous observation and analysis of a Domain Name System to ensure domain name resolution is reliable, fast, and secure. This process checks that DNS consistently translates domain names into IP addresses without delays, errors, or malicious changes, which is crucial for maintaining website availability and security. 

![dns_monitoring.png](./screenshots/dns_monitoring.png ":size=700")

##### Sorting the Web Filter Monitoring list

You can sort the list alphabetically by any listed field: hostname, device type, type, action, content category, address, timestamp.

##### Filter the Web Filter Monitoring list

You can search the list using the search box at the top of the page. 

Use the search box to enter keywords and filter the web filter monitoring list.

Next to the search box, there is a filter icon ![](../images/icons/icon_filter.png ':size=20'). When clicked, it reveals advanced filtering options where you can define additional conditions based on the following three elements:

- **Property**: A dropdown menu where you choose the field to filter on.
- **Match type**: A dropdown that allows you to select how to match the value (`is`, `contains`, or `is not`).
- **Value**: Enter or select the value to match, depending on the selected property.

![dns_monitoring_filter.png](./screenshots/dns_monitoring_filter.png ':size=500')

To add multiple filters you can press the filter icon ![](../images/icons/icon_filter.png ':size=20') again and then press the `+` button.

Active filters appear at the top of the page:

![active_filters.png](./screenshots/active_filters_DNS.png ':size=700')


> [!TIP]
> You can refresh the list by pressing the refresh icon ![](../images/icons/icon_reload.png ':size=20') at the top of the page.


### **App Authentication**

The App Authentication view gives you real-time visibility into who is accessing your connected applications, which authentication protocols are being used, and whether those sign-in attempts succeeded or were blocked.


#### Sign-in Activity

Under the Sign-in Activity tab, each row represents an authentication attempt to a Single Sign-On (SSO) integrated application.

![sign_in_activity.png](./screenshots/sign_in_activity.png ":size=700")


##### How to Read the Columns


| Column | Description | Example from Table |
| :--- | :--- | :--- |
| **Time** | The exact date and time the authentication attempt occurred. | `Oct 19, 2026 5:52:34 PM` |
| **Application** | The name of the integrated application the user attempted to access. | `StageBench BookStack OIDC` |
| **Protocol** | The authentication standard used to verify the sign-in request (e.g., `OIDC` or `SAML`). | `OIDC` |
| **User** | The email address or identifier of the user attempting to sign in. Shows `Not identified` if authentication failed before the user could be verified. | `qa-client@stagebench.test` |
| **Event** | A specific description of what occurred during the authentication flow. | `OIDC authorization completed` |
| **Outcome** | The final result of the sign-in attempt:<br>• **Success:** Authentication succeeded and access was granted.<br>• **Denied:** Access was blocked due to policy rules, missing permissions, or invalid credentials.<br>• **Failure:** The authentication flow failed due to a technical error, misconfiguration, or incomplete login. | `Success` |



##### How to Interpret the Example Data

Looking at the log entries in the table, you can distinguish between normal user logins, policy blocks, and configuration or user errors:

- Successful Login (Success):
  
  At 5:52:34 PM, qa-client@stagebench.test successfully logged into StageBench BookStack OIDC (OIDC authorization completed).

- Blocked Access (Denied):
  
  At 5:39:55 PM and 5:41:31 PM, mathias.deweerdt@jimber.io attempted to sign in via SAML, resulting in SAML sign-in failed with an outcome of Denied. This typically means the user is not assigned to the application or does not meet a required access policy.

- Incomplete or Failed Flow (Failure):
  
  At 5:48:57 PM, an OIDC login failed (OIDC authorization failed) with the user listed as Not identified. This usually occurs when a user abandons the login screen, enters invalid details before identity resolution, or encounters an SSO configuration mismatch.

##### Filter the Sign-in Activity List

You can search the list using the search box at the top of the page. 

Use the search box to enter keywords and filter the Sign-in Activity List.

Next to the search box, there is a filter icon ![](../images/icons/icon_filter.png ':size=20'). When clicked, it reveals advanced filtering options where you can define additional conditions based on the following three elements:

- **Property**: A dropdown menu where you choose the field to filter on.
- **Match type**: A dropdown that allows you to select how to match the value (`equals`, or `NOT`).
- **Value**: Enter or select the value to match, depending on the selected property.

![sign_in_activity_filter.png](./screenshots/sign_in_activity_filter.png ':size=500')

To add multiple filters you can press the filter icon ![](../images/icons/icon_filter.png ':size=20') again and then press the `+` button.

Active filters appear at the top of the page:

![active_filters_sign_in.png](./screenshots/active_filters_sign_in.png ':size=700')


> [!TIP]
> You can refresh the list by pressing the refresh icon ![](../images/icons/icon_reload.png ':size=20') at the top of the page.


#### Authentication Events

While Sign-in Activity summarizes final login results, the Authentication Events tab provides a granular, step-by-step audit trail of the entire authentication lifecycle.

![authentication_events.png](./screenshots/authentication_events.png ":size=700")


Each row logs an individual protocol step—such as receiving an initial authentication request, issuing a SAML assertion, or completing an OIDC authorization—allowing you to trace exactly how a sign-in flow progressed.

##### How to Read the Columns


| Column | Description | Example from Table |
| :--- | :--- | :--- |
| **Time** | The exact date and time the authentication step occurred. | `Oct 19, 2026 5:41:56 PM` |
| **Application** | The integrated application involved in the authentication flow. | `StageBench BookStack SAML` |
| **Protocol** | The authentication protocol used for the step (`OIDC` or `SAML`). | `SAML` |
| **User** | The email address of the authenticated user. Displays `Not identified` during early protocol steps before the user's identity has been verified. | `qa-client@stagebench.test` |
| **Event** | The specific protocol action recorded during the flow (e.g., `SAML request accepted`, `SAML assertion issued`, `OIDC authorization completed`). | `SAML assertion issued` |
| **Outcome** | The result of that individual step:<br>• **Success:** The protocol step completed without errors.<br>• **Failure:** The step encountered a technical error, misconfiguration, or aborted flow. | `Success` |



##### How to Interpret the Example Data

Because Authentication Events breaks a login down into individual steps, a single user sign-in often generates multiple rows:
1. Initial Request (5:41:45 PM):

  An application initiates a login, logging SAML request accepted with an outcome of `Success`. Because the user has not logged in yet at this stage, User displays as `Not identified`.

2. Identity Verification & Assertion (5:41:56 PM):

  Once the user successfully authenticates, the system logs SAML assertion issued and populates the User column (qa-client@stagebench.test).

3. Aborted or Failed Flows (5:48:57 PM):

  If a flow fails before the user's identity is confirmed (such as OIDC authorization failed), the Outcome is marked as `Failure` and User remains `Not identified`.


##### Filter the Authentication Events List

You can search the list using the search box at the top of the page. 

Use the search box to enter keywords and filter the Authentication Events List.

Next to the search box, there is a filter icon ![](../images/icons/icon_filter.png ':size=20'). When clicked, it reveals advanced filtering options where you can define additional conditions based on the following three elements:

- **Property**: A dropdown menu where you choose the field to filter on.
- **Match type**: A dropdown that allows you to select how to match the value (`equals`, or `NOT`).
- **Value**: Enter or select the value to match, depending on the selected property.

![sign_in_activity_filter.png](./screenshots/sign_in_activity_filter.png ':size=500')

To add multiple filters you can press the filter icon ![](../images/icons/icon_filter.png ':size=20') again and then press the `+` button.

Active filters appear at the top of the page:

![authentication_events_filter.png](./screenshots/authentication_events_filter.png ':size=700')


> [!TIP]
> You can refresh the list by pressing the refresh icon ![](../images/icons/icon_reload.png ':size=20') at the top of the page.


  <!-- tabs:end -->