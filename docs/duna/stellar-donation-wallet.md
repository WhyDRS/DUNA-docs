---
sidebar_label: Stellar donation wallet proposal
---

# Stellar donation wallet proposal

**Status: proposed, not accepting donations.** No address is published and no account, trustline, signer configuration, or payment was created. This would be a separate account owned and governed by the association. Its custody would not transfer ownership of any donor or related organization's funds.

## Approval before setup

- Record a governance decision confirming the account purpose, the three independent signing roles, custody and recovery policy, receipt and spending rules, reporting, and who may publish the address. Obtain the signers' consent through a verified channel.
- Review applicable accounting, donor privacy, restrictions, disclosures and legal obligations with the association's responsible officers before opening a donation channel. Do not promise tax treatment or redemption availability.
- Intended configuration: three independently controlled signers with weight 1, and low/medium/high thresholds of 2. The original account key must not remain a fourth effective signer if three separate keys are selected. Verify that future signer rotation and recovery require the intended quorum. Never distribute or publish secret keys.

## Testnet acceptance checks

Use disposable Testnet keys and a separate network configuration. [Stellar's signatures and multisig documentation](https://developers.stellar.org/docs/learn/fundamentals/transactions/signatures-multisig) and [Set Options fields](https://developers.stellar.org/docs/data/apis/horizon/api-reference/resources/operations/object/set-options) describe how weights and thresholds are evaluated.

| Check | Expected result |
| --- | --- |
| Read the funded account's signer list and thresholds from the ledger | Three effective signers, threshold 2 at all levels; no independent extra authority. |
| Try a payment and a signer change with one signer | The network rejects both. |
| Rehearse approval with each distinct two-signer pair | Each pair can authorize the agreed tests with current sequence and time bounds. |
| Verify asset and deposits | The trustline and test receipt use the intended Testnet asset, not a token chosen merely because its code is USDC. |
| Rehearse loss of one signer | The two remaining signers can review, authorize, and verify a rotation without disclosing private keys. |

## Separate Mainnet decision

Verify the correct Mainnet USDC asset **code and issuer** using [Circle's current list](https://developers.circle.com/stablecoins/usdc-contract-addresses). Check the required XLM reserves and fees for the account, signers and trustline using [the Stellar accounts documentation](https://developers.stellar.org/docs/learn/fundamentals/stellar-data-structures/accounts). Arrange review by all operators before disabling an initial signing key; doing so prematurely can lock the account. Use a small approved verification transfer only after Mainnet and donor controls are authorized. Publish an address only after governance, ledger, and receipt checks, with clear network and asset labels and a note that on-chain amounts and originating addresses are public.
