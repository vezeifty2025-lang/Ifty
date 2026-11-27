import json
m=json.load(open('vo_apk_c.wav.map.json')); P=m['pieces']; T=m['tempo']
def mp(t):
  acc=0
  for s,e in P:
    if t<s: return (acc)/T
    if t<=e: return (acc+t-s)/T
    acc+=e-s
  return acc/T
W="""0.00 Ruko!|0.88 WhatsApp|1.36 par|1.58 ye|1.90 shaadi|2.52 ka|2.68 card|3.00 aaya|3.22 hai?|3.68 "Invitation|4.32 .apk"|6.30 Ise|7.24 khola,|7.84 toh|8.16 poora|8.64 bank|9.06 account|9.38 khaali|9.74 ho|9.88 sakta|10.22 hai.|10.64 Aakhir|11.28 mein|11.50 ek|11.88 rule|12.06 bataunga,|12.88 jo|13.02 aapke|13.30 Mummy|13.68 Papa|14.02 ko|14.20 hamesha|14.76 bachayega.|15.74 Rajasthan|16.38 Police|16.74 ne|16.92 saaf|17.32 kaha|17.60 hai,|17.76 agar|18.50 file|18.84 ke|19.02 naam|19.26 ke|19.42 aakhir|19.82 mein|20.14 ".apk"|21.02 likha|21.34 hai,|21.70 toh|21.92 wo|22.08 shaadi|22.52 ka|22.66 card|22.90 nahi,|23.48 VIRUS|24.02 hai.|24.42 Aur|24.92 traffic|25.32 challan|25.64 ka|25.82 message|26.18 aaye,|26.68 usme|27.00 link|27.30 ho,|27.62 us|28.14 par|28.34 bhi|28.48 click|28.70 mat|28.86 karna.|29.70 Challan|30.22 sirf|30.60 sarkari|31.24 e-Challan|31.86 website|32.30 par|32.42 hi|32.56 check|32.76 karo.|33.02 Aur|33.62 haan,|34.26 video|34.56 kaam|34.90 ka|35.04 laga,|35.42 toh|35.54 ek|35.92 LIKE|36.16 zaroor|36.48 kar|36.70 dena.|37.06 Aur|37.48 agar|37.68 wo|37.84 Master|38.24 Prompt|38.64 chahiye,|39.28 jisse|39.76 aise|40.26 safety|40.60 videos|40.96 ki|41.20 script|41.56 ek|41.92 second|42.28 mein|42.40 ban|42.56 jaaye,|43.04 toh|43.38 comment|43.74 mein|43.86 likho|44.18 MASTER|44.78 PROMPT.|45.52 Main|45.78 inbox|46.18 mein|46.28 bhej|46.50 dunga.|46.82 Page|47.54 follow|47.82 kar|48.00 lo,|48.48 roz|48.92 ek|49.22 naya|49.60 scam|49.86 alert|50.14 aayega.|50.68 Agar|51.16 galti|51.54 se|51.70 khol|52.04 liya|52.40 ya|52.72 paise|53.14 kat|53.32 gaye,|53.80 turant|54.34 1930|55.22 par|55.82 call|56.04 karo|56.30 ya|56.76 cybercrime.gov.in|58.92 par|59.16 complaint|59.66 karo.|60.14 Aur|60.52 wo|60.68 rule?|61.46 Card|61.78 hamesha|62.36 photo|62.86 ya|63.10 PDF|63.40 mein|63.74 aata|64.02 hai,|64.60 ".apk"|65.40 kabhi|65.92 nahi!|66.18 Ye|66.80 video|67.14 abhi|67.54 apne|67.82 family|68.20 group|68.38 mein|68.50 bhejo,|69.28 agla|69.68 scam|69.96 message|70.36 wahin|70.78 aayega."""
out=[]
for x in W.split('|'):
  t,w=x.split(' ',1); out.append(f'{mp(float(t)):.2f} {w}')
print('|'.join(out))
for t in [6.3,10.64,15.74,20.14,23.48,24.42,28.48,29.7,33.02,35.92,43.38,46.82,47.54,50.68,54.34,56.76,60.14,61.46,64.6,66.18,68.5,70.78,71.0]: print(t, round(mp(t),2))
