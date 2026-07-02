# Consent foundation

This directory prepares the consent data model for a later consent interface.
It does not render a banner or activate analytics, advertising, marketing, or
newsletter technologies.

The consent record is versioned, locale-aware, and separates required purposes
from optional purposes. A future banner or preference center should use
`readConsent`, `updateConsent`, and `persistConsent`, and must prevent optional
technologies from loading until the relevant purpose is granted.
