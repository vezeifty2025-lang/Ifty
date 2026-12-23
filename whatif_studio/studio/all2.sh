cd /home/claude/otl && ./resume.sh mom_respawn 349 && (cd v3 && bash enc.sh mom_respawn > mom_respawn/enc.log 2>&1)
cd /home/claude/otl/v3 && for v in dad_combo crush_pause; do ./render.sh $v; bash enc.sh $v > $v/enc.log 2>&1; done; touch ALLDONE
