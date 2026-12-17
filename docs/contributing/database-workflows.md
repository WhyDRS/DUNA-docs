---
sidebar_label: Database workflows
---

# WhyDRS database workflows

Start with the [current workflows in the database repository](https://github.com/WhyDRS/Database/actions) rather than assuming historical schedules or merge rules still apply. The database website provides an issuer and transfer-agent lookup, and the project accepts data and technical contributions.

The [2024 duplicate-record incident](https://github.com/WhyDRS/Database/issues/24#issuecomment-2547429255) is a useful design record: maintainers separated spreadsheet synchronization from SEC enrichment, and documented an issuer grouping based on CIK, ticker and company name rather than just one identifier. The link records behavior at that date, not a guarantee of today's schema or source precedence.

## Triage a data update

1. Identify the workflow, run date, and whether the discrepancy is in the public-facing website, the spreadsheet, or upstream SEC data.
2. Reproduce with the smallest public example and record issuer identifiers, source URLs, and expected versus observed results. Check the current workflow and schema before suggesting a fix to keys or merge precedence.
3. Review automation results on an isolated branch or fixture. Confirm it cannot duplicate an issuer, silently drop a known record, or overwrite a source-of-truth field; document behavior for differences in ticker or name.
4. Link a public run and reproducible test in the database repository. If logs contain secrets or protected data, report privately instead of pasting them here. Avoid editing live production data as a test.
