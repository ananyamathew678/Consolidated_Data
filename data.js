const COMPANIES = {
 srf:{name:'SRF',full:'SRF Limited',ticker:'SRF',color:'#2259bf',pale:'#e8efff',initial:'S',url:'https://www.srf.com/investor-relations/investor-overview'},
 navin:{name:'Navin Fluorine',full:'Navin Fluorine International Ltd.',ticker:'NAVINFLUOR',color:'#04877c',pale:'#e0f5f0',initial:'N',url:'https://www.nfil.in/investor/'},
 gfl:{name:'GFL',full:'Gujarat Fluorochemicals Ltd.',ticker:'FLUOROCHEM',color:'#b66b2a',pale:'#fff0df',initial:'G',url:'https://gfl.co.in/'}
};
const SOURCES={
 srfFinancial:{name:'SRF • Financial information',url:'https://www.srf.com/investor-relations/share-information/financial-information',detail:'Consolidated historical financial statements and ratios'},
 srfQ1:{name:'SRF • Q1 FY27 results',url:'https://www.srf.com/news/srf-limited-delivers-robust-q1fy27-results-driven-by-strong-performance-across-businesses',detail:'Uploaded 1784715514.pdf and 1784731381.pdf (22 July 2026)'},
 srfQ2:{name:'SRF • Q2/H1 FY27 results',url:'https://www.srf.com/news/srf-limited-reports-strong-growth-in-q2-h1-fy27',detail:'Uploaded 1792581838.pdf and 1792644024.pdf (21–22 October 2026), consolidated results, segment data, balance sheet and cash flows'},
 srfAnnual:{name:'SRF • FY26 annual report',url:'https://www.srf.com/annual-report-2025-26/boards-report.html',detail:'Board report & investor presentation; annual consolidated report'},
 srfInvestor:{name:'SRF • Investor overview',url:'https://www.srf.com/investor-relations/investor-overview',detail:'Financial and segment highlights over FY22–FY26'},
 nQ2:{name:'Navin Fluorine • Q2 FY27 investor presentation',url:'https://www.nfil.in/uploads/investor/stock_exchange/intimation-schedule-analyst-institutional-investor-meets-11112026.pdf',detail:'Uploaded Navin Q2 Inv Deck.pdf, 30 October 2026; consolidated statements and historical chart'},
 nQ4:{name:'Navin Fluorine • Q4 & FY26 presentation',url:'https://www.nfil.in/investor/ip/Investor%20Presentation%20for%20Q4%20%26%20FY26.pdf',detail:'FY25 & FY26 annual results and quarterly comparatives, 29 April 2026'},
 nAR:{name:'Navin Fluorine • FY25 annual report',url:'https://www.nfil.in/investor/ar/fy_2024_2025/Annual%20Report%202024-25.pdf#page=11',detail:'Financial scorecard FY21–FY25'},
 n25:{name:'Navin Fluorine • Q2 FY25 presentation',url:'https://www.nfil.in/investor/pdf/2024/StockExchangeIntimation19112024signed.pdf#page=10',detail:'Q1/Q2 FY25 and Q2 FY24 consolidated performance'},
 n24:{name:'Navin Fluorine • Q4 FY24 presentation',url:'https://www.nfil.in/investor/ip/Intimation%20Investor%20Presentation-Q4FY24.pdf#page=11',detail:'FY23/FY24 and Q3/Q4 FY24 performance'},
 gQ2:{name:'GFL • Q2 FY27 investor presentation',url:'https://gfl.co.in/upload/pages/188c7d47105a07ff0bf7fda54e1fa0f4.pdf',detail:'Q2/H1 FY27, FY24–FY26 historical trends and revised FY26 EBITDA/PAT'},
 gResults:{name:'GFL • Q2/H1 FY27 financial results',url:'https://nsearchives.nseindia.com/corporate/FLUOROCHEM_03112026141153_GFCL_Financial_Results.pdf',detail:'NSE filing dated 3 November 2026; consolidated P&L, balance sheet & cash flows'},
 gQ1:{name:'GFL • Q1 FY27 investor presentation',url:'https://6ix.com/deck/82c2pjka/gujarat-fluorochemicals-q1-fy27-earnings-presentation',detail:'Company investor deck as filed with exchanges (hosted copy)'},
 g26q1:{name:'GFL • Q1 FY26 earnings call',url:'https://gfl.co.in/upload/pages/93273f73a2a5aac7457464ce58d14ca2.pdf',detail:'Official Q1 FY26 call transcript'},
 g26q2:{name:'GFL • Q2 FY26 investor presentation',url:'https://gfl.co.in/upload/pages/8d69a25f93a95cbfb6f0cae354ed211d.pdf',detail:'Original quarterly results; Q2 FY26 restated in FY27 filing'},
 g26q3:{name:'GFL • Q3 FY26 investor presentation',url:'https://gfl.co.in/upload/pages/6fc88d7f0d05b08bbc7fd8a308a163e7.pdf',detail:'Quarterly EBITDA and PAT; PAT adjusted for labour code'},
 g26q4:{name:'GFL • Q4 FY26 investor presentation',url:'https://gfl.co.in/upload/pages/b21c7d63fd369b079028e5e4ad708c6d.pdf',detail:'Q4 FY26 and FY25; adjusted PAT; annual figures subsequently restated'},
 g25q2:{name:'GFL • Q2 FY25 investor presentation',url:'https://gfl.co.in/upload/pages/f14d8062a47f178e8b887687922f5817.pdf',detail:'FY25 Q2 and H1 performance'},
 gHistoric:{name:'GFL • FY21–FY24 financial trends',url:'https://gfl.co.in/upload/pages/5812a40321138200e44d2613171a5fa8.pdf#page=13',detail:'Historical revenue, EBITDA, and adjusted PAT; Q1 FY25'},
 g25q4:{name:'GFL • FY25 results presentation',url:'https://gfl.co.in/upload/pages/Investor_Presentation_2024_25.pdf',detail:'Q4 FY25 and annual financial trend'}
};
const FIN = {};
const key=(c,y,p)=>[c,y,p].join('|');
function add(c,y,p,values,source,note=''){
 const k=key(c,y,p),prev=FIN[k]||{};
 FIN[k]={...prev,...values,company:c,year:y,period:p,sources:[...new Set([...(prev.sources||[]),...(Array.isArray(source)?source:[source])].filter(Boolean))],note:note||prev.note||''};
 return FIN[k];
}
const get=(c,y,p)=>FIN[key(c,y,p)];
const values=(c,y,p,arr,source,note)=>add(c,y,p,Object.fromEntries(['revenue','ebitda','pbt','pat','ebit','finance','depr','tax','raw','employee','otherIncome','otherExpense'].map((k,i)=>[k,arr[i]]).filter(([,v])=>Number.isFinite(v))),source,note);
function segment(c,y,p,obj,source){add(c,y,p,{segments:obj},source);}
const segSRF=(c,y,p,rev,ebit,source)=>segment(c,y,p,{'Chemicals':{revenue:rev[0],ebit:ebit[0]},'Performance films & foil':{revenue:rev[1],ebit:ebit[1]},'Technical textiles':{revenue:rev[2],ebit:ebit[2]},'Other businesses':{revenue:rev[3],ebit:ebit[3]}},source);

async function loadFinancials(){
 let sr=await fetch('srf.json').then(r=>r.json());
 for(const r of sr.filter(x=>x.year>=2021)){const {year,period,...a}=r;add('srf',year,period,a,'srfFinancial');}
 // Precise FY27 and FY26 comparative figures from the supplied exchange filings
 const srfRows=[
 [2027,'Q2',4904.20,671.04,509.12,24.94,70.94,228.84,2623.04,99.72,-122.90,315.72,161.92,4258.10,816.0,0],
 [2027,'Q1',5033.26,979.15,758.87,33.91,68.62,222.86,2626.2,39.43,-208.46,318.68,220.28,4088.02,1116.12,0],
 [2027,'H1',9937.46,1650.19,1267.99,58.85,139.56,451.70,5249.24,139.15,-331.36,634.40,382.20,8346.12,1932.11,0],
 [2026,'Q1',3818.62,575.82,432.32,29.12,79.90,203.24,1931.22,41,-61.52,277.26,143.50,3271.92,694.19,0],
 [2026,'Q2',3640.19,517.05,388.18,25.71,70.68,212.13,1925.09,96.02,-252.12,277.14,128.87,3148.85,650.06,0],
 [2026,'Q4',4615.17,757.10,582.02,24.90,61.96,219.81,2133.18,27.29,121.89,313.10,175.08,3871.26,1010.59,11.71],
 [2026,'FY',15786.51,2301.64,1835.18,107.06,278.04,852.07,7879.40,244.39,-326.12,1148.34,466.46,13506.98,3007.53,84.95],
 [2026,'H1',7458.81,1092.87,820.50,54.83,150.58,415.37,3856.31,137.02,-313.64,554.40,272.37,6420.77,1344.25,0]
 ];
 for(const [y,p,revenue,pbt,pat,otherIncome,finance,depr,raw,purchases,inventoryChange,employee,tax,expenses,ebit,exceptional] of srfRows)
  add('srf',y,p,{revenue,pbt,pat,otherIncome,finance,depr,raw,purchases,inventoryChange,employee,tax,expenses,ebit,exceptional,pbtBefore:get('srf',y,p)?.pbtBefore},p==='Q1'?'srfQ1':'srfQ2');
 add('srf',2026,'Q3',{ebit:653},'srfQ2');
 const srfAnn=[
 [2021,1829,2188,6855,3391,686,2705,.39,17],[2022,2835,3146,8564,3539,767,2772,.32,22],[2023,3193,3708,10326,4354,1098,3256,.32,21],
 [2024,2201,2744,11478,4920,830,4090,.36,12],[2025,2336,2970,12625,4641,1114,3527,.28,10],[2026,3007.53,3705,14042.76,5004,1229,3775,.27,13]
 ];
 for(const [y,ebit,reportedEbitda,equity,debt,cashAndInvestments,netDebt,deRatio,roe] of srfAnn)add('srf',y,'FY',{ebit,reportedEbitda,equity,debt,cashAndInvestments,netDebt,deRatio,roe},['srfFinancial','srfInvestor']);
 segSRF('srf',2022,'FY',[5241,4779,2085,223],[1397,946,471,20],'srfInvestor');
 segSRF('srf',2023,'FY',[7411,5183,1894,383],[2341,556,262,35],'srfInvestor');
 segSRF('srf',2024,'FY',[6297,4489,1898,465],[1627,207,274,93],'srfInvestor');
 segSRF('srf',2025,'FY',[6691,5554,2029,428],[1665,365,238,69],'srfInvestor');
 segSRF('srf',2026,'FY',[7778.97,5764.23,1877,366.38],[2262.87,507.55,190.08,47.03],'srfQ2');
 segSRF('srf',2027,'Q2',[2079.46,2122.39,595.11,107.24],[527.77,206.23,72.31,9.68],'srfQ2');
 segSRF('srf',2027,'Q1',[2314.86,2016.69,596.84,104.89],[638.41,349.73,107.8,20.18],'srfQ1');
 segSRF('srf',2026,'Q2',[1666.88,1408.14,474.34,90.83],[481.31,118.95,42.30,7.50],'srfQ2');
 segSRF('srf',2026,'Q1',[1838.95,1418.2,466.6,94.92],[502.92,140.2,37.64,13.43],'srfQ1');
 segSRF('srf',2027,'H1',[4394.32,4139.08,1191.95,212.13],[1166.18,555.96,180.11,29.86],'srfQ2');
 segSRF('srf',2026,'Q4',[2448.33,1595.61,undefined,88.71],[782.65,153.61,65.20,9.13],'srfQ1');
 add('srf',2027,'Q2',{assets:25836.95,equity:15304.24,debt:5205.31,cash:397.92,currentAssets:8214.50,currentLiabilities:6551.05,inventory:3378.69,receivables:3160.53,ppe:13804.28,cwip:2122.19,deRatio:.35},'srfQ2');
 add('srf',2026,'FY',{assets:24146.67,equity:14042.76,debt:5004,cash:590.49,currentAssets:7197.61,currentLiabilities:6522.84,inventory:2788.64,receivables:2561.60,ppe:13577.55,cwip:1889.41},'srfQ2');
 add('srf',2027,'H1',{...Object.fromEntries(['assets','equity','debt','cash','currentAssets','currentLiabilities','inventory','receivables','ppe','cwip','deRatio'].map(k=>[k,get('srf',2027,'Q2')[k]])),ocf:793.49,icf:-836.20,fcf:-152.76,capex:973.89},'srfQ2');
 add('srf',2026,'H1',{ocf:1060.96,icf:-557.42,fcf:-649.27,capex:879.38},'srfQ2');
 add('srf',2027,'Q1',{deRatio:.32},'srfQ2');
 // Navin Fluorine: all figures are consolidated and ₹ crore
 for(const [y,revenue,ebitda,pbt,pat,roe,equity] of [[2021,1179,309,342,258,23,1634],[2022,1453,355,344,263,19,1844],[2023,2077.4,550.3,496,375,21,2185],[2024,2065,398.3,283,271,11,2383],[2025,2349.38,533.72,380.09,288.60,14,2626]]){
  add('navin',y,'FY',{revenue,ebitda,pbt,pat,roce:roe,equity},'nAR',y<=2024?'Annual PBT is before exceptional items, as shown in the company financial scorecard.':'');
 }
 values('navin',2026,'FY',[3313.90,1081.68,873.17,663.56,932.48,117.85,149.20,209.61,1376.40,307.27,65.29,548.55],'nQ4');
 add('navin',2025,'FY',{ebit:414.29,finance:77.93,depr:119.43,tax:91.49,raw:1038.62,employee:296.67,otherIncome:43.73,otherExpense:480.37},'nQ4');
 values('navin',2027,'Q2',[1190.74,407.45,351.56,269.24,364.68,28.72,42.77,82.32,513.43,94.46,15.60,175.40],'nQ2');
 values('navin',2027,'Q1',[1045.08,357.07,318.36,243.31,315.39,32.12,41.68,75.05,449.75,86.57,35.09,151.69],'nQ2');
 values('navin',2027,'H1',[2235.82,764.52,669.92,512.55,680.07,60.84,84.45,157.37,963.18,181.03,50.69,327.09],'nQ2');
 values('navin',2026,'Q2',[758.42,246.17,197.50,148.37,209.59,30.30,36.58,49.13,312.90,73.04,18.21,126.31],'nQ2');
 values('navin',2026,'Q1',[725.40,206.79,155.11,117.17,171.55,30.35,35.24,37.94,307.71,77.57,13.91,133.33],'nQ2');
 values('navin',2026,'H1',[1483.82,452.96,352.61,265.54,381.14,60.65,71.82,87.07,620.61,150.61,32.12,259.64],'nQ2');
 values('navin',2026,'Q3',[892.37,307.57,238.26,185.40,271.41,28.26,36.16,52.86,367.72,75.65,15.58,141.43],'nQ4');
 values('navin',2026,'Q4',[937.71,321.15,282.30,212.62,279.93,28.94,41.22,69.68,388.07,81.01,17.59,147.48],'nQ4');
 values('navin',2025,'Q1',[523.68,100.35,68.30,51.20,73.64,15.60,26.71,17.10,230.39,78.19,10.26,114.75],'n25');
 values('navin',2025,'Q2',[518.56,107.35,76.75,58.82,79.45,13.86,27.90,17.93,223.98,76.95,11.16,110.28],'n25');
 values('navin',2025,'Q3',[606,147,null,84],'nQ2','Revenue, EBITDA and PAT rounded in investor trend chart.');
 values('navin',2025,'Q4',[700.94,178.71,127.02,94.98,143.45,28.26,35.26,32.04,321.09,70.27,11.83,130.87],'nQ4');
 values('navin',2024,'Q1',[491.15,114.22,81.77,61.53,92.90],'n25','Q1 figures derived from disclosed H1 less Q2, rounded.');
 values('navin',2024,'Q2',[471.79,98.34,77.20,60.58,74.09,20,24.25,16.62,202.02,60.86,23.11,110.57],'n25');
 values('navin',2024,'Q3',[500.1,75.7,null,null,50.8,17.7,24.9],'n24');
 values('navin',2024,'Q4',[602,110.1,null,null,84.4,17.4,25.7],'n24');
 values('navin',2023,'Q4',[697.1,201.8,null,null,194.2,14,7.6],'n24');
 segment('navin',2027,'Q2',{'High Performance Products':{revenue:604},'Specialty chemicals':{revenue:348},'CDMO':{revenue:239}},'nQ2');
 segment('navin',2026,'Q2',{'High Performance Products':{revenue:404},'Specialty chemicals':{revenue:220},'CDMO':{revenue:134}},'nQ2');
 add('navin',2027,'Q2',{assets:6830.59,equity:4462.34,debt:1207.11,cash:48.50,currentAssets:3002.90,currentLiabilities:1025.85,inventory:431.28,receivables:889.19,ppe:3192.41,cwip:317.29},'nQ2');
 add('navin',2026,'FY',{assets:6379.12,equity:3974.58,debt:1226.35,cash:22.55,currentAssets:2785.38,currentLiabilities:1068.05,inventory:445.56,receivables:751.79,ppe:3112.84,cwip:143.28},'nQ2');
 add('navin',2027,'H1',{...Object.fromEntries(['assets','equity','debt','cash','currentAssets','currentLiabilities','inventory','receivables','ppe','cwip'].map(k=>[k,get('navin',2027,'Q2')[k]])),ocf:456.46,icf:-321.68,fcf:-108.83},'nQ2');
 add('navin',2026,'H1',{ocf:280.88,icf:-594.32,fcf:342.94},'nQ2');
 // Gujarat Fluorochemicals — later filings used for restated FY26, historical adjusted PAT identified.
 for(const [y,revenue,ebitda,pat,domestic,exports] of [[2021,2651,638,355,1349,1302],[2022,3954,1198,775,2000,1954],[2023,5685,2047,1323,2282,3403],[2024,4281,955,435,1763,2518],[2025,4737,1157,517,1919,2818],[2026,4996,1269,534,1979,3017]]){
  add('gfl',y,'FY',{revenue,ebitda,pat,domestic,exports},y>=2024?'gQ2':'gHistoric',y<=2023?'Historical investor presentation PAT excludes exceptional items and prior-year tax.':y===2026?'FY26 EBITDA and PAT restated in Q2 FY27 filing.':'');
 }
 values('gfl',2027,'Q2',[1760,473,339,240,369,40,104,99,681,158,10,277],['gQ2','gResults']);
 values('gfl',2027,'Q1',[1588,428,310,219,326,26,102,91,504,147,12,292],['gQ2','gResults']);
 values('gfl',2027,'H1',[3348,901,649,459,695,66,206,190,1185,305,22,569],['gQ2','gResults']);
 values('gfl',2026,'Q2',[1210,358,240,169,267,33,91,71,440,131,6,210],['gQ2','gResults'],'Restated comparative figures from Q2 FY27 results.');
 values('gfl',2026,'Q1',[1281,344,247,182,254,30,90],['gQ1','g26q1'],'PAT revised to ₹182 crore in Q1 FY27 comparative presentation.');
 values('gfl',2026,'Q3',[1136,275,null,115],'g26q3','PAT before ₹13 crore net-of-tax labour-code exceptional charge (original presentation, not restated).');
 values('gfl',2026,'Q4',[1369,308,null,112],'g26q4','PAT before ₹3 crore net-of-tax labour-code item (original presentation, not restated).');
 values('gfl',2026,'FY',[4996,1269,785,534,902,138,367,251,1635,496,42,889],['gQ2','gResults'],'FY26 restated per Note 4 to the Q2 FY27 published results.');
 values('gfl',2026,'H1',[2491,697,482,346,515,63,181,136,846,239,29,424],['gQ2','gResults'],'H1 PAT and PBT restated. EBITDA not verified in the cited disclosure.');
 values('gfl',2025,'Q1',[1176,262,null,108],'gHistoric');
 values('gfl',2025,'Q2',[1188,295,null,121],'g25q2');
 values('gfl',2025,'Q3',[1148,294,null,126],'g26q3');
 values('gfl',2025,'Q4',[1225,306,null,162],'g26q4','PAT comparison excludes earlier-year tax benefit of ₹29 crore.');
 for(const [y,roce,roe,wcDays,capex] of [[2024,14.63,12.50,167,1050],[2025,15.79,14.80,188,1125],[2026,14.05,12.17,192,1057]])add('gfl',y,'FY',{roce,roe,wcDays,capex},'gQ2');
 add('gfl',2027,'Q2',{assets:12841,equity:8452,debt:2234,cash:299,currentAssets:4648,currentLiabilities:2865,inventory:1988,receivables:1511,ppe:4424,cwip:2457},'gResults');
 add('gfl',2026,'FY',{assets:11837,equity:7867,debt:2199,cash:215,currentAssets:4408,currentLiabilities:2560,inventory:1933,receivables:1282,ppe:4509,cwip:1868},'gResults');
 add('gfl',2027,'H1',{...Object.fromEntries(['assets','equity','debt','cash','currentAssets','currentLiabilities','inventory','receivables','ppe','cwip'].map(k=>[k,get('gfl',2027,'Q2')[k]])),ocf:738,icf:-742,fcf:88,capex:841,roce:17.17,roe:16.38,wcDays:152,domestic:1186,exports:2162},['gQ2','gResults']);
 add('gfl',2026,'H1',{ocf:614,icf:-161,fcf:-459,capex:481},'gResults');
 add('gfl',2027,'Q1',{roce:16.63,roe:15.18,wcDays:149},'gQ1');
 segment('gfl',2027,'Q2',{'Chemicals':{revenue:1723,ebitda:505},'Battery materials':{revenue:37,ebitda:-32}},'gQ2');
 segment('gfl',2027,'Q1',{'Chemicals':{revenue:1574,ebitda:458},'Battery materials':{revenue:14,ebitda:-30}},'gQ1');
 segment('gfl',2027,'H1',{'Chemicals':{revenue:3297,ebitda:963},'Battery materials':{revenue:51,ebitda:-62}},'gQ2');
 segment('gfl',2026,'Q2',{'Chemicals':{revenue:1210,ebitda:381},'Battery materials':{revenue:0,ebitda:-23}},'gQ2');
 segment('gfl',2026,'Q1',{'Chemicals':{revenue:1281,ebitda:354},'Battery materials':{revenue:0,ebitda:-10}},'gQ1');


 // Reported-first policy. Never create missing statement values by difference or summation.
 // Only use a company-published formula where its definition and all inputs are verified.
 const refs={
  s21q1:['SRF • Q1 FY22 investor presentation','https://www.srf.com/wp-content/uploads/2021/07/20210729-SRF-Presentation.pdf#page=12'],
  s22q3:['SRF • Q3 FY22 investor presentation','https://www.srf.com/wp-content/uploads/2022/01/20220127-Presentation.pdf#page=12'],
  s22q4:['SRF • Q4/FY22 investor presentation','https://www.srf.com/wp-content/uploads/2022/05/20220510-Presentation-2021-22.pdf#page=12'],
  s23q1:['SRF • Q1 FY24 investor presentation','https://www.srf.com/wp-content/uploads/2023/07/InvestorPresentationF.pdf#page=12'],
  s24q2:['SRF • Q2 FY24 investor presentation','https://www.srf.com/wp-content/uploads/2023/10/CombinedPresentation.pdf#page=12'],
  s24q3:['SRF • Q3 FY24 investor presentation','https://www.srf.com/wp-content/uploads/2024/01/InvestorPresentationF.pdf#page=12'],
  s24q4:['SRF • Q4/FY24 investor presentation','https://www.srf.com/wp-content/uploads/2024/05/Presentation-20240509.pdf#page=12'],
  s25q2:['SRF • Q2 FY25 investor presentation','https://www.srf.com/wp-content/uploads/2024/10/20241023-PresentationF.pdf#page=12'],
  s26q1:['SRF • Q1 FY26 investor presentation','https://www.srf.com/wp-content/uploads/2025/07/CombinedPresentationF.pdf#page=12'],
  s26q2:['SRF • Q2/H1 FY26 investor presentation','https://www.srf.com/wp-content/uploads/2025/10/InvestorPresenatation.pdf#page=12'],
  s26q3:['SRF • Q3 FY26 investor presentation','https://www.srf.com/storage/files/earning-calls/1770281706.pdf#page=12'],
  s26q4:['SRF • Q4/FY26 investor presentation','https://www.srf.com/storage/pdf/ae00c59a-a8c2-4af1-9e66-4d8c6ff2ed26.pdf#page=11'],
  n26q1:['Navin Fluorine • Q1 FY26 investor presentation','https://www.nfil.in/investor/pdf/2025/Stock%20Exchange%20Intimation%2005082025-signed.pdf#page=9'],
  n26q3:['Navin Fluorine • Q3 FY26 investor presentation','https://www.nfil.in/investor/ip/ip_Q3FY26.pdf#page=12'],
  s22q2:['SRF • Q2/H1 FY22 presentation (company deck copy)','https://6ix.com/deck/3ggcplvy/srf-q2-and-h1-fy22-earnings-presentation'],
  srfQ2Filing:['SRF • Q2/H1 FY27 financial results (exchange filing copy)','https://financialfilings.com/filings/srf-ltd/interim-quarterly-report/2026/74370466/'],
  srfAdjustedFormula:['SRF • 2020 placement document (adjusted EBITDA definition)','https://beta.srf.com/wp-content/uploads/2020/11/QIP-PPD-Document-2020.pdf#page=26'],
  nFormula:['Navin Fluorine • Placement document (2025), non-GAAP reconciliation','https://www.nfil.in/investor/pdf/2025/Consolidated%20PPD.pdf#page=92'],
  nRatios:['Navin Fluorine • Placement document, financial performance indicators','https://www.nfil.in/investor/pdf/2025/Consolidated%20PPD.pdf#page=30'],
  g25actual:['GFL • Q4 FY25 investor presentation','https://gfl.co.in/upload/pages/f1ec5ced005a46de4831caa04f461d2c.pdf#page=5']
 };
 for(const [id,[name,url]] of Object.entries(refs)) SOURCES[id]={name,url,detail:'Company-published financial performance or ratio definitions.'};
 // SRF EBITDA and margins copied from consolidated investor presentation tables.
 for(const [y,p,ebitda,ebitdaMargin,patMargin,src] of [
  [2021,'Q1',382.4,24.8,11.4,'s21q1'],[2021,'Q3',566.3,26.4,15.1,'s22q3'],[2021,'Q4',647.2,24.8,14.6,'s22q4'],[2021,'FY',2187.8,26.0,14.3,'s22q4'],
  [2022,'Q1',678.1,25.1,14.6,'s21q1'],[2022,'Q3',858.5,25.7,15.1,'s22q3'],[2022,'Q4',943.8,26.6,17.1,'s22q4'],[2022,'FY',3146.0,25.3,15.2,'s22q4'],
  [2023,'Q1',1029.7,26.4,15.6,'s23q1'],[2023,'Q2',837.9,22.5,12.9,'s24q2'],[2023,'Q3',858.6,24.7,14.7,'s24q3'],[2023,'Q4',981.9,26.0,14.9,'s24q4'],[2023,'FY',3708.1,24.9,14.5,'s24q4'],
  [2024,'Q1',731.7,21.9,10.8,'s23q1'],[2024,'Q2',674.4,21.2,9.5,'s25q2'],[2024,'Q3',602.7,19.7,8.3,'s24q3'],[2024,'Q4',735.0,20.6,11.8,'s24q4'],[2024,'FY',2743.8,20.9,10.2,'s24q4'],
  [2025,'Q1',645.9,18.6,7.3,'s26q1'],[2025,'Q2',594.0,17.3,5.9,'s26q2'],[2025,'Q3',693.4,19.9,7.8,'s26q3'],[2025,'Q4',1037.0,24.0,12.2,'s26q4'],[2025,'FY',2970.3,20.2,8.5,'s26q4'],
  [2026,'Q1',850.3,22.3,11.3,'srfQ1'],[2026,'Q2',830.5,22.8,10.7,'s26q2'],[2026,'Q3',847.5,22.8,11.7,'s26q3'],[2026,'Q4',1176.8,25.5,12.6,'s26q4'],[2026,'FY',3705.0,23.5,11.6,'s26q4'],
  [2027,'Q1',1372.6,27.3,15.1,'srfQ1']
 ])add('srf',y,p,{ebitda,ebitdaMargin,patMargin},src);
 // Direct half-year statements, not quarter sums.
 for(const [y,revenue,ebitda,ebitdaMargin,pbt,pat,patMargin,depr,finance,src] of [
 [2023,7622.5,1867.6,24.5,1459.7,1089,14.3,270,77,'s24q2'],
 [2024,6515.7,1406.2,21.6,900.6,660.1,10.1,317.8,144.9,'s25q2'],
 [2025,6888.4,1239.9,18.0,627.6,453.6,6.6,382.1,190.3,'s26q2']
 ])add('srf',y,'H1',{revenue,ebitda,ebitdaMargin,pbt,pat,patMargin,depr,finance},src);
 add('srf',2026,'H1',{ebitda:1680.8,ebitdaMargin:22.5,patMargin:11.0},'s26q2');
 add('srf',2025,'Q3',{ebit:528.7},'s26q3');
 add('srf',2026,'Q3',{ebit:652.7},'s26q3');
 add('srf',2025,'Q4',{ebit:906},'s26q4');
 add('srf',2027,'Q2',{ebit:816,ebitMargin:17,pbtMargin:14,patMargin:10,fx:63.13},['srfQ2','srfAdjustedFormula','srfQ2Filing'],'Adjusted EBITDA and its margin are calculated using SRF’s published placement-document formula and the Q2 consolidated filing. FX loss is ₹63.13 crore.');
 add('srf',2027,'H1',{fx:165.12},['srfQ2','srfAdjustedFormula','srfQ2Filing'],'Adjusted EBITDA and margin are calculated using SRF’s published formula and the H1 consolidated filing. FX loss is ₹165.12 crore.');
 add('srf',2027,'Q1',{fx:101.99},'srfQ2Filing');
 // Historical figures explicitly published in the October 2021 earnings deck.
 add('srf',2021,'Q2',{ebitda:591.8,ebitdaMargin:28.2},'s22q2');
 add('srf',2022,'Q2',{ebitda:665.5,ebitdaMargin:23.4},'s22q2');
 add('srf',2021,'H1',{revenue:3646.0,ebitda:974.3,ebitdaMargin:26.7},'s22q2');
 add('srf',2022,'H1',{revenue:5538.4,ebitda:1343.6,ebitdaMargin:24.3},'s22q2');
 add('srf',2026,'FY',{},'s26q4','EBITDA is the investor-presentation figure before exceptional items (₹3,705 crore); the financial-information page uses a different basis.');
 // Retain only the verified, reported gross debt from SRF's annual financial information.
 for(const r of Object.values(FIN)){
  delete r.reportedEbitda;
  if(r.company!=='srf')delete r.ebit; // EBITDA minus D&A was not published Operational EBIT.
  if(r.company!=='srf'||r.period!=='FY')delete r.debt; // previously combined balance-sheet lines, not direct totals
  if(r.company==='srf'&&r.period!=='FY')delete r.deRatio;
 }
 // Navin: use exact consolidated tables, including their published Operating PBT.
 for(const [y,p,ebitdaMargin,operatingPbt,operatingPbtMargin,patMargin,src] of [
  [2027,'Q2',34.22,335.96,28.21,22.61,'nQ2'],[2027,'Q1',34.17,283.27,27.11,23.28,'nQ2'],[2027,'H1',34.19,619.23,27.70,22.92,'nQ2'],
  [2026,'Q2',32.46,179.29,23.64,19.56,'nQ2'],[2026,'H1',30.53,320.49,21.60,17.90,'nQ2'],
  [2026,'Q1',28.51,141.20,19.47,null,'n26q1'],[2025,'Q1',19.16,58.04,11.08,null,'n26q1'],
  [2025,'Q2',20.70,65.59,12.65,null,'n25'],[2024,'Q2',20.84,54.09,11.46,null,'n25'],
  [2026,'Q3',34.5,243.15,27.2,null,'n26q3'],[2025,'Q3',24.3,97.54,16.1,null,'n26q3'],
  [2026,'Q4',34.2,251.0,26.8,null,'nQ4'],[2025,'Q4',25.50,115.19,16.43,null,'n26q1'],
  [2026,'FY',32.6,814.6,24.6,20.0,'nQ4'],[2025,'FY',22.72,336.36,14.32,12.06,'nRatios'],[2024,'FY',19.29,227.56,11.02,12.75,'nRatios'],[2023,'FY',26.49,null,null,17.75,'nRatios']
 ])add('navin',y,p,Object.fromEntries(Object.entries({ebitdaMargin,operatingPbt,operatingPbtMargin,patMargin}).filter(([,v])=>Number.isFinite(v))),src);
 add('navin',2026,'Q1',{},'n26q1','Exact Q1 consolidated figures independently published in the Q1 FY26 investor presentation.');
 add('navin',2025,'Q3',{revenue:606.20,ebitda:147.31,pbt:108.02,pat:83.60,finance:20.21,depr:29.56,tax:24.42,raw:263.16,employee:71.26,otherExpense:124.47,otherIncome:10.48},'n26q3','Q3 FY25 company-reported figures from Q3 FY26 comparative table; not the rounded trend graph.');
 delete FIN[key('navin',2024,'Q1')]; // previous record was a difference, not a directly disclosed quarter.
 for(const [y,revenue,ebitda,pbt,pat,finance,depr,tax,raw,employee,otherIncome,otherExpense,ebitdaMargin,operatingPbt,operatingPbtMargin] of [
 [2025,1042.24,207.70,145.05,110.02,29.46,54.61,35.03,454.37,155.14,21.42,225.03,19.93,123.63,11.86],
 [2024,962.94,212.56,158.97,122.11,39.43,45.57,36.86,404.71,140.05,31.41,205.62,22.07,127.56,13.25]
 ])add('navin',y,'H1',{revenue,ebitda,pbt,pat,finance,depr,tax,raw,employee,otherIncome,otherExpense,ebitdaMargin,operatingPbt,operatingPbtMargin},'n25');
 for(const [y,pbt,ebitda,pat,roe,roce] of [[2023,495.88,550.31,375.18,18.62,17.06],[2024,335.54,398.28,270.50,11.84,9.45],[2025,380.09,533.72,288.58,11.52,11.06]])add('navin',y,'FY',{pbt,ebitda,pat,roe,roce,deRatio:.37},'nRatios','Annual PAT margin and ratios are from the placement document; PAT margin uses total income, not revenue alone.');
 for(const y of [2021,2022]){let r=get('navin',y,'FY');r.pbtBefore=r.pbt;delete r.pbt;r.note='Annual PBT before exceptional items is shown separately.';}
 // Use the annual placement-document formula only with suitable reported numbers. This does not override a company's reported figure.
 function derived(r,k,v,src,formula){if(!Number.isFinite(r[k])&&Number.isFinite(v)){r[k]=Math.round(v*100)/100;r.calculated={...r.calculated,[k]:{source:src,formula}};if(!r.sources.includes(src))r.sources.push(src);}}
 // SRF, 2020 PPD pp. 23 & 89: adjusted EBITDA from continuing operations
 // = PAT + tax + finance + D&A + signed exchange fluctuation loss/(gain).
 // Here no exceptional item and all inputs are directly reported in the consolidated filing.
 // This reconciles to the Q1 FY27 investor presentation (1,372.6 crore).
 for(const r of Object.values(FIN).filter(x=>x.company==='srf'&&x.year===2027&&['Q2','H1'].includes(x.period))){
  if([r.pat,r.tax,r.finance,r.depr,r.fx].every(Number.isFinite)){
   derived(r,'ebitda',r.pat+r.tax+r.finance+r.depr+r.fx,'srfAdjustedFormula','Adjusted EBITDA = PAT + tax expense + finance costs + depreciation and amortisation + signed exchange currency fluctuation loss/(gain)');
   if(r.revenue>0)derived(r,'ebitdaMargin',r.ebitda/r.revenue*100,'srfAdjustedFormula','Adjusted EBITDA ÷ revenue from operations × 100');
  }
 }
 for(const r of Object.values(FIN).filter(x=>x.company==='navin')){
  // Source: Navin's placement document defines Operating EBITDA / revenue from operations.
  if(Number.isFinite(r.ebitda)&&r.revenue>0)derived(r,'ebitdaMargin',r.ebitda/r.revenue*100,'nFormula','Operating EBITDA ÷ revenue from operations × 100');
  // Do not apply annual PAT margin formula to quarterly investor-deck PAT, which uses a different denominator.
 }
 // GFL: use consolidated reported margins, not recalculated margins from rounded crore numbers.
 for(const [y,p,ebitdaMargin,patMargin,src] of [
 [2027,'Q2',27,14,'gQ2'],[2027,'Q1',27,14,'gQ2'],[2027,'H1',27,14,'gQ2'],
 [2026,'Q2',30,14,'gQ2'],[2026,'Q3',24.21,null,'g26q3'],[2026,'Q4',null,null,'g26q4'],
 [2025,'Q1',22,9,'g25q2'],[2025,'Q2',25,10,'g25q2'],[2025,'Q3',25.62,11.02,'g26q3'],[2025,'Q4',25,null,'g25actual'],
 [2024,'FY',22,10,'gQ2'],[2025,'FY',24,11,'gQ2'],[2026,'FY',25,11,'gQ2']
 ])add('gfl',y,p,Object.fromEntries(Object.entries({ebitdaMargin,patMargin}).filter(([,v])=>Number.isFinite(v))),src);
 add('gfl',2025,'Q4',{pat:191,ebitda:305,adjustedPat:162},'g25actual','Original FY25 presentation: reported PAT ₹191 crore, including earlier-year tax benefit; later adjusted comparator ₹162 crore.');
 for(const [y,p,margin] of [[2026,'Q3',10.12],[2026,'Q4',8]]){const r=get('gfl',y,p);r.adjustedPat=r.pat;r.adjustedPatMargin=margin;delete r.pat;}
 for(const y of [2021,2022,2023]){const r=get('gfl',y,'FY');r.adjustedPat=r.pat;delete r.pat;}
 const h=get('gfl',2026,'H1');delete h.ebitda;
 // Statutory PAT takes priority over adjusted investor-chart PAT.
 SOURCES.gFY26filing={name:'GFL • FY26 audited financial results',url:'https://nsearchives.nseindia.com/corporate/FLUOROCHEM_26052026160442_GFCL_Financial_Results_26May2026.pdf#page=14',detail:'Company exchange filing, consolidated P&L, before subsequent FY26 restatement.'};
 SOURCES.gFY23AR={name:'GFL • FY23 annual report',url:'https://www.gfl.co.in/upload/pages/c1c6dc1d169ff36db55f31335cb15e2f.pdf#page=70',detail:'Audited consolidated FY23/FY22 profit; rupee lakh amounts converted to crore.'};
 SOURCES.gFY22AR={name:'GFL • FY22 annual report',url:'https://gfl.co.in/upload/pages/591aac25d2118d9b5d9a10b48a685415.pdf#page=64',detail:'Audited consolidated FY21 profit/loss, lakh amounts converted to crore.'};
 add('gfl',2021,'FY',{pat:-221.52,ebitdaMargin:24,adjustedPatMargin:13},['gFY22AR','gHistoric'],'Statutory PAT is a loss; separately displayed adjusted PAT excludes exceptional items and earlier-year taxation.');
 add('gfl',2022,'FY',{pat:775.87,ebitdaMargin:30,adjustedPatMargin:20},['gFY23AR','gHistoric'],'Statutory PAT from annual report; separately disclosed adjusted PAT from the investor trend.');
 add('gfl',2023,'FY',{pat:1323.05,ebitdaMargin:36,adjustedPatMargin:23},['gFY23AR','gHistoric'],'Statutory PAT from annual report; separately disclosed adjusted PAT from the investor trend.');
 add('gfl',2025,'FY',{pat:546,adjustedPat:517,adjustedPatMargin:11,pbt:713,tax:167},'gFY26filing','Statutory PAT ₹546 crore; adjusted comparative PAT ₹517 crore in Q2 FY27 presentation.');delete get('gfl',2025,'FY').patMargin;
 add('gfl',2026,'Q3',{pat:102,pbt:143,tax:41,exceptional:17},'gFY26filing','Original audited comparative PAT ₹102 crore; adjusted PAT ₹115 crore shown separately (before labour-code charge).');
 add('gfl',2026,'Q4',{pat:109,pbt:171,tax:62,exceptional:3},'gFY26filing','Original audited PAT ₹109 crore; adjusted PAT ₹112 crore shown separately (before labour-code charge).');
 add('gfl',2025,'Q4',{pbt:217,tax:26},'gFY26filing');
 add('gfl',2026,'Q1',{ebitdaMargin:26.85},'g26q2');
 // Navin quarterly PAT margins are only used when published for the particular quarter;
 // annual placement-document margin has a different denominator.
 // Remove unverified segment entries (never infer a segment by subtracting the others).
 for(const r of Object.values(FIN))for(const [n,v] of Object.entries(r.segments||{}))for(const k of Object.keys(v))if(!Number.isFinite(v[k]))delete v[k];
}
