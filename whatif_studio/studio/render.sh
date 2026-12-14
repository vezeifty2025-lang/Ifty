#!/bin/bash
# usage: render.sh vid
V=$1; cd /home/claude/otl
END=$(python3 -c "import json;print(json.load(open('v3/$V/timeline.json'))['end'])")
N=$(python3 -c "print(int(($END+2.2)*24))")
mkdir -p v3/$V/fr
T=$(python3 -c "print(','.join(f'{i/24:.4f}' for i in range($N)))")
node shot3.mjs $V "$T" v3/$V/fr/f > v3/$V/render.log 2>&1
echo done $V $N
