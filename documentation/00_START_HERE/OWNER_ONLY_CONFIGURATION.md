# Items the developer cannot legitimately invent

The website itself must be built fully from this package. These are **production configuration**, not missing business strategy or copy:

| Item | Development fallback | Production release condition |
|---|---|---|
| Real production domain | local/staging URL with noindex | Owner-verified domain and DNS |
| Email sending provider | durable saved enquiries + admin queue in staging | Approved sender, DNS authentication, test delivery |
| CRM connection | adapter + secure queue and test records | Authorized account/token, owner-approved field mapping |
| Calendar booking | functional callback request form | Real booking provider and confirmed callbacks |
| Phone/WhatsApp/contact email | hide unconfirmed values, use contact form | Owner-approved contact channels |
| Legal privacy/terms | gated page templates, not publicly indexed | Reviewed and approved policies |
| Client proof, case studies and team photos | hide unverified proof | Specific permission and evidence |
| Payment processor | not needed to publish custom-quote enquiry site | Only if future checkout is approved |

Do not request or require any new website URL, repository or design file.
