# Postures


### Posture Events

Posture events are telemetry records or system notifications that indicate a change in the overall security state (security posture) of an environment, asset, or organization.
Unlike traditional security events—which log active threats, anomalies, or malicious behaviors (such as a brute-force login attempt)—posture events track configuration states, exposure, compliance, and preventive readiness.

![posture_events.png](./screenshots/posture_events.png ':size=800')



##### How to Read the Columns



| Column | Description | Example from Table |
| :--- | :--- | :--- |
| **Timestamp** | The exact date and time the posture check was evaluated and logged. | `Nov 2, 2026 2:43:47 PM` |
| **Device** | The hostname or unique identifier of the endpoint being evaluated. | `DESKTOP-GGIFL0K` |
| **Device Type** | The category of the asset (e.g., User Device, Server, Mobile). | `User Device` |
| **Posture Policy** | The specific security rule or check applied to the device. | `User Is Local Administrator` |
| **Group** | The organizational group or directory segment the device belongs to. | `autoentra` |
| **Reported Value** | The actual state or setting detected on the device during the check. | `True` *(meaning the user currently has local admin rights)* |
| **Status** | Whether the **Reported Value** satisfies your security policy requirements:<br>• **Compliant:** The device meets the policy rule.<br>• **Non-Compliant:** The device violates the policy rule and may pose a security risk. | `Non-Compliant` |



##### How to Interpret the Example Data

Looking at the log entries in the table, you can track how a device's security state changes over time:
1. Initial Compliant State (1:47:20 PM):
DESKTOP-GGIFL0K is checked against the User Is Local Administrator policy. The reported value is True, and the status is Compliant (under the policy settings active at that moment).

2. Policy Violation / Drift (2:43:28 PM onward):
Subsequent checks show the same device and reported value (True), but the status changes to Non-Compliant. This typically happens when either the policy requirements are tightened (e.g., local admin rights are no longer permitted for the autoentra group) or a device configuration falls out of compliance.

### Device Compliance

Device compliance means that a device meets the security requirements of the **_<span style="color: darkblue;">Jimber SASE Platform</span>_**. This can apply to servers, laptops, smartphones, and tablets.

For example, a device may be considered compliant if:
- Its operating system is up to date.
- Antivirus or other security software is active.
- Its storage is encrypted, for example with BitLocker.
- A screen lock with a PIN or password is enabled.
- It has not been rooted or jailbroken.

A device management system checks these requirements. If a device is non-compliant, access to company data may be restricted or blocked.

![device_compliance.png](./screenshots/device_compliance.png ':size=800')


| Kolom | Betekenis |
|---|---|
| **Device: Mac** | Name of the device |
| **Type: User device** | It concerns a user device. |
| **Platform: desktop-darwin-arm** | A Mac with macOS on a ARM-processor. |
| **Postures: 0 / 1** | 0 of 1 security check has succeeded. |
| **Status: Non-Compliant** | The device doesn't meet the set security conditions. |