#!/bin/bash
V=$1; S=$2; cd /home/claude/otl
END=$(python3 -c "import json;print(json.load(open('v3/$V/timeline.json'))['end'])")
N=$(python3 -c "print(int(($END+2.2)*24))")
mkdir -p v3/$V/fr v3/$V/tmp; rm -f v3/$V/tmp/*
T=$(python3 -c "print(','.join(f'{i/24:.4f}' for i in range($S,$N)))")
node shot3.mjs $V "$T" v3/$V/tmp/t > v3/$V/render.log 2>&1
python3 -c "
import os
for f in sorted(os.listdir('v3/$V/tmp')):
  k=int(f[2:6]); os.replace('v3/$V/tmp/'+f,'v3/$V/fr/f_%04d.jpg'%($S+k))"
echo done $V $N
