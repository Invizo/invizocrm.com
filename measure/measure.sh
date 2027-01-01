#!/usr/bin/env bash
# Installs InvizoCRM on a clean Ubuntu machine that has only so much memory left, and writes down what it needed.
# Use: measure.sh <image|build> <GB of memory>. The numbers on the pages come from here. Runs on a throwaway machine only.
set -euo pipefail
way=$1 gb=$2
out=$PWD/result-$way-$gb.txt
: > "$out"
say() { echo "$*" | tee -a "$out"; }
now() { date +%s; }

say "way: $way"
say "machine: $(. /etc/os-release; echo "$PRETTY_NAME"), $(nproc) vCPU, $(free -m | awk '/^Mem/{print $2}') MB before the squeeze"
say "docker: $(docker version --format '{{.Server.Version}}'), compose $(docker compose version --short)"

# Memory that huge pages hold is gone for everybody else, so the rest behaves like a smaller server.
sudo swapoff -a || true
sync; echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null
total=$(awk '/^MemTotal/{print $2}' /proc/meminfo)
pages=$(( (total - gb * 1048576) / 2048 ))
echo "$pages" | sudo tee /proc/sys/vm/nr_hugepages >/dev/null
held=$(awk '/^HugePages_Total/{print $2 * 2048}' /proc/meminfo)
left=$(( (total - held) / 1024 ))
say "memory left for the system and InvizoCRM: $left MB, no swap"
used() { awk -v held="$held" '/^MemTotal/{t=$2}/^MemAvailable/{a=$2}END{print int((t-held-a)/1024)}' /proc/meminfo; }
say "used by the system before the start: $(used) MB"
peak=$(mktemp); echo 0 > "$peak"
( while sleep 1; do u=$(used); [ "$u" -gt "$(cat "$peak")" ] && echo "$u" > "$peak"; done ) & watcher=$!
trap 'kill $watcher 2>/dev/null || true' EXIT
top() { say "  highest memory use of the whole machine: $(cat "$peak") MB"; echo 0 > "$peak"; }

disk() { df -BM --output=used / | tail -1 | tr -d ' M'; }
before=$(disk)
git clone --quiet --depth 1 https://github.com/Invizo/invizocrm.git crm
cd crm
say "code: $(git rev-parse --short HEAD)"
./bin/setup

start=$(now)
if [ "$way" = image ]; then
  docker pull -q ghcr.io/invizo/invizocrm:main
  docker tag ghcr.io/invizo/invizocrm:main invizocrm:local
  say "image fetched in $(( $(now) - start )) s"
  docker compose up -d --wait --no-build --quiet-pull
else
  docker compose build --quiet || { say "THE BUILD FAILED"; top; sudo dmesg | grep -i 'out of memory' | tail -3 | tee -a "$out"; exit 1; }
  say "image built in $(( $(now) - start )) s"
  top
  docker compose up -d --wait --quiet-pull
fi
say "ready after $(( $(now) - start )) s"
top
say "disk used by the code, images and empty database: $(( $(disk) - before )) MB"
say "size of the app image: $(docker image inspect invizocrm:local --format '{{.Size}}' | awk '{print int($1/1e6)}') MB unpacked"

site=http://localhost:4700
link=$(docker compose exec -T app pnpm --silent setup:admin | grep -oE 'https?://[^ ]+')
token=${link##*token=}
post() { curl -sS -b jar -c jar -H "Origin: $site" -H 'Content-Type: application/json' "$@"; }
post -f "$site/api/setup" -d "{\"token\":\"$token\",\"name\":\"Ada Boss\",\"email\":\"ada@example.com\",\"password\":\"harbour-lamp-paper-41\",\"workspace\":{\"name\":\"Example agency\",\"timeZone\":\"Europe/London\",\"country\":\"GB\",\"currency\":\"GBP\",\"areaUnit\":\"sqft\"}}" >/dev/null
post -f "$site/api/auth/sign-in/email" -d '{"email":"ada@example.com","password":"harbour-lamp-paper-41"}' >/dev/null
post -f -X POST "$site/api/workspace/examples" -d '{}' >/dev/null
say "admin account and example records: made"
say "memory after the start:"
docker stats --no-stream --format '  {{.Name}} {{.MemUsage}}' | sort | tee -a "$out"

# 600 page views, ten at a time, as if the whole office opened lists at once.
cookies=$(awk '!/^# /&&NF>5{sub(/^#HttpOnly_/,"");printf "%s=%s; ",$6,$7}' jar)
start=$(now)
for n in $(seq 1 100); do for page in today leads properties deals calendar contacts; do echo "$site/$page"; done; done |
  xargs -P 10 -n 1 curl -s -o /dev/null -w '%{http_code} %{time_total}\n' -H "Cookie: $cookies" > times.txt
say "600 pages, ten at a time: $(( $(now) - start )) s, answers $(awk '{print $1}' times.txt | sort | uniq -c | tr -s ' ' | tr '\n' ',')"
sort -k2 -n times.txt | awk '{t[NR]=$2}END{printf "  half within %.2f s, 95 of 100 within %.2f s\n", t[int(NR*.5)], t[int(NR*.95)]}' | tee -a "$out"
top
say "memory after the page views:"
docker stats --no-stream --format '  {{.Name}} {{.MemUsage}}' | sort | tee -a "$out"

# An AI app adds a lead.
post -f -X PUT "$site/api/apps/access" -d '{"allowed":true,"roleIds":[]}' -o access.json || { say "access: $(cat access.json 2>/dev/null)"; }
post "$site/api/apps/connections" -d '{"name":"My desk app","days":7,"mayChange":true}' -o key.json || true
say "key: $(sed -E 's/invizo_app_[A-Za-z0-9_-]+/invizo_app_.../g' key.json | head -c 300)"
key=$(grep -oE 'invizo_app_[A-Za-z0-9_-]+' key.json | head -1 || true)
if [ -n "$key" ]; then
  mcp() { curl -sS "$site/mcp" -H "Authorization: Bearer $key" -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' -H 'MCP-Protocol-Version: 2025-06-18' -d "$1" | sed 's/^data: //'; echo; }
  mcp '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' > tools.txt
  say "MCP functions: $(grep -oE '"name":"[a-z_]+","title"' tools.txt | cut -d'"' -f4 | tr '\n' ' ')"
  for call in \
    '{"name":"add_lead","arguments":{"name":"Maria Santos","email":"maria@example.com","wants":"BUY","budget":450000,"areas":["Harbour"],"message":"Looking for three bedrooms near the harbour."}}' \
    '{"name":"search_records","arguments":{"type":"lead","query":"Maria Santos"}}' \
    '{"name":"delete_lead","arguments":{"id":"x"}}'; do
    say "MCP call: $call"
    mcp "{\"jsonrpc\":\"2.0\",\"id\":3,\"method\":\"tools/call\",\"params\":$call}" > answer.txt
    say "MCP answer: $(grep -v '^event:' answer.txt | tr -d '\n' | cut -c1-3000)"
  done
fi

start=$(now); ./bin/backup backups/first >/dev/null 2>backup.log || cat backup.log | tee -a "$out"
say "backup: $(( $(now) - start )) s, $(du -sm backups/first | cut -f1) MB: $(ls backups/first | tr '\n' ' ')"
docker compose down -v --timeout 20 >/dev/null 2>&1
start=$(now)
./bin/restore backups/first > restore.log 2>&1 || { tail -20 restore.log | tee -a "$out"; }
docker compose up -d --wait --no-build >/dev/null 2>&1
say "restore into an empty installation and start: $(( $(now) - start )) s"
say "sign-in after the restore: $(post -o /dev/null -w '%{http_code}' "$site/api/auth/sign-in/email" -d '{"email":"ada@example.com","password":"harbour-lamp-paper-41"}')"
say "leads after the restore: $(docker compose exec -T db psql -U invizo -d invizocrm -qtAc 'SELECT count(*) FROM "Lead"')"
top
