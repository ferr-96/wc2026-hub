# Lessons Log

When something goes wrong and gets fixed, the lesson goes here as a rule for next time.
Review at session start.

## Format
## [YYYY-MM-DD] <lesson title>
- **What happened:** description of the mistake
- **Root cause:** why it happened
- **Rule:** what to do differently next time

---

## [2026-05-19] grep -P not supported in Git Bash on Windows
- **What happened:** PII check script used `grep -P` (Perl regex), which silently fails on Git Bash for Windows, allowing PII columns through undetected
- **Root cause:** Git Bash ships with grep that doesn't support `-P` flag. The warning was printed but grep returned 0 (no match) instead of actually matching
- **Rule:** Always use POSIX-compatible `grep -E` (extended regex) or `grep -i` patterns in shell scripts. Never rely on `-P` flag for cross-platform scripts.
