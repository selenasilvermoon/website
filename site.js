/* Silvermoon shared site file.
   Every page loads this one file with: <script src="/site.js"></script> as the first line inside <head>.
   It puts the shared header, footer, styles, fonts and visitor counter on the page.
   To change the menu, links, social icons or footer, edit this file only. Every page updates by itself. */
(function () {
  try {
    var doc = document;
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
.sm-menu{display:none}
.sm-menu summary{list-style:none;cursor:pointer;font-size:30px;line-height:1;padding:4px 8px;color:#f3efff}
.sm-menu summary::-webkit-details-marker{display:none}
.sm-panel{position:absolute;right:14px;top:100%;width:min(270px,calc(100% - 28px));background:#2b2340;border:1px solid #a395bd;padding:6px 0;text-align:left}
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
@media (max-width:700px){.sm-foot .sm-row a{border-left:0;padding:6px 12px}.sm-foot .sm-row a:last-child{padding-right:12px}}`;
    var HEAD = `<header class="sm-head"><div class="sm-bar">
<a class="sm-logo" href="/">Selena Silvermoon</a>
<nav class="sm-row" aria-label="Main"><a href="/">Home</a><a href="/#services">Explore</a><a href="/mfs/">Memos From Source</a><a href="/#about">About</a><a href="/#blog">Blog</a><details class="sm-soc"><summary>Find Me &#9662;</summary><div class="sm-dd"><span class="sm-ddh">Find me on social media</span><a href="https://www.instagram.com/selenasilvermoon/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>Instagram</a><a href="https://www.threads.com/@selenasilvermoon" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg>Threads</a><a href="https://www.facebook.com/memosfromsource/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>Facebook</a><a href="https://www.youtube.com/@SelenaSilvermoon" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>YouTube</a><a href="https://www.tiktok.com/@selenasilvermoon" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>TikTok</a></div></details><a href="/join-the-list/">Join List</a></nav>
<details class="sm-menu"><summary aria-label="Menu">&#9776;</summary><div class="sm-panel">
<a href="/">Home</a>
<details><summary>Explore &#9662;</summary><div class="sm-sub"><a href="/tarot/">Tarot</a><a href="/astrology/">Astrology</a><a href="/numerology/">Numerology</a><a href="/explore-your-human-design/">Human Design</a><a href="/silvermoon-grimoire/">Grimoire</a></div></details>
<a href="/mfs/">Memos From Source</a><a href="/#about">About</a><a href="/#blog">Blog</a><details><summary>Find Me On Social Media &#9662;</summary><div class="sm-sub"><a href="https://www.instagram.com/selenasilvermoon/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>Instagram</a><a href="https://www.threads.com/@selenasilvermoon" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg>Threads</a><a href="https://www.facebook.com/memosfromsource/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>Facebook</a><a href="https://www.youtube.com/@SelenaSilvermoon" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>YouTube</a><a href="https://www.tiktok.com/@selenasilvermoon" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>TikTok</a></div></details><a class="sm-join" href="/join-the-list/">Join List</a>
</div></details>
</div></header>`;
    var FOOT = `<footer class="sm-foot">
<a class="sm-logo" href="/">Selena Silvermoon</a>
<p>Guiding curious souls through the mystical arts of tarot, astrology, and numerology, with a grimoire to explore.</p>
<nav class="sm-row" aria-label="Footer"><a href="/">Home</a><a href="/#services">Explore</a><a href="/mfs/">Memos From Source</a><a href="/#about">About</a><a href="/#blog">Blog</a><a href="/join-the-list/">Join List</a></nav>
<div class="sm-tools"><a href="/tarot/">Tarot</a><svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M5 2A8 8 0 0 1 5 18A11 11 0 0 0 5 2Z"/></svg><a href="/astrology/">Astrology</a><svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M9 2a8 8 0 1 0 .01 0Z"/></svg><a href="/numerology/">Numerology</a><svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M13 2A8 8 0 0 0 13 18A11 11 0 0 1 13 2Z"/></svg><a href="/explore-your-human-design/">Human Design</a><svg viewBox="0 0 18 20" aria-hidden="true"><path fill="#ecd9a0" d="M9 2a8 8 0 1 0 .01 0Z"/></svg><a href="/silvermoon-grimoire/">Grimoire</a></div>
<div class="sm-social" aria-label="Follow Selena"><a href="https://www.instagram.com/selenasilvermoon/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></a><a href="https://www.threads.com/@selenasilvermoon" target="_blank" rel="noopener noreferrer" aria-label="Threads" title="Threads"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg></a><a href="https://www.facebook.com/memosfromsource/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg></a><a href="https://www.youtube.com/@SelenaSilvermoon" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a><a href="https://www.tiktok.com/@selenasilvermoon" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a></div>
<p class="sm-copy">&copy; 2026 Selena Silvermoon. All rights reserved.</p>
</footer>`;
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
        if (raw.replace(/index\.html$/, "") === path) links[i].setAttribute("aria-current", "page");
      }
    }

    /* header goes in as soon as the page body exists, so the page does not jump */
    function addHeader() {
      if (!doc.body) return false;
      if (!doc.querySelector(".sm-head[data-site=shared]")) {
        doc.body.insertAdjacentHTML("afterbegin", HEAD);
        doc.body.firstElementChild.setAttribute("data-site", "shared");
        markCurrent();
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
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", finish);
    else finish();
  } catch (e) {}
})();
