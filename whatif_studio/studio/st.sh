V=$1; T=$(python3 -c "
import json;d=json.load(open('v3/$V/timeline.json'));L=d['lines'];s=[l['s'] for l in L]+[d['end']]
o=[0.05]
for i in range(len(L)): o+=[s[i]+(s[i+1]-s[i])*(.8 if i else .85)]
for i in (3,5,7): o+=[s[i]+(s[i+1]-s[i])*.25]
o+=[d['end']+1.2]; print(','.join('%.2f'%x for x in o))")
rm -f v3/st/${V}_*; node shot3.mjs $V "$T" v3/st/${V}; ffmpeg -y -loglevel error -i v3/st/${V}_%04d.jpg -vf "scale=800:-1,tile=2x7" -frames:v 1 v3/st/C_$V.jpg
