for v in home_tips mom_inventory secret_santa; do ./render.sh $v; bash enc.sh $v > $v/enc.log 2>&1; date >> $v/enc.log; done; touch ALLDONE
