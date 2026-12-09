#!/bin/bash
cd /home/claude/studio_explainer_16x9
B=../bpyenv/bin/python
R=public/renders
$B blender_studio/scenes.py -- --what apron --samples 48 --out $R/apron.png
for w in blade bus soup; do $B blender_studio/scenes.py -- --what $w --samples 32 --out $R/$w.png; done
while read pose mood blink name; do
  $B blender_studio/hero_rig.py -- --pose $pose --mood $mood --blink $blink --samples 32 --out $R/hero_$name.png
done <<LIST
wave excited 0 wave
wave excited 1 wave_blink
strain strained 0 strain
shock shocked 0 shock
think thinking 0 think
point happy 0 point
present happy 0 present
present happy 1 present_blink
cheer excited 0 cheer
hold shocked 0 blow
LIST
echo ALL_DONE
