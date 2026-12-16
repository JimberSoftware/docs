# ![](../../images/menu/menu_webfiltering.png ':size=28') DNS Filtering

DNS Filtering allows you to control and manage which websites a specific group can access on the network. You can block categories of content such as adult content, fake news, gambling, malware/adware, and social media.

Additionally, you can configure time-based restrictions, not only for specific hours of the day but also for certain days of the week. This allows you to tailor access more precisely, restricting content only during certain hours or on specific weekdays.

Traffic to blocked sites can be monitored, providing insights into which users attempted to access restricted content. You can further customize DNS filtering by using a blocklist to block specific sites or an allowlist to permit access to certain websites. All of these settings are configurable per group, so you can apply different rules based on the needs of each group within your network.

DNS Filtering uses regularly updated lists per category to ensure that new threats and unwanted content are automatically detected and blocked as they emerge.

![Screenshot of the DNS Filtering page](./screenshots/webfiltering.png ':size=800')

> [!WARNING]
> DNS filtering will only be applied if _DNS Override_ **and/or** _SSL Inspection_ is enabled for the chosen group. Without either one, filtering rules won’t be applied.

![dns_override_ssl_inspection.png](./screenshots/dns_override_ssl_inspection.png ':size=300')

### Configure DNS Filtering

To set up DNS filtering for a group, follow these steps:

1. **Select a Group**: Start by selecting the group you want to configure filtering rules for.

> [!INFO]
> If a user belongs to multiple groups with conflicting DNS filtering rules, blocking takes precedence over allowing. This means that if one group blocks a site and another allows it, the site will be blocked for that user.

2. **Block Categories**: Choose and block specific content categories (e.g., adult content, malware, gambling) to restrict access for the selected group. Use the corresponding toggle to enable or disable each category.

    ![block.png](./screenshots/block.png ':size=350')

3. **Manage Websites**:
    - **Blocklist**: Add specific websites you want to block by entering their URLs into the blocklist. Click + to add an additional website. A time slot can be configured:

        ![blocklist.png](./screenshots/blocklist.png ':size=350')

    - **Allowlist**: Add trusted websites to the allowlist to ensure they remain accessible, even if they belong to a blocked category. Here also, websites can be added and a time slot can be configured.

        ![allowlist.png](./screenshots/allowlist.png ':size=350')

    - **Remove Websites**: To remove a website from either list, click the red trash bin icon ![](../../images/icons/icon_delete.png ':size=15') next to the website name.

<!-- 4. **Time-based Rules**: Set time-based rules to control access (block) to certain sites during specific time slots. Click the clock icon to define when the restrictions should apply. The schedule can be set per day and with multiple time slots. Click + to add an additional time slot:

    ![weekly_schedule.png](./screenshots/weekly_schedule.png ':size=350')

   To delete a time slot, click the recycle bin ![](../../images/icons/icon_delete.png ':size=15') next to the time slot you want to delete.  -->


4. **Monitor Traffic**: You can also monitor traffic to the blocked or allowed websites to track usage patterns and ensure that the filtering rules are being followed. Use the corresponding toggle to enable or disable each category.

    ![monitor.png](./screenshots/monitor.png ':size=350')

5. **Activate Changes** by clicking the `➢ Submit` button. The rules become active.

> [!WARNING]
> Always double-check the rules before submitting to ensure the configuration is correct. If you make changes you don’t want to keep, use the `Clear changes` button to revert to the previously saved version.

> [!INFO]
> If there are any unsaved changes leaving the page, a warning message will appear.
>
> ![Screenshot of the unsaved changes warning](../../images/notifications/unsaved_changes.png ':size=300')
