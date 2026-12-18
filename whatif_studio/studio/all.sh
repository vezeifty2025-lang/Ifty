for v in npc_family gift_speedrun her_dad_boss; do ./render.sh $v; bash enc.sh $v > $v/enc.log 2>&1; date >> $v/enc.log; done; touch ALLDONE
