# ![](../../images/menu/menu_domains.png ':size=25') Domains

Domains play a crucial role in the configuration process of your **_*<span style="color: darkblue;">Jimber SASE Platform</span>*_** settings. They provide the basis for setting up users and administrators, allowing efficient management of your network connections and changes.

> [!IMPORTANT]
> Start by registering all domains your organization currently uses. This is a necessary first step before creating users and administrative accounts.

For example, to create a user like _'k.janeway@odyssey.com'_, you must first register the _'odyssey.com'_ domain. This highlights the role of domains in setting up your network.

![domains.png](./screenshots/domains.png ':size=800')

### Create Domain

1. Select **+ Create new** and enter the domain, for example `example.com`.
2. Copy the **Name** and **Value** into a new TXT record at your DNS provider. If your provider automatically appends `example.com`, enter only `_jimber-verification` as the host.
3. Save the DNS record, then select **Create** in Jimber. If the record is not visible yet, wait for DNS to update and try again. You can remove the TXT record after Jimber adds the domain.

The verification value changes daily. Jimber accepts the current and previous day's values. If an older record has expired, reopen the form and publish the new value.

Partner setup also verifies the initial user's email domain. Superadmins can add domains and create partners directly without the TXT step.

![create_new_domain.png](./screenshots/create_domain.png ':size=350')

### Filter Domains

You can search the list of Domains using the search box at the top of the page. This helps you quickly find and manage the domain you're looking for.

Use the search box to enter keywords and filter the domain list.

> [!TIP]
> You can refresh the list of domains by pressing the refresh icon ![](../../images/icons/icon_reload.png ':size=20') at the top of the page.

### Delete Domain

Domains can be deleted by clicking on the delete icon ![](../../images/icons/icon_delete.png ':size=20') in their row.

> [!WARNING]
> A domain cannot be removed if there are users associated with it. Ensure to first disassociate all linked users from the domain under the [**_Users_**](/company/users/users.md) section.

You will receive a warning before the domain is permanently deleted:

![delete-domain.png](./screenshots/delete_domain.png ':size=350')

A warning appears in the top right corner if not all users have been deleted:

![warning.png](./screenshots/warning.png ':size=200')
