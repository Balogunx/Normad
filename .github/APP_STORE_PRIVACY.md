# App Store / Privacy summary for QR box

This file contains concise, submission-ready privacy metadata and short answers that can be used in App Store Connect and internal compliance checks. Targets: Apple App Store, GDPR (EU), CCPA (California), Google Play.

Short answers for App Store Connect (use these when filling "Data Collection" and "Privacy" forms):

- Data collected: Yes
- Data types collected:
  - Identifiers: Email (optional for link delivery), Device identifiers (anonymized) — Purpose: support and analytics.
  - Usage & Diagnostics: crash logs, anonymized analytics — Purpose: app stability and improvements.
  - Camera: required for scanning QR codes — Purpose: core functionality; images are NOT uploaded by default.
  - User-generated content: QR code text/data (stored locally unless user exports/shares).

- Data sharing: No selling of personal data. Third-party providers used: optional analytics/crash providers (e.g., Sentry, Plausible) — data minimized and anonymized. List actual providers you enable in Settings.

- Tracking: None by default. Any tracking/analytics is opt-in.

- Data retention: Local data retained until the user clears history. Analytics/crash logs retained per provider defaults; users can request deletion via contact email.

- Location: No precise location collection by default.

- Contact for privacy requests: support@qrbox.app

GDPR (EU) specific notes
- Lawful basis: Contract performance and legitimate interests for diagnostics. Users may request access, correction, or deletion by contacting support.
- Data transfers: If any third-party providers process data outside the EU, ensure appropriate transfer safeguards (standard contractual clauses) are in place.

CCPA (California) specific notes
- Categories of personal information collected: identifiers, usage data, device info, user-supplied content.
- Consumers' rights: Right to know, access, deletion, and opt-out of sale — QR box does not sell personal information by default.

Suggested App Store Connect copy (short):
- "QR box collects camera access to scan QR codes; email is optional for sending download links; anonymized analytics and crash logs are collected if you opt in. Data used to improve app performance and for support. Contact: support@qrbox.app."

If you need a jurisdiction-specific certificate or a more formal legal document, consult legal counsel or provide details and I can draft a formal policy tailored to your needs.
