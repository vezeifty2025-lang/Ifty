for v in friend_subtitles brother_nonchalant dad_wallet; do ./render.sh $v; bash enc.sh $v > $v/enc.log 2>&1; date >> $v/enc.log; done; touch ALLDONE
