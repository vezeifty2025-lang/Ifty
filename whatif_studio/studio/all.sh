for v in wanted_level lie_detector player_two; do ./render.sh $v; bash enc.sh $v > $v/enc.log 2>&1; date >> $v/enc.log; done; touch ALLDONE
