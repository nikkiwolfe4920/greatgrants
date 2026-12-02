#!/usr/bin/env bash
# PreToolUse guard: Figma WRITE tools may only touch the one file key passed as $1.
# Reads the hook JSON from stdin; blocks (exit 2) if the allowed key isn't in the tool input.
ALLOWED_KEY="$1"
INPUT="$(cat)"
TOOL="$(printf '%s' "$INPUT" | grep -o '"tool_name"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed 's/.*"\([^"]*\)"$/\1/')"
if [ "$TOOL" = "mcp__Figma__create_new_file" ]; then
  echo "Blocked: creating new Figma files is not allowed for this agent." >&2; exit 2
fi
if printf '%s' "$INPUT" | grep -q "$ALLOWED_KEY"; then exit 0; fi
echo "Blocked: this agent may only write to Figma file $ALLOWED_KEY. Pass that fileKey." >&2
exit 2
