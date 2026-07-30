#!/bin/bash
cd "$(dirname "$0")"

port=5173
for dir in */; do
  name="${dir%/}"
  echo "Starting $name on port $port..."
  (cd "$name" && npm install && npm run dev -- --port $port) > "/tmp/${name}.log" 2>&1 &
  port=$((port + 1))
done

echo ""
echo "All projects starting. Logs at /tmp/<project>.log"
echo "Press Ctrl+C to stop watching (background processes will keep running)."
wait
