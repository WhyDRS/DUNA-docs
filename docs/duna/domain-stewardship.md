---
sidebar_label: Domain stewardship
---

# Domain stewardship proposal

**Status: proposed.** No registrar has been selected and no domains, DNS records or billing roles have been changed. The goal is institutional ownership with named team access, not a shared master login.

## Scope and choice

Start with a private inventory of registered domains and dependent services. `whydrs.org` is a registered domain; `www.whydrs.org`, `dao.whydrs.org` and `database.whydrs.org` are service names, not separate registrar transfers. Inventory all remaining association domains and verify the registrar, registrant, renewal date, nameservers, delegations, DNSSEC, mail, and the person responsible for each. Do not publish the inventory's credentials or contact details.

Prefer one organization-owned registrar account if the provider supports separately authenticated members, least-privilege roles, strong MFA, auditable changes, and documented recovery. Keep registrar access, DNS editing and billing separate where the service allows it. Have at least two named administrators and organize registrar recovery through a securely controlled channel that still works if the domain's email stops. Use organizational billing only after approval; payment options alone do not decide which provider to choose.

## Migration checklist

1. Confirm legal registrant, scope, delegated roles, recovery controls, pricing, and who can approve changes. Test inviting, limiting, and revoking access using an appropriate test domain or sandbox before a production move.
2. Record existing nameservers, DNSSEC DS state and DNS records, including web, MX, SPF, DKIM, DMARC, redirects and delegated subdomains. Keep the authoritative DNS provider unchanged during the registrar transfer whenever possible.
3. Check expiry, transfer eligibility, and any hold with the current and receiving registrars. Read the [ICANN transfer policy](https://www.icann.org/en/contracted-parties/accredited-registrars/resources/domain-name-transfers/policy) and [registrant FAQ](https://www.icann.org/resources/pages/name-holder-faqs-2017-10-10-en). Do not combine registrant changes, nameserver migrations, and registrar transfer without checking how each affects locks and DNSSEC.
4. After explicit association authorization, pilot one lower-impact registration at a time. Exchange authorization codes only through the approved private workflow. Do not make simultaneous zone changes. Coordinate with the current DNS operator if the registrar also provides DNS and would terminate hosting on transfer.
5. Verify registration, registrar lock, renewal and expiry, authoritative DNS and DNSSEC, HTTPS, mail and affected subdomains. Stop the next transfer on any discrepancy. A completed transfer may not be immediately reversible; keep existing DNS operating and plan service restoration with the two providers, not an assumed instant transfer back.
6. Document the public service status and review access regularly. Remove historical access only after verification and record any exceptions.

Do not submit registrar transfers, reveal recovery material, or collect account passwords through this repository.
