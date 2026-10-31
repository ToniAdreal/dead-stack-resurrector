#!/bin/sh
# Copy the tracked pre-commit hook into .git/hooks (git hooks are not tracked).
cp scripts/hooks/pre-commit .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
echo "pre-commit hook installed (npm test + npm run lint)"
