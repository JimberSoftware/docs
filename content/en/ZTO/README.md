# ![](../images/menu/menu_security.png ':size=28') Zero Trust Outbound

Zero Trust Outbound (ZTO) controls internet access for user devices, servers, and NIACs. When ZTO is enabled, outbound internet traffic from these endpoints is blocked unless an enabled outbound policy allows it.

Every company has a **Standard Internet** service for use in firewall policies, even if its plan excludes ZTO. The service defines common traffic such as HTTP, HTTPS, NTP, email, and ICMP. The service alone grants no access.

> [!IMPORTANT]
> Enabling ZTO changes the company from unrestricted endpoint internet access to policy-controlled access. Make sure the required outbound policies are enabled before users and devices need internet access.

> [!NOTE]
> Native-network internet access is controlled by its own outbound policies, independently of the ZTO setting. The automatic policies described on this page cover Users, Servers, and NIACs.

## What Is Created Automatically?

When you first enable ZTO, the platform reuses the service and its current rules for these outbound policies.

- **Standard Internet - Users**, with `All Users` as its source.
- **Standard Internet - Servers**, with `All Servers` as its source.
- **Standard Internet - NIACs**, with `All NIACs` as its source, on plans with Cloud Controller.

Each policy has `Internet` as its destination.

![Standard Internet policies](./screenshots/standard-internet-policies.png ':size=1000')

## Enable ZTO When Creating a Customer

Use this option when ZTO should be active as soon as a new customer is created.

1. Open **Customers** and click **+ Create new**.
2. Enter the customer details.
3. Select a plan that includes the **Zero Trust Outbound** module.
4. Turn on **Enable ZTO**.
5. Click **Create**.

![Enable ZTO during customer creation](./screenshots/enable-zto-during-customer-creation.png ':size=420')

The platform enables ZTO and the default outbound policies so the covered endpoints keep access to standard internet services.

> [!INFO]
> The **Enable ZTO** option is shown only when the selected plan includes the Zero Trust Outbound module. Selecting a plan without that module hides the option and leaves ZTO disabled.

## Enable ZTO for an Existing Customer

Use the company configuration when the customer already exists or ZTO was not enabled during customer creation.

1. Open the customer.
2. Go to **Company** > **Configuration**.
3. In the **Misc** section, turn on **Zero Trust Outbound**.
4. Confirm the Zero Trust Outbound warning.
5. Choose whether to keep **Allow internet** enabled.
    - Leave it on to create and enable the default policies.
    - Turn it off to create the policies without enabling them. Internet access stays blocked until you enable an appropriate outbound policy.
6. Click **Apply**.

![Enable ZTO in company configuration](./screenshots/enable-zto-in-company-configuration.png ':size=1000')

Turning ZTO off and on again preserves the service and policies, including any customizations.

> [!TIP]
> If ZTO is enabled without **Allow internet**, review the policies immediately and enable only the access the customer requires.

## Review and Adjust Internet Access

Open **Security** > **Policies** after enabling ZTO. From there, you can:

- Enable or disable each Standard Internet policy.
- Edit a policy to narrow its sources.
- Edit the Standard Internet service to change the allowed ports and protocols.
- Create additional outbound services and policies for more specific access.

See [Policies](/./rules/firewall-policies/firewall-policies.md) for instructions on creating and managing policies.

## Expected Access

| ZTO setting | Matching enabled outbound policy | Result                                                |
| ----------- | -------------------------------- | ----------------------------------------------------- |
| Off         | Not required for endpoint ZTO    | Endpoint internet access is not restricted by ZTO.    |
| On          | Yes                              | Traffic covered by the policy and service is allowed. |
| On          | No                               | Outbound internet traffic is blocked.                 |

If a user, server, or NIAC loses internet access after ZTO is enabled, verify that:

- The relevant outbound policy is enabled.
- The policy source includes the affected entity.
- The policy uses a service containing the required protocol and port.
- The policy destination is `Internet`.
