/* Silvermoon shared site file.
   Every page loads this one file with: <script src="/site.js"></script> as the first line inside <head>.
   It puts the shared header, footer, styles, fonts, moon strip and visitor counter on the page.
   To change the menu, links, social icons or footer, edit this file only. Every page updates by itself. */
(function () {
  try {
    var doc = document;

    /* ---------- moon calculator (also used by the Moon Phases page as window.SMMoon) ---------- */
    /* moon engine (shared by site.js and the moon page) */
    var moonEngine=function(){
      var RAD=Math.PI/180;
      var TERMS=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]];
      function norm(x){x=x%360;return x<0?x+360:x;}
      function jd(ms){return ms/86400000+2440587.5;}
      function moonLon(ms){
        var T=(jd(ms)-2451545)/36525;
        var Lp=norm(218.3164477+481267.88123421*T-0.0015786*T*T);
        var D=norm(297.8501921+445267.1114034*T-0.0018819*T*T);
        var M=norm(357.5291092+35999.0502909*T-0.0001536*T*T);
        var Mp=norm(134.9633964+477198.8675055*T+0.0087414*T*T);
        var F=norm(93.2720950+483202.0175233*T-0.0036539*T*T);
        var E=1-0.002516*T-0.0000074*T*T;
        var s=0;
        for(var i=0;i<TERMS.length;i++){
          var t=TERMS[i];
          var a=(t[0]*D+t[1]*M+t[2]*Mp+t[3]*F)*RAD;
          var e=t[1]===0?1:(Math.abs(t[1])===1?E:E*E);
          s+=t[4]*e*Math.sin(a);
        }
        var A1=norm(119.75+131.849*T), A2=norm(53.09+479264.290*T);
        s+=3958*Math.sin(A1*RAD)+1962*Math.sin((Lp-F)*RAD)+318*Math.sin(A2*RAD);
        return norm(Lp+s/1e6);
      }
      function sunLon(ms){
        var T=(jd(ms)-2451545)/36525;
        var L0=280.46646+36000.76983*T+0.0003032*T*T;
        var M=(357.52911+35999.05029*T-0.0001537*T*T)*RAD;
        var C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
        var om=(125.04-1934.136*T)*RAD;
        return norm(L0+C-0.00569-0.00478*Math.sin(om));
      }
      function elong(ms){return norm(moonLon(ms)-sunLon(ms));}
      var PHASES=["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
      function phaseIndex(e){return Math.floor(norm(e+22.5)/45)%8;}
      var SIGNS=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
      var GLYPHS=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
      /* info for the moment ms */
      function at(ms){
        var ml=moonLon(ms), e=norm(ml-sunLon(ms));
        return {elong:e,lit:(1-Math.cos(e*RAD))/2,phase:phaseIndex(e),name:PHASES[phaseIndex(e)],lon:ml,sign:Math.floor(ml/30),signName:SIGNS[Math.floor(ml/30)],deg:Math.floor(ml%30)};
      }
      /* find the next time the elongation reaches target (0,90,180,270), from ms */
      function nextAngle(ms,target){
        var step=3600000*3, t=ms, prev=norm(elong(t)-target);
        if(prev>180)prev-=360; /* prev in -180..180; want to cross 0 going up */
        for(var i=0;i<400;i++){
          var t2=t+step, cur=norm(elong(t2)-target); if(cur>180)cur-=360;
          if(prev<0&&cur>=0&&(cur-prev)<90){
            var lo=t,hi=t2;
            for(var k=0;k<40;k++){var mid=(lo+hi)/2,v=norm(elong(mid)-target);if(v>180)v-=360;if(v<0)lo=mid;else hi=mid;}
            return (lo+hi)/2;
          }
          t=t2;prev=cur;
        }
        return null;
      }
      /* next time the moon moves into a new sign, from ms */
      function nextSignChange(ms){
        var start=Math.floor(moonLon(ms)/30), t=ms, step=1800000;
        for(var i=0;i<400;i++){
          var t2=t+step;
          if(Math.floor(moonLon(t2)/30)!==start){
            var lo=t,hi=t2;
            for(var k=0;k<30;k++){var mid=(lo+hi)/2;if(Math.floor(moonLon(mid)/30)===start)lo=mid;else hi=mid;}
            var tt=(lo+hi)/2;
            return {ms:tt,sign:Math.floor(moonLon(tt+60000)/30)};
          }
          t=t2;
        }
        return null;
      }
      /* SVG for a moon: size px, elongation e. waxing lit on the right (northern hemisphere view) */
      function moonSVG(e,size,id){
        var r=50,c=Math.cos(e*RAD),rx=Math.abs(r*c),waxing=e<180,gib=(c<0);
        var lit;
        var sweep=gib?1:0;
        var path="M0 -"+r+"A"+r+" "+r+" 0 0 1 0 "+r+"A"+rx.toFixed(2)+" "+r+" 0 0 "+sweep+" 0 -"+r+"Z";
        var tr=waxing?"":" transform=\"scale(-1 1)\"";
        return '<svg viewBox="-56 -56 112 112" width="'+size+'" height="'+size+'" aria-hidden="true">'
          +'<defs><radialGradient id="mg'+id+'" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fbf3d4"/><stop offset=".6" stop-color="#ecd9a0"/><stop offset="1" stop-color="#cdb676"/></radialGradient></defs>'
          +'<circle r="'+r+'" fill="#2b2340" stroke="#a395bd" stroke-opacity=".55" stroke-width="1.2"/>'
          +'<path d="'+path+'" fill="url(#mg'+id+')"'+tr+'/>'
          +'</svg>';
      }
      return {at:at,elong:elong,moonLon:moonLon,sunLon:sunLon,nextAngle:nextAngle,nextSignChange:nextSignChange,moonSVG:moonSVG,PHASES:PHASES,SIGNS:SIGNS,GLYPHS:GLYPHS,phaseIndex:phaseIndex};
    };
    var SM = moonEngine();
    window.SMMoon = SM;

    /* ---------- social icons, written once and reused in the header, phone menu and footer ---------- */
    var SOCIAL = [
      { name: "Instagram", url: "https://www.instagram.com/selenasilvermoon/", path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
      { name: "Threads", url: "https://www.threads.com/@selenasilvermoon", path: "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" },
      { name: "Facebook", url: "https://www.facebook.com/memosfromsource/", path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
      { name: "YouTube", url: "https://www.youtube.com/@SelenaSilvermoon", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
      { name: "TikTok", url: "https://www.tiktok.com/@selenasilvermoon", path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" }
    ];
    /* ---------- everything with a card on the home page, written once and reused in the header, phone menu and footer ---------- */
    var EXPLORE = [
      ["Memos From Source", "/mfs/"], ["Astrology", "/astrology/"], ["Astrocartography", "/astrocartography/"],
      ["Tarot", "/tarot/"], ["Moon Phases", "/moon-phases/"], ["Numerology", "/numerology/"],
      ["Human Design", "/explore-your-human-design/"], ["Grimoire", "/silvermoon-grimoire/"]
    ];
    var APPS = [["Sound Machine", "/sound-machine/"], ["P.A.T.H.", "/path/"]];
    function linkList(list) {
      var o = "";
      for (var i = 0; i < list.length; i++) o += '<a href="' + list[i][1] + '">' + list[i][0] + '</a>';
      return o;
    }
    function socialLinks(withNames) {
      var out = "";
      for (var i = 0; i < SOCIAL.length; i++) {
        var s = SOCIAL[i];
        out += '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer"' + (withNames ? "" : ' aria-label="' + s.name + '" title="' + s.name + '"') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + s.path + '"/></svg>' + (withNames ? s.name : "") + "</a>";
      }
      return out;
    }

    /* ---------- styles ---------- */
    var CSS = `/* Silvermoon shared header and footer */
.sm-head,.sm-foot{font:500 15px/1.5 Raleway,Arial,sans-serif;color:#ded8ee;background:#211c38}
.sm-head *,.sm-foot *{box-sizing:border-box}
.sm-head a,.sm-foot a{color:inherit;text-decoration:none}
.sm-head a:hover,.sm-foot a:hover{color:#ecd9a0}
.sm-head a:focus-visible,.sm-head summary:focus-visible,.sm-foot a:focus-visible{outline:2px solid #ecd9a0;outline-offset:3px}
.sm-head{position:sticky;top:0;z-index:50;border-bottom:1px solid #3c3254}
.sm-bar{position:relative;max-width:1100px;margin:0 auto;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px}
.sm-logo{font:400 22px/1.3 "Cinzel Decorative",Georgia,serif;color:#f3efff;white-space:nowrap}
.sm-row{display:flex;align-items:center;letter-spacing:.14em;text-transform:uppercase;font-size:13px}
.sm-row a{white-space:nowrap;padding:0 13px;border-left:1px solid #594a78}
.sm-row a:first-child{border-left:0}
.sm-row a:last-child{padding-right:0;color:#ecd9a0}
.sm-row a[aria-current=page],.sm-panel a[aria-current=page]{color:#f3efff;text-decoration:underline;text-decoration-color:#ecd9a0;text-underline-offset:6px}
.sm-soc{position:relative;border-left:1px solid #594a78}
.sm-soc summary{list-style:none;cursor:pointer;padding:0 13px;white-space:nowrap}
.sm-soc summary::-webkit-details-marker{display:none}
.sm-soc summary:hover,.sm-soc[open] summary{color:#ecd9a0}
.sm-row .sm-dd{position:absolute;right:0;top:calc(100% + 18px);width:250px;background:#2b2340;border:1px solid #a395bd;padding:8px 0;letter-spacing:0;text-transform:none;font-size:16px;z-index:60}
.sm-row .sm-dd .sm-ddh{display:block;padding:6px 20px 8px;font-size:13px;color:#b6adcc;border-bottom:1px solid #594a78;margin-bottom:4px}
.sm-row .sm-dd a,.sm-panel .sm-sub a{display:flex;align-items:center;gap:12px;border:0;padding:9px 20px;color:#ded8ee}
.sm-row .sm-dd svg,.sm-panel .sm-sub svg{width:18px;height:18px;fill:#ecd9a0;flex:none}
.sm-row .sm-dd a:last-child{padding-right:20px;color:#ded8ee}
.sm-panel .sm-sub a{padding:8px 20px 8px 38px}
.sm-row .sm-dd.sm-ddl{left:0;right:auto;width:240px;max-height:calc(100vh - 130px);overflow-y:auto}
.sm-row .sm-dd .sm-ddh.sm-ddh2{margin-top:6px;padding-top:10px;border-top:1px solid #594a78}
.sm-soc summary.sm-cur{color:#f3efff;text-decoration:underline;text-decoration-color:#ecd9a0;text-underline-offset:6px}
.sm-panel .sm-subh{display:block;padding:8px 20px 2px 38px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#b6adcc}
.sm-menu{display:none}
.sm-menu summary{list-style:none;cursor:pointer;font-size:30px;line-height:1;padding:4px 8px;color:#f3efff}
.sm-menu summary::-webkit-details-marker{display:none}
.sm-panel{position:absolute;right:14px;top:100%;max-height:calc(100vh - 110px);overflow-y:auto;width:min(270px,calc(100% - 28px));background:#2b2340;border:1px solid #a395bd;padding:6px 0;text-align:left}
.sm-panel a,.sm-panel details summary{display:block;padding:10px 20px;font-size:16px;line-height:1.5;font-weight:500;color:#ded8ee}
.sm-panel details summary{cursor:pointer}
.sm-panel .sm-sub a{padding:7px 20px 7px 38px;color:#cdc6e8}
.sm-panel .sm-join{color:#ecd9a0}
.sm-foot{position:relative;z-index:1;border-top:1px solid #3c3254;padding:40px 20px 26px;text-align:center}
.sm-foot .sm-logo{display:block;margin:0 0 10px}
.sm-foot p{margin:0 auto 22px;max-width:720px;font-size:17px}
.sm-foot .sm-row{justify-content:center;flex-wrap:wrap}
.sm-tools{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px 10px;margin:24px 0 8px;font-size:16px}
.sm-tools svg{width:16px;height:18px;flex:none}
.sm-social{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:22px 0 0}
.sm-social a{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border:1px solid #594a78;border-radius:50%}
.sm-social a:hover{border-color:#ecd9a0}
.sm-social svg{width:19px;height:19px;fill:#ecd9a0}
.sm-foot .sm-copy{margin:30px auto 0;font-size:14px;color:#b6adcc}
@media (max-width:960px){.sm-head .sm-row{display:none}.sm-menu{display:block}.sm-foot .sm-row{display:flex}}
@media (max-width:700px){.sm-foot .sm-row a{border-left:0;padding:6px 12px}.sm-foot .sm-row a:last-child{padding-right:12px}}
/* Silvermoon moon strip */
.sm-moonbar{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 12px;padding:7px 14px;background:#1a1530;border-top:1px solid #3c3254;font:500 15px/1.4 Raleway,Arial,sans-serif;color:#ded8ee;text-align:center;text-decoration:none}
.sm-moonbar *{box-sizing:border-box}
.sm-moonbar:hover{color:#ecd9a0}
.sm-moonbar:focus-visible{outline:2px solid #ecd9a0;outline-offset:-3px}
.sm-moonbar svg{width:56px;height:20px;flex:none;display:block}
.sm-moonbar b{font-weight:600;color:#f3efff}
.sm-moonbar .sm-mlit{color:#b6adcc}
.sm-moonbar .sm-mgo{color:#ecd9a0;letter-spacing:.12em;text-transform:uppercase;font-size:12px}
@media (max-width:520px){.sm-moonbar{font-size:14px;gap:2px 9px;padding:6px 10px}.sm-moonbar .sm-mgo{display:none}}
@media (max-width:430px){.sm-moonbar .sm-mlit{display:none}}`;

    /* ---------- header ---------- */
    var HEAD = '<header class="sm-head"><div class="sm-bar">\n'
      + '<a class="sm-logo" href="/">Selena Silvermoon</a>\n'
      + '<nav class="sm-row" aria-label="Main"><a href="/">Home</a>'
      + '<details class="sm-soc"><summary>Explore &#9662;</summary><div class="sm-dd sm-ddl"><span class="sm-ddh">Explore</span>' + linkList(EXPLORE) + '<span class="sm-ddh sm-ddh2">Apps</span>' + linkList(APPS) + '</div></details>'
      + '<a href="/#about">About</a><a href="/my-page/">My Page</a>'
      + '<details class="sm-soc"><summary>Find Me &#9662;</summary><div class="sm-dd"><span class="sm-ddh">Find me on social media</span>' + socialLinks(true) + '</div></details>'
      + '<a href="/join-the-list/">Join List</a></nav>\n'
      + '<details class="sm-menu"><summary aria-label="Menu">&#9776;</summary><div class="sm-panel">\n'
      + '<a href="/">Home</a>\n'
      + '<details><summary>Explore &#9662;</summary><div class="sm-sub">' + linkList(EXPLORE) + '<span class="sm-subh">Apps</span>' + linkList(APPS) + '</div></details>\n'
      + '<a href="/#about">About</a><a href="/my-page/">My Page</a>'
      + '<details><summary>Find Me On Social Media &#9662;</summary><div class="sm-sub">' + socialLinks(true) + '</div></details>'
      + '<a class="sm-join" href="/join-the-list/">Join List</a>\n'
      + '</div></details>\n</div></header>';

    /* ---------- footer ---------- */
    var CRESC_L = '<svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M5 2A8 8 0 0 1 5 18A11 11 0 0 0 5 2Z"/></svg>';
    var FULL = '<svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M9 2a8 8 0 1 0 .01 0Z"/></svg>';
    var CRESC_R = '<svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M13 2A8 8 0 0 0 13 18A11 11 0 0 1 13 2Z"/></svg>';
    function toolsRow() {
      var all = EXPLORE.slice(1).concat(APPS), seps = [CRESC_L, FULL, CRESC_R, FULL], o = "";
      for (var i = 0; i < all.length; i++) {
        o += '<a href="' + all[i][1] + '">' + all[i][0] + '</a>';
        if (i < all.length - 1) o += seps[i % 4];
      }
      return o;
    }
    var FOOT = '<footer class="sm-foot">\n'
      + '<a class="sm-logo" href="/">Selena Silvermoon</a>\n'
      + '<p>Guiding curious souls through the mystical arts of tarot, astrology, and numerology, with a grimoire to explore.</p>\n'
      + '<nav class="sm-row" aria-label="Footer"><a href="/">Home</a><a href="/#services">Explore</a><a href="/mfs/">Memos From Source</a><a href="/#about">About</a><a href="/my-page/">My Page</a><a href="/join-the-list/">Join List</a></nav>\n'
      + '<div class="sm-tools">' + toolsRow() + '</div>\n'
      + '<div class="sm-social" aria-label="Follow Selena">' + socialLinks(false) + '</div>\n'
      + '<p class="sm-copy">&copy; 2026 Selena Silvermoon. All rights reserved.</p>\n'
      + '</footer>';

    var FONTS = "https://fonts.googleapis.com/css2?family=Cinzel+Decorative&family=Raleway:wght@500;600&display=swap";
    var COUNTER = "https://visitors.selenasilvermoon.workers.dev/t.js";

    function mine(el) { return el && el.getAttribute && el.getAttribute("data-site") === "shared"; }

    /* styles and fonts go in right away so the header never shows unstyled */
    var headEl = doc.head || doc.documentElement;
    var st = doc.createElement("style");
    st.setAttribute("data-site", "shared");
    st.textContent = CSS;
    headEl.appendChild(st);
    var fl = doc.createElement("link");
    fl.rel = "stylesheet";
    fl.href = FONTS;
    fl.setAttribute("data-site", "shared");
    headEl.appendChild(fl);

    /* mark the menu link for the page you are on */
    function markCurrent() {
      var path = location.pathname.replace(/index\.html$/, "");
      if (path === "/" || path === "") return;
      var links = doc.querySelectorAll(".sm-head[data-site=shared] .sm-row a, .sm-head[data-site=shared] .sm-panel a");
      for (var i = 0; i < links.length; i++) {
        var raw = links[i].getAttribute("href") || "";
        if (raw.indexOf("#") > -1 || raw.charAt(0) !== "/") continue;
        if (raw.replace(/index\.html$/, "") === path) {
          links[i].setAttribute("aria-current", "page");
          var dt = links[i].closest ? links[i].closest("details") : null;
          if (dt && dt.firstElementChild && dt.firstElementChild.tagName === "SUMMARY") dt.firstElementChild.className += " sm-cur";
        }
      }
    }

    /* the slim moon strip under the header: triple moon with today's stage lit, phase name and moon sign */
    function triple(stage) {
      /* stage: 0 none lit (new moon), 1 waxing, 2 full, 3 waning */
      var on = "#ecd9a0", off = "none", ring = "#7d6fa0";
      function f(n) { return stage === n ? on : off; }
      function s(n) { return stage === n ? "none" : ring; }
      return '<svg viewBox="0 0 54 20" aria-hidden="true">'
        + '<path d="M5 2A8 8 0 0 1 5 18A11 11 0 0 0 5 2Z" fill="' + f(1) + '" stroke="' + s(1) + '" stroke-width="1" stroke-linejoin="round"/>'
        + '<path d="M27 2a8 8 0 1 0 .01 0Z" fill="' + f(2) + '" stroke="' + s(2) + '" stroke-width="1"/>'
        + '<path d="M49 2A8 8 0 0 0 49 18A11 11 0 0 1 49 2Z" fill="' + f(3) + '" stroke="' + s(3) + '" stroke-width="1" stroke-linejoin="round"/>'
        + '</svg>';
    }
    SM.triple = triple;
    function moonStrip() {
      try {
        var p = location.pathname.replace(/index\.html$/, "");
        if (p === "/moon-phases/" || p === "/moon-phases") return;
        var h = doc.querySelector(".sm-head[data-site=shared]");
        if (!h || doc.querySelector(".sm-moonbar")) return;
        var m = SM.at(Date.now());
        var stage = m.phase === 0 ? 0 : (m.phase <= 3 ? 1 : (m.phase === 4 ? 2 : 3));
        var pct = Math.round(m.lit * 100);
        var label = m.name + " in " + m.signName;
        var a = doc.createElement("a");
        a.className = "sm-moonbar";
        a.href = "/moon-phases/";
        a.setAttribute("data-site", "shared");
        a.setAttribute("aria-label", "Today's moon: " + label + ", " + pct + " percent lit. Open Moon Phases.");
        a.innerHTML = triple(stage)
          + '<span><b>' + m.name + '</b> in ' + m.signName + ' ' + SM.GLYPHS[m.sign] + '&#xFE0E;</span>'
          + '<span class="sm-mlit">' + pct + '% lit</span>'
          + '<span class="sm-mgo">Moon Phases &rarr;</span>';
        h.appendChild(a);
      } catch (e) {}
    }

    /* header goes in as soon as the page body exists, so the page does not jump */
    function addHeader() {
      if (!doc.body) return false;
      if (!doc.querySelector(".sm-head[data-site=shared]")) {
        doc.body.insertAdjacentHTML("afterbegin", HEAD);
        doc.body.firstElementChild.setAttribute("data-site", "shared");
        markCurrent();
        moonStrip();
      }
      return true;
    }
    if (!addHeader()) {
      var mo = new MutationObserver(function () { if (addHeader()) mo.disconnect(); });
      mo.observe(doc.documentElement, { childList: true });
    }

    function finish() {
      addHeader();
      /* remove any old header or footer that was pasted into the page itself */
      var olds = doc.querySelectorAll(".sm-head, .sm-foot");
      for (var i = 0; i < olds.length; i++) { if (!mine(olds[i])) olds[i].parentNode.removeChild(olds[i]); }
      if (!doc.querySelector(".sm-foot[data-site=shared]")) {
        doc.body.insertAdjacentHTML("beforeend", FOOT);
        doc.body.lastElementChild.setAttribute("data-site", "shared");
      }
      /* keep these styles last so page styles cannot override the header and footer */
      headEl.appendChild(st);
      /* visitor counter, unless the page already has its own counter line */
      if (!doc.querySelector('script[src*="visitors.selenasilvermoon.workers.dev"]')) {
        var sc = doc.createElement("script");
        sc.src = COUNTER;
        headEl.appendChild(sc);
      }
    }
    /* only one dropdown open at a time, and a click anywhere else (or Escape) closes it */
    doc.addEventListener("click", function (e) {
      var open = doc.querySelectorAll(".sm-head[data-site=shared] .sm-row details[open]");
      for (var i = 0; i < open.length; i++) if (!open[i].contains(e.target)) open[i].removeAttribute("open");
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var open = doc.querySelectorAll(".sm-head[data-site=shared] details[open]");
      for (var i = 0; i < open.length; i++) open[i].removeAttribute("open");
    });
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", finish);
    else finish();
  } catch (e) {}
})();

/* ---------- stay current ----------
   Phones keep old copies of pages, and a site saved to the iPhone home screen can stay frozen on an old copy for days.
   This checks the site for a newer copy of the page and of its scripts (like this file) when the page opens, when you
   come back to it, and every 10 minutes while it stays open. If something changed it reloads the page by itself.
   If you have typed something into a box on the page, it shows a small "Update ready" bar instead of reloading,
   so nothing you are writing gets lost. Nothing is stored and nothing leaves the site. */
(function () {
  try {
    if (!window.fetch || !window.Promise || !/^https?:$/.test(location.protocol)) return;
    var doc = document, base = {}, last = 0, busy = false, ready = false;

    function urls() {
      var list = [location.href.split("#")[0]], s = doc.querySelectorAll("script[src]");
      for (var i = 0; i < s.length; i++) {
        try {
          var u = new URL(s[i].getAttribute("src"), location.href);
          if (u.origin === location.origin && list.indexOf(u.href) < 0) list.push(u.href);
        } catch (e) {}
      }
      return list;
    }
    function get(u, mode) {
      return fetch(u, { cache: mode, credentials: "same-origin" }).then(function (r) { return r.ok ? r.text() : null; }, function () { return null; });
    }
    /* what this page is made of right now (the copy the browser already has) */
    var snap = Promise.all(urls().map(function (u) {
      return get(u, "force-cache").then(function (t) { if (t !== null) base[u] = t; });
    }));

    function typed() {
      var f = doc.querySelectorAll("input, textarea, select"), n = 0;
      for (var i = 0; i < f.length; i++) {
        var t = (f[i].type || "").toLowerCase();
        if (t === "hidden" || t === "button" || t === "submit" || t === "range" || t === "radio" || t === "checkbox" || t === "file") continue;
        if (f[i].tagName === "SELECT" ? f[i].selectedIndex > 0 : f[i].value !== "" && f[i].value !== f[i].defaultValue) n++;
      }
      return n > 0;
    }
    function bar() {
      if (doc.getElementById("sm-update")) return;
      var b = doc.createElement("button");
      b.id = "sm-update"; b.type = "button"; b.setAttribute("data-site", "shared");
      b.textContent = "Update ready. Tap to refresh.";
      b.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99;max-width:calc(100% - 28px);padding:11px 20px;background:#2b2340;color:#ecd9a0;border:1px solid #ecd9a0;font:500 15px/1.4 Raleway,Arial,sans-serif;cursor:pointer";
      b.onclick = function () { location.reload(); };
      doc.body.appendChild(b);
    }
    function apply() {
      if (typed()) { bar(); return; }
      var k = "sm-updated", now = Date.now(), prev = 0;
      try { prev = +sessionStorage.getItem(k) || 0; sessionStorage.setItem(k, String(now)); } catch (e) {}
      if (now - prev < 30000) return; /* never loop */
      location.reload();
    }
    function check() {
      var now = Date.now();
      if (busy || ready || now - last < 20000 || navigator.onLine === false) return;
      busy = true; last = now;
      snap.then(function () {
        return Promise.all(urls().map(function (u) {
          return get(u, "reload").then(function (t) {
            if (t === null) return false;
            if (base[u] === undefined) { base[u] = t; return false; }
            return base[u] !== t;
          });
        }));
      }).then(function (res) {
        busy = false;
        if (res.indexOf(true) > -1) { ready = true; apply(); }
      }, function () { busy = false; });
    }
    setTimeout(check, 1500);
    doc.addEventListener("visibilitychange", function () { if (doc.visibilityState === "visible") check(); });
    window.addEventListener("pageshow", function (e) { if (e.persisted) { last = 0; check(); } });
    window.addEventListener("focus", check);
    setInterval(function () { if (doc.visibilityState === "visible") check(); }, 600000);
  } catch (e) {}
})();
