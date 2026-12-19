cd /home/claude/otl && ./resume.sh lie_detector 144 && (cd v3 && bash enc.sh lie_detector > lie_detector/enc.log 2>&1)
cd /home/claude/otl/v3 && ./render.sh player_two && bash enc.sh player_two > player_two/enc.log 2>&1; touch ALLDONE
