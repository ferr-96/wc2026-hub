#!/bin/bash
# Pre-commit hook: fail if Prisma schema contains PII column names in model definitions.
# This is a safety net — the data model is PII-free by contract.

SCHEMA="prisma/schema.prisma"

if [ ! -f "$SCHEMA" ]; then
  echo "No Prisma schema found at $SCHEMA — skipping PII check."
  exit 0
fi

PII_KEYWORDS="name|email|phone|address|dob|birthday|passport|ic|nric|ssn|first_name|last_name|mobile|date_of_birth"

if grep -iE "^[[:space:]]+(${PII_KEYWORDS})[[:space:]]" "$SCHEMA"; then
  echo ""
  echo "❌ PII COLUMN DETECTED in $SCHEMA"
  echo "This database is PII-free by contract. Player identity = opaque player_id only."
  echo "If you need PII, STOP and surface to Ferr."
  echo ""
  exit 1
fi

echo "✅ PII check passed — no PII columns found in schema."
exit 0
