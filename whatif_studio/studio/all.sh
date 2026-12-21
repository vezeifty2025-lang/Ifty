for v in mom_remember dad_dialogue friend_streak; do ./render.sh $v; bash enc.sh $v > $v/enc.log 2>&1; date >> $v/enc.log; done; touch ALLDONE
