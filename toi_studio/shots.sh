# mid-frames of every shot: shots.sh a b (fractions)
node -e "const s=require('./projects/lies30/story.js');const S=s.SHOTS;const fr=process.argv.slice(1).map(Number);const o=[];S.forEach((x,i)=>{const e=(S[i+1]||[s.DUR])[0];fr.forEach(f=>o.push((x[0]+(e-x[0])*f).toFixed(2)))});console.log(o.join(' '))" "$@"
