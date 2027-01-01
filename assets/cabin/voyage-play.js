function Ms(Ee){let Q=Ee?"BOW":"\u8239\u9996",Be=Ee?"STERN":"\u8239\u5C3E";return`<figure id="chart" hidden>
    <svg viewBox="-56 -13.5 106 30" aria-hidden="true">
      <g id="shipPlan">
      <g stroke="#947754" stroke-width=".19">
        <path d="M-52-8h11M-42 6.6h-10m5 1.4h10M37-8h11M41 7h6m-9 1.4h6"/>
        <path d="M-54 0Q-43-9-21-10.3Q9-11.5 28-10.1Q46-8.8 48 0Q46 8.8 28 10.1Q9 11.5-21 10.3Q-43 9-54 0Z" fill="#101d21" stroke="#d8ba84" stroke-width=".31"/>
        <path d="M-52 0Q-40-8.8-20-9.6Q9-10.8 28-9.4Q45-8.1 47 0Q45 8.1 28 9.4Q9 10.8-20 9.6Q-40 8.8-52 0Z"/>
        <path d="M-55 0H49" stroke-dasharray="2 .94"/>
        <g id="lowerPlan">
          <path d="M-38-3L-33-4.5H-20V4.5H-33L-38 3ZM25-4.5H33L39-3V3L33 4.5H25Z" fill="#2b2926"/>
          <path d="M-34-4V4M-30-4V4M-25-4V4M29-4V4M33-4V4M36-3V3"/>
          <rect x="-7.3" y="-5.9" width="7.7" height="11.8" fill="#68352e"/>
          <rect x=".4" y="-5.9" width="7.7" height="11.8" fill="#264962"/>
          <rect x="8.1" y="-5.9" width="7.7" height="11.8" fill="#265347"/>
          <path d="M-6-1H-1V1H-6ZM10-1H14V1H10ZM-15-6.5H-11V-4.7H-15ZM18 4.6H21.4V6.5H18Z"/>
          <circle cx="4.25" r="2"/>
          <path d="M-3.45-6.7V6.7M4.25-6.7V6.7M11.95-6.7V6.7" stroke-dasharray=".7 .65" stroke="#e9c58d"/>
          <path d="M2 10L-4 15M6 10L-.5 15"/>
        </g>
        <g id="upperPlan" stroke="#dbb77b">
          <rect x="-7.3" y="-8.19" width="23.1" height="16.38" fill="#213239"/>
          <path d="M-7.3-3.1H1.2V3.1H-7.3ZM7.3-3.1H15.8V3.1H7.3Z" fill="#284540"/>
          <circle cx="-3.15" r="1.21"/><circle cx="4.25" r="2"/><circle cx="11.65" r="1.21"/>
          <path d="M-1-5H13M-4 5H10M4.25-5V5" stroke-dasharray=".73 .64"/>
        </g>
        <g stroke="#f2bd73" stroke-width=".17">${[1,-1].map(ce=>`<g transform="translate(4.25 0) scale(${ce}) translate(2.1 7.34)">
      <rect y="-.85" width="6.24" height="1.7" fill="#9c4e35"/>
      <path d="M.6-.65V.65M1.35-.65V.65M2.1-.65V.65M2.85-.65V.65M3.6-.65V.65M4.35-.65V.65M5.1-.65V.65M5.85-.65V.65"/>
    </g>`).join("")}</g>
      </g>
      <g fill="#d3b785" stroke="none" font-size="3.3" text-anchor="middle" letter-spacing=".36">
        <text x="-46.5" y="-9.4">${Q}</text><text x="42.5" y="-9.4">${Be}</text>
      </g>
      </g>
      <g id="railPlan" stroke="#e2c28b" stroke-width=".36">
        <rect x="-45" y="-10.6" width="90" height="21.2" rx="4.2" fill="#1e3032"/>
        <path d="M-46-5h-5V5h5M46-5h5V5h-5M-44-3H44V3H-44Z" fill="#6c3426"/>
        <path d="M-15-10V-3M-15 10V3M15-10V-3M15 10V3M-37-9H-42V9H-37ZM-6-9H6V-5H-6Z" fill="#36847b"/>
        <path d="M23-4h2v-5h-2zm0 8h2v5h-2zm12-8h2v-5h-2zm0 8h2v5h-2Z" fill="#6c3426"/>
        <path d="M-36-11h12m2 0h12m2 0h16m2 0h12m2 0h12M-36 11h12m2 0h12m2 0h16m2 0h12m2 0h12" stroke-width="1"/>
      </g>
      <g id="enginePlan" fill="none" stroke="#e2c28b" stroke-width=".32">
        <path d="M-21-12.6H21V12.6H-21ZM-22-13.4H22V13.4H-22Z" fill="#152525" fill-rule="evenodd"/>
        <path d="M-20-12H20V12H-20ZM-9-6.8H9V6.8H-9Z" fill="#423127" fill-rule="evenodd"/>
        <path d="M-12-9H12V9H-12Z" stroke-dasharray=".91 .72"/>
        <path d="M22-3H29V3H22M24-2L27 0L24 2M-9-1.9H-7V1.9H-9"/>
        <circle r="5.3" stroke="#b46e42"/><circle r="5.9" stroke="#794733"/>
        <path d="M0 3.6Q-6-1-3-3Q-1-4 0-2Q1-4 3-3Q6-1 0 3.6" fill="#ab4930"/>
        <path d="M-4 .13H-1.5L-.88-1.11L.3 1.62L1-.14H4"/>
        <path d="M-43 0H-28L-33-4M-40 0L-36 4M44 0H32L37 4M41 0L37-4" stroke="#846546"/>
      </g>
      <path id="chartTrace" stroke="#ffdf93" stroke-width=".64" stroke-dasharray="1.33 1.22"/>
      <g id="chartStops"></g>
      <g id="chartPoint" stroke="#191615" stroke-width=".37" fill="#fff3bd">
        <circle r="2.9" opacity=".28"/><circle r="1.32" fill="#fffbe5"/>
        <path d="M-1.42-1.91L0-4.87L1.42-1.91L0-2.46Z"/>
      </g>
    </svg>
    <figcaption><span id="where"></span><button id="mapCall" type="button" hidden></button></figcaption>
  </figure>`}function Pi(Ee){let Q=(_e,en)=>Ee?en:_e,Be=Ee?"/en/cabin/":"/cabin/",je=(_e,en,O)=>Ee?`<span>${en}</span><span class="short" aria-hidden="true">${O}</span>`:_e,ce=_e=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${_e}</svg>`,re=_e=>`title="${_e}" aria-label="${_e}"`;return`<main aria-labelledby="name">
  <canvas id="scene" aria-label="${Q("\u672A\u520A\u865F\u7B2C\u4E09\u4EBA\u7A31\u63A2\u7D22","Explore The Unpublished in third person")}" aria-describedby="controls"></canvas>
  <div id="veil" aria-hidden="true"></div>
  <button id="glint" hidden>${ce('<path d="M12 2C13 9 15 11 22 12C15 13 13 15 12 22C11 15 9 13 2 12C9 11 11 9 12 2Z"/>')}</button>
  <header>
    <a id="returnCabin" href="${Be}#from-unpublished" aria-keyshortcuts="Escape" ${re(Q("\u8FD4\u56DE\u5C0F\u5C4B","Return to the cabin"))}>${ce('<path d="M20 12 H4 M11 5l-7 7 7 7"/>')}<span>${Q("\u5C0F\u5C4B","Cabin")}</span></a>
    <h1 id="name">${Q("\u672A\u520A\u865F","The Unpublished")}</h1><span id="place" hidden aria-live="polite"></span>
  </header>
  <nav id="actions" aria-label="${Q("\u63A2\u7D22\u5DE5\u5177","Exploration controls")}" hidden>
    <button id="issue" hidden aria-haspopup="dialog" aria-controls="panel" ${re(Q("\u95B1\u8B80\u672A\u520A\u865F\u7B2C\u3007\u671F","Read issue No. 0"))}>${ce('<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14"/><path d="m7 8 1 2 1 1-1 1-1 2-1-2-1-1 1-1Z"/>')}</button>
    <button id="orbit" aria-keyshortcuts="V" aria-pressed="false">${ce('<path d="m3 15 9-3 9 3-3 5H6ZM12 2v10M12 3l7 8-7-2ZM10 5v5l-5 2Z"/>')}<span id="orbitText">${Q("\u770B\u5168\u8239","View ship")}</span></button>
    <button id="leaveCar" hidden aria-keyshortcuts="V" ${re(Q("\u8FD4\u56DE\u7B2C\u3007\u6708\u53F0","Return to Platform 0"))}>${ce('<path d="M10 3H4v18h6m-1-9h13l-5 5m5-5-5-5"/>')}<span>${Q("\u56DE\u6708\u53F0","Platform")}</span></button>
    <button id="salute" hidden aria-pressed="false" aria-keyshortcuts="G">${ce('<g transform="rotate(-13 12 12)"><path d="M2 9v4m0-2h8m-4 0V7m3 4V7m1 3q7 0 11-5v12q-4-5-11-5ZM21 4v14M6 11v5a3 3 0 0 0 3 3h3a3 3 0 0 0 0-6h-2"/></g>')}<span>${Q("\u9CF4\u7B1B","Horn")}</span></button>
    <button id="portrait" ${re(Q("\u8FD1\u770B\u7CBE\u9748","View the spirit"))} aria-pressed="false">${ce('<path d="M7 12 12 2l5 10c3 5 2 9-5 9s-8-4-5-9ZM7 12q5 2 10 0M12 2 6 9l-2 6"/><path d="M10.5 16v1m3-1v1" stroke-width="1.8"/>')}</button>
    <button id="camera" aria-keyshortcuts="P" ${re(Q("\u7559\u5F71\uFF0C\u88FD\u4F5C\u660E\u4FE1\u7247","Take a photo or make a postcard"))}>${ce('<path d="M3 7h4l2-3h6l2 3h4v13H3ZM4 10h3"/><circle cx="12" cy="13" r="4.2"/>')}</button>
    <button id="sound" ${re(Q("\u74B0\u5883\u97F3","Ambient sound"))} aria-pressed="false">${ce('<path d="M4 9h3l5-4v14l-5-4H4Z"/><path id="audioIcon" d="m16 10 5 5m0-5-5 5"/>')}</button>
    <button id="help" aria-haspopup="dialog" aria-controls="panel" aria-keyshortcuts="H" ${re(Q("\u822A\u884C\u6307\u5357","Voyage guide"))}>${ce('<circle cx="12" cy="12" r="9"/><path d="m7 17 3.4-6.6L17 7l-3.4 6.6Z"/><circle cx="12" cy="12" r=".7"/>')}</button>
  </nav>
  <div id="stick" aria-hidden="true" hidden><div id="thumb"></div></div>
  <p id="controls" class="sr">${Q("\u7528\u65B9\u5411\u9375\u6216 WASD \u79FB\u52D5\u3002Q \u548C R \u8F49\u5411\u3002\u6309 H \u67E5\u770B\u6307\u5357\uFF0C\u6309 Esc \u56DE\u5C0F\u5C4B\u3002","Move with WASD or the arrow keys. Turn with Q and R. Press H for the guide or Escape to return to the cabin.")}</p>
  <div id="itinerary" hidden>
    <button id="follow" aria-pressed="false"></button>
    <button id="endRoute" ${re(Q("\u505C\u6B62\u5F15\u8DEF","End route"))}>${ce('<path d="m7 7 10 10M7 17 17 7"/>')}</button>
  </div>
  <button id="seaGauge" hidden aria-haspopup="dialog" aria-controls="panel">
    <span>${Q("\u56DB\u65B9\u71C8","Beacon log")}</span><i></i><i></i><i></i><i></i>
  </button>
  <div id="discovery" role="status" hidden></div>
  <div id="hint" role="status"></div>
  <div id="choices">
    <button id="poseSpirit" aria-keyshortcuts="E" hidden></button>
    <button id="pair" aria-keyshortcuts="F" hidden></button>
    <button id="act" aria-keyshortcuts="E" aria-haspopup="dialog" aria-controls="panel" hidden></button>
    <button id="alt" aria-keyshortcuts="F" hidden></button>
    <button id="nextView" aria-keyshortcuts="N" hidden>${Q("\u4E0B\u4E00\u666F","Next view")}${ce('<path d="m5 6 6 6-6 6m8-12 6 6-6 6"/>')}</button>
  </div>
  <dialog id="panel" aria-labelledby="heading" aria-describedby="text">
    <div id="illustration" hidden>
      <button id="plate" aria-pressed="false">
        <canvas id="etching" width="0" height="0" aria-hidden="true"></canvas>
        <span id="asideNote" hidden></span>
        <span id="flipLabel"></span>
      </button>
      <button id="pursue" hidden></button>
    </div>
    <div id="mark"></div><h2 id="heading"></h2>
    <div id="guideTabs" hidden role="group" aria-label="${Q("\u6307\u5357\u5206\u9801","Guide sections")}">
      <button id="routes">${Q("\u822A\u5716","Chart")}</button>
      <button id="souvenir">${Q("\u8239\u7968","Ticket")}</button>
      <button id="manual">${Q("\u64CD\u4F5C","Controls")}</button>
    </div>
    <div id="leaves" tabindex="0" role="region" aria-labelledby="heading">
      <section id="destinations" hidden>
        ${Ms(Ee)}
        <div id="directory">
          <div id="floors" role="group" aria-label="${Q("\u9078\u64C7\u5340\u57DF","Choose an area")}">
            <button>${Q("\u5169\u8237","Streets")}</button>
            <button>${Q("\u8239\u8259","Cabins")}</button>
            <button>${Q("\u4E0A\u5C64","Upper")}</button>
            <button id="outings">${Q("\u5947\u9047","Trips")}</button>
          </div>
          <div id="stops"></div>
        </div>
      </section>
      <section id="channel" hidden aria-label="${Q("\u63D0\u71C8\u8247\u9818\u822A\u5716","Tender pilot chart")}">
        <figure>
          <svg id="soundings" viewBox="-99 -95 198 190" aria-hidden="true">
            <defs><pattern id="bearings" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" stroke="#9bc2bd" stroke-opacity=".14" stroke-width=".48"/></pattern></defs>
            <rect x="-99" y="-95" width="198" height="190" fill="url(#bearings)"/>
            <g stroke-width=".6" stroke="#c69f5a">
              <circle r="90" stroke-dasharray="1 4" stroke-width="3"/>
              <circle r="86"/><circle r="81.5" cx="4" cy="3" opacity=".34"/><circle r="54" opacity=".43"/>
              <path d="M0-82V82M-86 0H86" opacity=".35"/>
              <path d="M-40 71L-33 73L-4 22L-1 11H-6L-12 18Z" fill="#61533e"/>
              <path d="M-54 0Q-43-13-12-12H31L48-6V6L31 12H-12Q-43 13-54 0Z" fill="#493e30" stroke="#efc377"/>
              <path d="M-38 0H42M-29-4H35V4H-29Z"/>
              <path d="M-2-76L0-83L2-76Z" fill="#efc377"/>
            </g>
            <g id="soundMarks"></g>
            <g id="tenderPoint" fill="#fbffec" stroke="#94e5d7" stroke-width=".9">
              <circle r="7" fill="#121e22"/><path d="M0-5L3.6 4 0 2-3.6 4Z"/>
            </g>
          </svg>
          <figcaption id="lightsCount"></figcaption>
        </figure>
        <div>
          <p>${Q("\u9078\u4E00\u76DE\u71C8\u9818\u822A\uFF0C\u62B5\u9054\u5F8C\u89AA\u624B\u9EDE\u4EAE\u3002\u9014\u4E2D\u53EF\u96A8\u6642\u63A5\u624B\u3002","Choose a light to sail to, then light it yourself. Take over at any time.")}</p>
          <div id="seaPorts"></div>
        </div>
      </section>
      <section id="stub" hidden>
        <canvas id="ticket" role="img" aria-describedby="receipt"></canvas>
        <div id="receipt"></div>
        <button id="nextPunch" hidden>${ce('<path d="M19 14l3-3-4-6-6 4-6-4-4 6 3 3-2 4 4 1 5-4 5 4 4-1ZM12 9v9"/>')}<span id="punchName"></span></button>
        <button id="saveTicket" ${re(Q("\u5B58\u4E0B\u8239\u7968\u5716\u7247","Save ticket image"))}>${ce('<path d="M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5"/>')}${Q("\u5B58\u5716","Save image")}</button>
        <button id="ribbonToggle" aria-expanded="false" aria-controls="ribbon">${ce('<path d="M5 3h14v19l-7-5-7 5z"/>')}${Q("\u66F8\u7C64","Bookmark")}</button>
        <section id="ribbon" aria-labelledby="ribbonTitle" hidden>
          <h3 id="ribbonTitle">${ce('<path d="M5 3h14v19l-7-5-7 5zM12 6v7m-3-3h6"/>')}${Q("\u591C\u822A\u66F8\u7C64","Voyage bookmark")}</h3>
          <div id="ribbonInfo" role="status" aria-atomic="true"></div>
          <div id="ribbonTools">
            <button id="ribbonLoad" hidden>${Q("\u5F9E\u66F8\u7C64\u7E8C\u822A","Load voyage")}</button>
            <button id="ribbonSave"></button>
            <button id="ribbonRemove" hidden>${Q("\u79FB\u9664","Remove")}</button>
          </div>
          <div id="ribbonCheck" hidden>
            <button id="ribbonConfirm"></button>
            <button id="ribbonCancel">${Q("\u53D6\u6D88","Cancel")}</button>
          </div>
        </section>
      </section>
      <label id="glintOption" hidden><input id="glints" type="checkbox" checked>${Q("\u7528\u5FAE\u5149\u6A19\u8A18\u9084\u6C92\u63A2\u7D22\u7684\u7269\u4EF6","Mark undiscovered objects with a glint")}</label>
      <div id="text"></div>
      <section id="workbench" hidden>
        <p id="legend"></p>
        <div id="apparatus"></div>
        <div id="auxiliary"></div>
        <p id="result" role="status"></p>
      </section>
    </div>
    <div id="guideFoot" hidden>
      <span>${Q("\u9078\u4E00\u8655\uFF0C\u8ACB\u7D19\u86FE\u5F15\u8DEF","Choose a stop to call the paper moth")}</span>
      <label><input id="escort" type="checkbox" checked> ${Q("\u81EA\u52D5\u8DDF\u96A8","Auto-walk")}</label>
    </div>
    <footer>
      <div id="leafNav" hidden>
        <button id="previousLeaf" aria-keyshortcuts="ArrowLeft" ${re(Q("\u4E0A\u4E00\u9801","Previous page"))}>${ce('<path d="M21 12H3m7-7-7 7 7 7"/>')}</button>
        <span id="folioIndex" aria-hidden="true"></span><span id="folioTitle" class="sr" aria-live="polite"></span>
        <button id="nextLeaf" aria-keyshortcuts="ArrowRight" ${re(Q("\u4E0B\u4E00\u9801","Next page"))}>${ce('<path d="M3 12h18m-7-7 7 7-7 7"/>')}</button>
      </div>
      <button id="restart">${je("\u56DE\u5230\u77F3\u968E","Back to the steps","Steps")}</button>
      <button id="board">${je("\u524D\u5F80\u7532\u677F","Go to the deck","Deck")}</button>
      <button id="stairs">${je("\u524D\u5F80\u6A13\u68AF","Find the stairs","Stairs")}</button>
      <button id="platform" hidden>${Q("\u56DE\u5230\u6708\u53F0","Back to platform")}</button>
      <button id="close" autofocus>${Q("\u7E7C\u7E8C","Resume")}</button>
    </footer>
  </dialog>
  <section id="finder" hidden aria-label="${Q("\u76F8\u6A5F","Camera")}">
    <div id="sights" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <button id="finishPhoto" aria-keyshortcuts="Escape">${ce('<path d="M5 5l14 14M19 5 5 19"/>')}${Q("\u7D50\u675F\u7559\u5F71","Exit camera")}</button>
    <p id="compose">${Q("\u62D6\u66F3\u69CB\u5716\u3000\xB7\u3000\u96D9\u6307\u6216\u6EFE\u8F2A\u7E2E\u653E","Drag to frame   \xB7   Pinch or scroll to zoom")}</p>
    <button id="angle" aria-pressed="false" aria-keyshortcuts="F">${ce('<path d="M2 5h20v14H2Zm1 13 6-8 4 5 3-4 5 7"/><circle cx="15" cy="8" r="1"/>')}<span id="angleName"></span></button>
    <button id="shutter" ${re(Q("\u6309\u4E0B\u5FEB\u9580","Take photo"))} aria-haspopup="dialog" aria-controls="proof" aria-keyshortcuts="E"></button>
  </section>
  <dialog id="proof" aria-labelledby="printTitle">
    <h2 id="printTitle">${Q("\u591C\u822A\u7559\u5F71","Night photograph")}</h2>
    <canvas id="photoPrint" role="img" width="0" height="0"></canvas>
    <p id="paperError" role="status" hidden></p>
    <div id="formats" role="group" aria-label="${Q("\u76F8\u7247\u683C\u5F0F","Picture style")}">
      <button id="plainPrint">${Q("\u539F\u666F","Original")}</button>
      <button id="cardPrint">${Q("\u660E\u4FE1\u7247","Postcard")}</button>
    </div>
    <footer>
      <button id="retake">${Q("\u91CD\u62CD","Retake")}</button>
      <a id="savePhoto" aria-disabled="true">${ce('<path d="M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5"/>')}${Q("\u5132\u5B58\u5716\u7247","Save photo")}</a>
      <button id="donePrint" autofocus>${Q("\u5B8C\u6210","Done")}</button>
    </footer>
  </dialog>
  <dialog id="turnstile" aria-labelledby="boarding">
    ${ce('<path d="M4 14V6q0-3 8-3t8 3v8q0 3-3 3H7q-3 0-3-3ZM4 7h16M4 12h16M7 15h1m8 0h1m-5-8v5M4 22l4-5m12 5-4-5"/>')}
    ${ce('<path d="M12 2v12M12 3l6 8-6-2M2 15l10-3 10 3-4 5H6ZM1 22q2-1 5 0t6 0 6 0 5 0"/>')}
    ${ce('<path d="M12 21Q1 14 2 8A5.4 5.4 0 0 1 12 6A5.4 5.4 0 0 1 22 8Q23 14 12 21ZM5 11H9L11 8L13 15L15 11H19"/>')}
    ${ce('<path d="M12 19L2 5l10 5 10-5-7 11-3 3Zm0 0v-9M2 5l7 8m13-8-7 8M7 17l-4 3m5-1-2 3"/>')}
    <p id="boarding" role="status"></p>
    <button id="stay" autofocus></button>
  </dialog>
  <div id="curtain">
    <div>
      ${ce('<path d="M12 1C11 9 9 11 1 12c8 1 10 3 11 11 1-8 3-10 11-11-8-1-10-3-11-11Z"/><circle cx="12" cy="12" r="2"/>')}
      <div id="loading" role="status">${Q("\u6B63\u5728\u8F09\u5165\u672A\u520A\u865F\u2026","Loading The Unpublished\u2026")}</div>
      <noscript>${Q("\u8ACB\u555F\u7528 JavaScript \u4E26\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002","Enable JavaScript and reload the page.")}</noscript>
      <a id="retry" href="${Be}unpublished/">${Q("\u91CD\u65B0\u8F09\u5165","Reload")}</a>
    </div>
  </div>
</main>`}function Ai(Ee,Q,Be){let je=document.createElement("link");return je.rel="stylesheet",je.href=Q,new Promise((ce,re)=>{Be.throwIfAborted();let _e=()=>re(Be.reason);Be.addEventListener("abort",_e,{once:!0}),je.onload=()=>{Be.removeEventListener("abort",_e),ce()},je.onerror=()=>re(new Error("Voyage stylesheet unavailable")),Ee.append(je,document.createRange().createContextualFragment(Pi(document.documentElement.lang.startsWith("en"))))})}function Si({userAgent:Ee,platform:Q,maxTouchPoints:Be}){return/iPhone|iPad|iPod/.test(Ee)||Be>1&&(Q==="MacIntel"||/Macintosh/.test(Ee))}var St={ao:"/assets/cabin/voyage-ao.bin.gz?v=3dca79badcd0",noise:"/assets/cabin/voyage-noise.bin?v=43bee01f8d81",etching:"/assets/cabin/voyage-etching.webp?v=33928433d411",sky:"/assets/cabin/voyage-sky.webp?v=9dd00e374eec",floor:"/assets/cabin/voyage-floor.webp?v=2907a8accaf5",sea:"/assets/cabin/voyage-sea.m4a?v=c1608f7639f2",hatch:"/assets/cabin/voyage-hatch.m4a?v=58706598252d",journeys:{"seventh-car":{url:"/assets/cabin/voyage-seventh-car.js?v=da8e382b0836",programs:["coach","deep","plankton"]},"night-ferry":{url:"/assets/cabin/voyage-night-ferry.js?v=f3ac2de054ed",programs:["beacon","flotilla"]},"whale-heart":{url:"/assets/cabin/voyage-whale-heart.js?v=2a6687eef744",programs:["engine","embers"]},"sky-post":{url:"/assets/cabin/voyage-sky-post.js?v=83c79e5d04a4",programs:["paper"]},"sea-letters":{url:"/assets/cabin/voyage-sea-letters.js?v=6b349480020c",programs:["islands","spindrift"]}},worker:"/assets/cabin/voyage-shapes.js?v=8393d2aaecbd"},aa={"air.f":`in vec2 st;
in vec4 ink;
flat in int effect;
uniform sampler2D plates;
out vec4 frag;
void main(){
float mask;
if(effect==0){
float t=.5*st.y+.5;
float dust=field(vec2(55.*st.x,st.y*8.)+vec2(cos(phase()),sin(phase()))*2.);
float rays=ss(.75+.46*dust-.64*exp(-sq(st.x*10.)));
mask=exp(-3.76*sq(st.x))*rays*sq(1.-t)*smoothstep(0.,.083,t);
}else if(effect==1){
float d=dot(st,st);
mask=.22*exp(-3.79*d)+.79*exp(-13.*d);
}else if(effect==2){
mask=exp(-4.34*dot(st,st))*(.46+field(st*63.));
}else if(effect==4){
float d=dot(st,st);
mask=.61*exp(-4.16*d)+1.28*exp(-112.*d);
}else if(effect==5){
vec2 s=abs(st);
float flare=exp(-min(s.x,s.y)*38.)*max(0.,1.-length(s));
mask=.52*exp(-7.8*dot(s,s))+.79*flare;
}else if(effect==6){
mask=1.-abs(st.x);
}else{
mask=texture(plates,(vec2(5.5,5.5)+st*.49)*.125).r;
}
frag=vec4(ink.rgb,ink.a*mask);
}`,"air.v":`out vec2 st;
out vec4 ink;
flat out int effect;
uniform vec4 tales;
vec3 echoStar(int k){
const vec2 chart[7]=vec2[7](vec2(.13,.31),vec2(.16,.61),vec2(.32,.76),vec2(.47,.52),
vec2(.59,.24),vec2(.75,.43),vec2(.87,.17));
return vec3(-.236,.46,-1.)+vec3((chart[k]-.5)*vec2(.74,-.46),0.);
}
void main(){
int id=gl_VertexID/6;
float i=float(id),f=phase();
vec2 q=quadID(gl_VertexID);
st=q;
vec3 right=rightVec(),up=cross(right,dir);
float a=H(i+.15),b=H(i+71.3),c=H(i+46.8);
vec3 center;
vec3 diff;
if(id<12){
effect=0;
float x=-3.45+7.7*float(id/4);
float s=id%2==0?-1.:1.;
float k=id%4<2?-1.:1.;
vec3 sill=vec3(x+2.57*k,15.283,5.714*s);
vec3 ray=vec3(-.888*k,-1.626,-2.648*s);
float t=.5+.5*q.y;
vec3 wing=cross(eye-sill,ray);
float angle=length(wing)/max(.1,length(eye-sill)*length(ray));
center=sill+ray*t;
diff=wing/max(.001,length(wing))*q.x*mix(.393,.774,t);
ink=vec4(.49,.729,.916,.172*smoothstep(.08,.63,angle));
ink.a*=1.-smoothstep(5.,7.35,abs(eye.z));
ink.a*=1.-smoothstep(3.63,6.9,abs(hero.x-x));
if(hero.y>15.46)ink.a=0.;
}else if(id<204){
effect=1;
int room=(id-12)/32;
bool high=room>=3;
float x=4.25+(high?7.4:7.7)*float(room%3-1);
float z=(c-.5)*(high?5.67:9.93);
center=vec3(x+(a-.5)*5.483,(high?18.31:14.)+2.82*b,z);
center+=vec3(.213*sin(f*2.+i),.18*sin(f*3.+i*4.),.192*cos(f+i));
float r=.012+.019*H(i-.33);
diff=r*(q.x*right+q.y*up);
float pulse=.71+.29*cos(f*5.+i*3.1);
ink=vec4(abs(z)>3.3?vec3(.71,.89,1.):vec3(1.,.775,.432),pulse*.746);
ink.a*=1.-smoothstep(5.,10.,distance(eye,center));
if(high!=(hero.y>16.74))ink.a=0.;
}else if(id<220){
effect=2;
float age=fract(i/16.+time*.65);
center=vec3(-11.602,15.011,-5.907);
center+=vec3(.083*sin(9.*age+f*3.)+.122*age,.73,.056*cos(f*2.+9.*age))*age;
float r=.036+.126*age;
diff=r*(q.x*right+q.y*up);
ink=vec4(.826,.883,.85,.248*sin(age*PI));
ink.a*=1.-smoothstep(4.7,8.8,distance(eye,center));
if((eye.z-hero.z)*(center.z-hero.z)>0.&&abs(hero.z+5.6)>1.)ink.a=0.;
}else if(id<262){
effect=3;
float t=fract(i/42.+time*(c>.53?.15:.10));
float s=id%2==0?-1.:1.;
float wind=1.34*sin(f*4.+a*TAU+t*5.);
center=vec3(-45.46+4.89*t+1.3*b,20.95-.7*b-4.55*t,s*(3.47+wind-2.53*t));
center.y+=.135*sin(t*23.+i);
float turnAngle=f*6.+a*TAU;
vec2 u=turn(q,turnAngle);
diff=(.061+.071*b)*(right*u.x+up*u.y*cos(t*14.7+i)+dir*u.y*sin(t*14.7+i));
ink=vec4(mix(vec3(.732,.169,.072),vec3(.98,.583,.173),b),smoothstep(0.,.14,t));
ink.a*=1.-smoothstep(.773,1.,t);
ink.rgb+=vec3(.22,.296,.13)*tales.x;
ink.a*=1.-smoothstep(10.,16.,distance(eye,center));
}else if(id<286){
effect=4;
float r=.58+.71*a;
float angle=i*23.+f*(b<.5?1.:-1.);
float h=.35+1.37*c+.21*sin(f*4.+i*21.);
center=hero.xyz+vec3(r*sin(angle),h,r*cos(angle));
center.xz+=vec2(.13,.25)*sin(vec2(4.,7.)*f+i);
diff=(.072+.074*b)*(right*q.x+up*q.y);
ink=vec4(mix(vec3(1.,.851,.334),vec3(.55,1.,.74),a),garden.y*(.41+.53*sq(sin(3.*f+i))));
}else if(id<299){
effect=5;
int k=id-286;
if(k<7){
center=eye+echoStar(k)*348.;
diff=(6.+3.*a)*(right*q.x+up*q.y);
ink=vec4(1.,.906,.717,garden.w*(.83+.17*sin(f*5.+i)));
}else{
vec3 start=echoStar(k-7),end=echoStar(k-6);
center=eye+mix(start,end,q.y*.5+.5)*348.;
diff=normalize(cross(end-start,start))*q.x*.74;
effect=6;
ink=vec4(.78,.88,1.,garden.w*.58);
}
}else{
effect=4;
float age=fract(a+f/TAU*(b<.5?1.:2.));
center=vec3(-15.-c*17.,2.4+age*10.,14.17+b*16.);
center.xz+=.68*vec2(sin(f*2.+i),cos(f*2.+i));
diff=(.072+.132*b)*(right*q.x+up*q.y);
ink=vec4(1.,.63,.19,.83*sin(age*PI)*weather.x);
}
ink.a*=smoothstep(.42,1.62,distance(eye,center));
if(effect!=0&&inPortraitForeground(center))ink.a=0.;
gl_Position=effect!=0&&ink.a<.003?vec4(2.,2.,2.,1.):project(center+diff);
}`,base:`uniform vec3 eye,dir;
uniform vec2 proj;
uniform vec4 hero;
uniform vec3 portraitPlane;
bool inPortraitForeground(vec3 p){
return portraitPlane.z>0. && p.y>hero.y+.028 &&
dot(p.xz-hero.xz,portraitPlane.xy)>portraitPlane.z;
}
uniform vec4 gestures;
uniform vec4 run;
uniform vec4 sentry;
uniform vec4 companion;
uniform vec4 weather;
uniform vec4 garden;
uniform vec4 archive;
uniform vec4 tender;
uniform float strokes;
uniform vec2 course;
uniform vec4 beacons,echoes;
uniform vec4 pressure;
const vec2 outerLights[4]=vec2[4](vec2(40.,86.),vec2(94.,8.),vec2(20.,-87.),vec2(-81.,-27.));
uniform vec2 rail;
uniform vec4 inkNib;
vec3 glassInk(float index){
return index<.5?vec3(1.,.64,.19):index<1.5?vec3(.26,.977,1.):vec3(1.,.34,.72);
}
uniform int part;
uniform sampler2D clouds,noiseMap;
uniform float time,reply;
const float PI=3.1415926536;
const vec3 seaHaze=vec3(.329,.395,.425);
const vec3 eclipse=normalize(vec3(.435,.279,-.856));
const float TAU=6.283185307;
float sq(float x){return x*x;}
float ss(float x){return clamp(x,0.,1.);}
float H(float x){return fract(sin(x*63.071)*23047.62);}
float field(vec2 u){return texture(noiseMap,u/256.).r;}
float grit(vec2 u){return texture(noiseMap,u/256.).g;}
vec2 turn(vec2 p,float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c)*p;}
float phase(){return time*.31415926536;}
float heartbeat(){
float t=fract(.13+time*.6);
return (exp(-sq((t-.13)*13.))+.56*exp(-sq((t-.342)*15.)))*pressure.w;
}
float bearingPulse(vec3 p){
float r=abs(p.x-7.)*.097+max(0.,11.-p.y)*.17;
return pow(.5+.5*cos(phase()*12.-r*1.71-.82),5.);
}
bool cutHouse(vec3 p){
if(run.z<.5||hero.y<=13.||p.y<=hero.y+.07)return false;
float side=eye.z*hero.z>0.?min(abs(eye.z),abs(hero.z)):0.;
float cutoff=.47+8.*smoothstep(5.73,6.92,side);
return dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cutoff;
}
vec3 rightVec(){return normalize(cross(dir,vec3(0.,1.,0.)));}
vec4 project(vec3 v){
vec3 r=rightVec(),delta=v-eye;
float z=dot(delta,dir);
return vec4(dot(delta,r)/proj.x/proj.y,dot(delta,cross(r,dir))/proj.x,z*1.00018-.18,z);
}
vec2 quadID(int id){
int j=id%6;
return vec2(j==1||j==2||j==4?1.:-1.,j>=2&&j!=3?1.:-1.);
}
vec3 colorFog(vec3 c,vec3 p){
float dist=distance(p,eye);
float fog=dist*(.00126+.00195*exp(-max(0.,p.y)*.186));
float mist=1.-exp(-fog*fog*2.7-.34*fog);
return mix(c,seaHaze,mist);
}
float seaHeight(vec2 q){
float f=phase();
return .32*sin(dot(q,vec2(.387,.285))+4.*f)+.22*sin(dot(q,vec2(-.48,.76))+6.*f)+.115*sin(dot(q,vec2(.855,1.157))+8.*f)+.104*sin(dot(q,vec2(1.48,-.52))+8.*f);
}`,"glow.f":`in vec2 st;
in float brightness;
out vec4 frag;
void main(){
float d=dot(st,st);
float halo=(.112*exp(-d*4.5)+.21*exp(-d*35.))*(1.-smoothstep(.7,1.,d));
frag=vec4(1.,.54,.156,halo*brightness);
}`,"glow.v":`layout(location=0) in vec3 source;
layout(location=1) in float radius;
out vec2 st;
out float brightness;
void main(){
vec2 uv=quadID(gl_VertexID);
bool joint=radius<0.;
brightness=1.;
if(joint){
if(pressure.w<=0.){st=vec2(0.);gl_Position=vec4(2.,2.,2.,1.);return;}
brightness=pressure.w*(.74+1.26*bearingPulse(source))+heartbeat()*.59;
}
vec3 p=source;
if(run.z<.5)p.y+=.26*sin(phase()*4.-.63);
vec3 view=normalize(eye-p);
float q=abs(radius)*(1.+.025*sin(phase()*27.+p.x));
vec3 r=rightVec();
p+=view*min(.6,abs(radius)*.34)+q*(uv.x*r+uv.y*cross(r,dir));
st=uv;
gl_Position=project(p);
if(rail.y<.5 && (abs(radius)<1.1||distance(source,eye)<5.4) && run.z>.5 && (distance(source,eye)<1.32 ||
dot(source.xz-hero.xz,normalize(eye.xz-hero.xz))>.25))gl_Position=vec4(2.,2.,2.,1.);
}`,"guide.f":`in vec2 wing;
flat in int kind;
out vec4 frag;
void main(){
vec2 p=wing;
if(kind==2){
if(p.y<.49*(1.-p.x)||p.x>.996-.42*p.y||p.y>.72+.29*p.x)discard;
float ink=smoothstep(.035,.061,abs(p.y-.41-.23*p.x));
float gold=step(.023,abs(p.x-.817+.42*p.y));
vec3 c=mix(vec3(.73,.464,.15),mix(vec3(1.,.86,.62),vec3(.99,.993,.89),ink),gold);
frag=vec4(c,1.);
}else{
float r=length(p);
float a=kind==0?smoothstep(.0,.91,1.-r):.55*pow(max(0.,1.-r),3.);
frag=vec4(1.,.749,.346,a);
}
}`,"guide.v":`uniform vec4 route[8];
out vec2 wing;
flat out int kind;
void main(){
int i=gl_VertexID/6;
vec2 q=quadID(gl_VertexID);
float f=phase(),s=sin(f*4.0);
vec4 k=route[i<8?i:3];
vec3 center=k.xyz,right=rightVec(),up=cross(right,dir);
vec3 d;
if(i<8){
kind=0;
float r=.033+.026*(.5+.5*cos(float(i)*1.62-10.*f));
d=(right*q.x+up*q.y)*r;
d.y+=.184+.054*sin(float(i)*.94+6.*f);
wing=q;
}else{
center.y+=1.11+.116*s;
center.xz+=turn(vec2(.18*cos(f*3.),0.),-k.w);
if(i==8){
kind=1;
d=(right*q.x+up*q.y)*.46;
wing=q;
}else{
kind=2;
float side=i==9?-1.:1.;
vec2 uv=q*.5+.5;
float angle=.45+.68*sin(f*25.);
d=vec3(side*cos(angle)*.227*uv.x,sin(angle)*.227*uv.x,.24*(uv.y-.52)-.107*uv.x);
d.y+=.083*(1.-uv.y);
d.xz=turn(d.xz,-k.w);
wing=uv;
}
}
if(gestures.z>.0){
center=hero.xyz;
vec3 palm=vec3(-.288+.035*cos(3.*f),.511+.042*s,-.169+.033*cos(f*3.));
if(i<8){
float phi=float(i)*2.4+f*5.;
palm+=vec3(.13*cos(phi),.05*sin(phi*2.),.13*sin(phi));
d.y-=.184+.054*sin(float(i)*.94+6.*f);
d*=.24;
}else{
if(i>8){
d.y+=.093*d.z;
d.yz=turn(d.yz,.51);
d.xz=turn(d.xz,.57+hero.w);
}
d*=.476;
}
palm.xz=turn(palm.xz,hero.w);
center+=palm;
d*=gestures.z;
}
gl_Position=project(center+d);
}`,"hatch.f":`uniform sampler2D floorArt;
uniform float opening;
in vec2 screen;
out vec4 frag;
float edgeBox(vec2 q, vec2 halfsize){
vec2 v=abs(q)-halfsize;
return max(v.x,v.y);
}
vec3 oak(vec2 p){
vec2 uv=p/size;
vec2 excess=abs(uv-.5)-.5;
float dim=max(excess.x,excess.y);
return texture(floorArt,abs(mod(uv+1.,2.)-1.)).rgb*(1.-.93*smoothstep(-.10,.24,dim));
}
void main(){
float d=opening;
float pushIn=smoothstep(1.74,5.20,d);
float lean=smoothstep(.0,2.3,d);
float angle=1.375*smoothstep(.26,2.30,d)+.009*exp(-sq((d-2.17)/.1))*lean;
float co=cos(angle);
float si=sin(angle);
float scale=1.02+.046*lean+2.45*pow(pushIn,2.);
vec2 center=vec2(763.,511.);
vec2 q=screen*mid;
q.x/=frame.y;
q*=mix(min(frame.y,1.42),1.,smoothstep(1.9,4.9,d))*step(frame.y,1.)+max(1.,min(1.64,frame.y*.575))*(1.-step(frame.y,1.));
q=q/scale+vec2(2.3*cos(a*2.),1.54*sin(a*3.))*(1.-pushIn);
vec2 p=center+q;
vec2 halfSize=vec2(391.,372.);
float panel=edgeBox(q,halfSize);
float cold=smoothstep(.13,.91,d);
float flare=bell((p-vec2(780,992))/vec2(372,163))*(.27+.2*sin(6.*a));
float hue=.93+.037*sin(4.*a)+.015*sin(11.*a)+.012*sin(23.*a);
vec3 c=oak(p)*hue;
vec3 blue=vec3(.36,.64,.89);
float alpha=1.;
if(panel>0.){
c+=blue*exp(-abs(panel)*.076)*(.115*cold+.10*flare);
c+=blue*exp(-abs(panel)/64.)*(cold*.17+.25*flare);
c*=1.-.71*pushIn;
float sh=1.-smoothstep(-8.,38.,max(abs(q.x)-391.-si*80.,abs(q.y)-372.));
c*=1.-.37*sh*si*(1.-smoothstep(15.,275.,q.y));
}else{
float gap=-panel;
float side=step(abs(q.y)-halfSize.y,abs(q.x)-halfSize.x);
float u=mix(q.x,q.y,side)/(1.-gap/422.);
float grain=f(vec2(u*.55,gap*3.6))*.68+.32*rnd(vec2(u*.34,gap*.69));
float band=smoothstep(1.,3.,gap)*(1.-smoothstep(26.,29.,gap));
float b2=smoothstep(29.,31.,gap)*(1.-smoothstep(73.,76.,gap));
float seam=exp(-sq((gap-28.)/2.2))+.49*exp(-sq((gap-71.)/2.2));
float rim=exp(-sq((gap-1.)/1.2));
vec3 wall=vec3(.028,.031,.035)+vec3(.042,.046,.051)*grain;
wall+=vec3(.23,.145,.073)*grain*band*(1.-pushIn);
wall+=blue*(.14*grain*b2+.14*rim+.077*seam)*cold;
float smoke=f(p*.4+vec2(-t*12.8,0.)+orbit(9.,3.));
c=mix(wall,vec3(.021,.04,.053)+vec3(.088,.13,.16)*smoke,smoothstep(71.,94.,gap));
float hole=smoothstep(74.,90.,gap)*(.08+.92*smoothstep(77.,205.,gap));
float sky=hole*smoothstep(.93,3.85,d);
alpha=1.-mix(sky,1.,smoothstep(3.67,5.20,d));
c*=.37+.63*cold;
}
float eye=2050.;
float front=744.;
float height=26.;
float den=co+q.y*si/eye;
float along=(q.y+372.)/max(.001,den);
float dy=q.y+372.;
float z=1.-along*si/eye;
float xo=q.x*z;
float bottom=(-372.+front*co)/(1.-front*si/eye);
float backY=(-372.+front*co+height*si)/(1.-(front*si-height*co)/eye);
float edgeX=abs(q.x)*(1.-front*si/eye);
float onFace=max(abs(xo)-391.,max(-dy,q.y-bottom));
float onLip=max(edgeX-391.,max(bottom-q.y,q.y-backY));
float rimFade=1.-smoothstep(3.6,4.7,d);
if(onLip<.7 && angle>.001 && rimFade>0.){
float g=f(vec2(xo*.76,dy*3.2));
float edge=exp(-sq((q.y-bottom)/1.4));
vec3 wood=vec3(.022,.016,.012)+vec3(.165,.117,.077)*(g*.64+.36*rnd(vec2(xo*.24,dy)));
wood+=vec3(.25,.115,.044)*edge+blue*pow(sat((q.y-bottom)/(max(.01,backY-bottom))),5.)*.14;
c=mix(c,wood,1.-smoothstep(.0,.67,onLip));
alpha=max(alpha,(1.-smoothstep(.0,.67,onLip))*rimFade);
}
if(onFace<.7 && rimFade>0.){
vec2 st=vec2(xo+center.x,139.+along);
vec3 lid=oak(st);
float shine=exp(-sq((st.y-783.+st.x*.18-660.*si)/56.));
float A=1.-smoothstep(.0,.67,onFace);
vec2 g=st-vec2(762,766);
float gold=smoothstep(.21,.64,lid.r);
float glint=smoothstep(.61,1.,sin(3.*a+g.x*.014+g.y*.007));
lid+=vec3(1.,.75,.38)*gold*(.26*glint+.073)*bell(g/105.);
lid+=vec3(.46,.28,.13)*shine*si*(.13+gold);
lid*=hue*(1.-.71*si);
lid+=blue*.052*si*pow(sat(along/744.),4.);
c=mix(c,lid,A);
alpha=max(alpha,A*rimFade);
}
float vignette=1.-.42*smoothstep(.39,1.76,dot(screen,screen));
c*=vignette;
c+=vec3(.65,.39,.18)*.054*bell((p-vec2(328,286))/vec2(407,504))*(1.-lean);
frag=vec4(c,alpha);
}`,"hatch.v":`out vec2 screen;
void main(){
screen=corner(gl_VertexID);
gl_Position=vec4(screen*vec2(1,-1),0.,1.);
}`,hatchBase:`uniform float t;
uniform vec2 look, frame;
uniform sampler2D art;
uniform sampler2D noiseMap;
const float pi=3.14159265359, tau=2.*pi;
const vec2 size=vec2(1536.,1024.), mid=vec2(768.,512.);
const float lens=1275.;
#define a (t*.314159265359)
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float bell(vec2 p){return exp(-dot(p,p));}
float event(float at,float duration){return exp(-sq((t-at)/duration));}
float lightning(){
return .58*event(4.91,.26)+.84*event(5.29,.5)+.48*event(15.725,.26)+.31*event(16.3,.58);
}
vec2 rot(vec2 p,float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c)*p;}
vec3 col(vec2 p){return texture(art,p/size).rgb;}
float f(vec2 p){return texture(noiseMap,p*.00390625).r;}
float rnd(vec2 p){return texture(noiseMap,p*.00390625).g;}
vec2 orbit(float r,float n){return vec2(cos(a*n),sin(a*n))*r;}
float hash(float x){vec3 p=fract(vec3(x)*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float heave(){return .61*sin(a*4.+.22)+.27*sin(a*6.-1.5)+.15*sin(a*9.+.1);}
float roll(){return .7*cos(a*4.-.65)+.34*sin(a*7.-.17)+.13*sin(a*10.+1.);}
float push(){return .5-.5*cos(a);}
vec3 camera(){
return vec3(.019*sin(a*2.+.4)+.011*cos(4.*a)+.047*look.x, -.0095*heave()+.024*look.y,.003+.044*push());
}
vec2 shift(){
return vec2(12.*cos(a*2.+1.1)+7.*roll()+41.*look.x,6.*sin(4.*a+1.2)+4.*sin(3.*a)+8.*push()+21.*look.y);
}
vec2 lensRoll(vec2 p){
return mid+rot(p-mid,.013*roll()+.003*look.x);
}
vec4 clipPos(vec2 p,float z){
vec2 q=(p-mid)/mid;
q.x-=frame.x;
q.x*=frame.y;
return vec4(q*vec2(1,-1)*z,0.,z);
}
vec2 project(vec3 world){
vec3 c=world-camera();
return lensRoll((c.xy*lens/c.z)+mid+shift());
}
vec3 atDepth(vec2 p,float d){return vec3((p-mid)*(d/lens),d);}
vec2 grid(int id, int width, int height){
int i=id/6, j=id%6;
ivec2 v=ivec2(i%width,i/width);
v.x+=(j==1||j==2||j==4)?1:0;
v.y+=(j==2||j==4||j==5)?1:0;
return vec2(v)/vec2(width,height);
}
vec2 corner(int id){return grid(id%6,1,1)*2.-1.;}
float seaRoll(){return .004*sin(a*3.);}
float wake(float x){
return .5+.5*sin(.009*x+4.*a+.8*sin(2.*a));
}
float whiteX(){return 302.+53.*cos(2.*a)+23.*sin(a*5.);}
float breakHeight(){return .55+.27*sin(5.*a-.4)+.22*cos(a*3.);}
float crestY(float x){
return 913.-(100.+48.*breakHeight())*exp(-sq((x-whiteX())/208.))-27.*exp(-sq((x-540.)/280.))-27.*smoothstep(1160.,1520.,x)+6.*sin(x*.022+8.*a)+3.*sin(x*.054-11.*a);
}
vec2 fore(vec2 p){
vec2 off=vec2(18.*sin(a*4.)+12.*sin(a*3.)-69.*look.x,-17.-19.*heave()+7.*sin(8.*a+.45)-24.*look.y);
return mid+rot((p-mid)*1.015,-.020*roll()+.004*look.x)+off;
}
vec2 wakeScreen(vec2 p){
vec3 c=camera();
p+=vec2(12.*cos(a)-1650.*c.x,6.*heave()-41.*look.y);
return lensRoll((p-mid)*(1.+.036*push())+mid+.65*shift());
}
float boatTop(float x){
float q=x-1030.;
float k=957.+.000080*sq(q)+max(0.,906.-x)*.019+2.*sin(.012*x);
k+=.00014*sq(max(0.,x-1120.))-.00013*sq(max(0.,490.-x));
k-=5.*smoothstep(442.,461.,x)*(1.-smoothstep(513.,518.,x));
k-=5.*exp(-sq((x-470.)/11.))+6.*exp(-sq((x-1132.)/11.))+4.*exp(-sq((x-1170.)/51.));
return k;
}`,horizon:`vec3 horizon(vec3 d){
float f=phase();
vec2 st=vec2(.52+atan(d.x,-d.z)*.955-.018*sin(f),.953-1.047*tanh(1.76*d.y)+.016*cos(f));
st=abs(mod(st+1.,2.)-1.);
vec2 drift=vec2(13.*cos(f),9.*sin(f));
float fog=field(vec2(112.,49.)*st+drift);
float stratus=field(st*vec2(37.,89.)+drift*.61);
vec3 cloud=texture(clouds,st).rgb;
float lum=dot(cloud,vec3(.26,.63,.11));
vec3 c=mix(vec3(.023,.036,.059),vec3(.54,.646,.682),lum*.78+.097*fog);
c*=.72+.28*smoothstep(-.26,.43,d.y);
float air=smoothstep(.0,.32,d.y*(1.+.56*(fog-.5)+.36*(stratus-.5)));
vec3 mist=mix(seaHaze,vec3(.438,.497,.526),smoothstep(.0,.11,d.y));
c=mix(mist,c,air);
if(weather.w>0.){
float hour=weather.w;
float night=smoothstep(.683,.79,hour);
float morning=smoothstep(.341,.416,hour)*(1.-night);
float dusk=smoothstep(0.,.083,hour)*(1.-smoothstep(.33,.417,hour));
float band=exp(-sq((d.y-.19)*3.44));
c=mix(c,c*vec3(.44,.61,.84),.85*night);
c+=vec3(.74,.37,.19)*dusk*band*(.33+.57*lum);
c+=vec3(.43,.35,.388)*morning*(.22+.74*band)*(.45+.48*lum);
if(night>.01&&d.y>.08){
vec2 lane=normalize(d.xz+vec2(.00001));
float u=lane.x+.08*sin(3.*lane.y+f);
float curtain=.325+.126*sin(5.*u+f)+.05*sin(12.*u-f);
float j=field(lane*33.+drift*.21),k=field(lane*vec2(182.,118.)+drift*.39);
float y=d.y-curtain-.109*(j-.5);
float ray=exp(-5.92*abs(y))*(.44*j+.57*k)*smoothstep(-.045,.019,y);
vec3 hue=mix(vec3(.22,.68,.53),vec3(.397,.249,.603),smoothstep(.04,.27,y));
c+=hue*night*ray*smoothstep(.08,.23,d.y)*(.58+.48*stratus);
}
}
float dist=length(d-eclipse);
if(dist<.72){
vec2 q=vec2(dot(d,normalize(cross(eclipse,vec3(0,1,0)))),d.y-eclipse.y);
float a=atan(q.y,q.x);
float r=.108;
float rim=dist-r;
float side=ss(.63-.35*sin(a)+.22*cos(a));
float veil=ss(.13+.75*smoothstep(.07,.53,lum)+.38*(fog-.43));
vec3 amber=vec3(1.,.553,.239);
vec3 pearl=vec3(1.,.863,.622);
c+=vec3(.69,.265,.116)*exp(-dist*6.2)*(.44+lum+.3*stratus)*(1.-smoothstep(.39,.72,dist));
float rays=field(vec2(cos(a),sin(a))*82.+drift*.15);
float corona=exp(-abs(rim)*36.)*(.43+.83*rays);
float crescent=1.-smoothstep(.104,.108,length(q+vec2(.004,-.005)));
vec3 ash=vec3(.026,.031,.046)+vec3(.096,.061,.047)*lum;
vec3 disc=mix(ash+vec3(.077,.042,.034)*ss(1.-abs(rim)*16.),pearl,.95*(1.-crescent)*side);
float occult=1.-smoothstep(-.001,.001,rim);
vec3 sun=mix(c+amber*(.53+.42*side)*corona,disc,occult);
sun+=pearl*(.38+.67*side)*exp(-abs(rim)*479.);
sun+=amber*.32*side*exp(-abs(rim-.013)*840.);
c=mix(c,sun,.38+.61*veil);
}
return mix(seaHaze,c,smoothstep(-.003,.084,d.y));
}`,"model.f":`float marquetry(vec2 uv, vec2 tile, float grain, float aa){
vec2 plank=floor(tile);
vec2 inlay=fract(tile)-.5;
vec2 centre=vec2(.65,.39)*(fract(plank.xy*.461+plank.yx*.385)-.5);
vec2 knot=(inlay-centre)*vec2(7.1,1.);
float core=dot(knot,knot);
float curl=ss(1.-core*2.);
float stripe=uv.y*(41.+2.9*centre.x)+1.736*curl*sign(knot.y)+1.73*grain;
vec2 w=vec2(uv.x*4.17,stripe+2.48*grain);
float fiber=grit(w);
float ring=1.-smoothstep(.012,.047,core);
float sunken=ss(1.-sq(fract(tile.y)*2.-1.));
float chip=smoothstep(.76,.91,fiber)*smoothstep(.54,.73,grain);
float timber=.906+.192*fiber+.033*sin(stripe*4.3+2.7*grain)-ring*.29-.27*chip;
timber*=.976+.038*sunken;
return mix(timber,1.,smoothstep(.009,.061,aa));
}
vec3 brocade(vec2 coord, float aa, float grain,vec3 velvet){
vec2 tile=coord*1.66;
tile.x+=.5*mod(floor(tile.y),2.);
vec2 q=abs(fract(tile)-.5);
float w=max(.007,aa*.84);
float petal=min(length(q-vec2(.0,.186)),length(q-vec2(.186,0.)));
petal=min(petal,length(q-vec2(.131)));
float r=length(q);
float border=min(abs(q.x+q.y-.49),abs(q.x+q.y-.443));
float wreath=abs(petal-.086)+max(0.,.132-r);
float lace=min(min(wreath,border),min(abs(r-.093),r*.31));
float gold=(1.-smoothstep(.005,.011+w,lace))*(1.-smoothstep(.013,.041,w));
vec3 cloth=velvet*(.832+.314*grain+.15*smoothstep(.211,.317,r));
return cloth+vec3(.119,.071,.019)*gold*(.57+.59*grain);
}
vec3 doorGlass(vec2 local,float grain,float aa){
vec2 q=vec2(abs(local.x)-.64,local.y-1.77);
float row=round(q.x/.208);
float x=abs(q.x-row*.208);
float y=abs(q.y);
float w=max(.001,aa*.72);
float rim=ss((.076-x)*49.)*ss((.448-.13*abs(row)-y)*31.);
float diamonds=abs(abs(fract(q.y*4.28)-.5)-x*6.21);
float leading=(1.-smoothstep(.021,.043+w*5.,diamonds))*(1.-smoothstep(.008,.037,w));
float seed=ss(1.-length(vec2(x*1.28,y-.151))/.042);
vec3 glass=mix(vec3(.69,.223,.052),vec3(1.,.881,.467),rim*(.91-y*.89));
glass*=.8+.32*grain;
glass+=vec3(.023,.328,.293)*ss(y*5.-.49)*rim;
return glass*(1.-.635*leading)+vec3(.52,.41,.345)*seed;
}
in vec3 p,n,tint;
in vec3 rest;
in float lightness;
flat in int m;
uniform vec4 arrival;
uniform vec4 tales,devices;
uniform vec3 wisp;
uniform float cut;
uniform sampler2D plates;
uniform vec3 instruments;
out vec4 frag;
void main(){
if(part!=2&&inPortraitForeground(p))discard;
if(part==0 && abs(rest.x-4.25)<11.55 && abs(rest.z)<8.66 &&
rest.y>13.15 && rest.y<(abs(rest.z)<3.10?23.83:26.8))discard;
vec3 v=normalize(eye-p);
if(part>=4 && cut<90. && ((part<8 && p.y>13.686 && hero.y<17.94) ||
(part>=9 && p.y>17.98 && hero.y>=17.94)) &&
dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cut)discard;
float along=(hero.x-4.25)*sign(hero.z);
float ground=13.61+4.34*ss((along-2.1)/6.24);
bool stairView=abs(abs(hero.z)-7.34)<.88 && abs(hero.y-ground)<.17 &&
along>-.8 && along<10.6 && abs(eye.z-hero.z)<1.42;
if(part==0&&rest.y>13.54&&cutHouse(p))discard;
if(run.z>.5&&part==0&&rest.y< -15.5){
if(dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>.13&&p.y<22.)discard;
}else if(run.z>.5&&part==0&&rest.y< -11.5&&(rest.y> -12.5||rest.y< -14.5)){
if((eye.z-hero.z)*sign(p.z)>.39&&(eye.z-p.z)*sign(p.z)>-.18&&
dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>.08)discard;
}else if(run.z>.5&&part==0&&rest.y< -12.5){
bool crate=rest.y< -13.5;
vec2 center=crate?vec2(p.x<0.?-46.:44.,0.):sign(p.xz)*vec2(42.,2.5);
vec2 axis=eye.xz-hero.xz;
vec2 delta=center-hero.xz;
float t=dot(axis,delta)/max(.01,dot(axis,axis));
if(t>0.&&t<1.2&&length(delta-t*axis)<(crate?1.24:.77))discard;
}
bool deckTrim=part==0&&(rest.y< -11.5||(m==3&&abs(n.y)>.8));
if(run.z>.5&&!deckTrim&&(part<4||(part==8&&!stairView))&&part!=2&&p.y>hero.y+.16&&
(part!=3||p.y>hero.y+.23+.56*length(p.xz-hero.xz))){
vec3 d=hero.xyz+vec3(0.,.67,0.)-eye;
float h=dot(p-eye,d)/dot(d,d);
if(h>0.&&h<.99&&length(p-eye-h*d)<1.22-h*.47)discard;
}
vec3 N=normalize(n);
if(dot(N,v)<0.)N=-N;
vec3 l=normalize(vec3(-.55,.93,.33));
vec3 b=normalize(vec3(.54,.45,-.81));
float facing=ss(dot(v,N));
bool promenade=part==0&&abs(rest.y+2.)<.1;
vec2 uv=promenade?rest.xz:abs(N.y)>.7?p.xz:vec2(abs(N.x)>.67?p.z:p.x,p.y);
float g=field(uv*vec2(41.,6.));
float dirt=field(uv*15.+.1*g);
float grain=grit(uv*12.);
float aa=max(length(dFdx(uv)),length(dFdy(uv)));
float age=.61+.27*dirt+.29*g+.23*grain;
vec3 base=tint;
float sky=ss(N.y*.5+.5);
float gloss=.08;
float bevel=.0;
float warmth=.0;
bool wet=m==1||m==2;
if(m==6){gloss=.24;base=mix(base,vec3(.17,.195,.205),.46);}
if(wet){
float ore=field(uv*vec2(36.,3.7));
float wash=smoothstep(.54,.91,ore+grain*.07);
base=mix(base,vec3(.146,.237,.218),wash*(.48+.31*dirt));
base+=vec3(.143,.063,.022)*smoothstep(.67,.9,g);
gloss=m==1?.31:.50;
if(m==1&&p.y<15.&&part==0&&abs(N.y)<.64){
vec2 D=vec2(uv.x*.376,uv.y*.549);
D.x+=.5*mod(floor(D.y),2.);
vec2 d=abs(fract(D)-.5);
float line=max(d.x,d.y);
age*=1.-.25*smoothstep(.476,.505,line);
vec2 riv=vec2((d.x-.454)*2.66,(fract(D.y*6.)-.5)*.31);
bevel+=.14*exp(-dot(riv,riv)*475.)*(1.-smoothstep(.05,.16,aa));
age*=.95+.087*cos(dot(floor(D),vec2(271.,83.)));
}
}else if(m==3||m==7||m==4){
bool wood=m==3;float sx=wood?.27:m==7?1.28:2.56;float sy=wood?3.47:m==7?3.47:3.1;
vec2 st=uv*vec2(sx,sy);st.x+=floor(st.y)*.5;
vec2 bnd=abs(fract(st)-.5);
float rough=field(uv*vec2(8.,91.));
age*=.79+.19*rough+.09*sin(dot(floor(st),vec2(42.,93.)))+.09*dirt;
float edge=max(bnd.x,bnd.y);
float fade=1.-smoothstep(.05,.24,aa);
age*=1.-.31*smoothstep(.442,.5,edge)*fade;
bevel+=.064*exp(-sq((bnd.y-.402)/.044))*fade;
gloss=wood?.136:.077;
if(wood&&part!=2&&aa<.061){
age*=marquetry(uv,st,dirt,aa);
gloss*=.617+.646*rough;
}
}
if(part==2){age=1.;gloss=.07;}
float ao=mix(.38,1.,sqrt(lightness));
float light=.18+.43*sky+.5*max(0.,dot(N,l))+.28*max(0.,dot(N,b));
float glint=pow(ss(dot(reflect(-v,N),l)),23.)+1.4*pow(ss(dot(reflect(-v,N),b)),12.);
float spec=gloss*(glint+.35*pow(1.-facing,3.)+.28*pow(max(0.,N.y),6.))*(.36+.96*dirt);
vec3 c=base*age*light*vec3(.998,1.,1.02);
c+=(spec+bevel)*vec3(1.,.963,.873);
c+=vec3(.078,.083,.09)*pow(1.-facing,4.);
c*=ao;
if(part!=2&&p.y<3.){
float wave=seaHeight(p.xz);
c*=.81+.19*smoothstep(.27,2.15,p.y-wave);
c=mix(c,vec3(.68,.72,.72),ss(1.-abs(p.y-wave)*2.4)*grain*.87);
}
if(run.z>.5){
vec3 delta=hero.xyz+vec3(.2,.78,.12)-p;
float dist=length(delta);
c+=arrival.y*vec3(1.,.66,.308)*(.015+.34*sq(ss(1.-dist/3.37)))*ss(dot(N,normalize(delta))+.22)/(1.+dist*.75);
if(part==2&&m!=5){
c=base*(.60+.23*sky+.25*max(0.,dot(N,l))+.115*max(0.,dot(N,b)))*vec3(1.,1.,1.034);
c+=vec3(.13,.122,.1)*pow(1.-facing,2.)+spec*.73;
c=mix(c,vec3(.87,.91,.93),.04);
if(m==8||m==0){
float seam=ss(1.-abs(rest.y-.385)*13.);
float fold=ss(1.-abs(rest.y-.132)*32.);
vec3 nap=mix(vec3(.62,.57,.52),vec3(.964,.977,.996),smoothstep(.0,.19,rest.y));
c*=nap*(1.-.114*seam-.061*fold);
c+=vec3(.046,.079,.109)*sq(1.-facing);
}
if(gestures.z>0.){
vec2 local=turn(p.xz-hero.xz,-hero.w);
vec3 near=vec3(local.x+.288,p.y-hero.y-.51,local.y+.17);
c+=gestures.z*vec3(.296,.134,.043)*exp(-dot(near,near)*14.);
}
}
}
if(m==5){
c=tint*(1.09+.091*sin(phase()*31.+p.x*3.))+.08*vec3(1.,.54,.06);
if(part==2){
vec2 lens=vec2(abs(rest.x-.0125)-.0662,rest.y-.59347)*vec2(44.,31.);
float pin=ss(1.-length(lens+vec2(.19,-.34))*3.7);
c=mix(vec3(1.,.678,.161),vec3(1.,.983,.717),ss(1.01-dot(lens,lens)*1.13));
c=mix(c,vec3(1.),pin);
}
}
if(m==5&&part==4&&abs(rest.y-15.428)<.46&&abs(abs(rest.z)-5.9)<.049){
vec2 leaf=vec2(mod(rest.x-.4,7.7)-3.85,rest.y-13.658);
if(abs(leaf.x)<1.13)c=doorGlass(leaf,.66*dirt+.34*grain,aa);
}
if(part==0&&abs(rest.y+13.)<.25){
vec2 q=abs(rest.xz)-vec2(42.,2.5);
float r=length(q);
float brass=ss(.74+.23*g+.29*grain);
c*=vec3(.62,.519,.417)*(.58+.39*sky);
if(N.y>.8){
vec2 uv=vec2(7.5,.5)+clamp(q*.977,vec2(-.484),vec2(.484));
float mark=texture(plates,uv/8.).r;
float outside=smoothstep(.403,.431,r);
c+=vec3(.306,.167,.056)*brass*ss(.945*mark+.69*outside);
c*=1.-.51*exp(-sq((r-.384)*56.));
c+=.15*sky*grain;
}else{
float seam=ss(1.-abs(fract(p.y*15.)-.5)*3.35);
c+=vec3(.093,.058,.021)*seam*brass;
c+=.114*pow(ss(1.-facing),2.);
}
}
if(part==0&&m==3&&rest.y>27.&&abs(rest.x)>9.){
bool bow=rest.x<0.;
vec2 shift=vec2(rest.x+(bow?19.79:-30.68),rest.z);
float u=dot(shift,bow?vec2(.807,.591):vec2(.703,.711));
vec2 plate=vec2(u,(bow?38.18:32.51)-rest.y)/(bow?13.2:9.2)+.5;
if(min(plate.x,plate.y)>0.&&max(plate.x,plate.y)<1.){
float ink=texture(plates,(vec2(bow?3.:5.,0.)+plate)/8.).r;
c=mix(c,vec3(.694,.476,.269),ink*(.39+.44*dirt));
}
}
if(part==3&&m!=5){
c*=vec3(.54,.55,.59)*(.86+.28*field(p.xz*5.));
vec2 quay=p.xz-vec2(-7.75,20.5);
float effect=dot(quay,vec2(.8660254,.5));
float trail=56.+dot(quay,vec2(.5,-.8660254));
float edge=abs(effect);
if(N.y>.69){
float shore=1.-smoothstep(50.5,53.,trail);
float lichen=field(p.xz*vec2(5.3,9.3));
float water=smoothstep(.46,.72,.63*lichen+.37*field(p.xz*1.7));
float side=smoothstep(1.68,3.23,edge)*shore;
c*=mix(vec3(.73,.807,.82),vec3(.35,.56,.47),side*ss(lichen*1.91));
c+=vec3(.057,.109,.135)*water*ss(1.29-facing);
float lamp=trail<16.?12.:min(50.66,20.+11.8125*round((trail-20.)/11.8125));
if(trail<6.)lamp=1.52;
float pathlight=exp(-.29*sq(edge-3.12)-.16*sq(trail-lamp));
float rise=exp(-sq((edge-3.06)*1.84))*shore;
c+=vec3(.427,.201,.043)*(pathlight*(.44+.91*water)+.13*rise);
if(trail>50.&&m==2){
float charge=1.-smoothstep(1.55,6.25,distance(hero.xz,vec2(-7.75,20.5)));
c+=vec3(.874,.526,.165)*charge*(.62+.25*sin(phase()*4.+length(quay)*6.));
}
}
c*=1.-.31*smoothstep(1.7,3.2,abs(effect))*(1.-smoothstep(3.,5.,abs(effect)));
}
if(promenade&&N.y>.72){
vec2 a=abs(uv);
float edge=10.52-.006*sq(max(0.,a.x-21.));
float wet=smoothstep(.37,.78,field(uv*vec2(3.8,7.2))+.18*dirt);
float rail=abs(a.y-edge);
float band=smoothstep(6.1,9.09,a.y);
float stamp=smoothstep(.053,.15,abs(fract(uv.x*.50+.19*uv.y)-.5));
float salt=grit(uv*vec2(4.8,97.));
wet=ss(wet*(.71+.49*salt)+.094*grain);
float x=uv.x;
vec2 pair=x<7.?(x< -13.?(x< -38.?vec2(-60.,-38.):x< -26.?vec2(-38.,-26.):vec2(-26.,-13.)):
x< -1.?vec2(-13.,-1.):vec2(-1.,7.)):
x<29.?(x<17.?vec2(7.,17.):vec2(17.,29.)):x<40.?vec2(29.,40.):vec2(40.,60.);
vec2 dx=pair-x;
float lamps=min(abs(dx.x),abs(dx.y));
float pool=exp(-(.28*sq(lamps)+.38*sq(rail)));
c*=vec3(.48,.56,.67)*(.73+.27*band);
c*=1.-.17*band*(1.-stamp);
c+=vec3(.052,.101,.126)*wet*(.3+.65*band)*(1.-.46*facing);
c+=vec3(.303,.14,.034)*pool*(.77+.49*wet);
if(band>.0){
vec3 reflection=reflect(-v,normalize(N+vec3(g-.5,0.,grain-.5)*.185));
float dz=sign(uv.y)*(edge-.21)-uv.y;
vec2 spec=dx*reflection.x+2.63*reflection.y+dz*reflection.z;
spec*=inversesqrt(dx*dx+sq(2.63)+sq(dz));
vec2 falloff=1.-smoothstep(vec2(2.6),vec2(7.98),abs(dx));
float longLight=dot(falloff,pow(clamp(spec,0.,1.),vec2(19.)));
c+=vec3(.814,.423,.127)*longLight*band*(.16+.69*wet)*(1.-.38*dirt);
float line=abs(rail-.723);
float warn=ss(1.-abs(line-.064)*83.)+.46*ss(1.-line*34.);
float wear=smoothstep(.32,.81,dirt+.14*grain);
float clear=1.-smoothstep(35.,39.,a.x);
clear*=1.-(1.-smoothstep(.72,1.7,abs(x-4.)))*step(0.,uv.y);
c+=vec3(.342,.215,.087)*ss(warn)*clear*wear;
float row=uv.y*3.47;
vec2 nail=vec2((abs(fract(x*.27+floor(row)*.5)-.5)-.469)*3.7,
(abs(fract(row)-.5)-.241)*.288);
c*=1.-.54*exp(-dot(nail,nail)*3512.)*(1.-smoothstep(.013,.059,aa));
}
vec2 threshold=vec2(mod(x-.4,7.7)-3.85,a.y-5.9);
if(abs(x-4.25)<11.55&&threshold.y>0.&&threshold.y<3.88){
float opened=1.-smoothstep(1.45,3.15,length(hero.xz-vec2(x-threshold.x,5.9*sign(uv.y))));
float span=threshold.y;
float across=abs(threshold.x+.08*span+.077*(grain-.5));
float glare=ss(1.-abs(across-1.6)*1.9)*exp(-span*1.05);
float portal=ss((1.16+.11*span-across)*4.)*exp(-span*.72);
float lattice=exp(-sq((across-.607+.125*span)*4.6))*ss(1.06-.4*span);
float light=glare*.37+.174*lattice+portal*(.029+.24*opened*run.z);
c+=vec3(.975,.473,.139)*light*(.36+.91*wet)*(.67+.56*g);
}
vec2 letter=abs(uv-vec2(19.78,5.55))-vec2(1.31,.67);
vec2 tea=abs(uv+vec2(13.37,5.6))-vec2(2.04,.78);
vec2 gate=abs(uv-vec2(44.61,-3.98))-vec2(.49,1.03);
vec2 bell=abs(uv+vec2(44.88,0.))-vec2(.32,2.23);
float dist=min(min(length(max(tea,0.)),length(max(letter,0.))),min(length(max(gate,0.)),length(max(bell,0.))));
float post=length(a-vec2(42.,2.5));
c*=.31+.69*smoothstep(-.1,.62,min(dist,post-.41));
vec3 shine=vec3(.345,.126,.034);
float bounce=.44+.46*wet+.135*grain;
bounce*=smoothstep(-.088,.57,dist);
c+=shine*bounce*(.78*exp(-length(max(tea,0.)))+.74*exp(-length(max(letter,0.))));
c+=mix(shine,vec3(.033,.194,.21),tales.y)*bounce*exp(-.88*length(max(gate,0.)));
c+=vec3(.31,.084,.031)*bounce*exp(-.89*length(max(bell,0.)));
if(sentry.w>0.){
vec2 spot=uv-mix(sentry.xz,hero.xz,.88);
spot.y*=sign(sentry.z);
float halo=exp(-dot(spot,spot)*1.56);
vec2 q=spot*vec2(.46,.409);
float stamp=0.;
if(max(abs(q.x),abs(q.y))<.49){
vec2 uv0=(vec2(3.5,.5)+q)*.125;
stamp=mix(texture(plates,uv0,-.5).r,texture(plates,uv0+vec2(.125,0.),-.5).r,reply);
}
vec3 ink=mix(vec3(.88,.098,.039),vec3(.10,.62,.59),reply);
c+=ink*sentry.w*(1.-weather.y)*(.137*halo+.66*stamp)*(.69+.36*wet);
}
}
if(arrival.x<1.){
if(part==2){
float rim=sq(1.-facing)*(1.-smoothstep(.7,.92,arrival.x));
c=mix(vec3(1.,.73,.34),c,smoothstep(.2,1.,arrival.y))+vec3(.45,.201,.026)*rim;
}else if(part==3){
vec3 delta=wisp-p;
float light=.89*ss(dot(N,normalize(delta)))/(1.+2.2*dot(delta,delta));
c+=vec3(1.,.57,.165)*light*(1.-smoothstep(.73,.935,arrival.x));
}
}
if(part>=4 && part<8 && m!=5){
float unit=clamp(round((rest.x-4.25)/7.7),-1.,1.);
vec3 q=rest-vec3(4.25+7.7*unit,13.658,0.);
vec3 a=abs(q);
vec3 d=vec3(unit<-.5?-1.13:0.,1.56,unit<-.5?.51:0.)-q;
float central=1.04/(.76+.99*dot(d,d));
vec3 side=vec3(a.x-3.19,q.y-1.77,a.z-(unit==0.?2.29:3.39));
float lamps=.71/(.62+dot(side,side)*1.87);
vec3 tray=vec3(a.x,q.y-3.04,a.z-3.65);
lamps+=.60/(.59+1.03*dot(tray,tray));
vec3 frame=vec3(a.x-1.6,q.y-2.23,a.z-6.16);
lamps+=.69/(.65+dot(frame,frame)*2.92);
vec3 sea=vec3(a.x-2.57,q.y-1.625,a.z-5.9);
float day=.56/(.83+dot(sea,sea)*2.2);
float metal=(m==1||m==2)?.27:.041;
vec3 nearLamp=vec3(.0,3.04,sign(q.z)*3.65)-q;
float lum=central*(.42+.64*ss(dot(N,normalize(d))))+lamps*(.48+.58*ss(dot(N,normalize(nearLamp))));
vec3 candle=vec3(1.,.675,.374)*lum;
vec3 wash=vec3(.40,.579,.92)*(day+.109);
vec3 night=unit<-.5?vec3(.73,.19,.094):unit>.5?vec3(.167,.544,.353):vec3(.162,.462,.783);
vec2 windowSpot=vec2(a.x-2.57+.337*(5.714-a.z),a.z-3.066);
float lens=ss(1.-dot(windowSpot*vec2(1.81,.797),windowSpot*vec2(1.81,.797)));
lens*=smoothstep(.008,.048,abs(windowSpot.x))*smoothstep(.03,.088,abs(windowSpot.y));
wash+=night*.081+vec3(.173,.301,.411)*lens*(1.-smoothstep(.01,.41,a.y));
vec3 albedo=tint*age;
if(m==8){
albedo*=.93+.32*grain;
if(q.y<.028&&abs(unit)>.5&&aa<.07)albedo=brocade(q.xz,aa,grain,albedo);
}
float glossLight=pow(ss(dot(reflect(-v,N),normalize(d))),13.);
float diffusion=.26+.74*pow(ss(lightness),.71);
vec3 soft=vec3(.25,.263,.304)*(.59+.50*sky);
c=(albedo*(soft+candle+wash)+c*.19)*diffusion;
if(part==4 && m==3)c*=.82;
if(q.y>3.18)c*=1.-.49*smoothstep(3.18,3.86,q.y);
c+=metal*(.52*glint+.82*glossLight+.22*pow(1.-facing,3.))*vec3(1.,.81,.57)*diffusion;
if(abs(unit)<.5 && q.y<.006 && N.y>.5){
float r=length(q.xz);
float turn=atan(q.x,q.z);
float rim=ss(1.-abs(r-2.)/.022)+ss(1.-abs(r-1.78)/.013)+ss(1.-abs(r-2.13)/.013);
float tick=ss(1.-abs(sin(48.*turn))*4.)*smoothstep(1.78,1.81,r)*(1.-smoothstep(1.91,1.94,r));
float spike=ss(1.-abs(sin(8.*turn))*2.7)*ss(1.-abs(r-1.90)/.22);
c=mix(c,vec3(.54,.345,.143),ss(rim+tick+spike)*.85);
}
if(unit==0.){
float activeStars=smoothstep(0.,1.57,devices.y);
vec2 q0=turn(q.xz+vec2(.0,q.y*.26),-.18*devices.y);
vec2 plate=vec2(4.,4.)+q0/6.48+.5;
float stars=texture(plates,plate*.125).r;
float radial=1.-smoothstep(2.35,3.22,length(q0));
float halo=exp(-.28*dot(q0,q0));
c+=vec3(.14,.56,.85)*activeStars*radial*(.133+1.42*stars)*(1.-smoothstep(.17,1.2,min(a.y,abs(3.92-q.y))));
c+=vec3(.015,.07,.104)*activeStars*halo;
}else if(unit<0.){
float ink=smoothstep(0.,.128,devices.x);
vec3 d=q-vec3(-3.12,2.01,0.);
c+=mix(vec3(.29,.032,.006),vec3(.019,.143,.123),ink)*(.62/(.39+dot(d,d)));
}else{
c+=vec3(.018,.116,.09)*devices.z*exp(-.29*dot(q.xz,q.xz));
}
c+=vec3(.028,.015,.009)*lum;
if(a.z>5.863&&a.z<5.938&&a.x>.148&&a.x<1.13&&q.y<2.54&&m==0&&abs(N.z)>.7){
vec2 tile=vec2(a.x-.636,q.y-.497);
float line=abs(abs(tile.x)*.61+abs(tile.y)-.227);
float fade=1.-smoothstep(.016,.056,aa);
float inlay=ss(1.-line/max(.013,aa))+ss(1.-abs(length(tile)-.117)/max(.012,aa));
float star=ss(1.-(min(abs(tile.x),abs(tile.y))+.243*max(abs(tile.x),abs(tile.y)))*46.);
vec3 sheen=vec3(.478,.293,.127)*(.69+.46*grain);
c+=sheen*ss(.77*inlay+1.12*star)*fade;
}
if(q.y<.08){
vec2 edge=a.xz-vec2(unit<0.?1.46:1.38,unit<0.?1.06:.94);
float shape=abs(unit)<.5?length(q.xz)-1.24:length(max(edge,0.));
float threshold=smoothstep(.88,1.55,a.z);
float contact=min(shape,min(mix(4.4,3.06,threshold)-a.x,5.82-a.z));
c*=.86+.14*ss(q.y+.5);
c*=.49+.51*smoothstep(-.06,.69,contact);
}
c+=vec3(.034,.017,.009)*exp(-.9*length(q.xz));
c*=1.16;
c=min(c,vec3(.56))+.43*(1.-exp(-max(c-.56,vec3(0.))*2.33));
c=mix(c,vec3(.07,.084,.11),smoothstep(3.,17.,length(p-eye))*.36);
}
if(part==12&&m!=5){
if(tender.y>-5.){
vec3 local=p-tender.xyz;
local.xz=turn(local.xz,-tender.w);
float spill=ss(1.-distance(local,vec3(1.93,1.44,-.52))/3.);
c+=vec3(.94,.48,.11)*spill*spill;
}else if(abs(instruments.x)>.36){
float spill=ss(1.-distance(rest,vec3(.25,1.23,0.))/2.42);
c+=vec3(.91,.434,.079)*spill*spill;
}
}
if(part>=8 && part<=11 && m!=5){
float unit=clamp(round((rest.x-4.25)/7.4),-1.,1.);
vec3 q=rest-vec3(4.25+unit*7.4,17.95,0.);
vec3 a=abs(q);
float inner=1.-smoothstep(2.66,3.85,a.z);
float metal=(m==1||m==2)?1.:0.;
vec3 lamp=vec3(0.,unit==0.?3.58:3.18,0.)-q;
vec3 portal=a-vec3(1.5,2.04,3.1);
vec3 panel=a-vec3(3.73,1.43,1.9);
float lit=1.25/(.83+dot(lamp,lamp))+.62/(.61+dot(portal,portal)*1.1)
+.67/(.62+dot(panel,panel)*1.43);
if(part==8){
float u=(rest.x-4.25)*sign(rest.z);
float along=clamp((u-2.1)/6.24,0.,1.);
float rise=4.34*(1.-along);
vec3 d=vec3(min(abs(u-2.1),abs(u-8.34)),q.y+rise-1.28,abs(a.z-7.34)-.85);
lit+=.95/(.6+dot(d,d));
}
vec3 soft=vec3(.29,.345,.42)*(.83+.27*sky);
vec3 brass=vec3(1.,.645,.286);
float diffuse=.52+.47*ss(dot(N,normalize(lamp)));
vec3 ink=tint*age;
float ambient=.53+.47*lightness;
vec3 local=(ink*(soft+brass*lit*diffuse)+c*.22)*ambient;
float reflected=pow(ss(dot(reflect(-v,N),normalize(lamp))),17.);
vec3 outside=c*vec3(.69,.73,.83)+.13*ink+ink*brass*lit*.95;
c=mix(outside,local*1.18,inner);
c+=brass*metal*(.23*glint+.36*reflected*inner+.23*pow(1.-facing,3.))*ambient;
c+=vec3(.053,.028,.012)*lit;
if(part==8&&abs(q.y)<.049&&unit==0.){
vec2 pane=vec2((a.x-2.57)*1.28,q.z*.49);
float glass=texture(plates,vec2(pane.x*.49+.5,4.5+pane.y*.378)/8.).r;
float ray=smoothstep(1.07,2.69,a.x)*(1.-smoothstep(2.185,2.93,a.z));
c+=mix(vec3(.339,.115,.024),vec3(.093,.495,.464),reply)*ray*(.056+glass*.63);
c+=vec3(.11,.267,.254)*reply*ss(1.-length(q.xz)*.48);
}
if(part==8&&m==8&&abs(a.z-7.34)<.52&&N.y>.6){
vec2 stepUV=vec2((rest.x-4.25)*sign(rest.z)-2.1,a.z-7.34);
float border=abs(abs(stepUV.y)-.404);
float twist=abs(abs(fract(stepUV.x*3.84615)-.5)*.125-border);
float trim=ss(1.-min(abs(border-.067),twist)/max(.01,aa));
c+=brass*(.23+.32*grain)*trim*(1.-smoothstep(.014,.047,aa));
}
if(part==8 && a.y<.055 && unit!=0.){
float contact=smoothstep(.87,1.68,length(q.xz));
c*=.51+.49*contact;
}
}
if(run.z>.5&&run.w<.5&&part!=2&&N.y>.62&&arrival.x>.75){
vec3 d=p-hero.xyz;
if(dot(d,d)<2.1){
vec2 step=turn(d.xz,-hero.w);
vec2 q=step-vec2(.062,.067);
float shade=.41*exp(-11.*q.x*q.x-5.*q.y*q.y-42.*d.y*d.y);
float contact=.43*exp(-27.*dot(step,step)-47.*d.y*d.y);
float swing=sin(run.x)*run.y;
vec2 shoes=vec2(abs(step.x)-.068,step.y+.022-sign(step.x)*swing*.098);
float footprint=.54*exp(-sq(16.*shoes.x)-sq(11.*shoes.y)-sq(d.y*12.));
c*=1.-smoothstep(.75,.84,arrival.x)*min(.917,shade+contact+footprint);
}
if(abs(p.y-companion.y)<.42){
vec3 rel=p-companion.xyz;
vec2 paw=turn(rel.xz,-companion.w);
float fur=.62*exp(-20.*paw.x*paw.x-8.*paw.y*paw.y-19.*rel.y*rel.y);
vec2 shoes=abs(paw)-vec2(.096,.172);
c*=1.-min(.9,fur+.49*exp(-128.*dot(shoes,shoes)-67.*rel.y*rel.y));
}
}
if(part==0&&pressure.w>0.&&rest.y<=-2.5&&rest.y>=-6.5){
float crest=bearingPulse(p);
float ripple=pressure.w*(.47+.45*crest)+heartbeat()*.23;
vec3 amber=mix(vec3(1.,.256,.057),vec3(1.,.754,.317),crest);
if(rest.y< -5.5)c+=vec3(.117,.84,.797)*ripple;
else if(rest.y< -4.5)c+=amber*ripple*1.36;
else if(rest.y< -3.5)c+=amber*ripple*(m==1?.21:.75);
else c+=amber*ripple*.104;
}
c=colorFog(c,p);
frag=vec4(c,1.);
}`,"model.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
layout(location=4) in float ao;
uniform vec4 arrival;
uniform vec3 wisp;
out vec3 p,n,tint;
out vec3 rest;
uniform vec4 devices;
uniform vec3 instruments;
out float lightness;
flat out int m;
void main(){
m=int(mod(code,10.)+.5);
int group=int(code*.1);
vec3 P=position,N=normal;
float ph=phase();
tint=color;
lightness=ao;
rest=position;
if(part==0 && (group<10||group>=12))rest.y=group>=12?-float(group):group==8?-2.:-1.;
if(part==0&&group>=3&&group<=6)rest.y=-float(group);
if(part>=8){
if(part==9 && (group==1||group==2)){
float angle=-sign(P.z)*instruments.z*(group==1?1.:1./12.);
vec2 pivot=vec2(4.25,23.07);
P.xy=pivot+turn(P.xy-pivot,angle);
N.xy=turn(N.xy,angle);
}else if(part==10 && group==3){
vec2 axle=vec2(-3.15,19.31);
P.xy=axle+turn(P.xy-axle,instruments.x);
N.xy=turn(N.xy,instruments.x);
}else if(part==11 && group==4){
vec2 center=vec2(11.65,0.);
P.xz=center+turn(P.xz-center,instruments.y);
N.xz=turn(N.xz,instruments.y);
}
}else if(part>=4){
if(group==4||group==5){
float x=4.25+7.7*round((P.x-4.25)/7.7);
vec2 toDoor=vec2(x,sign(P.z)*5.9)-hero.xz;
vec2 boom=eye.xz-hero.xz;
float along=ss(dot(toDoor,boom)/max(.001,dot(boom,boom)));
float nearDoor=length((toDoor-boom*along)*vec2(.92,1.));
float open=1.-smoothstep(1.45,3.15,nearDoor);
float shift=open*run.z;
P.x=x+(P.x-x)*(1.-.47*shift)+(group==4?1.:-1.)*shift*1.29;
}else if(group==1){
float a=devices.y;
P.xz=vec2(4.25,0.)+turn(P.xz-vec2(4.25,0.),a);
N.xz=turn(N.xz,a);
}else if(group==2){
P.y-=.18*devices.x;
}else if(group==3){
float f=devices.z;
vec3 spine=vec3(11.95,14.75,0.);
P.y+=.26+.074*cos(phase()*6.+P.x);
P=mix(spine,P,f);
P.xz=spine.xz+turn(P.xz-spine.xz,.75*(1.-f));
}else if(group==6||group==7){
vec3 axle=vec3(cos(.399),0.,sin(.399));
vec3 origin=vec3(-3.45+.951,13.658+1.078,-.045);
if(group==7)origin+=vec3(.357*axle.z,.101,-.357*axle.x);
float a=devices.w*(group==6?1.:-16./9.);
float c=cos(a),s=sin(a);
vec3 v=P-origin;
P=origin+v*c+cross(axle,v)*s+axle*dot(v,axle)*(1.-c);
N=N*c+cross(axle,N)*s+axle*dot(N,axle)*(1.-c);
}
}
if(part==12&&tender.y>-5.){
if(group==1)P+=vec3(1.76,.18,-.508);
P.xy=turn(P.xy,.043*sin(4.*ph-.69));
P.yz=turn(P.yz,.069*cos(6.*ph+.19));
P.xz=turn(P.xz,tender.w);
N.xz=turn(N.xz,tender.w);
P+=tender.xyz;
}else if(part==1||part==12){
vec3 d=part==1?vec3(-18.,0.,34.):vec3(21.,0.,35.);
if(part==12&&m==5&&abs(instruments.x)<.36){tint=vec3(.12,.09,.08);m=0;}
P.xy=turn(P.xy,.086*sin(4.*ph-.69));
P.yz=turn(P.yz,.147*cos(6.*ph+.19));
P.xz=turn(P.xz,.34+.08*sin(2.*ph));
P+=d+vec3(.74*cos(3.*ph),.13+seaHeight(d.xz),.42*sin(2.*ph));
}else if(part==2){
const float scale=.76;
P/=scale;
float s=sin(run.x),r=run.y,flex=sin(2.*run.x-.3);
if(group==0&&m==0)tint*=mix(vec3(1.),vec3(.69,.70,.725),smoothstep(.902,1.035,P.y));
if(group==7){
float blink=max(gestures.w,.91*gestures.y);
P.y=.78088+(P.y-.78088)*(1.-.94*blink);
P.z-=.007*blink;
}
vec3 anchor=vec3(0.);
float swing=.0,roll=.0;
if(group==1||group==2){
swing=s*(group==1?1.:-1.)*.92*r;
anchor=vec3(0.,.22,0.);
P.y+=.07*max(swing,0.);
}else if(group==3||group==4){
swing=s*(group==3?1.:-1.)*.76*r;anchor=vec3(0.,.465,0.);
float side=group==3?1.:-1.;
anchor.x=side*.115;
roll=side*(.14*sin(3.*ph)+run.w*.67);
roll+=side*(group==4?(1.461+.24*sin(23.*ph))*gestures.x+.74*gestures.z:.19*gestures.z);
if(group==4)swing-=.54*gestures.z+.41*gestures.x;
if(arrival.x<1.)roll+=(group==3?1.:-1.)*.44*(1.-smoothstep(.79,.93,arrival.x));
}else if(group>=5){
anchor=vec3(0.,.92,0.);roll=.0;
swing=0.;
if(group==6){
vec3 hinge=vec3(.259,.78988,-.142);
float drop=max(0.,hinge.y-P.y);
float sway=.055*sin(6.*ph-2.*drop)+r*.136*sin(run.x-1.5-drop*1.2);
float trail=.042*cos(4.*ph-2.*drop)+r*(.27+.116*cos(2.*run.x-1.1));
if(arrival.x<1.){
float settle=smoothstep(.82,1.,arrival.x);
float lag=max(0.,arrival.x-.815-.023*drop);
sway+=.52*(1.-settle)*cos(46.*lag);
trail+=.71*(1.-settle)*cos(54.*lag);
}
vec3 dif=P-hinge;
if(drop>0.){
dif.xy=turn(dif.xy,max(sway,-.028));
dif.yz=turn(dif.yz,-trail);
dif.x+=max(0.,trail)*drop*.95;
P=hinge+dif;
}
}
}
P-=anchor;P.yz=turn(P.yz,swing);P.xy=turn(P.xy,roll);P+=anchor;
N.yz=turn(N.yz,swing);N.xy=turn(N.xy,roll);
if(group!=1&&group!=2){
float bow=-.414*gestures.y;
P.yz=turn(P.yz-vec2(.191,0.),bow)+vec2(.191,0.);
N.yz=turn(N.yz,bow);
float lean=.083*gestures.x-.133*gestures.z;
P.xy=turn(P.xy-vec2(0.,.208),lean)+vec2(0.,.208);
N.xy=turn(N.xy,lean);
if(group==6&&P.y<.789)P.z+=.27*gestures.y*(.789-P.y);
}
P.y*=1.+.024*sin(7.*ph)+.032*r*flex;
P.xy=turn(P.xy,.05*s*r);
P.xz=turn(P.xz,hero.w);N.xz=turn(N.xz,hero.w);
P.y+=.064*(1.-abs(cos(run.x)))*r+.013;
P=hero.xyz+scale*P;
if(arrival.x<1.){
vec3 stretch=vec3(1.+.48*arrival.w,1.-arrival.w,1.+.48*arrival.w);
P=hero.xyz+(P-hero.xyz)*stretch;
N/=stretch;
P.y+=arrival.z;
P=mix(wisp,P,arrival.y);
}
}else if((part==0||part>=4)&&run.z<.5){
P.yz=turn(P.yz,.0095*cos(ph*3.));
P.xy=turn(P.xy,.0038*sin(ph*4.));
P.y+=.26*sin(ph*4.-.63);
}
p=P;n=N;
gl_Position=project(p);
if(part==8&&group==8&&run.z>.5&&hero.y>17.94&&eye.z*sign(P.z)>8.04&&eye.y<20.15){
gl_Position=vec4(2.,2.,2.,1.);
}
}`,"motes.f":`in vec2 st;
in float strength;
flat in int kind;
out vec4 frag;
void main(){
float r=dot(st,st);
float halo,core;
if(kind==0){
halo=.24*exp(-4.*st.y*st.y);
core=.68*exp(-56.*st.y*st.y);
}else if(kind==1){
halo=.17*exp(-5.*r)+.29*exp(-38.*r);
vec2 star=abs(st);
core=exp(-185.*r)+.68*exp(-92.*min(star.x,star.y)-13.*max(star.x,star.y));
}else{
halo=.27*exp(-4.*r);
core=.91*exp(-29.*r);
}
vec3 gold=mix(vec3(1.,.53,.123),vec3(1.,.83,.455),core);
frag=vec4(gold,strength*(halo+core));
}`,"motes.v":`uniform vec4 arrival;
uniform vec3 wake[32];
out vec2 st;
out float strength;
flat out int kind;
vec3 strand(int i, int lane, vec3 up, vec3 right){
float u=float(i)/31.;
float angle=u*7.+float(lane)*TAU/3.+arrival.x*15.;
float width=(.038+.082*u)*smoothstep(0.,.22,u);
return wake[i]+width*(up*cos(angle)+right*sin(angle));
}
void main(){
int id=gl_VertexID/6;
vec2 corner=quadID(gl_VertexID);
vec3 right=rightVec(),up=cross(right,dir);
float t=arrival.x;
vec3 p;
st=corner;
if(id<93){
kind=0;
int lane=id/31;
int i=id%31+(corner.x>0.?1:0);
float u=float(i)/31.;
vec3 a=strand(max(i-1,0),lane,up,right);
vec3 b=strand(min(i+1,31),lane,up,right);
vec3 side=cross(b-a,dir);
p=strand(i,lane,up,right)+side/max(.001,length(side))*corner.y*(.031-.019*u);
strength=(lane==0?.85:.53)*(1.-u)*(1.-smoothstep(.65,.805,t-.071*u));
}else if(id==93){
kind=1;
p=wake[0]+.67*(right*corner.x+up*corner.y);
strength=1.-smoothstep(.625,.754,t);
}else{
kind=2;
float k=float(id-93),a=H(k),b=H(k+67.),c=H(k+132.);
int i=int(31.*a);
float angle=k*2.4+13.*t+2.*b;
float gather=smoothstep(.55+b*.15,.81+b*.15,t);
float r=(.14+.79*c)*(1.-gather);
vec3 centre=mix(wake[i],hero.xyz+vec3(0.,.16+.85*a,0.),smoothstep(.49,.788,t));
vec3 offset=vec3(cos(angle),.68*cos(k+10.*t),sin(angle))*r;
float size=.021+.053*b*b;
p=centre+offset+size*(right*corner.x+up*corner.y);
strength=(.5+.35*sin(t*31.+k*4.))*(1.-gather*gather);
}
gl_Position=project(p);
}`,"post.f":`in vec2 uv;
out vec4 frag;
void main(){
float v=dot(uv,uv);
float grain=grit(gl_FragCoord.xy*.86+floor(time*20.)*vec2(2.,5.));
frag=vec4(vec3(.008,.019,.026)+grain*.03,.026+.43*smoothstep(.46,2.34,v)+.039*grain);
}`,"post.v":`out vec2 uv;
void main(){uv=quadID(gl_VertexID);gl_Position=vec4(uv,.0,1.);}`,"sky.f":`in vec2 uv;
out vec4 frag;
void main(){
vec3 R=rightVec();
vec3 d=normalize(dir+proj.x*(uv.x*proj.y*R+uv.y*cross(R,dir)));
frag=vec4(horizon(d),1.);
}`,"sky.v":`out vec2 uv;
void main(){uv=quadID(gl_VertexID);gl_Position=vec4(uv,1.,1.);}`,"steam.f":`in vec2 st;
in float fade,seed;
out vec4 frag;
void main(){
float f=field(st*112.+seed);
float d=1.-smoothstep(.23,.95,length(st)+(f-.51)*.45);
frag=vec4(vec3(.048,.048,.044)+.08*f,d*fade*(.38+f));
}`,"steam.v":`out vec2 st;
out float fade,seed;
void main(){
int id=gl_VertexID/6;
float i=float(id/2);
float life=fract(i/42.+time*.15);
float r=H(i+.1);
vec3 o=id%2==0?vec3(-.8,36.,0.):vec3(6.85,33.,0.);
float h=phase();
float wav=sin(4.*h+15.*life+i*.1);
vec3 p=o+vec3(life*(23.+12.*life)+life*wav*1.34,12.*life+(1.+.57*wav)*sqrt(life),sin(life*6.+h)*2.+r*life*2.);
if(run.z<.5)p.y+=.26*sin(4.*h-.63);
vec2 v=quadID(gl_VertexID);
float rad=1.56+(6.+2.*r)*life;
p+=rad*(v.x*rightVec()+v.y*cross(rightVec(),dir));
st=turn(v,2.*r+life*3.1);
seed=182.*r;
fade=.36*pow(1.-life,1.4)*smoothstep(0.,.04,life);
gl_Position=project(p);
}`,"trim.f":`in vec3 p,n,tint;
flat in int m,kind;
uniform sampler2D plates;
uniform vec4 tales;
uniform vec3 instruments;
uniform vec4 devices;
uniform float cut;
out vec4 frag;
void main(){
if(inPortraitForeground(p))discard;
vec3 v=normalize(eye-p);
float dist=distance(eye,p);
if(run.z>.5){
if(part==28&&cutHouse(p))discard;
bool lower=part>=21&&part<=23;
if(cut<90.&&((lower&&hero.y<17.94)||(part>=24&&part<=26&&hero.y>=17.94))&&
dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cut)discard;
if((part==13||part==16||part>=21)&&p.y>hero.y+.13){
vec3 axis=hero.xyz+vec3(0.,.66,0.)-eye;
float u=dot(p-eye,axis)/dot(axis,axis);
if(u>0.&&u<.98&&length(p-eye-u*axis)<1.12-.56*u)discard;
}
}
if(part==14||part==15){
if(run.z<.5&&dot(p.xz-vec2(7.,9.),normalize(eye.xz-vec2(7.,9.)))>56.)discard;
if(part==15&&abs(atan(p.x-7.,9.-p.z))>2.157)discard;
float sea=exp(-max(p.y,0.)*.091);
float mist=sea*.49+.23*field(vec2(p.x*.062+p.z*.034,p.y*.235)+.71*cos(phase()));
float haze=1.-exp(-dist*(.0048+.0037*sea+.0048*mist));
vec3 c=tint*(.42+.30*ss(n.y+.3));
if(m==5)c=tint*(1.38+.14*sin(phase()*7.+p.x*.32));
if(part==14&&m==8){
vec2 tangent=normalize(vec2(n.z,-n.x));
float street=dot(p.xz-vec2(7.,9.),tangent);
vec2 sampleAt=vec2(street*.434,p.y*.291);
vec2 frame=abs(fract(sampleAt)-.5);
float seed=dot(floor(sampleAt),vec2(7.131,193.33))+dot(tangent,vec2(75.3,52.7));
float occupied=H(seed);
float reach=1.-smoothstep(96.,181.,dist);
float arc=length(vec2(frame.x,frame.y*.76));
float pane=1.-smoothstep(.114,.205,max(frame.x,frame.y*.77));
float gutter=ss(1.-abs(frame.y-.36)*34.);
float shaft=ss(1.-abs(frame.x-.41)*16.);
vec3 decks=vec3(.073,.079,.094)*(.481*shaft+.54*gutter);
c+=decks*reach;
c*=1.-.54*reach*(1.-smoothstep(.14,.29,arc));
float window=ss((occupied-.843)*10.)*pane*reach*smoothstep(.51,3.,p.y);
c+=mix(vec3(.241,.534,.48),vec3(.909,.457,.143),step(.877,occupied))*window;
}else if(part==14&&m==0&&p.y>7.){
float bands=abs(fract(p.y*.51)-.5);
float flue=ss(1.-bands*17.);
float glaze=field(p.xz*vec2(.6,.9)+vec2(p.y*.243,0.));
c+=vec3(.029,.036,.05)*flue;
c*=.773+.43*glaze;
}
if(part==14&&m==5)haze*=.79;
if(part==15){
if(m==5)c*=1.27;
haze=mix(1.,haze*.91,smoothstep(0.,.87,tales.y));
}
c=mix(c,seaHaze,ss(haze+.17*mist+.045*sea));
c=mix(c,seaHaze,smoothstep(164.,306.,dist));
frag=vec4(c,1.);
return;
}
vec3 N=normalize(n);
vec3 ink=tint;
bool leaf=m==4;
bool light=m==5;
if(m==4&&kind==24){
vec2 q=vec2(abs(n.x),n.y);
vec3 normal=cross(dFdx(p),dFdy(p));
float aa=length(fwidth(q));
float span=ss(1.-abs(q.y-.5)*2.);
float branch=q.y*7.1-q.x*1.39;
float curl=ss(1.-abs(fract(branch)-.5)*8.);
float margin=.857-.121*cos(q.y*18.)-.13*curl;
if(q.x>max(.21,span*margin))discard;
float vein=1.-smoothstep(.011,.064+aa*.39,q.x);
float detail=1.-smoothstep(.15,.51,aa);
float tissue=.716+.37*q.y+.138*ss(span-q.x);
ink*=tissue;
ink+=vec3(.193,.215,.064)*detail*(vein+.34*curl);
ink+=vec3(.074,.091,.057)*ss(1.-(span*margin-q.x)*9.);
N=normal*inversesqrt(max(1e-16,dot(normal,normal)));
}
if(m==9){
float mask=texture(plates,n.xy,kind==3?-1.22:-.36).r;
if(kind==5&&part==24){
vec2 loc=fract(n.xy*8.)-.5;
vec2 ray=turn(loc,phase()*4.);
float wave=exp(-28.*abs(ray.x))*smoothstep(.0,.28,ray.y);
float ping=exp(-sq(length(loc-vec2(.109,-.139))*28.));
float onAir=max(smoothstep(.16,1.31,abs(instruments.x)),smoothstep(.09,.31,archive.y));
float signal=.084+mask*.29+onAir*(.14*mask+1.52*ping+.44*wave);
ink*=signal*(.88+.12*cos(p.y*243.));
if(archive.y>.03){
float stripe=sin((loc.x*37.+phase()*4.))*.153*sin(loc.x*13.+phase()*7.);
ink+=vec3(.44,1.,.77)*smoothstep(.14,.32,archive.y)*exp(-sq(116.*(loc.y-stripe)));
}
light=true;
}else if(kind==5&&part==25){
vec2 uv=fract(n.xy*8.)-.5;
float r=length(uv);
if(r>.486)discard;
vec3 enamel=vec3(.024,.056,.073)+.061*exp(-sq(length(uv+vec2(.267,.24))*4.));
vec3 phosphor=mix(vec3(.917,.576,.212),vec3(.51,1.,.91),reply);
ink=enamel+phosphor*(.93*mask+.48*exp(-sq((r-.472)*154.)));
light=true;
}else if(kind==5&&part==21){
float done=smoothstep(0.,.125,devices.x);
float page=texture(plates,n.xy+vec2(.25,-.125)).r;
float glass=.84+.16*sin(p.y*207.);
ink=mix(ink,vec3(.57,.913,.818),done)*(.068+.84*mix(mask,page,done))*glass;
light=true;
}else if(kind==2||kind==6)ink*=1.-.94*mask;
else if(kind==3){ink*=.043+.94*mask;light=true;}
else{
if(mask<.32)discard;
ink*=.57+.43*mask;
light=kind==1||kind==5;
}
leaf=kind==8;
N=normalize(cross(dFdx(p),dFdy(p)));
}
if(dot(N,v)<0.)N=-N;
vec2 uv=abs(N.y)>.7?p.xz:vec2(abs(N.x)>.67?p.z:p.x,p.y);
float noise=field(uv*vec2(9.,2.8));
float age=.71+.23*noise+.25*grit(uv*17.);
float sky=ss(.5+.5*N.y);
float facing=ss(dot(v,N));
vec3 key=normalize(vec3(-.48,.89,.43));
float rim=pow(1.-facing,3.);
bool metal=m==1||m==2||m==6;
float spec=metal?.59:.063;
vec3 refl=reflect(-v,N);
float shine=pow(ss(dot(refl,key)),27.)+1.14*pow(ss(dot(refl,normalize(vec3(.38,.53,-.77)))),18.);
vec3 brass=vec3(1.,.655,.332);
vec3 moon=vec3(.46,.61,.78);
vec3 ambient=moon*(.43+.65*sky)+.24*ss(dot(N,key));
float heat=.14;
if(part>=21&&part<=26){
vec3 c=part<24?vec3(-3.45+float(part-21)*7.7,15.53,0.):vec3(-3.15+float(part-24)*7.4,20.17,0.);
vec3 a=abs(p-c);
float d=length(a);
float pool=length(a-vec3(3.,.16,part==22?2.29:3.16));
heat+=1.8/(1.8+.27*d*d)+1.03/(.99+.78*pool*pool);
ambient*=part<24?.48:.67;
heat*=.55+.56*ss(dot(N,normalize(c-p)));
}else{
float depth=ss((p.y-7.)*.07);
ambient*=.75+.17*depth;
heat+=.37*ss(dot(N,vec3(.21,.41,-.46))+.44);
}
if(run.z>.5)heat+=.40/(.43+sq(length(p-hero.xyz-vec3(.15,.87,0.))));
if(leaf){
ambient=ambient*.8+vec3(.09,.18,.137);
rim+=.16*ss(-dot(N,key));
spec=.10;
}
if(metal)ink=mix(ink,vec3(.093,.27,.252),smoothstep(.56,.87,noise)*.58);
vec3 c=ink*age*(ambient+brass*heat)+spec*(shine*.59+rim*.36)*mix(brass,moon,.51);
c+=rim*.044;
if(light){
c=ink*(1.03+.055*sin(phase()*9.+p.x*3.));
if(m==5)c*=.915+.085*smoothstep(-1.,.6,sin(p.y*91.));
}
if(run.z>.5&&run.w<.5&&!light)c*=1.-.76*exp(-6.14*dot(p-hero.xyz,p-hero.xyz));
frag=vec4(colorFog(c,p),1.);
}`,"trim.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
uniform vec3 instruments;
uniform vec4 devices;
uniform vec4 tales;
uniform float service;
out vec3 p,n,tint;
flat out int m,kind;
void main(){
m=int(mod(code,10.)+.5);
kind=int(code*.1);
vec3 P=position,N=normal;
float f=phase();
tint=color;
bool ivy=m==9&&kind==24;
if(ivy){m=4;kind=1;}
if(m==9){
float id=round(normal.z*127.);
if(part==28&&id==54.)tint*=1.-.94*weather.y;
N.xy=(vec2(mod(id,8.),floor(id/8.))+mix(vec2(.01),vec2(.99),normal.xy))*.125;
if(kind==8){
P.x+=.055*normal.y*sin(f*4.+P.y*2.+P.z);
}
}else if(kind==1||kind==2){
float a=sin(f*3.+P.x*1.4+P.y*2.3)+.43*sin(f*6.+P.z);
P.x+=a*.026;
P.z+=a*(kind==2?.055:.025);
}
if(kind==3&&m!=9||kind==4&&m==9){
float wind=.087*sin(P.y*1.86+P.x+3.*f)+.049*sin(P.x*3.+P.y*2.-4.*f);
P.z+=wind;
P.x+=wind*.39;
}
if(part==15){
const float railRadius=109.;
float a=service+P.x/railRadius;
vec2 base=vec2(7.,9.);
P.xz=base+turn(vec2(0.,P.z-railRadius),a);
N.xz=turn(N.xz,a);
}
if(part==16&&m==5&&kind==6)tint=mix(tint,vec3(.32,.97,.85),ss(abs(instruments.x)*.26));
if(part==28&&kind==11&&sentry.w>0.&&distance(P,sentry.xyz)<.87){
vec3 target=hero.xyz+vec3(0.,.38,0.)-sentry.xyz;
float s=sign(sentry.z);
float pitch=s*mix(sentry.w*min(.48,atan(-target.y,length(target.xz))),1.32,weather.y);
float yaw=-(1.-weather.y)*sentry.w*clamp(atan(target.x*s,max(.12,target.z*s)),-1.04,1.04);
vec3 q=P-sentry.xyz;
q.yz=turn(q.yz,pitch);
q.xz=turn(q.xz,yaw);
P=sentry.xyz+q;
N.yz=turn(N.yz,pitch);
N.xz=turn(N.xz,yaw);
if(m==5&&color.b<.5)tint=mix(tint,mix(vec3(1.83,.29,.092),vec3(.27,1.64,1.51),reply),sentry.w);
}
if(part==28&&kind==11&&m==5)tint=mix(tint,vec3(.094,.34,.305),weather.y);
if(part==28&&(kind==9||kind==10)){
float nearGlass=run.z*(1.-smoothstep(2.4,6.6,distance(P.xz,hero.xz)));
if(kind==9){
tint*=.22+.61*nearGlass+.40*weather.w;
}else{
P.y+=.157*nearGlass+.012*sin(3.*f);
P.x+=.096*nearGlass*clamp((hero.x-P.x)*.45,-1.,1.);
if(m==5)tint*=nearGlass*(.87+.13*sin(f*7.));
}
}
if(part==17){
if(kind>=10){
float i=float(kind-10);
vec3 o=vec3(-44.,18.814,0.);
float a=f*2.+i*.785398;
float k=smoothstep(.04*i,.72+.04*i,tales.x);
vec3 q=(P-o)*k;
q.xz=turn(q.xz,atan(-.81*cos(a),-sin(a)));
q.y+=.052*sin(f*13.+i+6.*q.z)*k;
P=o+q+vec3(.29+.64*sin(a),.59+1.22*cos(2.*a+.53)+.25*sin(i+f*3.),3.23*cos(a))*k;
}else if(kind==6||(m==9&&kind==7)){
vec2 pin=vec2(19.939,0.);
float angle=.31*sin(tales.x*16.)*sin(tales.x*PI);
P.yz=pin+turn(P.yz-pin,angle);
if(m!=9)N.yz=turn(N.yz,angle);
}else if(kind==8&&m==5)tint=mix(vec3(.28,.185,.114),vec3(.62,1.,.926),tales.x);
}
if(part==18){
if(kind==6&&m==9){
P.y=16.361+tales.y*(P.y-16.361);
P.x=43.983+tales.y*(P.x-43.983);
}else if(kind==6&&m==5)tint=mix(vec3(.95,.23,.073),vec3(.21,.94,.79),tales.y);
else if(kind==6){
vec2 pin=vec2(19.63,-3.034);
P.yz=pin+turn(P.yz-pin,tales.y*1.14);
N.yz=turn(N.yz,tales.y*1.14);
}else if(kind==7)tint*=.08+.92*tales.y;
else if(kind==8)tint*=1.-.92*tales.y;
}
if(part==19&&m!=9){
if(companion.y>-1.&&(kind==12||kind==6||kind==7||kind==8)){
gl_Position=vec4(0.,0.,2.,1.);
return;
}
if(kind==6||kind==7){
if(kind==7){
float blink=smoothstep(.975,1.,sin(5.*f));
P.y=15.016+(P.y-15.016)*(.075+.925*tales.z)*(1.-.93*blink);
tint*=.15+.85*tales.z;
}
P.y+=mix(-.092,.017,tales.z)+.008*sin(6.*f);
}else if(kind==8){
P.y+=tales.z*.126*sin(4.*f+P.x*7.)*smoothstep(-5.46,-5.11,P.z);
}
}
if(part==20&&kind>=10){
vec3 o=vec3(20.35,14.37,5.55);
float k=smoothstep(.039*float(kind-10),1.,tales.w);
vec3 d=P-o;
d.xz=turn(d.xz,k*(1.14+.11*sin(f*2.)));
P=o+d*k;
P.y+=.069*k*sin(float(kind)+4.*f);
}
if(part==21&&m!=9){
float fed=smoothstep(0.,.128,devices.x);
if(kind==6)tint*=.22+.78*fed;
if(kind==7)P=mix(vec3(-3.112,14.58,.877),P,fed);
}
if(part==22&&(kind==6||kind==7)){
vec3 center=vec3(4.25,15.218,0.);
float show=smoothstep(.06,1.57,devices.y);
P=mix(center,P,show);
float angle=devices.y*(kind==6?.39:-.62);
P.xz=center.xz+turn(P.xz-center.xz,angle);
P.y+=.089*show*sin(3.*f+P.x);
N.xz=turn(N.xz,angle);
}
if(part==23&&kind>=10){
float i=float(kind-10);
vec3 spine=vec3(11.95,15.099,0.);
vec3 q=P-spine;
float a=i*.785398+f*(i<4.?2.:-2.);
float open=smoothstep(.031*i,.88+.017*i,devices.z);
q.xy=turn(q.xy,sign(q.x)*(.467+.68*sin(f*23.+i*8.)));
q.xz=turn(q.xz,-a);
float r=.81+.78*(.5+.5*cos(f*3.+i*2.));
q+=vec3(r*sin(a),.817+.56*cos(f*4.+i*.7)+.153*sin(f*6.+i),r*cos(a));
P=spine+q*open;
}
if(part==24&&kind==6){
tint=mix(vec3(.68,.216,.039),vec3(.371,.936,.784),ss(abs(instruments.x)*.191));
}
if(part==25){
if(kind==8&&m!=9){
float angle=sign(4.25-P.x)*instruments.z*.5;
vec2 pin=vec2(0.,19.865);
P.zy=pin+turn(P.zy-pin,angle);
N.zy=turn(N.zy,angle);
}else if(kind==7){
tint*=.52+.35*reply+.085*sin(P.y*4.+P.z+phase()*3.);
}else if(kind==6)tint*=.31+.69*reply;
}
if(part==27){
vec2 base=round(P.xz/3.)*3.;
P.yz=vec2(0.,base.y)+turn(P.yz-vec2(0.,base.y),.11*sin(f*4.+base.x));
if(tender.y>-5.){
vec2 away=base-tender.xz;
float d=max(.001,length(away));
vec2 drift=away/d*max(0.,3.53-d);
base+=drift;
P.xz+=drift;
}
P.y+=seaHeight(base)+.037;
P.xz+=.113*vec2(sin(f+base.x),cos(2.*f+base.y));
}else if(part>=16 && run.z<.5){
P.yz=turn(P.yz,.0095*cos(f*3.));
P.xy=turn(P.xy,.0038*sin(f*4.));
P.y+=.26*sin(f*4.-.63);
}
if(ivy)kind=24;
p=P;n=N;
gl_Position=project(p);
}`,"wave.f":`in vec3 p,n;
in float ww;
out vec4 frag;
void main(){
vec2 q=p.xz;
float dt=distance(eye,p);
float a=phase();
vec3 v=normalize(eye-p);
vec2 st=q*vec2(61.,82.);
float w=field(st+vec2(-12.8*time,12.8*time));
float u=field(st.yx*.73+vec2(25.6*time,0));
float m=field(st*2.4+vec2(25.6*time,12.8*time));
float g=grit(q*7.+vec2(0,time*12.8));
vec3 N=normalize(n+vec3(w-.5,0.,u-.5)*.87+vec3(m-.5,0.,g-.5)*.32);
vec3 d=reflect(-v,N);
float spec=exp(-sq((d.y-.18)/.158))*(.53+.35*d.x);
float crest=smoothstep(.27,.51,ww+(w-.5)*.38+(m-.5)*.32);
float shadow=(1.-smoothstep(0.,25.,abs(q.y)))*(1.-smoothstep(40.,57.,abs(q.x)));
float intensity=.054+.164*ss(d.y)+.209*spec+.17*spec*spec+.39*crest*(.40+.5*g);
intensity*=1.-.64*shadow;
float nX=abs(q.x+2.);
float trace=exp(-sq((abs(q.y)-(10.5-.012*pow(max(0.,nX-23.),2.)))/1.5))*(1.-smoothstep(41.,54.,nX));
intensity+=.65*trace*(.23+g)*smoothstep(.29,.68,u);
vec3 c=vec3(.018,.037,.053)+intensity*vec3(.498,.695,.738);
float silver=pow(ss(dot(d,eclipse)),27.)+.46*pow(ss(dot(d,eclipse)),156.);
float ripple=.30+1.18*smoothstep(.34,.77,g*.26+.74*w);
c+=vec3(.595,.333,.156)*silver*ripple*(.31+.69*(1.-shadow));
vec2 lights=q+1.7*N.xz;
float y=abs(lights.y);
float line=abs(lights.x-round((lights.x+1.)/12.)*12.+1.);
float lamps=exp(-.58*line)*(1.-smoothstep(10.,35.,y))*(1.-smoothstep(38.,50.,abs(lights.x)));
float lateral=dot(lights-vec2(-7.75,20.5),vec2(.8660254,.5));
if(course.x<0.)lamps+=.41*exp(-.18*abs(abs(lateral)-3.6))*smoothstep(15.,27.,lights.y)*(1.-smoothstep(67.,78.,lights.y));
c+=vec3(.87,.381,.116)*lamps*ripple*smoothstep(.28,.76,w+.26*N.x);
if(pressure.w>0.){
float rods=exp(-.129*sq(y-14.3))*smoothstep(-18.,-6.,lights.x)*(1.-smoothstep(41.,56.,lights.x));
float beat=pressure.w*(.46+.27*cos(phase()*12.-lights.x*.19))+heartbeat()*.24;
c+=vec3(1.,.46,.082)*rods*ripple*beat*.68*smoothstep(.26,.672,w);
}
if(weather.w>0.){
vec3 sky=mix(vec3(.58,.245,.137),vec3(.247,.32,.47),smoothstep(.33,.53,weather.w));
sky=mix(sky,vec3(.046,.451,.322),smoothstep(.69,.78,weather.w));
c+=sky*ripple*(.093+.64*spec)*smoothstep(0.,.083,weather.w)*(1.-shadow);
}
if(weather.x>0.){
vec2 d=(lights-vec2(-26.,21.))/vec2(12.,9.);
c+=vec3(.67,.332,.084)*ripple*.38*weather.x*exp(-dot(d,d))*smoothstep(.35,.69,g);
}
if(course.x>=0.){
float dx=lights.x+52.;
float a=abs(lights.y)-.237*dx;
float w1=smoothstep(0.,6.,dx)*(1.-smoothstep(81.,257.,dx));
float wake=1.-smoothstep(.03,2.1+max(dx,0.)*.067,abs(a));
float foam=field(vec2((q.x-course.x)*2.,q.y*4.4));
float keel=exp(-.014*y*y)*smoothstep(38.,52.,q.x)*(1.-smoothstep(56.,135.,q.x));
c+=course.y*vec3(.47,.66,.73)*ss(wake*w1+.89*keel)*smoothstep(.23,.84,foam*.53+u*.49+g*.28);
float bank=field(vec2((lights.x-course.x)*.2,lights.y*.091));
float flecks=smoothstep(.48,.81,bank)*smoothstep(.52,.91,w);
c+=vec3(.83,.464,.127)*flecks*smoothstep(39.,132.,y)*.74;
}
if(tender.y>-5.){
vec2 h=turn(q-tender.xz,-tender.w);
float keel=ss(1.-length(h*vec2(.234,.628)));
float wake=abs(h.y)-(.39-.32*h.x);
float froth=smoothstep(.28,.81,g*.73+u*.41);
float wash=strokes*(1.-smoothstep(-2.,.1,h.x))*smoothstep(-13.,-4.,h.x);
c*=1.-.73*keel;
float rim=max(abs(h.y)-.81+.087*sq(h.x),abs(h.x)-3.1);
c+=vec3(.38,.74,.78)*exp(-19.*rim*rim)*froth*(.19+.63*strokes);
c+=vec3(.39,.84,.88)*exp(-wake*wake*2.44)*wash*froth;
vec2 lamp=turn(lights-tender.xz,-tender.w)-vec2(1.69,-.52);
c+=vec3(.96,.465,.134)*ripple*.67*exp(-dot(lamp,lamp)*.32);
for(int i=0;i<4;i++){
float r=length(q-outerLights[i]);
if(r<34.){
vec3 tint=i==0?vec3(.97,.24,.081):i==1?vec3(.23,.96,.84):i==2?vec3(.42,.49,.98):vec3(.98,.68,.27);
float echo=echoes[i];
if(echo>0.){
float dist=r-echo*33.+.34*(g-.5);
float rings=exp(-2.1*sq(dist))+.58*exp(-4.4*sq(dist+2.3));
c+=tint*rings*(.58+.42*ripple)*(1.-smoothstep(.68,1.,echo));
}
float shine=exp(-.006*sq(length(lights-outerLights[i])));
float radial=ss(1.-abs(fract(r*.18-time*.5+.082*g)-.5)*12.);
c+=tint*(.14+.76*beacons[i])*ripple*(shine+.24*radial*beacons[i]*(1.-smoothstep(12.,29.,r)));
}
}
}
c=mix(c,seaHaze,smoothstep(85.,292.,dt));
c=mix(c,seaHaze,smoothstep(.64,.987,1.-abs(v.y))*.51*smoothstep(8.,98.,dt));
frag=vec4(c,1.);
}`,"wave.v":`out vec3 p,n;
out float ww;
uniform vec2 grid;
vec2 slope;
float dh,qc;
void sea(vec2 x,vec2 d,float k,float rate){
float a=dot(x,d)+phase()*rate;
if(course.x>=0.)a-=round(1280.*d.x/TAU)*(TAU/1280.)*course.x;
slope+=d*(k*cos(a));dh+=sin(a)*k;qc+=sin(a)*k*length(d);
}
void main(){
vec2 uv=vec2(gl_VertexID/2,gl_InstanceID+1-gl_VertexID%2)/grid;
vec2 forward=normalize(dir.xz);
float theta=(uv.x-.5)*(2.64+3.643*smoothstep(.05,.53,-dir.y));
vec2 d=turn(forward,theta);
float t=uv.y;
float rr=.02+pow(t,1.36)*min(139.,abs(eye.y)*1.8+51.)+108.*pow(t,4.)+666.*pow(t,27.);
vec2 x=eye.xz+rr*d;
dh=0.;qc=0.;slope=vec2(0);
sea(x,vec2(.387,.285),.32,4.);
sea(x,vec2(-.48,.76),.22,6.);
sea(x,vec2(.855,1.157),.115,8.);
sea(x,vec2(1.48,-.52),.104,8.);
sea(x,vec2(-1.7,2.27),.051,11.);
sea(x,vec2(1.,3.67),.035,14.);
if(tender.y>-5.&&rr<20.){
vec2 q=turn(x-tender.xz,-tender.w);
float beam=length(q/vec2(3.4,1.41));
float calm=1.-smoothstep(.9,1.82,beam);
float roll=.043*q.x*sin(4.*phase()-.69)-.069*q.y*cos(6.*phase()+.19);
dh=mix(dh,tender.y+.085+roll+.028*q.x*q.x+.033*qc,calm);
slope*=1.-.82*calm;
}
if(course.x>=0.){
float wake=abs(x.y)-.237*(x.x+52.);
float wave=1.-smoothstep(.25,6.,abs(wake));
float curl=smoothstep(-54.,-43.,x.x)*(1.-smoothstep(-32.,139.,x.x));
dh+=course.y*wave*curl*(.37+.31*sin(wake*1.54));
}
n=vec3(-slope.x,1.,-slope.y);
p=vec3(x.x,dh,x.y);
ww=qc;
gl_Position=project(p);
}`,"wonder.f":`in vec3 p,n,tint;
flat in int m,kind;
uniform float cut;
out vec4 frag;
void main(){
if(part!=29&&inPortraitForeground(p))discard;
if(part>=32&&part<=34&&cutHouse(p))discard;
if(run.z>.5&&cut<90.&&((part>=36&&part<=38&&hero.y<17.94)||
((part==35||part==39)&&hero.y>=17.94))&&dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cut)discard;
if(run.z>.5&&part>=31&&part!=45&&p.y>hero.y+.12){
vec3 axis=hero.xyz+vec3(0.,.66,0.)-eye;
float u=dot(p-eye,axis)/dot(axis,axis);
if(u>0.&&u<.98&&length(p-eye-u*axis)<1.12-.56*u)discard;
}
vec3 V=normalize(eye-p),N=normalize(n);
if(dot(N,V)<0.)N=-N;
float edge=pow(1.-ss(dot(N,V)),2.5);
vec3 warm=vec3(1.,.69,.42),cool=vec3(.55,.78,1.);
vec3 L=normalize(vec3(-.53,.87,.42));
float light=.52+.56*ss(dot(L,N))+.25*N.y;
vec3 c=tint*(cool*.77*light+warm*(.25+.45*ss(dot(N,normalize(vec3(.32,.51,-.38))))));
float gleam=pow(ss(dot(reflect(-V,N),L)),25.);
if(part==29){
float silk=field(vec2(p.y*43.,(p.x+p.z)*21.));
c*=.83+.24*silk;
c+=edge*mix(cool,warm,ss(N.y))*.23;
c+=.17*gleam*warm;
}else if(part==30){
vec2 uv=vec2(p.z,p.y);
float stain=.69+.35*field(uv*vec2(.84,2.2))+.2*grit(uv*5.);
c*=stain;
c+=vec3(.21,.47,.53)*(.32*edge+gleam*.3);
c+=vec3(.052,.133,.141)*smoothstep(.51,.96,-N.y);
c*=smoothstep(-.32,1.67,p.y);
}else if(part==31){
c+=warm*.37/(1.+dot(p-vec3(-13.18,6.91,20.43),p-vec3(-13.18,6.91,20.43)));
}else{
c+=.083*edge*cool;
}
if(m==1||m==2||m==6)c+=warm*(.39*gleam+.19*edge);
if(part==34&&kind>0&&m!=5)c+=.48*tint*smoothstep(.04,.32,garden.x);
if(part==32)c*=1.26+.16*weather.z;
if(part==33)c+=tint*(.19+.26*weather.w);
if(part>=36&&part!=45)c+=tint*vec3(.39,.23,.12);
if(part==45){
float sheen=sin(18.*dot(V,N)+.26*sin(phase()*4.));
if(kind==1||kind==5)c+=vec3(.16,.31,.32)*(.5+.5*sheen)*edge;
c+=vec3(.31,.62,.72)*(edge*.323+gleam*.193);
if(m==2)c+=.13*tint;
}
if(part==38&&kind>1)c+=.21*tint;
if(m==5)c=tint*(1.10+.09*sin(7.*phase()+p.y*2.));
if(part==30)c=mix(c,seaHaze,.105+.22*exp(-max(0.,p.y)*.4));
frag=vec4(colorFog(c,p),1.);
}`,"wonder.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
uniform vec4 paws;
uniform vec4 corvid[2];
out vec3 p,n,tint;
flat out int m,kind;
void main(){
m=int(mod(code,10.)+.5);
kind=int(code*.1);
vec3 P=position,N=normal;
float f=phase();
tint=color;
if(part==29){
float stepAngle=paws.x,walk=paws.y;
float bob=.008*cos(2.*stepAngle)*walk+.004*sin(f*6.)*(1.-walk);
if(kind==1||kind==2){
float a=stepAngle+(kind==2?PI:0.);
float w=(1.-smoothstep(.04,.24,P.y))*walk;
P.z+=.096*cos(a)*w;
P.y+=.059*max(0.,sin(a))*w;
}else{
if(kind==5){
float r=smoothstep(.21,.62,P.y);
P.x+=r*(.082*sin(f*4.+P.y*6.)-.032*walk);
P.z+=r*.061*cos(stepAngle)*walk;
}
if(kind==3||kind==4){
if(kind==4){
float blink=smoothstep(.97,1.,sin(5.*f));
P.y=.422+(P.y-.422)*(1.-.92*blink);
}
vec3 base=vec3(0.,.358,-.173);
P-=base;
float angle=paws.z*.62+.06*sin(3.*f);
P.yz=turn(P.yz,paws.w*.36);
P.xz=turn(P.xz,angle);
N.yz=turn(N.yz,paws.w*.36);
N.xz=turn(N.xz,angle);
P+=base;
}
P.y+=bob;
}
P.xz=turn(P.xz,companion.w);
N.xz=turn(N.xz,companion.w);
P+=companion.xyz;
}else if(part==30){
vec3 O=vec3(-34.5,6.8,22.36);
vec3 q=P-O;
float tide=smoothstep(0.,1.,weather.x);
float sweep=sin(f*2.);
if(kind==1){
float s=sign(q.x);
vec2 pivot=vec2(2.24*s,-1.19);
float a=s*(.109+.242*sin(2.*f+.7));
q.xy=pivot+turn(q.xy-pivot,a);
N.xy=turn(N.xy,a);
}
float roll=smoothstep(5.,12.,q.z)*(.75+.36*sin(2.*f-.82));
q.xy=turn(q.xy,roll);
N.xy=turn(N.xy,roll);
q.y+=smoothstep(3.,12.,q.z)*1.32*sin(f*2.-q.z*.2);
float turnRate=.085*cos(f);
q.xz=turn(q.xz,turnRate);
N.xz=turn(N.xz,turnRate);
float pitch=.21*(1.-tide)+.061*sin(2.*f+1.);
q.yz=turn(q.yz,pitch);
N.yz=turn(N.yz,pitch);
P=O+q+vec3(-4.95+2.75*cos(f),1.32-17.1*(1.-tide)+.78*sweep,-.61+1.85*sin(f));
}else if(part==31){
if(kind>0){
float a=float(kind);
float t=smoothstep(.018*a,.61+.018*a,weather.x);
P.xz+=vec2(.51*cos(f+a),.49*sin(2.*f+a));
float lift=3.9+3.1*H(a+.39)+1.88*cos(f+a*4.1);
P.y+=seaHeight(P.xz)*.3+.102*sin(4.*f+a)+mix(-2.,lift,t);
}else if(m==5){
tint=mix(tint,vec3(.43,.98,.91),weather.x);
P.y+=.14*weather.x+.013*sin(7.*f);
}
}else if(part==32){
if(kind>=1&&kind<=3){
float i=float(kind-1),w=weather.z;
vec3 o=vec3(-33.38,18.64-i*.689,-5.54);
vec3 q=P-o;
float h=ss(q.x*.438);
float angle=mix(-.58,.042,w)+.063*sin(4.*f+i);
q.y+=h*(.036+.131*w)*sin(f*8.+i-q.x*3.);
q.z+=h*(.108+.166*w)*sin(f*5.-q.x*4.+i);
q.xy=turn(q.xy,angle);
N.xy=turn(N.xy,angle);
P=o+q;
}else if(kind==4)tint=mix(tint,vec3(.33,1.,.81),weather.z);
}else if(part==33){
if(kind==1||kind==2){
vec2 o=vec2(26.35,16.07);
float a=weather.w>0.?TAU*weather.w:.5235988;
if(kind==2)a*=12.;
P.xy=o+turn(P.xy-o,a);
N.xy=turn(N.xy,a);
}else if(kind==3)tint=mix(tint,vec3(.47,.93,.95),weather.w);
}else if(part==34&&kind>0){
int j=(kind-1)%3;
float s=kind>3?-1.:1.;
vec3 o=vec3(29.8+s*(.67+.116*float(j)),14.856+.517*float(j),-5.984);
float amount=smoothstep(.02*float(j),.245+.021*float(j),garden.x);
vec3 q=P-o;
float a=.23*sin(f*3.+float(kind)*4.)+amount*1.1;
q.xy=turn(q.xy,a);
N.xy=turn(N.xy,a);
q.xy*=mix(.18,1.,amount);
q.z-=.049*amount;
P=o+q;
vec3 hue=mix(vec3(.91,.55,1.),vec3(.319,1.,.91),smoothstep(.34,.61,garden.x));
hue=mix(hue,vec3(1.,.636,.23),smoothstep(.68,.96,garden.x));
if(m!=5)tint=mix(vec3(.36,.47,.24),hue*(.37+.73*color.g),amount);
else tint*=.33+.67*amount;
}else if(part==35&&kind==1){
float x=P.x-14.053;
float h=max(0.,19.852+abs(x)*.41-P.y);
float force=.035+garden.y*.37;
P.z+=h*force*sin(8.*f+x*6.);
P.x+=h*force*cos(10.*f+x*8.);
if(m==8&&color.r>.5)tint=mix(tint,vec3(.79,1.,.56),garden.y);
}else if(part==36){
float drawn=1.-smoothstep(.002,.142,abs(garden.z-float(kind)/3.));
P.x+=.154*drawn;
if(m==5)tint=mix(tint*.48,vec3(.59,1.,.88),drawn);
}else if(part==37&&kind>0){
float activeStar=garden.w;
vec2 center=vec2(-3.6,15.828);
vec3 q=P-vec3(7.842,center.yx);
if(m==5)tint=mix(tint,vec3(.427,1.,.926),activeStar);
q.x=(q.x-.37)*activeStar;
P=q+vec3(7.842,center.yx);
if(activeStar<.005){gl_Position=vec4(0.,0.,2.,1.);return;}
}else if(part==38){
float opened=archive.x;
if(kind==1){
P.x-=.215*opened;
if(m==5)tint=mix(tint,vec3(.88,.52,1.),opened);
}else{
float i=float(kind-2);
float expand=smoothstep(.033*i,.62+.03*i,opened);
vec3 o=vec3(15.003,15.034,-3.405);
vec3 q=P-o;
q.zy=turn(q.zy,sign(q.z)*(.42+.74*cos(f*17.+i)));
float a=i*1.72+f*(i<6.?1.:-1.);
q.xz=turn(q.xz,.46*sin(a));
float z=1.32*cos(a)+.267*cos(i);
float h=.69+.572*sin(3.4*i+.34)+.29*sin(4.*f+i);
vec3 flight=vec3(-.443-.241*sin(i+f*3.)-.212*abs(z),h,z);
P=o+(q+flight)*expand;
}
}else if(part==45){
vec4 base=corvid[0],pose=corvid[1];
float flight=pose.z,hand=sign(P.x);
float stroke=sin(27.*f+.67*sin(8.*f))*(.69+.31*cos(f*4.));
float fold=sin(f*5.)*.03;
if(kind==1){
vec3 shoulder=vec3(hand*.096,.413,-.101);
P-=shoulder;
float a=hand*mix(-.29+fold,.159+.48*stroke-.157*abs(P.x)-.263*cos(27.*f+.67*sin(8.*f))*smoothstep(.264,1.168,abs(P.x)),flight);
P.xy=turn(P.xy,a);N.xy=turn(N.xy,a);
float sweep=hand*mix(1.343,.08-.048*stroke,flight);
P.xz=turn(P.xz,sweep);N.xz=turn(N.xz,sweep);
P*=mix(vec3(.8,.88,.67),vec3(1.),flight);
P+=shoulder;
}else if(kind==3){
vec3 pivot=vec3(0.,.435,-.191);
float tilt=(1.-flight)*(.11+.18*sin(f*5.));
float a=.45*(1.-flight)*sin(f*2.);
P-=pivot;
P.yz=turn(P.yz,tilt);N.yz=turn(N.yz,tilt);
P.xz=turn(P.xz,a);N.xz=turn(N.xz,a);
P+=pivot;
}else if(kind==4){
P=mix(P,vec3(P.x,.241+.5*P.y,.42-P.y),flight);
}else if(kind==5){
P.y+=ss(P.z-.184)*mix(-.28,.063*sin(f*9.),flight);
}else if(kind==6){
float k=ss(P.z+.048);
P.y+=k*(.089*sin(f*17.-P.z*8.+hand)-.52*(1.-flight));
P.x+=.075*k*sin(f*12.-P.z*7.);
}
P.y-=.347*flight;
P*=pose.w;
P.xy=turn(P.xy,pose.x);N.xy=turn(N.xy,pose.x);
P.yz=turn(P.yz,pose.y);N.yz=turn(N.yz,pose.y);
P.xz=turn(P.xz,base.w);N.xz=turn(N.xz,base.w);
P+=base.xyz;
P.y+=.049*flight*stroke;
}else if(part==39){
if(kind==1)P.x+=archive.y*.72;
else if(kind>1){
float station=1.-smoothstep(.01,.19,abs(archive.y-float(kind-1)/3.));
tint=mix(vec3(.188,.15,.103),tint*1.2,station);
}
}
if(part>=32&&run.z<.5){
P.yz=turn(P.yz,.0095*cos(f*3.));
P.xy=turn(P.xy,.0038*sin(f*4.));
P.y+=.26*sin(f*4.-.63);
}
p=P;n=N;
gl_Position=project(p);
}`},ia={step:.08,min:-600,max:600,rows:[[-569,-569,-59,-59,59,59],[-568,-568,-60,-59,59,60],[-567,-567,-60,-59,58,60],[-566,-566,-60,-59,56,60],[-565,-565,-61,-59,56,61],[-564,-564,-61,-59,57,61],[-563,-562,-62,-58,57,62],[-561,-561,-62,-58,56,62],[-560,-559,-63,-58,56,63],[-558,-558,-64,-57,39,40,55,64],[-557,-557,-64,-56,36,41,49,64],[-556,-556,-65,-55,-51,-47,-36,-36,-34,-34,-31,-29,29,65],[-555,-555,-65,-25,25,65],[-554,-554,-65,-20,20,65],[-553,-553,-66,-16,16,66],[-552,-552,-66,-11,11,66],[-551,-551,-67,-7,7,67],[-550,-549,-67,67],[-548,-547,-68,68],[-546,-544,-69,69],[-543,-542,-70,70],[-541,-539,-71,71],[-538,-536,-72,72],[-535,-535,-73,-33,-30,30,33,73],[-534,-534,-73,-36,-26,26,36,73],[-533,-533,-74,-38,-25,25,38,74],[-532,-532,-74,-39,-24,24,39,74],[-531,-531,-74,-40,-23,23,40,74],[-530,-529,-75,-41,-22,22,41,75],[-528,-528,-75,-41,-21,21,41,75],[-527,-524,-76,-42,-21,21,42,76],[-523,-523,-77,-42,-21,21,42,77],[-522,-522,-77,-41,-21,21,41,77],[-521,-520,-78,-41,-22,22,41,78],[-519,-519,-78,-40,-23,23,40,78],[-518,-518,-79,-39,-24,24,39,79],[-517,-517,-79,-38,-25,25,38,79],[-516,-516,-80,-36,-26,26,36,80],[-515,-515,-80,-33,-30,30,33,80],[-514,-514,-80,80],[-513,-510,-81,81],[-509,-507,-82,82],[-506,-505,-83,83],[-504,-504,-83,-21,-17,-16,-2,-2,3,4,17,18,22,83],[-503,-503,-84,-23,24,84],[-502,-502,-84,-23,25,84],[-501,-500,-84,-25,26,84],[-499,-499,-84,-26,27,84],[-498,-497,-85,-26,27,85],[-496,-496,-86,-25,27,86],[-495,-494,-86,-25,26,86],[-493,-490,-87,-25,25,87],[-489,-487,-88,-25,25,88],[-486,-486,-89,-25,25,88],[-485,-483,-89,-25,25,89],[-482,-478,-90,-25,25,90],[-477,-475,-89,-25,25,89],[-474,-473,-89,-24,25,89],[-472,-472,-89,-24,25,90],[-471,-471,-90,-24,25,90],[-470,-470,-92,-24,25,92],[-469,-468,-93,-24,25,93],[-467,-466,-94,-24,25,94],[-465,-465,-94,-25,25,61,73,94],[-464,-464,-94,-25,26,59,75,94],[-463,-463,-95,-25,26,59,75,95],[-462,-462,-95,-25,26,59,76,95],[-461,-461,-95,-25,26,58,76,95],[-460,-460,-95,-25,25,58,76,95],[-459,-458,-96,-25,25,59,76,96],[-457,-457,-96,-25,25,25,29,35,49,55,59,59,76,96],[-456,-456,-96,-25,31,33,51,53,76,96],[-455,-455,-97,-25,76,96],[-454,-452,-97,-25,76,97],[-451,-451,-97,-58,-52,-49,-33,-30,76,97],[-450,-450,-97,-59,76,97],[-449,-449,-97,-63,76,97],[-448,-447,-98,-65,76,98],[-446,-446,-98,-66,76,98],[-445,-443,-99,-66,76,99],[-442,-442,-99,-65,76,99],[-441,-441,-100,-65,76,100],[-440,-440,-100,-64,76,100],[-439,-436,-100,-62,76,100],[-435,-432,-101,-62,76,101],[-431,-428,-102,-62,76,102],[-427,-427,-102,-73,-67,-62,76,102],[-426,-426,-103,-75,-65,-62,76,103],[-425,-425,-103,-76,-65,-61,77,103],[-424,-424,-103,-76,-64,-61,78,103],[-423,-423,-103,-77,-63,-61,78,103],[-422,-422,-103,-77,-63,-60,78,103],[-421,-421,-104,-77,-63,-60,78,104],[-420,-420,-104,-77,-64,-60,62,66,78,104],[-419,-419,-104,-76,-64,-60,63,66,78,104],[-418,-418,-104,-76,-64,-60,63,66,77,104],[-417,-417,-104,-75,-65,-60,63,67,76,104],[-416,-416,-104,-74,-66,-62,63,69,75,104],[-415,-415,-105,-63,62,105],[-414,-410,-105,-63,63,105],[-409,-404,-106,-63,63,106],[-403,-403,-107,-63,65,107],[-402,-398,-107,-63,67,107],[-397,-395,-108,-63,67,108],[-394,-394,-108,-63,66,108],[-393,-393,-108,-62,62,108],[-392,-392,-108,-62,68,108],[-391,-391,-109,-62,69,109],[-390,-390,-109,-62,70,109],[-389,-389,-109,-61,70,109],[-388,-388,-109,-60,70,109],[-387,-387,-109,-66,71,109],[-386,-385,-109,-68,71,109],[-384,-384,-110,-72,71,110],[-383,-383,-110,-73,71,110],[-382,-380,-110,-74,70,110],[-379,-378,-110,-74,72,110],[-377,-377,-111,-74,73,111],[-376,-375,-111,-73,73,111],[-374,-371,-111,-69,73,111],[-370,-370,-112,-69,73,112],[-369,-364,-112,-70,73,112],[-363,-362,-113,-70,73,113],[-361,-361,-113,-69,73,113],[-360,-359,-113,-69,72,113],[-358,-357,-113,-69,71,113],[-356,-348,-114,-69,70,114],[-347,-345,-115,-69,71,115],[-344,-344,-115,-69,72,115],[-343,-342,-115,-70,72,115],[-341,-341,-115,-71,72,115],[-340,-333,-116,-71,72,116],[-332,-331,-117,-71,72,117],[-330,-330,-117,-71,73,75,87,117],[-329,-329,-116,-71,73,73,89,116],[-328,-328,-115,-81,-75,-73,89,115],[-327,-327,-115,-82,90,115],[-326,-326,-114,-82,90,114],[-325,-324,-114,-83,89,114],[-323,-322,-115,-83,89,115],[-321,-321,-116,-83,89,116],[-320,-320,-118,-83,90,117],[-319,-315,-118,-83,90,118],[-314,-306,-119,-83,90,119],[-305,-305,-119,-82,90,119],[-304,-304,-120,-82,90,120],[-303,-303,-120,-81,90,120],[-302,-297,-120,-77,90,120],[-296,-296,-120,-76,90,120],[-295,-295,-120,-88,-83,-76,90,120],[-294,-294,-121,-90,-81,-76,90,121],[-293,-292,-121,-91,-80,-76,90,121],[-291,-291,-121,-91,-79,-76,90,121],[-290,-289,-121,-92,-79,-76,90,121],[-288,-287,-121,-91,-80,-77,90,121],[-286,-286,-121,-90,-81,-77,90,121],[-285,-285,-121,-89,-82,-77,90,121],[-284,-284,-121,-87,-84,-77,90,121],[-283,-283,-121,-77,90,121],[-282,-281,-122,-77,91,122],[-280,-279,-122,-77,92,122],[-278,-278,-122,-77,79,80,91,122],[-277,-277,-122,-77,76,80,91,122],[-276,-276,-122,-77,77,81,90,122],[-275,-275,-122,-77,77,82,89,122],[-274,-274,-122,-77,76,84,87,122],[-273,-273,-122,-77,76,122],[-272,-270,-122,-77,77,122],[-269,-269,-122,-76,77,122],[-268,-268,-123,-76,77,123],[-267,-267,-123,-77,77,123],[-266,-266,-123,-78,77,123],[-265,-265,-123,-78,78,123],[-264,-259,-123,-78,79,123],[-258,-258,-123,-78,80,123],[-257,-251,-123,-78,81,123],[-250,-250,-123,-78,80,123],[-249,-249,-123,-78,78,123],[-248,-248,-123,-78,75,123],[-247,-247,-123,-78,74,123],[-246,-246,-123,-77,37,123],[-245,-244,-123,-76,37,123],[-243,-242,-124,-75,37,124],[-241,-241,-124,-73,37,124],[-240,-227,-124,-31,37,124],[-226,-224,-124,-32,37,124],[-223,-223,-124,-33,37,124],[-222,-221,-124,-32,37,124],[-220,-219,-124,-31,37,124],[-218,-218,-125,-30,37,125],[-217,-217,-125,-30,36,125],[-216,-216,-125,-28,34,125],[-215,-197,-125,125],[-196,-196,-125,-79,-61,125],[-195,-195,-125,-80,-60,125],[-194,-188,-125,-81,-59,125],[-187,-169,-126,-81,-59,126],[-168,-167,-126,-80,-60,126],[-166,-166,-125,124],[-165,-164,-124,124],[-163,-162,-123,123],[-161,-160,-124,124],[-159,-159,-124,125],[-158,-149,-126,126],[-148,-148,-127,-32,25,127],[-147,-146,-127,-33,26,127],[-145,-143,-127,-34,27,127],[-142,-140,-127,-34,28,127],[-139,-95,-127,-34,27,127],[-94,-94,-127,-34,78,127],[-93,-93,-127,-34,80,127],[-92,-91,-127,-34,81,127],[-90,-89,-127,-34,82,127],[-88,-88,-127,-80,83,127],[-87,-87,-128,-80,83,128],[-86,-86,-128,-81,83,128],[-85,-82,-128,-81,82,128],[-81,-81,-128,-83,82,128],[-80,-76,-128,-84,82,128],[-75,-74,-127,-84,82,127],[-73,-63,-128,-84,82,128],[-62,-59,-128,-84,81,128],[-58,-58,-128,-84,82,128],[-57,-57,-128,-84,84,128],[-56,-56,-128,-83,84,128],[-55,-54,-128,-81,85,128],[-53,-35,-128,-82,85,128],[-34,-33,-128,-82,84,128],[-32,-32,-128,-82,83,128],[-31,-29,-128,-82,81,128],[-28,-27,-128,-83,81,128],[-26,-26,-128,-83,80,128],[-25,-25,-128,-83,78,128],[-24,-24,-128,-82,79,128],[-23,-22,-128,-81,80,128],[-21,-21,-128,-80,81,128],[-20,-20,-128,-81,82,128],[-19,-18,-128,-83,82,128],[-17,-17,-127,-84,82,127],[-16,-16,-126,-84,81,126],[-15,-15,-126,-85,81,126],[-14,-13,-125,-87,80,125],[-12,-11,-125,-88,80,125],[-10,-10,-126,-88,80,126],[-9,-9,-126,-88,81,126],[-8,-8,-127,-88,81,127],[-7,8,-128,-88,81,128],[9,10,-128,-87,81,128],[11,11,-128,-85,81,128],[12,12,-128,-84,81,128],[13,13,-128,-85,81,128],[14,24,-128,-85,80,128],[25,25,-128,-85,81,128],[26,30,-128,-85,83,128],[31,35,-128,-85,83,133],[36,38,-128,-84,83,133],[39,44,-128,-85,83,133],[45,45,-128,-97,-90,-88,83,133],[46,46,-128,-97,-89,-89,83,133],[47,49,-128,-98,83,133],[50,50,-127,-98,91,133],[51,51,-128,-98,92,133],[52,53,-128,-98,93,133],[54,69,-128,-98,94,133],[70,73,-128,-98,94,128],[74,74,-128,-97,94,128],[75,75,-127,-96,94,127],[76,76,-127,-85,94,127],[77,78,-128,-85,93,128],[79,79,-128,-85,91,128],[80,82,-128,-85,81,128],[83,83,-127,-85,81,127],[84,84,-126,-85,81,126],[85,90,-125,-85,81,125],[91,91,-126,-84,81,126],[92,92,-127,-84,80,127],[93,99,-128,-82,80,128],[100,101,-127,-82,80,127],[102,104,-128,-82,80,128],[105,105,-128,-82,82,128],[106,112,-128,-82,83,128],[113,115,-127,-82,83,127],[116,118,-127,-81,83,127],[119,129,-127,-82,83,127],[130,130,-127,-82,82,127],[131,133,-127,-82,80,127],[134,134,-127,-82,80,80,94,127],[135,136,-127,-82,95,127],[137,137,-127,-82,96,127],[138,141,-127,-83,96,127],[142,142,-127,-82,96,127],[143,144,-127,-81,96,127],[145,145,-127,-80,96,127],[146,146,-127,-79,96,127],[147,147,-127,-77,96,127],[148,149,-127,-78,96,127],[150,151,-127,-79,96,127],[152,152,-127,-80,96,127],[153,153,-127,-81,96,127],[154,176,-127,-82,96,127],[177,177,-127,-81,96,127],[178,180,-127,-79,96,127],[181,192,-127,-80,96,127],[193,193,-127,-80,95,127],[194,194,-127,-80,94,127],[195,196,-127,-80,83,127],[197,198,-127,-80,82,127],[199,199,-127,-80,83,127],[200,201,-126,-80,85,126],[202,206,-126,-79,86,126],[207,208,-126,-80,86,126],[209,209,-125,-80,86,125],[210,210,-124,-80,86,124],[211,211,-124,-80,-22,22,86,124],[212,213,-123,-80,-22,22,86,123],[214,215,-124,-80,-22,22,86,124],[216,216,-125,-80,-22,22,86,125],[217,222,-126,-80,-22,22,86,126],[223,224,-126,-80,-22,22,85,126],[225,225,-126,-80,-22,22,83,126],[226,228,-126,-80,-22,22,82,126],[229,229,-126,-80,-22,23,81,126],[230,230,-126,-80,-22,24,80,126],[231,232,-126,-79,-22,126],[233,234,-126,-78,-22,126],[235,235,-126,-77,-23,126],[236,240,-126,126],[241,241,-126,62,77,126],[242,242,-126,60,78,126],[243,243,-126,60,79,126],[244,246,-125,60,79,125],[247,247,-125,59,79,125],[248,249,-125,59,80,125],[250,251,-125,60,79,125],[252,257,-125,59,79,125],[258,259,-125,60,79,125],[260,261,-125,59,80,125],[262,262,-125,59,79,125],[263,266,-125,60,79,125],[267,267,-125,61,78,125],[268,268,-125,63,66,73,76,125],[269,274,-125,125],[275,276,-124,124],[277,278,-125,125],[279,279,-125,-30,27,125],[280,280,-125,-31,29,125],[281,281,-124,-32,29,124],[282,283,-124,-32,30,124],[284,285,-124,-32,31,124],[286,286,-124,-32,32,124],[287,288,-124,-32,31,124],[289,299,-124,-32,30,124],[300,300,-123,-32,30,72,87,123],[301,301,-123,-32,30,71,88,123],[302,305,-124,-32,30,71,88,124],[306,307,-123,-32,30,71,88,123],[308,312,-123,-32,88,123],[313,313,-123,-73,88,123],[314,314,-123,-74,88,123],[315,315,-123,-75,88,123],[316,316,-123,-79,88,123],[317,318,-123,-80,88,123],[319,320,-123,-81,88,123],[321,322,-122,-81,88,122],[323,324,-122,-80,88,122],[325,335,-122,-79,88,122],[336,336,-122,-78,88,122],[337,337,-122,-88,-82,-78,88,122],[338,338,-122,-89,-81,-76,88,122],[339,339,-122,-89,-81,-75,88,122],[340,340,-122,-90,-80,-75,88,122],[341,341,-122,-90,-80,-76,88,122],[342,343,-121,-89,-81,-76,88,121],[344,344,-121,-87,-83,-76,88,121],[345,347,-121,-76,88,121],[348,348,-121,-76,89,121],[349,350,-121,-76,90,121],[351,351,-121,-76,74,78,90,121],[352,352,-121,-76,75,79,90,121],[353,353,-121,-76,75,79,89,121],[354,354,-121,-76,75,80,89,121],[355,355,-121,-76,75,82,87,121],[356,357,-121,-76,75,121],[358,358,-119,-76,75,119],[359,359,-118,-76,75,118],[360,360,-118,-76,76,118],[361,361,-117,-77,76,117],[362,363,-117,-78,76,117],[364,364,-117,-78,75,117],[365,366,-118,-78,75,118],[367,367,-119,-78,75,119],[368,370,-120,-78,75,120],[371,371,-119,-78,78,119],[372,373,-119,-78,79,119],[374,377,-119,-78,80,119],[378,379,-119,-78,79,119],[380,380,-119,-78,78,119],[381,382,-119,-78,74,119],[383,383,-119,-78,72,119],[384,384,-118,-77,68,118],[385,386,-118,-75,69,118],[387,387,-118,-74,70,118],[388,388,-118,-73,71,118],[389,389,-118,-64,71,118],[390,390,-118,-66,71,118],[391,391,-118,-68,70,118],[392,392,-118,-69,70,118],[393,395,-118,-69,69,118],[396,398,-117,-69,69,117],[399,400,-117,-68,70,117],[401,402,-117,-68,71,117],[403,403,-117,-67,71,117],[404,404,-117,-67,72,117],[405,406,-117,-65,72,117],[407,407,-116,-65,72,116],[408,409,-116,-65,71,116],[410,413,-116,-65,72,116],[414,415,-116,-65,71,116],[416,416,-116,-65,72,116],[417,419,-115,-64,72,115],[420,422,-115,-64,71,115],[423,423,-114,-64,70,114],[424,424,-114,-64,69,114],[425,428,-114,-65,69,114],[429,429,-114,-76,-71,-68,69,114],[430,430,-114,-77,-70,-69,69,114],[431,431,-114,-78,69,114],[432,436,-113,-78,69,113],[437,437,-113,-78,81,113],[438,438,-113,-78,83,113],[439,439,-112,-78,83,112],[440,442,-112,-78,84,112],[443,444,-112,-78,83,112],[445,445,-112,-78,81,112],[446,449,-111,-78,70,111],[450,450,-110,-78,70,110],[451,451,-111,-78,70,111],[452,457,-110,-78,70,110],[458,460,-109,-78,70,109],[461,462,-109,-78,69,109],[463,466,-108,-78,69,108],[467,467,-108,-78,72,108],[468,468,-107,-78,73,107],[469,471,-107,-78,74,107],[472,474,-106,-78,74,106],[475,475,-106,-78,73,106],[476,476,-106,-78,72,106],[477,478,-105,-78,68,105],[479,479,-105,-78,66,105],[480,480,-105,-78,32,105],[481,482,-104,-78,32,104],[483,483,-104,-78,-55,-52,-34,-31,32,104],[484,484,-104,-78,-61,-61,-57,-50,-36,-29,-25,-25,32,104],[485,488,-103,-78,-61,-25,32,103],[489,490,-102,-78,-61,-25,32,102],[491,491,-102,-77,-62,-25,32,102],[492,492,-102,-76,-63,-25,32,102],[493,494,-101,-25,32,101],[495,495,-100,-25,32,100],[496,496,-98,-25,32,98],[497,497,-98,-25,32,97],[498,501,-97,-25,32,97],[502,502,-97,-25,31,97],[503,504,-98,-25,31,98],[505,506,-98,-26,31,98],[507,507,-97,-27,31,97],[508,509,-97,-27,32,97],[510,511,-96,-26,32,96],[512,512,-96,-25,32,96],[513,513,-95,-25,32,95],[514,514,-95,-24,-17,-10,10,24,31,95],[515,515,-95,-33,-30,-11,11,30,33,95],[516,516,-94,-36,-26,-11,11,26,36,94],[517,517,-94,-38,-25,-11,12,25,38,94],[518,518,-94,-39,-24,-11,12,24,39,94],[519,519,-93,-40,-23,-11,12,23,40,93],[520,521,-93,-41,-22,-11,12,22,41,93],[522,522,-92,-41,-21,-11,12,21,41,92],[523,523,-91,-42,-21,-11,12,21,42,91],[524,526,-91,-42,-21,-12,12,21,42,91],[527,527,-90,-42,-21,-12,12,21,42,90],[528,528,-90,-41,-21,-12,12,21,41,90],[529,530,-89,-41,-22,-11,12,22,41,89],[531,531,-88,-40,-23,-11,12,23,40,88],[532,532,-88,-39,-24,-11,12,24,39,88],[533,533,-87,-38,-25,-10,12,25,38,87],[534,534,-87,-36,-26,-10,12,26,36,87],[535,535,-86,-33,-30,-10,12,30,33,86],[536,536,-86,-10,11,86],[537,537,-85,-9,10,85],[538,538,-85,-12,12,85],[539,539,-84,-13,13,84],[540,540,-84,-14,14,84],[541,541,-83,-14,14,83],[542,543,-82,-14,14,82],[544,545,-81,-14,14,81],[546,546,-80,-14,14,80],[547,547,-79,-14,14,79],[548,549,-78,-14,14,78],[550,550,-77,-14,14,77],[551,552,-76,-14,14,76],[553,553,-75,-14,14,75],[554,554,-74,-14,14,74],[555,556,-73,-14,14,73],[557,557,-72,-14,14,72],[558,558,-71,-14,14,71],[559,560,-70,-14,14,70],[561,561,-69,-13,13,69],[562,562,-68,-12,12,68],[563,563,-67,67],[564,564,-66,66],[565,565,-65,65],[566,566,-64,64],[567,567,-63,63],[568,568,-62,62],[569,569,-61,61],[570,570,-60,60],[571,571,-59,59],[572,572,-58,58],[573,573,-56,56],[574,574,-54,54],[575,575,-51,51],[576,576,-49,49],[577,577,-47,47],[578,578,-45,45],[579,579,-43,43],[580,580,-41,41],[581,581,-39,39],[582,582,-36,36],[583,583,-34,34],[584,584,-32,32],[585,585,-29,29],[586,586,-26,26],[587,587,-24,24],[588,588,-21,21],[589,589,-18,18],[590,590,-15,15],[591,591,-12,12],[592,592,-9,9],[593,593,-6,6],[594,594,-4,4],[595,595,-1,1]]};async function Ds(Ee,{signal:Q,motion:Be,exit:je,failedToLoad:ce}){let re=Ee!==document,_e=!re&&location.hash==="#cellar",en=Si(navigator),O=Be(),Ti=re?Ai(Ee,"/assets/cabin/voyage-screen.css?v=db8ec19fd4be",Q):Promise.resolve(),Re=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ze=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ge=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Mo=(e,t,n)=>Re(Ge(e,1-n),Ge(t,n)),at=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Je=e=>Ge(e,1/(Math.hypot(...e)||1)),He=e=>13.6+6.4*Math.pow(Math.max(0,-e/54),3)+2.5*Math.pow(Math.max(0,e/48),4),tn=[[-54,0],[-52,1.4],[-47,4.5],[-40,7.2],[-32,9],[-20,10.3],[5,10.65],[28,10.1],[40,8.4],[46,5],[48,0]];function qi(e){if(e<=-54||e>=48)return 0;let t=0;for(;tn[t+1][0]<e;)t++;let[n,o]=tn[t],[a,i]=tn[t+1],s=h=>{let u=tn[Math.max(0,h-1)],f=tn[Math.min(tn.length-1,h+1)];return(f[1]-u[1])/(f[0]-u[0])},r=(e-n)/(a-n);return o+(i-o)*r*r*(3-2*r)+(a-n)*r*(1-r)*((1-r)*s(t)-r*s(t+1))}function ks(e,t){let n=Math.max(0,Math.min(1.4,1-t/He(e)));return qi((e-(-54+n*5))*102/(102-9*n)+-54)*(1-.084*n-.073*n*n)}let $n=[0,1,0],zs=[1,0,0],Li=[0,0,1],nn=2*Math.PI,Qe=null,it=0;function Ni(){let e=new ArrayBuffer(Qe.buffer.byteLength*2);new Uint8Array(e).set(new Uint8Array(Qe.buffer)),Qe=new Float32Array(e,Qe.byteOffset)}function ko(e,t,n,o,a,i){Qe[it++]=e[0],Qe[it++]=e[1],Qe[it++]=e[2],Qe[it++]=t[0],Qe[it++]=t[1],Qe[it++]=t[2],Qe[it++]=n,Qe[it++]=o,Qe[it++]=a,Qe[it++]=i}function Tt(e,t,n,o,a=0,i,s,r){it+30>Qe.length&&Ni();let h=i||Je(at(Ze(t,e),Ze(n,e))),u=(o>>16&255)/255,f=(o>>8&255)/255,b=(o&255)/255;ko(e,h,u,f,b,a),ko(t,s||h,u,f,b,a),ko(n,r||h,u,f,b,a)}function on(e,t,n,o,a,i=0){Tt(e,t,n,a,i),Tt(e,n,o,a,i)}function ra(e,t,n,o,a,i){let s=Ge(Ze(Ze(Ze(Ge(e,2),t),n),o),.5),r=Re(s,t),h=Re(r,n),u=Re(s,n),f=Re(s,o),b=Re(r,o),w=Re(h,o),x=Re(u,o);on(f,b,w,x,a,i),on(r,s,u,h,a,i),on(h,u,x,w,a,i),on(s,r,b,f,a,i),on(b,r,h,w,a,i),on(s,f,x,u,a,i)}function Ps(e,t,n,o=0,a=0,i=0,s=0){let r=Math.cos(a),h=Math.sin(a),u=Math.cos(i),f=Math.sin(i),b=Math.cos(s),w=Math.sin(s);function x(c,d,m){let M=b*d-w*m,A=w*d+b*m,z=u*c-f*M;return[r*z+h*A,f*c+u*M,r*A-h*z]}ra(e,x(t[0],0,0),x(0,t[1],0),x(0,0,t[2]),n,o)}function sa(e){let t=Je(at(Math.abs(e[1])>.999?Li:$n,e));return[t,at(e,t)]}function As(e,t,n,o,a=0,i=n){let s=Ze(t,e),[r,h]=sa(Je(s));ra(Mo(e,t,.5),s,Ge(r,n),Ge(h,i),o,a)}function la(e,t,n,o,a,i){let s,r,h;for(let u=0;u<e.length;u++){let f=Je(Ze(e[Math.min(e.length-1,u+1)],e[Math.max(0,u-1)])),b=h?Je(at(h,f)):sa(f)[0],w=at(f,b);h=w;let x=[],c=[],d=e[u];for(let m=0;m<a;m++){let M=nn*m/a,A=Re(Ge(b,Math.cos(M)),Ge(w,Math.sin(M)));c.push(A),x.push(Re(d,Ge(A,typeof t=="number"?t:t[u])))}for(let m=0;m<a;m++){let M=(m+1)%a;u>0&&(Tt(s[m],s[M],x[M],n,o,r[m],r[M],c[M]),Tt(s[m],x[M],x[m],n,o,r[m],c[M],c[m])),i&&m>=1&&M>0&&(u||Tt(x[0],x[M],x[m],n,o),u===e.length-1&&Tt(x[0],x[m],x[M],n,o))}s=x,r=c}}function Ss(e,t,n,o,a=0,i=7,s=n){la([e,t],[n,s],o,a,i,!0)}function Ts(e,t,n,o=0,a=5){la(e,t,n,o,a,!1)}function qs(e,t,n,o=0,a=12,i=8){typeof t=="number"&&(t=[t,t,t]);let s,r;for(let h=0;h<=i;h++){let u=nn*.5*h/i,f=Math.cos(u),b=Math.sin(u),w=[],x=[];for(let c=0;c<a;c++){let d=nn*c/a,m=Math.cos(d)*b,M=Math.sin(d)*b;w.push(Re(e,[m*t[0],f*t[1],M*t[2]])),x.push(Je([m/t[0],f/t[1],M/t[2]]))}if(h)for(let c=0;c<a;c++){let d=(c+1)%a;h>1&&Tt(s[c],s[d],w[d],n,o,r[c],r[d],x[d]),h<i&&Tt(s[c],w[d],w[c],n,o,r[c],x[d],x[c])}s=w,r=x}}let Ve=Object.freeze({quayX:-7.75,quayZ:20.5,quayS:56,quayY:5.8,topY:14.5,stairStart:4,stairEnd:20,gateX:4,gateZ:10.55,gateY:13.65,openingSeconds:2,approachSpeed:5.43,deckSpeed:4.35}),Ye=[{x:-3.45,rx:1.46,rz:1.06,color:6499366},{x:4.25,radius:1.24,color:1784916},{x:11.95,rx:1.38,rz:.94,color:2244918}],On=3.85,xt=5.9,bt=13.658,ca=1.28,fa=[[13,31],[16,61],[32,76],[47,52],[59,24],[75,43],[87,17]],wt=Ye[0].x-On,qt=Ye[2].x+On,ha=e=>Math.min(2,Math.max(0,Math.floor((e-wt)/(On*2))));function Lt(e,t){return e>wt&&e<qt&&Math.abs(t)<xt?ha(e):-1}function ua(e,t,n){let o=Ye[e],a=Math.abs(t-o.x),i=Math.abs(n);return o.radius?Math.hypot(a,i)-o.radius:Math.hypot(Math.max(0,a-o.rx),Math.max(0,i-o.rz))}function jn(e,t){let n=ha(e),o=Math.abs(e-Ye[n].x),a=Math.abs(t);if(!(e<wt-.4||e>qt+.4||a>8))return a>xt+.61?He(e)+.012:e<wt+.4||e>qt-.4||a>xt-.57&&o>ca-.35?null:a>xt-.57?bt+(He(e)+.012-bt)*Math.max(0,(a-xt)/.61):o>On-.43&&a>ca-.35||o>2.71&&(a>1.25||e<Ye[0].x||e>Ye[2].x)||ua(n,e,t)<.295?null:bt}function Ei(e,t){let n=t[0]-e.x,o=t[2]-e.z,a=Math.hypot(n,o);if(e.x<wt-a||e.x>qt+a||Math.abs(e.z)>xt+a)return 99;let i=Se(e);for(let s=.2;s<a;s+=.095){let r=e.x+n*s/a,h=e.z+o*s/a;if(i?pa(r,h)===null:jn(r,h)===null)return Math.max(.16,s-.07)}return 99}let qe=17.95,De=Ye[1].x,ae={toe:2.1,top:8.34,z:7.34,half:.85,steps:24,clearance:.35},da=[{x:De-7.4,radius:1.02},{x:De+7.4,radius:1.15}];function Mn(e,t){let n=He(De+t*ae.toe)+.012,o=Math.max(0,Math.min(1,(e-ae.toe)/(ae.top-ae.toe)));return n+(qe-n)*o}function Se(e){return e.y===qe&&e.x>wt&&e.x<qt&&Math.abs(e.z)<8.34}function Le(e){let t=Math.sign(e.z),n=(e.x-De)*t;return n>=ae.toe&&n<ae.top&&Math.abs(Math.abs(e.z)-ae.z)<ae.half&&Math.abs(e.y-Mn(n,t))<.001}function zo(e,t){return Math.abs(t)<3.1?e<1?0:e>7.5?1:2:-1}function pa(e,t){let n=Math.abs(t),o=(e-De)*Math.sign(t);if(e<wt+.34||e>qt-.34||n>ae.z+ae.half-ae.clearance||o>ae.toe-.3&&o<ae.top+.29&&n>ae.z-ae.half-.29&&(o<ae.top||n<ae.z-ae.half+.29))return null;if(n>3.73)return qe;let a=Math.abs(e-De);if(a<2.55)return qe;if(a<3.25)return null;let i=da[e<De?0:1],s=Math.abs(e-i.x);return n>2.47&&s>.91||s>3.23||Math.hypot(s,n)<i.radius+.3?null:qe}function Ci(e,t,n){if(e<wt-.3||e>qt+.3||Math.abs(t)>8.7)return;let o=Math.sign(t),a=(e-De)*o,i=Math.abs(Math.abs(t)-ae.z);if(a>=ae.toe&&a<ae.top&&i<=ae.half-ae.clearance){let s=Mn(a,o);if(s<He(e)+.23||Math.abs(n-s)<.22)return s}if(n>qe-.22)return pa(e,t);if(a>=ae.toe-.22&&a<ae.toe+3.04&&i<ae.half+.24&&(a>=ae.toe||i>ae.half-ae.clearance))return null}let an=-44.88,kn=44.61,Zn=-3.98,ga=[[an,0,.72,2.82],[kn,Zn,.92,1.47],[-13.37,-5.6,2.43,1.06],[19.78,5.55,1.73,.96],[29.8,-5.73,1.39,.684]];function Ii(e,t){return ga.some(([n,o,a,i])=>Math.abs(e-n)<a&&Math.abs(t-o)<i)}function Ri(e,t){for(let n=0;n<2;n++){let[o,a,i]=ga[3-n];if(Math.hypot(Math.max(0,Math.abs(e-o)-i+.61),t-a)<2.88)return n}return-1}function Hi(e,t){return Math.hypot(e-an,t)<3.01?0:Math.hypot(e-kn,t-Zn)<2.99?1:-1}let Y=(e,t,n)=>Math.min(n,Math.max(t,e)),Nt=e=>Y(e,0,1),$=e=>Nt(e)**2*(3-2*Nt(e)),Ce=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),{quayX:Dt,quayZ:Ft,quayS:et,quayY:rn,topY:Po,stairStart:va,stairEnd:zn,gateX:Pn,gateY:Vi,gateZ:Yn}=Ve,sn=Math.sqrt(.75),An=Math.hypot(Pn-Dt,Ft-Yn),_t=(Pn-Dt)/An,Qt=(Ft-Yn)/An,Et=Math.PI/6,Kn=Math.atan2(_t,Qt);function ht(e,t){let n=e-Dt,o=t-Ft;return{s:et+.5*n-sn*o,l:sn*n+.5*o,d:_t*n-Qt*o,b:Qt*n+_t*o}}function ma(e){return Po-Nt((e-va)/(zn-va))*(Po-rn)}function ya(e,t=0){return[Dt+.5*(e-et)+sn*t,Ft-sn*(e-et)+.5*t]}function xa(e,t=0){return[Dt+_t*e+Qt*t,Ft-Qt*e+_t*t]}function Xn(){let[e,t]=ya(2.8);return{x:e,z:t,y:Po,yaw:Et,view:Et,tilt:0,distance:4.15,step:0,gait:0}}let ba=new Map;for(let[e,t,...n]of ia.rows)for(let o=e;o<=t;o++)ba.set(o,n);function Di(e,t){if(Ii(e,t))return!1;let n=jn(e,t);if(n!==void 0)return n!==null;let o=ba.get(Math.round(e/ia.step)),a=Math.round(t/ia.step);if(!o)return!1;for(let i=0;i<o.length;i+=2)if(a>=o[i]&&a<=o[i+1])return!0;return!1}function ut(e,t,n=0){let o=Ci(e,t,n);if(o!==void 0)return o;if(t<10.46&&Di(e,t))return jn(e,t)??He(e)+.012;let{s:a,l:i,d:s,b:r}=ht(e,t),h=An-s,u=-1.346+.5*$((3.8-h)/1.6);if(s>=0&&h>=0&&r>=u&&r<=1.346){let f=rn+.011+(Vi-rn)*s/An,b=1-$((t-10.46)/.62);return f+b*Math.max(0,He(e)+.012-f)}return h<0&&e>2.43&&e<5.61&&t>=9.3&&t<=10.72+Math.max(0,5.6-e)*1.65&&r<1.45?He(e)+.012:a>=-1.58&&a<=et+.3&&Math.abs(i)<2.69?ma(a):(e-Dt)**2+(t-Ft)**2<=4.85**2&&(s<=.14||Math.abs(r)>2.14)?rn+.01:null}function wa(e,t,n){if(e.engine)return kr(e,t,n);if(e.car)return mr(e,t,n);let{s:o,d:a,b:i}=ht(e.x,e.z),s=(r,h)=>{let u=ut(r,h,e.y);return u===null||Math.abs(u-e.y)>.22?!1:(e.x=r,e.z=h,e.y=u,!0)};if(!s(e.x+t,e.z+n)){if(a<An+.1&&Math.abs(i)<1.72&&a>-.2){let r=t*_t-n*Qt;if(s(e.x+_t*r,e.z-Qt*r))return}else if(o<=et-4.5){let r=.5*t-sn*n;if(s(e.x+.5*r,e.z-sn*r))return}if(!(Math.abs(t)>1e-7&&s(e.x+t,e.z))&&!(Math.abs(n)>1e-7&&s(e.x,e.z+n))&&!(jn(e.x,e.z)!==void 0||Le(e)||Se(e))){for(let r of[1,-1])if(Math.abs(t)>Math.abs(n)&&s(e.x+t,e.z+r*.081)||Math.abs(n)>Math.abs(t)&&s(e.x+r*.081,e.z+n))return}}}function Ao(e){if(Se(e))return $((4.85-Math.abs(e.z))/2.6);if(Le(e))return $((xt+2.35-Math.abs(e.z))/3.25)*$((qe-e.y)/1.35);let t=Math.min(e.x-wt,qt-e.x);return $((t+1.8)/1.8)*$((xt+2.35-Math.abs(e.z))/3.25)}function So(e,t){if(e.engine)return t?5.76:3.17;if(e.car)return t?4.32:2.48;if(Le(e))return t?3.8:2.24;if(Se(e))return(t?5.1:3.08)-.56*Ao(e);let n=Ao(e);if(n>0){let a=t?7.25:Ve.deckSpeed;return a+((t?4.7:2.58)-a)*n}if(t)return 7.25;let o=$((10.48-e.z)/1.4);return Ve.approachSpeed+(Ve.deckSpeed-Ve.approachSpeed)*o}function Fi(e,t,n,o,a){let i=Math.hypot(n,o),s=Math.min(1,i);(!i||e.routeHeading!==e.view)&&(e.approaching=!1);let r=e.x,h=e.z,u=Math.max(1,Math.ceil(t*So(e,a)*s/.048));for(let b=0;b<u&&i>.01;b++){let{s:w,l:x,d:c,b:d}=ht(e.x,e.z),m=!e.engine&&!e.car&&n>.5&&Math.abs(o)<.14&&w>et-6&&c<7&&(Math.abs(x)<3.36||Math.abs(d)<1.5)&&Math.abs(Ce(e.view,Et+(Kn-Et)*$((w-et+2)/4)))<.48,M=So(e,a)*s*t/u,A=e.view+Math.atan2(o,n);if(m){let z=Et+(Kn-Et)*$((w-et+2)/4);e.view+=Ce(z,e.view)*(1-Math.exp(-t*5/u)),A=c<0?Et-Math.atan2(x,Math.max(.45,et-w)):Kn-Math.atan2(d,2.3)}m&&(e.approaching=!0),(!n||Math.abs(o)>.04||Math.abs(Ce(A,e.view))>.35||e.z<6.2)&&(e.approaching=!1),e.approaching&&e.z<10.46&&e.x>3.1&&e.x<5.5&&(A=Math.atan2(Ye[1].x-e.x,Math.max(.4,e.z-xt)),e.view+=Ce(A,e.view)*(1-Math.exp(-t*5/u))),e.approaching&&(e.routeHeading=e.view),wa(e,Math.sin(A)*M,-Math.cos(A)*M)}let f=Math.hypot(e.x-r,e.z-h);if(f>5e-4){let b=Math.atan2(e.x-r,h-e.z);e.yaw+=Ce(b,e.yaw)*(1-Math.exp(-t*15)),e.step+=f*(a?3.25:3.92)}e.gait+=((f>.001?s:0)-e.gait)*(1-Math.exp(-13*t))}function Sn(e){if(!Le(e))return e.y;let t=Mn(ae.toe,Math.sign(e.z)),n=(qe-t)/ae.steps;return e.y+.5*n*$((e.y-t)/n)*$((qe-e.y)/n)}function Ma(e,t=1.5){if(e.engine)return Ar(e,t);if(e.car)return xr(e,t);let{s:n}=ht(e.x,e.z),o=Ao(e),a=Math.sin(e.view),i=-Math.cos(e.view),s=Math.sign(e.z),r=(e.x-De)*s,f=$((1.66-Math.abs(Math.abs(e.z)-ae.z))/.99)*$((r-ae.toe+2.05)/2.65)*$((ae.top+2-r)/2.65)*(Le(e)||Se(e)?1:1-$((r-ae.toe)/1.9)),b=Se(e)?1:Le(e)?$((r-ae.top+1.6)/1.6):0,w=Math.max(o,f*.83,b*.33),x=e.distance+(Y(e.distance*.78,2.38,4.1)-e.distance)*w,c=(1-$((n-3.2)/6.8))*$((t-.58)/.65)*$((Math.cos(e.view-Et)-.15)/.75),d=c*x*.157,m=c*x*.106,M=e.x-a*x-i*d,A=e.z-i*x+a*d,z=$((n-3)/5)*(1-$((n-zn+1.8)/6)),E=n<zn+8?Math.max(0,ma(ht(M,A).s)-e.y):0,N=$((13-e.z)/3),T=2.06+.2*z+.39*N,P=e.y+T+x*e.tilt+E*.74,k=e.y+1.76-.41*z-.35*N-.23*$((n-zn)/12),V=e.y+Y(1.96+x*e.tilt,.7,3.08),H=$((7.4-Math.hypot(e.x-an,e.z))/4.6)*$((-a-.3)/.64)+$((6.7-Math.hypot(e.x-kn,e.z-Zn))/4.1)*$((a-.28)/.66)+1.43*$((5.12-Math.hypot(e.x+32.67,e.z+6.85))/3.81)*$((i-.34)/.61)+.64*$((3.71-Math.hypot(e.x-26.35,e.z-8.23))/3.22)*$((-i-.31)/.66),y=$((1.01-t)/.58),S=a*s*f,C=Y(P+(V-P)*o-x*(.26*S-.29*Math.max(0,-S)),e.y+.66,e.y+9);return[[M,C,A],[e.x+i*m,k+(e.y+1.07-k)*o+.56*S+.09*b+.57*H,e.z-a*m],61+5*o+5*f+y*18+5*H]}function _i(e,t,n,o,a,i,s=0){let r=Math.max(0,t+n-Math.max(t,Ve.openingSeconds));for(;r>1e-8;){let h=Math.min(r,.016666666666666666);s&&(e.approaching=!1),e.view+=s*h*1.8,Fi(e,h,o,a,i),r-=h}}function Qi(e){return 5.2*e/Ve.openingSeconds}function Ui(e,t){let n=Math.hypot(e,t);if(n<=5)return[0,0];let o=Math.min(1,(n-5)/27),a=Math.abs(e),i=Math.abs(t),s=Math.min(a,i)/Math.max(a,i),r=$((s-.22)/.45);a<i?e*=r:t*=r;let h=o/Math.hypot(e,t);return[e*h,-t*h]}function ka(e,t){return Math.PI/2/Y(Math.min(e,t)*.37,112,175)}function za(e,t,n){let o=Ma(e,t);if(n>=1)return o;let a=$((n-.28)/.58),i=$((n-.67)/.33),{x:s,y:r,z:h,view:u}=e,f=1.65+1.03*a,b=-.36*(1-a),w=[s-f*Math.sin(u+b),r+7.35-5.7*a,h+f*Math.cos(u+b)],x=[s,r+2.67-2*$((n-.31)/.43),h],c=51+6*(1-$((t-.45)/.42)),d=.33+.16*$((1.01-t)/.58),m=$(1-(1-n)/d);return[Mo(w,o[0],i),Mo(x,o[1],i),c+(o[2]-c)*m]}let Ut=new Float32Array(96);function Bi(e,t){let n=$((t-.625)/.158),o=Nt((t-.742)/.09),a=.245*(1-o*o),i=$((t-.832)/.037)*(1-$((t-.869)/.085)),s=$((t-.91)/.035)*(1-$((t-.945)/.055));for(let r=0;r<32;r++){let h=t-r*.0058,u=e.view+(h-.29)*17.5,f=.47*$((h-.2)/.22)*(1-$((h-.53)/.22));Ut[3*r]=e.x+Math.cos(u)*f,Ut[3*r+1]=e.y+2.95-2.15*$((h-.24)/.5)-.245*$((h-.742)/.09),Ut[3*r+2]=e.z+Math.sin(u)*f}return[t,n,a,.084*i-.018*s]}let Pa=e=>Ee.getElementById(e),ge=Pa("scene"),ln=matchMedia("(pointer: coarse)").matches,l=ge.getContext("webgl2",{alpha:!1,antialias:!en,powerPreference:ln?"default":"high-performance"}),cn=!1,Tn=null,qn=null,fn=null,Ln=null,Jn=null,To=null,Aa=null,Mt=ln?Gi():null,qo=!1;function Gi(){let e=[1,.84,.7],t=0,n=0,o=0,a=0,i=0,s=0,r=0;function h(){o=a=i=s=r=0}function u(b){b>n&&h(),n=b+2400}function f(b,w){if(w&&u(b),b>n)return o&&b-o<31?!1:(o=b,!0);let x=b-o;if(o&&x>0&&x<750&&(a+=Math.min(x,100),i++,x>26&&s++,i>=12&&a>=750)){let c=a/i;c>27&&s>i*.35&&t<e.length-1?(t++,h()):(r=c<19&&s<i*.1?r+a:0,t>0&&r>6e3&&(t--,h())),a=i=s=0}return o=b,!0}return{wake:u,due:f,reset:h,get scale(){return e[t]}}}function Nn(e=!1){if(!l||l.isContextLost())return;let t=Math.max(1,innerWidth),n=Math.max(1,innerHeight),o=cn?780:ln?1280:1780,a=cn?5e5:ln?95e4:21e5,i=e?Math.max(devicePixelRatio||1,1440/Math.max(t,n)):devicePixelRatio||1,s=Math.min(i,o/Math.max(t,n),Math.sqrt(a/(t*n))),r=Mt&&!e?Math.min(s,Math.max(.85,s*Mt.scale)):s,h=Math.max(1,Math.floor(t*r)),u=Math.max(1,Math.floor(n*r));(ge.width!==h||ge.height!==u)&&(qo=!0),u<ge.height&&(ge.height=u),ge.width!==h&&(ge.width=h),u>ge.height&&(ge.height=u),l.viewport(0,0,l.drawingBufferWidth,l.drawingBufferHeight)}async function Sa(e,t){let n=await fetch(e,{mode:"same-origin",signal:t});if(!n.ok)throw new Error("Scene asset HTTP "+n.status);return new Uint8Array(await n.arrayBuffer())}async function Lo(e,t){let n=new Image,o=()=>n.removeAttribute("src");t.addEventListener("abort",o,{once:!0});try{return n.src=e,await n.decode(),n}finally{t.removeEventListener("abort",o)}}async function Wi(e){e.throwIfAborted();let t=new Worker(St.worker),n=new AbortController,o=()=>{t.terminate(),n.abort(e.reason)};e.addEventListener("abort",o,{once:!0});try{let a=new Promise((i,s)=>{n.signal.addEventListener("abort",()=>s(n.signal.reason),{once:!0}),t.onmessage=r=>i(r.data),t.onerror=r=>s(new Error(r.message||"Scene worker failed")),t.onmessageerror=()=>s(new Error("Unreadable scene data")),Sa(St.ao,n.signal).then(r=>{n.signal.aborted||t.postMessage(r,[r.buffer])}).catch(s)});return await Promise.all([a,Lo(St.sky,n.signal),re?null:Lo(St.floor,n.signal),Sa(St.noise,n.signal),Lo(St.etching,n.signal)])}finally{e.removeEventListener("abort",o),n.signal.aborted||o()}}function Ta(e,t=aa){let n=`#version 300 es
precision highp float;
precision highp int;
`+aa[e==="hatch"?"hatchBase":"base"],o=l.createProgram();for(let[a,i]of[[".v",l.VERTEX_SHADER],[".f",l.FRAGMENT_SHADER]]){let s=l.createShader(i),r=a===".f"&&(e==="sky"||e==="islands")?aa.horizon:"";l.shaderSource(s,n+`
`+r+`
`+t[e+a]),l.compileShader(s),l.attachShader(o,s),l.deleteShader(s)}return l.linkProgram(o),{name:e,program:o}}function qa({name:e,program:t}){if(!l.getProgramParameter(t,l.LINK_STATUS)){let a=l.getAttachedShaders(t)?.map(i=>l.getShaderInfoLog(i))||[];throw new Error([e,l.getProgramInfoLog(t),...a].join(`
`))}l.useProgram(t);let n={},o=l.getProgramParameter(t,l.ACTIVE_UNIFORMS);for(let a=0;a<o;a++){let i=l.getActiveUniform(t,a).name;n[i]=l.getUniformLocation(t,i)}return n.clouds&&l.uniform1i(n.clouds,0),n.noiseMap&&l.uniform1i(n.noiseMap,1),n.plates&&l.uniform1i(n.plates,3),n.floorArt&&l.uniform1i(n.floorArt,2),{u:n,program:t}}function eo(e,t){let n=e===1;l.activeTexture(l.TEXTURE0+e),l.bindTexture(l.TEXTURE_2D,l.createTexture());for(let o of[l.TEXTURE_MIN_FILTER,l.TEXTURE_MAG_FILTER])l.texParameteri(l.TEXTURE_2D,o,l.LINEAR);for(let o of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,o,n?l.REPEAT:l.CLAMP_TO_EDGE);if(n){if(t.length!==256*256*2)throw new Error("Noise asset mismatch");l.texImage2D(l.TEXTURE_2D,0,l.RG8,256,256,0,l.RG,l.UNSIGNED_BYTE,t)}else e===3?(l.texImage2D(l.TEXTURE_2D,0,l.R8,l.RED,l.UNSIGNED_BYTE,t),l.generateMipmap(l.TEXTURE_2D),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR)):l.texImage2D(l.TEXTURE_2D,0,l.RGB,l.RGB,l.UNSIGNED_BYTE,t)}function La(e,t,n){l.bindBuffer(l.ARRAY_BUFFER,l.createBuffer()),l.bufferData(l.ARRAY_BUFFER,e,l.STATIC_DRAW);for(let[o,a,i,s=l.FLOAT,r=!1]of n)l.enableVertexAttribArray(o),l.vertexAttribPointer(o,a,s,r,t,i)}function Na(e){let t=l.createVertexArray();l.bindVertexArray(t),La(e.vertices,20,[[0,3,0],[1,3,12,l.BYTE,!0],[2,3,16,l.UNSIGNED_BYTE,!0],[3,1,15,l.UNSIGNED_BYTE],[4,1,19,l.UNSIGNED_BYTE,!0]]),l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,l.createBuffer()),l.bufferData(l.ELEMENT_ARRAY_BUFFER,e.indices,l.STATIC_DRAW);let n=l.createVertexArray();l.bindVertexArray(n),La(e.lamps,16,[[0,3,0],[1,1,12]]),l.bindVertexArray(null),l.bindBuffer(l.ARRAY_BUFFER,null);let{details:o,sentries:a,ranges:i,counts:s,roomBoxes:r,upperBoxes:h}=e;return{vao:t,lamps:n,details:o,sentries:a,ranges:i,counts:s,roomBoxes:r,upperBoxes:h}}function to(e,t,n){let o=Je(at(e,$n)),a=at(o,e),i=Ge(e,t),s=Ge(i,n);return[Ze(i,a),Re(i,a),Ze(s,o),Re(s,o)]}function dt(e,t,n){for(let o=0;o<n.length;o++){let a=n[o],i=a[0],s=a[1],r=a[2];if((e[i<0?0:3]-t[0])*i+(e[s<0?1:4]-t[1])*s+(e[r<0?2:5]-t[2])*r<-.03)return!0}return!1}function $i(e,t,n,o,a,i=to(n,o,a),s=0,r=0){let h=[];for(let u of e){let f=u[6];if(!dt(u,t,i)){let b=h[h.length-1];b&&s-b[1]<=r?b[1]=f:h.push([s,f])}s=f}return h}function Oi(e,t,n,o){let a=Math.hypot(t[0],t[2])-Math.abs(t[1])*n;if(a<=0)return 0;let i=Math.atan2(o*n,a),s=2.64+3.643*$((-t[1]-.05)/.48);return Math.max(0,Math.floor(e*(.5-i/s))-1)}function Ea([e,t,n,o],a,i){let s=0,r=1;for(let[h,u,f,b]of[[i.x,a[0],e,n],[i.z,a[2],t,o]]){let w=u-h;if(Math.abs(w)<1e-4){if(Math.abs(f-h)>b)return!1}else{let x=(f-h-b)/w,c=(f-h+b)/w;s=Math.max(s,Math.min(x,c)),r=Math.min(r,Math.max(x,c))}}return s<=r}let Ca=[0,0,0,0];function ji(e,t){let n=Ca;for(let[o,a,i]of e){let s=Math.abs(t.x-o),r=(t.z-i)*Math.sign(i);if(s>=2.78||r<=-.24||r>=5.6||t.y>a-1.3)continue;let h=$((2.78-s)/1.43)*$((r+.24)/1.24)*$((5.6-r)/1.7);h>n[3]&&(n=[o,a,i,h])}return n}async function Zi(){if(Q.throwIfAborted(),!l)throw new Error("WebGL 2");let e=l.getExtension("WEBGL_debug_renderer_info");cn=!!e&&/swiftshader|llvmpipe|software/i.test(l.getParameter(e.UNMASKED_RENDERER_WEBGL)),Nn();let t=["sky","wave","model","trim","wonder","steam","air","glow","guide","post"];re||t.push("hatch"),(re||_e)&&t.push("motes");let n=t.map(b=>Ta(b)),[o,a,i,s,r]=await Wi(Q);if(Q.throwIfAborted(),l.isContextLost())throw new Error("WebGL context lost");eo(0,a),eo(1,s),i&&eo(2,i),eo(3,r);let h=Na(o),u={};for(let b of n)u[b.name]=qa(b);let f=l.getError();if(f!==l.NO_ERROR)throw new Error("WebGL scene setup failed: "+f);l.clearColor(.045,.05,.052,1),Tn=Yi(h,u),Aa=u}async function Ia(e,t){let[n,o,a]={crossing:[To,"sea-letters",x=>To=x],sky:[Jn,"sky-post",x=>Jn=x],harbour:[fn,"night-ferry",x=>fn=x],heart:[Ln,"whale-heart",x=>Ln=x],train:[qn,"seventh-car",x=>qn=x]}[t];if(n)return;e.throwIfAborted();let{url:i,programs:s}=St.journeys[o],r=new Worker(i,{name:o}),h=[],u,f,b=!1,w=()=>f(e.reason);try{let c=await new Promise((M,A)=>{f=A,r.onmessage=({data:z})=>{try{if(e.throwIfAborted(),z.sources){if(h.length)throw new Error(o+" duplicate shaders");for(let E of s)h.push(Ta(E,z.sources))}else{if(h.length!==s.length)throw new Error(o+" missing shaders");M(z)}}catch(E){A(E)}},r.onerror=z=>A(new Error(z.message||o+" worker failed")),r.onmessageerror=()=>A(new Error(o+" unreadable geometry")),u=setTimeout(()=>A(new Error(o+" timeout")),16e3),e.addEventListener("abort",w,{once:!0}),r.postMessage(o)});e.throwIfAborted();let d={};for(let M of h)d[M.name]=qa(M);let m=Na(c);if(l.isContextLost()||l.getError()!==l.NO_ERROR)throw new Error(o+" setup failed");Object.assign(Aa,d),b=!0,a(m)}finally{if(clearTimeout(u),e.removeEventListener("abort",w),r.terminate(),!b)for(let{program:x}of h)l.deleteProgram(x)}}function Yi(e,t){let n=new Float32Array(12),o=[0,-200,0,0],[a,i]=cn?[124,80]:ln?[208,128]:[272,162],s=l.getExtension("WEBGL_multi_draw"),r=Math.max(...e.ranges.map(b=>b[3]?.length??0)),h=new Int32Array(r),u=new Int32Array(r);function f(b){if(s&&b.length>1){for(let w=0;w<b.length;w++){let[x,c]=b[w];h[w]=x*4,u[w]=c-x}s.multiDrawElementsWEBGL(l.TRIANGLES,u,0,l.UNSIGNED_INT,h,0,b.length)}else for(let[w,x]of b)l.drawElements(l.TRIANGLES,x-w,l.UNSIGNED_INT,w*4)}return function(w,x,c,d,m,M=1){let[A,z,E]=x,N=Sn(c),T=Je(Ze(z,A)),P=ge.width/ge.height,k=Math.tan(Math.PI*E/360),V=c.gestures?1/Math.hypot(T[0],T[2]):0,H=(re||_e)&&d&&M<1,y=H?Bi(c,M):null,S=d&&!c.car&&!c.engine?ji(e.sentries,c):Ca,C=d&&!c.car&&!c.engine?Ei(c,A):99;function F(W){let{program:te,u:q}=t[W];return l.useProgram(te),q.eye&&l.uniform3fv(q.eye,A),q.dir&&l.uniform3fv(q.dir,T),q.time&&l.uniform1f(q.time,w),q.rail&&l.uniform2f(q.rail,c.journey??0,+!!c.seated),q.pressure&&l.uniform4fv(q.pressure,c.pressure??n,0,4),q.inkNib&&(c.pool?l.uniform4fv(q.inkNib,c.pool.lure):l.uniform4f(q.inkNib,0,0,-1,0)),q.cut&&l.uniform1f(q.cut,C),q.instruments&&l.uniform3fv(q.instruments,c.instruments??[0,0,0]),q.devices&&l.uniform4fv(q.devices,c.devices??[0,0,0,0]),q.tales&&l.uniform4fv(q.tales,c.tales??[0,0,0,0]),q.tender&&l.uniform4fv(q.tender,c.launch??o),q.strokes&&l.uniform1f(q.strokes,c.speed??0),q.beacons&&l.uniform4fv(q.beacons,c.lights??n,0,4),q.echoes&&l.uniform4fv(q.echoes,c.ripples??n,0,4),q.companion&&l.uniform4fv(q.companion,c.buddy?.pose??o),q.paws&&l.uniform4fv(q.paws,c.buddy?.gait??n,0,4),q["corvid[0]"]&&l.uniform4fv(q["corvid[0]"],c.bird??Ba),q.manifest&&l.uniform1f(q.manifest,c.unfold),q.course&&l.uniform2f(q.course,c.crossing?c.mile:-1,c.speed??0),q.weather&&l.uniform4fv(q.weather,c.night??n,0,4),q.garden&&l.uniform4fv(q.garden,c.night??n,4,4),q.archive&&l.uniform4fv(q.archive,c.night??n,8,4),q.reply&&l.uniform1f(q.reply,c.reply??0),q.service&&l.uniform1f(q.service,c.service??0),q.sentry&&l.uniform4fv(q.sentry,S),q.hero&&l.uniform4f(q.hero,c.x,N,c.z,c.yaw),q.run&&l.uniform4f(q.run,c.step,c.gait,+d,+!!c.unseen),q.portraitPlane&&l.uniform3f(q.portraitPlane,-T[0]*V,-T[2]*V,V?.246:0),q.gestures&&(c.gestures?l.uniform4fv(q.gestures,c.gestures):l.uniform4f(q.gestures,0,0,0,O||!d||H||ne.open?0:ii(w))),q.proj&&l.uniform2f(q.proj,k,P),q.arrival&&(H?l.uniform4fv(q.arrival,y):l.uniform4f(q.arrival,1,1,0,0)),H&&q.wisp&&l.uniform3f(q.wisp,Ut[0],Ut[1],Ut[2]),H&&q["wake[0]"]&&l.uniform3fv(q["wake[0]"],Ut),q}function j(W,te){F(W),l.drawArrays(l.TRIANGLES,0,te)}if(l.depthMask(!0),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT),l.disable(l.DEPTH_TEST),l.disable(l.BLEND),c.engine){jr(e,F,j,A,to(T,k,P),c);return}if(c.car){Or(e,F,j,A,to(T,k,P),c);return}if(m>.88){let W=to(T,k,P),te=Se(c),q=d&&c.y<qe&&Lt(c.x,c.z)>=0&&Math.abs(c.z)<2.7&&Lt(A[0],A[2])>=0;l.enable(l.DEPTH_TEST);let K=F("model");l.bindVertexArray(e.vao);for(let[G,oe,me,be]of e.ranges)(c.unseen||c.air)&&G===2||c.crossing&&(G===1||G===12)||!d&&(G===2||G===3)||q&&(G<2||G===3||G>=8)||d&&G>=4&&G<8&&dt(e.roomBoxes[G-4],A,W)||d&&G>=8&&G<12&&dt(e.upperBoxes[G-8],A,W)||G>4&&G<8&&(!d||te||Math.abs(c.z)>10.8||Math.abs(c.x-Ye[G-5].x)>14)||H&&G===2&&y[1]===0||(l.uniform1i(K.part,G),d&&be?f($i(be,A,T,k,P,W,oe,s?0:2304)):l.drawElements(l.TRIANGLES,me,l.UNSIGNED_INT,oe*4));let L=F("trim"),R;for(let[G,oe,me,be,Ne]of e.details)if(!(c.crossing&&(G===14||G===15||G===27||G===30||G===31))){if(G>=29){if(G===29){if(!d||!c.buddy||H)continue}else if(G===45){if(c.air?c.unseen:!d||q||H||c.z<0||Math.abs(c.x-Ba[0])>21)continue}else if(G===30){if(!c.night?.[0]||q||dt(be,A,W))continue}else{if(G>=36&&G<=38){if(!d||te||Math.abs(c.z)>10.8||Math.abs(c.x-Ye[G-36].x)>10)continue}else if(q)continue;if(d&&dt(be,A,W))continue}R??=F("wonder"),l.uniform1i(R.part,G),l.drawElements(l.TRIANGLES,me,l.UNSIGNED_INT,oe*4);continue}if(!(!d&&G===13)&&!(q&&(G<21||G>23))&&!(G>=21&&G<=23&&(!d||te||Math.abs(c.z)>10.8||Math.abs(c.x-Ye[G-21].x)>14))){if(G===15){if(!c.tales?.[1])continue}else if((d||G===14)&&dt(be,A,W))continue;d&&Ne&&Ea(Ne,A,c)||(l.uniform1i(L.part,G),l.drawElements(l.TRIANGLES,me,l.UNSIGNED_INT,oe*4))}}if(c.air&&c.unfold>0){let G=F("paper");l.bindVertexArray(Jn.vao);for(let[oe,me,be]of Jn.details)oe===80&&c.unfold<.54||(l.uniform1i(G.part,oe),l.drawElements(l.TRIANGLES,be,l.UNSIGNED_INT,me*4))}c.crossing&&Br(To,F("islands"),c,A,W);let D=fn&&!q&&!c.crossing&&(c.launch||c.lights?.some(G=>G>0)),U;if(D){let G=F("beacon");l.bindVertexArray(fn.vao);for(let[oe,me,be,Ne]of fn.details){if(oe===64){if(!c.launch)continue}else if(!c.launch&&!c.lights?.[oe===65?2:oe-60]||dt(Ne,A,W))continue;if(oe===65){U=[me,be];continue}l.uniform1i(G.part,oe),l.drawElements(l.TRIANGLES,be,l.UNSIGNED_INT,me*4)}}l.bindVertexArray(null),l.uniform2f(F("wave").grid,a,i);let Z=Oi(a,T,k,P);if(l.drawArraysInstanced(l.TRIANGLE_STRIP,Z*2,(a+1-2*Z)*2,i),l.depthMask(!1),l.depthFunc(l.EQUAL),j("sky",6),l.depthFunc(l.LESS),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),q||j("steam",504),c.crossing&&j("spindrift",416*6),D){if(U){l.bindVertexArray(fn.vao),l.uniform1i(F("beacon").part,65),l.enable(l.CULL_FACE);for(let oe of[l.FRONT,l.BACK])l.cullFace(oe),l.drawElements(l.TRIANGLES,U[1],l.UNSIGNED_INT,U[0]*4);l.disable(l.CULL_FACE),l.bindVertexArray(null)}let G=c.lights?.every(oe=>oe>0);j("flotilla",(G?400:160)*6)}d&&!H&&!c.air&&(c.route&&(l.uniform4fv(F("guide")["route[0]"],c.route),l.drawArrays(l.TRIANGLES,0,66)),F("air"),Math.abs(c.x-De)<17&&Math.abs(c.z)<13&&l.drawArrays(l.TRIANGLES,0,1224),Math.abs(c.x+13)<11&&Math.abs(c.z+5.6)<10&&l.drawArrays(l.TRIANGLES,1224,96),Math.abs(c.x-an)<17&&l.drawArrays(l.TRIANGLES,1320,252),c.night?.[5]&&l.drawArrays(l.TRIANGLES,262*6,144),c.night?.[7]&&!q&&l.drawArrays(l.TRIANGLES,286*6,78),c.night?.[0]&&!q&&c.z>4&&l.drawArrays(l.TRIANGLES,299*6,426)),l.blendFunc(l.SRC_ALPHA,l.ONE),l.bindVertexArray(e.lamps),j("glow",e.counts[+d]),l.bindVertexArray(null),H&&j("motes",960),l.disable(l.DEPTH_TEST),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),j("post",6)}if(!re&&m<5.2){l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA);let W=F("hatch");l.uniform1f(W.t,w),l.uniform1f(W.opening,m),l.uniform2f(W.frame,0,1.5/P),l.drawArrays(l.TRIANGLES,0,6)}}}function Ra(e){let t=[[e("\u6D3B\u7248\u5370\u5237\u5BA4","Print room"),e("\u58D3\u4E0B\u5370\u5237\u6A5F","Pull the press"),e("\u7D19\u4E0A\u6D6E\u51FA\u4E00\u6392\u6C92\u6709\u5730\u5740\u7684\u7A97\u3002","A row of windows appears on the paper. None has an address."),e("\u7A97\u7684\u53CD\u9762","The Other Side of a Window"),e(`\u6392\u5B57\u76E4\u88E1\uFF0C\u53EA\u6709\u4E00\u500B\u925B\u5B57\u6C92\u6709\u5DE6\u53F3\u985B\u5012\u3002

\u6211\u628A\u5B83\u6392\u5728\u6700\u5F8C\u3002\u5370\u51FA\u4F86\u624D\u767C\u73FE\uFF0C\u90A3\u662F\u4E00\u6247\u7A97\uFF0C\u7A97\u88E1\u6709\u4EBA\u4E5F\u6B63\u4F4E\u982D\u8B80\u8457\u6211\u3002`,`One piece of type in the tray was the right way round.

I set it last. On the printed page it became a window. Someone on the other side was looking down, reading me.`)],[e("\u661F\u5716\u5BA4","Chart room"),e("\u8F49\u52D5\u661F\u8C61\u5100","Turn the orrery"),e("\u6709\u9846\u661F\u812B\u96E2\u8ECC\u9053\uFF0C\u843D\u5728\u4E00\u884C\u5C0F\u5B57\u65C1\u3002","A star slips out of orbit and settles beside a line of type."),e("\u6D77\u5716\u4E0A\u591A\u51FA\u4F86\u7684\u661F","The Extra Star"),e(`\u9818\u822A\u54E1\u6BCF\u665A\u90FD\u8981\u6578\u5169\u6B21\u661F\u661F\u3002

\u7B2C\u4E00\u6B21\u78BA\u5B9A\u8239\u7684\u4F4D\u7F6E\u3002\u7B2C\u4E8C\u6B21\uFF0C\u662F\u70BA\u4E86\u627E\u51FA\u54EA\u4E00\u76DE\u7A97\u71C8\uFF0C\u9084\u5728\u7B49\u6211\u5011\u56DE\u5BB6\u3002`,`The navigator counts the stars twice every night.

Once to find our position. Once to find the light in the window of whoever is waiting for us to come home.`)],[e("\u85CF\u66F8\u5BA4","Library"),e("\u559A\u9192\u66F8\u9801","Wake the pages"),e("\u7D19\u9801\u96E2\u958B\u4E86\u66F8\u810A\uFF0C\u61F8\u5728\u71ED\u5149\u4E0A\u3002","The pages lift from the binding and hang above the candles."),e("\u501F\u66F8\u5361","The Library Card"),e(`\u501F\u95B1\u4EBA\u90A3\u4E00\u6B04\uFF0C\u5BC6\u5BC6\u9EBB\u9EBB\u5BEB\u8457\u540C\u4E00\u500B\u540D\u5B57\u3002

\u6700\u5F8C\u4E00\u6B21\u501F\u51FA\u662F\u4E00\u767E\u5E74\u5F8C\u7684\u4ECA\u5929\u3002\u5B57\u8DE1\u662F\u6211\u7684\u3002`,`The same name fills every line of the card.

The last loan is dated a hundred years from today. The handwriting is mine.`)]],n=[e("\u672A\u520A\u865F\u30FB\u7B2C\u3007\u671F","The Unpublished \xB7 No. 0"),e(`\u672C\u671F\u53EA\u5370\u4E00\u4EFD\u3002

\u90A3\u4EBA\u628A\u661F\u661F\u593E\u9032\u66F8\u88E1\uFF0C\u7A7F\u904E\u7D19\u4E0A\u7684\u7A97\uFF0C\u5C07\u9019\u4E00\u518A\u64F1\u5728\u5C0F\u5C4B\u5E8A\u908A\u3002

\u5929\u4EAE\u5F8C\uFF0C\u8ACB\u628A\u66F8\u7559\u5728\u539F\u8655\u3002\u4ECA\u665A\u7684\u4F60\u9084\u6C92\u8B80\u904E\u3002`,`Only one copy was printed.

Someone tucked a star between its leaves, stepped through the window on the page, and left this volume beside the bed in the cabin.

In the morning, please leave it there. The you who arrives tonight has yet to read it.`)],o=new Set,a=[0,0,0],i=[0,0,0,0];function s(r,h){for(let u of o)a[u]+=r;o.has(0)&&(i[0]=h?1:$(a[0]*3.1)*(1-.87*$((a[0]-.44)*2.65)),i[3]=h?0:$(a[0]*.84)*5.92),o.has(1)&&(i[1]=h?1.57:1.57*$(a[1]*.69)+.23*a[1]),o.has(2)&&(i[2]=h?1:$(a[2]*.74))}return{rooms:t,issue:n,found:o,tick:s,devices:i}}function Ha(e){let t=[e("\u99D5\u99DB\u5BA4","Pilot house"),e("\u89C0\u6E2C\u5BA4","Observatory"),e("\u9418\u5854\u62F1\u5ECA","Clock arcade")],n=[e("\u8F49\u52D5\u8235\u8F2A","Turn the wheel"),e("\u671B\u5411\u6D77\u9762","Look through the telescope"),e("\u8B80\u7F85\u76E4\u4E0A\u7684\u523B\u5B57","Read the inscription")],o=[0,0,n[2],e("\u7D66\u503C\u591C\u7684\u4EBA","For the Night Watch"),e(`\u4EA4\u73ED\u524D\uFF0C\u628A\u8235\u8F2A\u5411\u53F3\u8F49\u4E00\u5708\u3002

\u518D\u53BB\u9418\u5854\u53E6\u4E00\u982D\uFF0C\u5F80\u671B\u9060\u93E1\u88E1\u770B\u3002\u53EA\u8981\u90A3\u76DE\u71C8\u9084\u4EAE\u8457\uFF0C\u5C31\u6709\u4EBA\u8A18\u5F97\u56DE\u4F86\u7684\u8DEF\u3002`,`Before you leave the wheel, give it a turn to starboard.

Then cross under the clock and look through the telescope. As long as that lantern burns, someone remembers the way home.`)],a=[0,0,0],i=!1,s=0,r=0,h=0,u=0,f=1;function b(d,m,M){r+=d,a[0]=s+((i?-6.57:0)-s)*(m?1:$(r/1.72));let A=M?1.57+h:0;a[1]+=(A-a[1])*(m?1:1-Math.exp(-d*3.4)),m||(a[2]=(a[2]+d*Math.PI/10)%(Math.PI*24))}function w(){return i=!i,s=a[0],r=0,i?e("\u6D77\u4E0A\u4EAE\u8D77\u4E00\u76DE\u71C8\u3002\u53BB\u89C0\u6E2C\u5BA4\u770B\u770B\u3002","A light appears at sea. Look through the telescope."):e("\u8235\u8F2A\u56DE\u5230\u539F\u4F4D\uFF0C\u9060\u8655\u7684\u71C8\u7184\u4E86\u3002","The wheel returns. The distant light goes out.")}function x(d){let m=360/Math.PI*Math.atan(.165*f/Math.min(1,d)),M=[11.65,19.52,10.82],A=Math.atan2(9.35,24.18)+h;return[M,[M[0]+26*Math.sin(A),.57+u,M[2]+26*Math.cos(A)],m]}function c(d,m,M=1){h=Y(h+d,-.32,.32),u=Y(u+m,-6,8),f=Y(f*M,.66,1.8)}return{names:t,prompts:n,plaque:o,angles:a,tick:b,steer:w,sight:x,point:c,get lit(){return i},reset(){h=u=0,f=1}}}function Va(e){let t=[[e("\u6416\u97FF\u8239\u9996\u7684\u9234","Ring the bow bell"),e("\u518D\u6416\u4E00\u6B21\u9234","Ring the bell again")],[e("\u6309\u4E0B\u5019\u8ECA\u9215","Call the night train"),e("\u6536\u56DE\u8ECA\u7968","Return the ticket")]],n=[[e("\u9234\u8072\u843D\u9032\u6C34\u88E1\u3002\u90A3\u4E9B\u4FE1\uFF0C\u9577\u51FA\u4E86\u5C3E\u5DF4\u3002","The bell rings under water. The letters have grown tails."),e("\u6F6E\u6C34\u628A\u4FE1\u5E36\u56DE\u4E86\u8239\u9996\u3002","The tide carries the letters back to the bow.")],[e("\u7B2C\u3007\u6708\u53F0\u4EAE\u4E86\u3002\u5F80\u6D77\u4E0A\u770B\uFF0C\u591C\u8ECA\u9032\u7AD9\u4E86\u3002","Platform 0 lights up. Look out to sea for the night train."),e("\u9A57\u7968\u53E3\u5410\u51FA\u4E00\u5F35\u4FE1\u5C01\u3002\u5730\u5740\u662F\u4F60\u7684\u5C0F\u5C4B\u3002","The ticket slot returns an envelope, addressed to your cabin.")]],o=[!1,!1,!1,!1],a=[0,0,0,0],i=[e("\u8B80\u7F85\u76E4\u4E0B\u7684\u56DE\u4FE1","Read the letter under the compass"),e("\u5BC4\u4EF6\u4EBA\u7559\u767D","No Return Address"),e(`\u7F85\u76E4\u5E95\u4E0B\u58D3\u8457\u4E00\u5F35\u8ECA\u7968\uFF0C\u80CC\u9762\u662F\u6211\u81EA\u5DF1\u7684\u5B57\u3002

\u300C\u4F60\u6416\u9234\u7684\u6642\u5019\uFF0C\u6211\u5728\u7B2C\u4E03\u7BC0\u8ECA\u5EC2\u9192\u4F86\u3002\u8ECA\u7A97\u5916\u6709\u4E00\u9593\u7DA0\u8272\u7684\u5C0F\u5C4B\u3002\u71C8\u9084\u4EAE\u8457\u3002\u300D

\u6211\u6578\u904E\u4E86\u3002\u525B\u624D\u7D93\u904E\u7684\u591C\u8ECA\uFF0C\u53EA\u6709\u4E94\u7BC0\u3002`,`Under the compass is a ticket. I know the handwriting on the back. It\u2019s mine.

\u201CWhen you rang the bell, I woke up in the seventh car. There was a green cabin outside my window. The light was still on.\u201D

I counted the cars as the night train passed. There were only five.`)],s=new Set,r=0,h=0;function u(x,c){s.size===2&&(h=c?1:Nt(h+x*.65));for(let d=0;d<4;d++){let m=o[d]?1:-1;a[d]=c?+o[d]:Nt(a[d]+m*x*(d===0?.52:1.13))}!c&&o[1]&&(r=(r+x)%34)}function f(x,c){let d=n[x][+o[x]],m=!s.has(x);return s.add(x),o[x]=!o[x],x===1&&o[x]&&(r=0),u(0,c),m&&s.size===2?d+e(" \u9418\u5854\u7684\u7F85\u76E4\u4E0B\u6709\u4E00\u5C01\u56DE\u4FE1\u3002"," A reply waits under the clock tower compass."):d}function b(x,c){(x===0||x===1)&&(o[3-x]=!0),u(0,c)}function w(x){return x?1.129:2.26-(.883+r*5.03/34)%5.03}return{values:a,act:f,read:b,tick:u,service:w,answer:i,prompt:x=>t[x][+o[x]],get bell(){return o[0]},get train(){return o[1]},get answered(){return s.size===2},get reply(){return h}}}function Ki(){let e=null,t=null,n=null,o=null,a=!1,i=-1;function s(){n?.disconnect(),o?.disconnect(),n=o=null,i=-1,a=!1,t=null,e?.close().catch(()=>{}),e=null}function r(u,f=0){if(!a)try{let c=function(M,A,z,E,N,T){let P=b+z,k=e.createGain();k.gain.setValueAtTime(0,P),k.gain.linearRampToValueAtTime(T,P+E),k.gain.exponentialRampToValueAtTime(5e-5,P+N),A.connect(k).connect(x),M.start(P),M.stop(P+N+.01)},d=function(M,A,z,E,N){let T=e.createBufferSource(),P=e.createBiquadFilter();T.buffer=t,T.loop=!0,P.type="bandpass",P.frequency.setValueAtTime(z,b+M),P.frequency.exponentialRampToValueAtTime(E,b+M+A),T.connect(P),c(T,P,M,Math.min(.07,A*.21),A,N)},m=function(M,A,z,E){let N=e.createOscillator();N.frequency.value=A,c(N,N,M,.004,z,E)};if(!e){e=new AudioContext,t=e.createBuffer(1,Math.ceil(e.sampleRate*.5),e.sampleRate);let M=t.getChannelData(0);for(let A=0;A<M.length;A++)M[A]=Math.random()*2-1}if(e.state==="suspended"&&e.resume().catch(()=>{}),u==="ready")return;let b=e.currentTime;if(f>0){if(b-i<.124)return;i=b}let w=f>0?o:n;w&&w.gain.setTargetAtTime(0,b,.017);let x=e.createGain();if(x.connect(e.destination),f>0?o=x:n=x,f>0){let M=(.383+.617*f)*(.87+.26*Math.random()),A=.915+.17*Math.random();if(u==="oar")d(0,.39,506*A,2008,.055*M),d(.07,.53,1238,173*A,.077*M);else{let z=u==="velvet",E=u==="stone",N=z?427:E?2589:1212,T=z?.021:E?.043:.034;d(0,E?.056:.086,N*A,N*.36,T*M),d(.014,z?.121:.103,576,167,T*M),z||m(.008,(E?286:114)*A,E?.05:.106,(E?.009:.018)*M),u==="bridge"&&d(.019,.186,603,1263*A,.022*M)}}else if(u==="horn"){d(0,.87,322,1107,.102);for(let[M,A,z]of[[94,0,.064],[188.7,.023,.023],[94.6,.73,.012]]){let E=e.createOscillator(),N=b+A;E.frequency.setValueAtTime(.92*M,N),E.frequency.linearRampToValueAtTime(M,N+.12),E.frequency.exponentialRampToValueAtTime(.964*M,N+1.06),c(E,E,A,.27,1.74,z)}}else if(u==="bell")d(.012,.087,1800,454,.152),m(.018,317,2.94,.059),m(.018,663,2.1,.038),m(.018,909,1.76,.016),m(.018,1497,.73,.012);else if(u==="ticket")d(0,.089,2410,913,.132),m(.01,213,.106,.065),d(.096,.576,821,2206,.092),d(.409,.164,3365,1663,.071),m(.435,137,.108,.042);else if(u==="press")d(0,.5,449,129,.126),m(.29,103,.38,.141),d(.286,.21,1151,317,.225),m(.52,231,.13,.057);else if(u==="gear"){d(0,1.01,253,712,.163);for(let M=0;M<6;M++)d(.024*M*(M+1),.083,1544,496,.072-M*.006)}else u==="radio"?(d(0,.19,350,8900,.085),d(.09,.56,3900,369,.086),m(.04,118,.093,.035)):u==="glass"?(m(.01,1280,.29,.036),m(.01,2745,.127,.021),d(.025,.41,2190,763,.063)):u==="tick"?(m(0,428,.06,.045),d(0,.064,2507,1305,.1)):u==="water"?(d(0,.85,319,1902,.11),d(.12,1.3,1286,178,.165)):u==="carriage"?(d(0,.66,340,148,.16),d(.28,.61,983,120,.09),m(.36,82,.6,.074),m(.64,72,.36,.05)):(d(0,.358,1165,5741,.056),d(.126,.296,4233,1156,.049))}catch{s(),a=!0}}function h(u,f){u.launch?f>u.step&&r("oar",Math.max(.01,u.speed)):Math.floor(.48+f/Math.PI)<Math.floor(.48+u.step/Math.PI)&&r(Xi(u),Math.max(.01,u.gait))}return{touch:r,travel:h,release:s}}function Xi(e){if(e.engine)return"bridge";if(e.car)return Math.abs(e.x)<.96?"velvet":"wood";if(e.z>10.46)return ht(e.x,e.z).d>.19&&e.y>rn+.025?"bridge":"stone";if(Le(e))return Math.abs(Math.abs(e.z)-7.34)<.5?"velvet":"wood";if(Se(e))return Math.hypot(e.x+3.15,e.z)<1.65?"velvet":"wood";let t=Lt(e.x,e.z);if(t===0||t===2){let n=Math.abs(e.x-Ye[t].x);if(t===0?n<1.99&&Math.abs(e.z)<2.68:n<2.32&&Math.abs(e.z)<3.56)return"velvet"}return"wood"}function Ji(e){let t=-Math.PI/2,n=-t,o=Math.PI;function a(i,s,r,h,u,f,b,w=0){return{id:i,x:s,z:r,face:h,name:e(u,f),icon:b,level:w,upper:w===1,quay:i===12}}return[a(0,19.86,7.54,0,"\u9000\u4FE1\u8655","Dead letters","mail"),a(1,-13.02,-3.43,0,"\u5BB5\u5F85\u8336\u5C4B","Night tea","cup"),a(2,42.32,1.46,0,"\u8239\u5C3E\u822A\u6D77\u8A8C","Stern logbook","book"),a(3,-3.45,2.13,0,"\u6D3B\u7248\u5370\u5237\u5BA4","Print room","press"),a(4,4.25,2.39,0,"\u661F\u5716\u5BA4","Chart room","star"),a(5,11.95,2.03,0,"\u85CF\u66F8\u5BA4","Library","book"),null,a(7,-3.15,2.12,0,"\u99D5\u99DB\u5BA4","Wheelhouse","wheel",1),a(8,11.65,2.1,0,"\u89C0\u6E2C\u5BA4","Observatory","scope",1),a(9,4.25,.97,0,"\u9418\u5854\u62F1\u5ECA","Clock arcade","compass",1),a(10,-42.72,0,t,"\u8239\u9996\u7960","Bow shrine","bell"),a(11,42.3,-4.08,n,"\u7B2C\u3007\u6708\u53F0","Platform 0","train"),a(12,-9.88,20.56,t,"\u653E\u71C8\u6E21\u53E3","Lantern quay","whale"),a(13,-23.95,8.37,0,"\u5BE9\u5B57\u7F72","Censor\u2019s office","eye"),a(14,-32.67,-6.85,o,"\u501F\u98A8\u5C40","House of winds","wind"),a(15,26.35,8.23,0,"\u9006\u6642\u9418\u8216","Clockmender","clock"),a(16,29.81,-7.87,o,"\u73BB\u7483\u85E5\u623F","Glass apothecary","leaf"),a(17,14.1,4.96,0,"\u7D2B\u85E4\u82B1\u5ECA","Wisteria walk","bell",1),a(18,-5.45,-3.35,t,"\u925B\u5B57\u62BD\u5C5C","Type drawer","stamp"),a(19,6.28,-3.44,n,"\u5931\u661F\u5716","Missing stars","star"),a(20,14.02,-3.45,n,"\u7981\u66F8\u67B6","Sealed shelves","book"),a(21,-5.51,-1.72,0,"\u503C\u591C\u96FB\u53F0","Night receiver","radio",1)]}let pe=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),tt=(e,t,n=0)=>({x:e,z:t,y:ut(e,t,n)});function Ct(e,t,n=0,o=.042){if(!e||!t||e.y==null||t.y==null)return!1;let a=t.x-e.x,i=t.z-e.z,s=Math.hypot(a,i),r=Math.max(1,Math.ceil(s/o)),h=-i*n/(s||1),u=a*n/(s||1),f=e.y;for(let b=1;b<=r;b++){let w=e.x+a*b/r,x=e.z+i*b/r,c=ut(w,x,f);if(c===null||Math.abs(c-f)>.21||n&&b<r&&(ut(w+h,x+u,c)==null||ut(w-h,x-u,c)==null))return!1;f=c}return Math.abs(f-t.y)<.21}function er(e){let n=e?64:234,o=e?43:53,a=e?-8:-46,i=n*o,s=new Array(i),r=new Int32Array(i),h=new Int32Array(i),u=new Uint8Array(i),f=[1,n,-1,-n];function b(c){if(c<0||c>=i)return null;if(s[c]===void 0){let d=tt(a+c%n*.4,((c/n|0)-(o>>1))*.4,e?qe:0);s[c]=d.y!==null&&Se(d)===e&&!Le(d)&&d.z<10.46?d:null}return s[c]}function w(c,d=!1,m=!1){let M=Math.round((c.x-a)/.4),A=Math.round(c.z/.4)+(o>>1),z,E=1/0;for(let N=0;N<=4;N++){for(let T=A-N;T<=A+N;T++)for(let P=M-N;P<=M+N;P++){if(P<0||P>=n||Math.max(Math.abs(P-M),Math.abs(T-A))!==N)continue;let k=P+T*n,V=b(k);if(!V||d&&h[k]!==-1)continue;let H=pe(c,V);if(!(H>=E)){if(Ct(c,V,0,.006))z={id:k},E=H;else if(m)for(let y of[tt(V.x,c.z,c.y),tt(c.x,V.z,c.y)]){let S=pe(c,y)+pe(y,V);S<E&&Ct(c,y,0,.006)&&Ct(y,V,0,.006)&&(z={id:k,turn:y},E=S)}}}if(z)return z}}function x(c,d){h.fill(-1),h[c]=c,r[0]=c;for(let m=0,M=1;m<M&&h[d]===-1;m++){let A=r[m];for(let z=0;z<4;z++){let E=A+f[z];h[E]===-1&&!(u[A]&1<<z)&&b(E)&&Math.abs(s[E].x-s[A].x)<.5&&(h[E]=A,r[M++]=E)}}return h[d]!==-1}return function(d,m){if(Ct(d,m,.12))return[d,m];let M=w(d)??w(d,!1,!0),A=w(m)?.id;if(!M||A==null)return null;let z=[];for(let N=0;N<8;N++){if(!x(M.id,A)&&(M=w(d,!0,!0),!M||!x(M.id,A)))return null;z.length=0,z.push(m);let T=!0;for(let P=A;P!==M.id;P=h[P]){let k=h[P];if(!Ct(s[k],s[P])){let V=f.indexOf(P-k);u[k]|=1<<V,u[P]|=1<<(V^2),T=!1}z.push(s[P])}if(T)break;if(N===7)return null}z.push(s[M.id],M.turn??d);let E=M.turn?[d,M.turn]:[d];for(let N=z.length-1;N>0;){let T=N-1;for(let P of[.112,.035]){let k=1,V=Math.min(32,N);for(;V>k;){let H=Math.ceil((V+k)/2);Ct(z[N],z[N-H],P)?k=H:V=H-1}if(k>1){T=N-k;break}}E.push(z[T]),N=T}return E}}let Da=[];function No(e,t,n){let o=+n;return Da[o]??=er(n),Da[o](e,t)}function Eo(e,t){return tt(De+e*(t?ae.top+.63:ae.toe-.65),e*ae.z,t?qe:0)}function Co(e){let t=0;for(let n=1;n<e.length;n++)t+=pe(e[n-1],e[n]);return t}function tr(e,t){let n=Se(e);if(n===Se(t))return No(e,t,n);let o=null;for(let a of[-1,1]){let i=Eo(a,n),s=Eo(a,!n),r=No(e,i,n),h=No(s,t,!n);if(!r||!h||!Ct(i,s))continue;let u=r.concat(h);(!o||Co(u)<Co(o))&&(o=u)}return o}function nr(e,t){let n=tt(t.x,t.z,t.upper?qe:0);if(n.y===null)return null;let o=tt(Dt,Ft),a=tt(Pn,9.71),i={x:e.x,z:e.z,y:e.y},s=[i];if(Le(i))s.push(Eo(Math.sign(i.z),!!t.upper));else if(i.z>=10.46){let{s:r,d:h,b:u}=ht(i.x,i.z),f=h>.1&&Math.abs(u)<1.55&&i.y>rn+.025;f&&(t.quay?u>1.346:u<-.84)&&s.push(tt(...xa(h))),!f&&h>0&&Math.abs(u)>1.346?s.push(tt(...xa(-.36,Y(u,-2.7,2.7)))):r<et-4.5&&!f&&s.push(tt(...ya(Math.min(et-4.35,r+2.4)))),(!f||t.quay)&&s.push(o),t.quay?s.push(n):s.push(tt(Pn,Yn),a)}if(!t.quay||i.z<10.46){let r=tr(s.at(-1),t.quay?a:n);if(!r)return null;s.push(...r.slice(1)),t.quay&&s.push(tt(Pn,Yn),o,n)}return s.every((r,h)=>h===0||Ct(s[h-1],r))?s:null}function or(e,t,n){let o=Math.min(n,.25),a=0;for(;o>1e-8&&t.next<t.path.length;){let r=t.path[t.next],h=pe(e,r);if(h<.001){t.next++;continue}let u=Math.min(o,1/120),f=Math.atan2(r.x-e.x,e.z-r.z),b=Math.abs(Ce(f,e.view)),w=Math.min(h,So(e,!1)*u*Y(1.55-b,.12,1)),x=e.x,c=e.z;wa(e,(r.x-e.x)*w/h,(r.z-e.z)*w/h);let d=Math.hypot(e.x-x,e.z-c);if(d<w*.5)return"stopped";a+=d,e.view+=Ce(f,e.view)*(1-Math.exp(-u*5.6)),e.yaw+=Ce(f,e.yaw)*(1-Math.exp(-u*12)),e.tilt*=Math.exp(-u*5),o-=u}if(e.step+=a*3.92,e.gait+=((a>.001?1:0)-e.gait)*(1-Math.exp(-13*n)),t.next<t.path.length)return"walking";let i=Ce(t.stop.face,e.view),s=1-Math.exp(-n*7);return e.yaw+=Ce(t.stop.face,e.yaw)*s,e.view+=i*s,Math.abs(i)>.02||e.gait>.02?"turning":(e.gait=0,e.view=e.yaw=t.stop.face,"here")}function ar(e,{night:t,train:n,lights:o}){let a={};return n&&(a[11]=e("\u8ECA\u5DF2\u5230\u7AD9\uFF0C\u9078\u300C\u767B\u4E0A\u591C\u8ECA\u300D","Train waiting at Platform 0")),t.companion&&(a[1]=e("\u6B63\u5728\u540C\u884C\uFF0C\u53EF\u56DE\u8336\u5C4B\u6B47\u8173","Walking with you")),t.posted&&(a[0]=e("\u4FE1\u7BB1\u88E1\u6709\u56DE\u4FE1\uFF0C\u4E5F\u80FD\u501F\u7FFC","A reply and a pair of wings")),o&&(a[7]=e("\u5916\u6E2F\u6D77\u71C8\u3000","Beacons lit   ")+o+" / 4"),t.engine===7?a[20]=e("\u9BE8\u5FC3\u5DF2\u9192\uFF0C\u53EF\u91CD\u56DE\u6A5F\u95DC\u5BA4","Heart awake \xB7 Revisit the lift"):t.engine?a[20]=e("\u6A5F\u95DC\u904B\u8F49\u4E2D\u3000","Running   ")+Ua(t.engine)+" / 3":t.lit(20)&&(a[20]=e("\u5347\u964D\u6A5F\u5728\u66F8\u67B6\u65C1\u7B49\u4F60","Lift ready by the shelves")),a}function ir(e,t,n,o,a){let i=null,s=!1,r,h=[[12,10,14,13,1,0,15,16,2,11],[3,18,4,19,5,20],[7,21,9,8,17],[11,7,0,1,20],[22,23,24],[25,26,27]],u={0:[t("\u7A7A\u90F5\u4FE1\u9D09","The mail crow"),t("\u5230\u9000\u4FE1\u8655\u501F\u4E00\u96D9\u7FC5\u8180","Fly from Dead Letters"),"raven"],20:[t("\u9BE8\u5FC3\u6A5F\u95DC\u5BA4","Whale heart"),t("\u85CF\u66F8\u5BA4\u62BD\u51FA\u5012\u653E\u7684\u66F8","Pull a library book"),"heart"],11:[t("\u6D77\u5E95\u591C\u8ECA","Undersea train"),t("\u5728\u7B2C\u3007\u6708\u53F0\u53EB\u8ECA","Call at Platform 0"),"railcar"],7:[t("\u63D0\u71C8\u8247","Lantern tender"),t("\u5F9E\u99D5\u99DB\u5BA4\u51FA\u767C\uFF0C\u9EDE\u4EAE\u56DB\u65B9\u71C8","Board in the wheelhouse"),"skiff"],1:[t("\u540C\u884C\u7684\u9ED1\u8C93","The travelling cat"),t("\u53BB\u8336\u5C4B\u9080\u7260\u540C\u884C\u3001\u5408\u5F71","Meet at the tea house"),"kitten"]},f=n("chart"),b=n("stops"),w=n("chartStops"),x=[...n("floors").children],c=f.ownerDocument,d=f.querySelector("svg"),m=n("chartTrace"),M=n("mapCall"),A=n("follow"),z=hn("arrow"),E=c.createElement("span"),N=c.createElement("small");A.append(z,E,N);function T(){i=null,n("itinerary").hidden=!0}function P(){if(!i)return;let q=i.auto,K=q?t("\u66AB\u505C","Pause"):t("\u8DDF\u96A8","Follow");A.setAttribute("aria-pressed",String(q)),E.textContent=i.stop.name,N.textContent=K,A.setAttribute("aria-label",E.textContent+" \xB7 "+K)}let k=(q,K)=>q.engine?zr(q,K):q.car?yr(q,K):nr(q,K);function V(q){let K=k(q,i.stop);return K?(i.path=K,i.next=1,i.last={x:q.x,z:q.z},q.approaching=!1,!0):(T(),!1)}function H(q,K){return i={stop:q,auto:n("escort").checked,retry:0,lights:new Float32Array(32)},V(K)?(P(),n("itinerary").hidden=!1,!0):!1}function y(){i?.auto&&(i.auto=!1,P())}function S(q){if(!i)return!1;if(i.auto)y();else{if(!V(q))return!1;i.auto=!0,P()}return!0}function C(q,K){let L=i;if(L){if(L.auto){let R=or(q,L,K);if(R==="stopped")return!L.retry++&&V(q)?void 0:(T(),"stopped");if(R!=="here")return}else if(pe(L.stop,q)>.62||Se(q)!==L.stop.upper){let R=L.path[L.next];return R&&pe(R,q)<.61&&Math.abs(q.y-R.y)<.6&&L.next+1<L.path.length&&L.next++,pe(q,L.last)>1.32&&!V(q)?"stopped":void 0}return T(),"here"}}let F="";function j(q){let K=i;if(!K)return null;let L=K.next,R=q,D=0;for(let G=0;G<8;G++){let oe=G*4,be=(G===0?.76:.49)+D;for(;L<K.path.length&&pe(R,K.path[L])<=be;)be-=pe(R,K.path[L]),R=K.path[L++];let Ne=K.path[L]??R,Vt=Math.min(1,be/Math.max(1e-4,pe(R,Ne)));K.lights[oe]=R.x+Vt*(Ne.x-R.x),K.lights[oe+1]=R.y+Vt*(Ne.y-R.y),K.lights[oe+2]=R.z+Vt*(Ne.z-R.z),K.lights[oe+3]=L<K.path.length?Math.atan2(Ne.x-R.x,R.z-Ne.z):K.stop.face,D=be}let U=Ce(Math.atan2(K.lights[8]-q.x,q.z-K.lights[10]),q.view),Z="rotate("+Math.round(U*180/Math.PI)+"deg)";return Z!==F&&(F=Z,z.style.transform=Z),K.lights}function W(q){let K=q===4,L=q===3,R=q===5,D=a(),U=L?ar(t,D):null;b.toggleAttribute("data-outings",L),n("floors").hidden=K||R,f.toggleAttribute("data-engine",R),f.toggleAttribute("data-train",K),x.forEach((ie,Pe)=>ie.setAttribute("aria-pressed",String(Pe===q))),f.toggleAttribute("data-upper",q===2),n("chartPoint").setAttribute("visibility",L||q===2===s?"visible":"hidden");let Z=[],G=[],oe=[],me=null,be=null,Ne=ie=>R?[1.86*ie.z,-1.86*ie.x]:K?[4*ie.z,-4*ie.x]:ie.z>=10.46?[-1.42,14.2]:[ie.x,ie.z];function Vt(ie){if(be!==ie){if(be?.highlight(!1),be=ie,!ie){m.removeAttribute("d");return}ie.path??=k(r,ie.stop)?.map(Pe=>Ne(Pe).join(" ")).join("L")||"",ie.path?m.setAttribute("d","M"+ie.path):m.removeAttribute("d"),ie.highlight(!0)}}function xs(ie){if(me=ie,Vt(ie),M.hidden=!ie,!ie)return;let Pe=L?u[ie.stop.id][0]:ie.stop.name;M.textContent=Pe+"  \u2192",M.setAttribute("aria-label",t("\u8ACB\u7D19\u86FE\u5E36\u6211\u53BB","Guide me to ")+Pe)}m.removeAttribute("d"),M.hidden=!0,M.onclick=()=>me?.button.click(),d.onclick=ie=>{let Pe=d.getScreenCTM();if(!Pe)return;let ft=null,wn=23;for(let Te of oe){let Wn=Pe.a*Te.x+Pe.c*Te.y+Pe.e-ie.clientX,ta=Pe.b*Te.x+Pe.d*Te.y+Pe.f-ie.clientY,ot=Math.hypot(Wn,ta);ot<wn&&(wn=ot,ft=Te)}ft&&ft===me?ft.button.click():xs(ft)};for(let ie of h[q]){let bs=function(Jt){Te.toggleAttribute("data-traced",Jt),ot.setAttribute("r",Jt?1.95:wn?1.38:.88),ot.setAttribute("fill",Jt?"#fffdd7":ft?"#95d8c8":"#f6cc86")},Pe=e[ie],ft=R?!!(D.night.engine&1<<ie-25):!L&&o.has(ie),wn=i?.stop===Pe,Te=c.createElement("button");Te.type="button",Te.dataset.port=ie;let Wn=c.createElement("span");if(L){let[Jt,ws]=u[ie],oa=c.createElement("small");oa.textContent=U[ie]||ws,oa.toggleAttribute("data-news",!!U[ie]),Wn.append(Jt,oa)}else Wn.textContent=Pe.name,Te.setAttribute("aria-label",Pe.name+(ft?R?t("\uFF0C\u904B\u8F49\u4E2D",", running"):t("\uFF0C\u5DF2\u7559\u4E0B\u822A\u5370",", stamped"):""));let ta=hn(ft?"stampMark":"go");Te.append(hn(L?u[ie][2]:Pe.icon),Wn,ta),Te.toggleAttribute("data-done",ft),wn&&Te.setAttribute("aria-current","true");let ot=c.createElementNS("http://www.w3.org/2000/svg","circle"),[ki,zi]=Ne(Pe);ot.setAttribute("cx",ki),ot.setAttribute("cy",zi),ot.setAttribute("r",wn?1.38:.88),ot.setAttribute("fill",ft?"#95d8c8":"#f6cc86"),ot.setAttribute("stroke-width",".26"),ot.setAttribute("stroke","#372213");let na={x:ki,y:zi,stop:Pe,button:Te,highlight:bs};oe.push(na),Te.onfocus=()=>Vt(na),Te.onpointerenter=Jt=>{Jt.pointerType==="mouse"&&Vt(na)},Te.onblur=Te.onpointerleave=()=>Vt(me),G.push(Te),Z.push(ot)}w.replaceChildren(...Z),b.replaceChildren(...G)}function te(q){r=q,s=Se(q),W(q.engine?5:q.car?4:s?2:Lt(q.x,q.z)>=0?1:0)}return{sleep:T,pause:y,track:H,toggle:S,glints:j,tick:C,open:te,shelf:W,get active(){return!!i},get auto(){return!!i?.auto},get stop(){return i?.stop}}}function hn(e){let t={heart:"M12 21Q1 14 2 8A5.4 5.4 0 0 1 12 6A5.4 5.4 0 0 1 22 8Q23 14 12 21ZM5 11H9L11 8L13 15L15 11H19",flame:"M12 2Q14 10 9 12Q6 8 7 6Q0 14 7 20T20 16Q22 10 12 2ZM11 21Q7 18 14 13Q18 19 13 21",arrow:"M12 2 3 21l9-5 9 5Z M12 2v14",go:"m10 7 5 5-5 5",stampMark:"M4 8l4-4h8l4 4v8l-4 4H8l-4-4Z m4 4 3 3 5-6",mail:"M2 5h20v14H2Z M2 5l10 8L22 5M2 19l7-8m6 0 7 8",cup:"M3 10h14v3a7 7 0 0 1-14 0zM17 10h1a3 3 0 1 1-2 5M5 21h12M8 7Q5 5 9 3m4 4q-3-2 1-5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14M17 5v8l2-2 1 1V5",press:"M4 20V4h16v16M2 20h20M2 4h20M12 2v10m-6 0h12v3H6ZM8 9l8-3",star:"M12 2C12 9 9 12 2 12c7 0 10 3 10 10 0-7 3-10 10-10-7 0-10-3-10-10ZM19 2v4m-2-2h4M4 17v4m-2-2h4",wheel:"M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0 M2 12h20M12 2v20M5 5l14 14M19 5 5 19",scope:"M2 13l3 5 7-5-3-5ZM9 8l8-6 5 9-10 2M2 13l-1 1 3 6 1-2m7-5-4 9m4-9 5 9",compass:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M7 17l3-7 7-3-3 7Z",bell:"M6 14q6-6 12 0M4 17q2-2 2-6a6 6 0 1 1 12 0q0 4 2 6ZM12 2v3m-2 15q2 3 4 0",train:"M4 15V6q0-3 8-3t8 3v9q0 3-3 3H7q-3 0-3-3ZM4 7h16M4 12h16M7 15h1m8 0h1m-5-8v5M4 22l4-4m8 0 4 4",raven:"M3 4Q6 5 9 10L11 9Q11 6 14 7L16 8 14 9 15 10Q17 5 23 4L20 8 22 7 19 10 21 9Q18 13 15 14L16 17 18 20 12 19 8 21 10 15Q7 15 3 11L5 12 2 8 5 10 1 5 5 7ZM9 11H15V15H9ZM9 11L12 13 15 11M16 2V6M14 4H18M4 16V20M2 18H6",railcar:"M2 16V8Q3 4 9 5L22 8V15L9 18H4L2 16ZM2 8L10 8L22 10M2 13H10L22 12M2 14.6H10L22 13M6 8V13M10 6V17M13 8.5V13M16 9V12M19 10V12M4 16H4.6M8 16H8.6M1 19H11L23 15.5M4 20.5L9 21M7 19V21M15 18.5L20 17M14 3L16 4M19 2V6M17 4H21",skiff:"M1 13Q12 16 23 13L19 17H5ZM3 14V12H10V14M8 12V10Q11 7 13 10V14M17 14V3L21 5V6H19M19 6L18 9 19 11H21L22 9 21 6ZM18 7H22M18 10H22M21 12V13M1 18.6Q4 17 8 18.5T16 18.5T23 18.5M7 20.5H14M16 21H19M14 4Q10 5 11 2Q9 4 11 5.5Q13 6 14 4M3 6H7M5 4V8",kitten:"M4 11L5 3L8.7 6Q11 5 13 6L17 3L17 10Q17 12 14 13Q19 15 16 19H13V17M9 14Q7 15 7 19L13 19M7 9H8M13 9H14M10 11L11 12 12 11M8 13Q4 13 4 10M2 10L6 11M1 12H5M15 11L19 10M16 12H20M16 19C22 19 18 15 21 14C23 13 24 17 21 19L18 20H4M9 14Q11 16 14 14M11 15V19M20 2V6M18 4H22",whale:"M2 14Q3 7 9 10t9 1q-3-1-3-5l4 2 3-3q1 14-11 14-7 0-9-5Zm4 0h1m1-7q-1-3-4-3m5 3q0-4 3-4",eye:"M1 12Q12-3 23 12 12 27 1 12Zm7 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v3m0 14v3",wind:"M2 9h11q5 0 4-4t-5 0M2 12h18q3 0 2 3t-4 0M2 15h9q4 0 3 4t-5 0",clock:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 6v6l-5 2m5-11v1m9 8h-1M4 12H3m9 8v1",leaf:"M4 17Q1 6 20 3q2 20-14 16M2 22 16 8M8 16l-1-5m4 2h5",stamp:"M3 17h18v4H3ZM6 17q0-4 4-5V9a4 4 0 1 1 4 0v3q4 1 4 5",radio:"M2 8h20v13H2ZM5 8l14-6M5 15a3 3 0 1 0 6 0 3 3 0 1 0-6 0M14 13h5m-5 4h5"},n="http://www.w3.org/2000/svg",o=document.createElementNS(n,"svg"),a=document.createElementNS(n,"path");return o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true"),a.setAttribute("d",t[e]),o.append(a),o}function rr(){if(X)return"portrait";if(g.crossing||I==="ship"&&_.engine===7)return"crossing";if(g.engine)return"heart";if(g.launch||I==="scope")return"boat";if(g.air)return"crow";if(g.car)return"train";if(I==="play"){if(se.active)return"chart";if(B===20)return"heart";if(B===11)return"train";if(B===0)return"crow";if(B===1)return"portrait";if(B===7||B===8)return"boat";if(Lt(g.x,g.z)>=0||Le(g))return"cabin"}return"walk"}function sr(){let e=rr(),t=[["walk","arrow",p("\u8D70\u52D5\u8207\u4E92\u52D5","Walking and interacting"),ve?ri:p("\u7528 WASD \u6216\u65B9\u5411\u9375\u8D70\u52D5\uFF0C\u6309\u4F4F Shift \u5FEB\u8D70\u3002\u62D6\u66F3\u6216\u6309 Q\u3001R \u8F49\u5411\uFF0C\u6EFE\u8F2A\u7E2E\u653E\u3002E \u4E92\u52D5\uFF0CF \u505A\u7B2C\u4E8C\u500B\u52D5\u4F5C\u3002V \u770B\u5168\u8239\u6216\u7D50\u675F\u65C5\u7A0B\uFF0CH \u958B\u6307\u5357\uFF0CEsc \u9000\u56DE\u4E0A\u4E00\u6B65\u3002","Walk with WASD or the arrows. Hold Shift to hurry. Drag or use Q and R to turn. Scroll to zoom. Use E to interact and F for a second action. V shows the ship or ends a trip. H opens the guide. Escape goes back.")],["chart","compass",p("\u822A\u5716\u4E0A\u7684\u7D19\u86FE\u8207\u661F\u5149","The paper moth and the chart"),p("\u9EDE\u822A\u5716\u4E0A\u7684\u5713\u9EDE\u5148\u770B\u8DEF\u7DDA\uFF0C\u518D\u9EDE\u4E00\u6B21\u8B93\u7D19\u86FE\u5E36\u8DEF\u3002\u4E5F\u80FD\u76F4\u63A5\u9078\u5730\u540D\u3002\u300C\u5947\u9047\u300D\u6536\u8457\u5E7E\u689D\u7279\u5225\u7684\u8DEF\u7DDA\u3002\u8D70\u52D5\u6216\u8F49\u5411\u5C31\u80FD\u63A5\u624B\u3002","Tap a dot to trace a route, then tap again to follow the moth. Or choose a name from the list. Trips shows special routes. Move or turn to take over.")+(ve?p("\u9EDE\u5DE6\u4E0A\u5730\u540D\u53EF\u7E7C\u7E8C\u8DDF\u96A8\u3002"," Tap the place name to resume."):p("\u6309 G \u66AB\u505C\u6216\u8DDF\u4E0A\u3002"," Press G to pause or resume.")),p("\u9EDE\u9060\u8655\u7684\u661F\u5149\u53EF\u8ACB\u7D19\u86FE\u5F15\u8DEF\uFF0C\u8FD1\u8655\u53EF\u76F4\u63A5\u4E92\u52D5\u3002","Tap a distant glint for directions. Up close, tap it to interact.")],["portrait","kitten",p("\u9ED1\u8C93\u540C\u884C\u8207\u7559\u5F71","Cat companion and photos"),p("\u5230\u5BB5\u5F85\u8336\u5C4B\u9080\u9ED1\u8C93\u540C\u884C\u3002\u9EDE\u5C16\u5E3D\u8B93\u7CBE\u9748\u63EE\u624B\u3001\u97A0\u8EAC\u3001\u559A\u7D19\u86FE\uFF0C\u9084\u80FD\u548C\u8C93\u5408\u5F71\u3002","Invite the cat at the tea house. Tap the hat to wave, bow, call the moth or pose with the cat."),ve?p("\u9EDE\u76F8\u6A5F\u66AB\u505C\u7559\u5F71\u3002\u62D6\u66F3\u69CB\u5716\uFF0C\u96D9\u6307\u7E2E\u653E\u3002\u300C\u62CD\u98A8\u666F\u300D\u80FD\u5F9E\u7CBE\u9748\u773C\u524D\u770B\u51FA\u53BB\u3002\u53EF\u5B58\u539F\u5716\u6216\u660E\u4FE1\u7247\u3002","Tap the camera to pause. Drag to frame, pinch to zoom. Choose Scenery to see through the traveller\u2019s eyes. Save the photo or a postcard."):p("\u6309 P \u66AB\u505C\u7559\u5F71\u3002\u62D6\u66F3\u69CB\u5716\uFF0C\u6EFE\u8F2A\u6216 Q\u3001R \u7E2E\u653E\uFF0CF \u5207\u63DB\u8996\u89D2\uFF0CE \u62CD\u7167\u3002\u53EF\u5B58\u539F\u5716\u6216\u660E\u4FE1\u7247\u3002","Press P to pause for a photo. Drag to frame, scroll or use Q and R to zoom. F changes perspective. E takes the picture. Save the photo or a postcard.")],["cabin","book",p("\u85CD\u9580\u3001\u6A13\u68AF\u8207\u7B2C\u3007\u671F","Blue doors, stairs and issue No. 0"),p("\u8D70\u8FD1\u85CD\u9580\uFF0C\u9580\u5C31\u6703\u6253\u958B\u3002\u5074\u9580\u9023\u8457\u4E09\u9593\u8239\u8259\u3002\u58D3\u4E0B\u5370\u5237\u6A5F\u3001\u8F49\u52D5\u661F\u8C61\u5100\u3001\u559A\u9192\u66F8\u9801\uFF0C\u96C6\u9F4A\u4E09\u9801\u5C31\u80FD\u8B80\u7B2C\u3007\u671F\u3002","The blue doors open as you approach. Side arches link the cabins. Work the press, turn the orrery and wake the pages to bind issue No. 0."),p("\u85CD\u9580\u53F3\u908A\u7684\u7D05\u6BEF\u6A13\u68AF\u901A\u5F80\u4E0A\u5C64\u3002\u7A7F\u904E\u9418\u5854\u62F1\u5ECA\uFF0C\u5C31\u80FD\u5F9E\u53E6\u4E00\u8237\u4E0B\u6A13\u3002","Take the red stairs to the right of the blue doors. Cross under the clock to find the other stairs.")],["train","railcar",p("\u6D77\u5E95\u591C\u8ECA\u8207\u7D19\u9B5A","Undersea train and paper fish"),p("\u5728\u8239\u5C3E\u7B2C\u3007\u6708\u53F0\u53EB\u8ECA\uFF0C\u9078\u300C\u767B\u4E0A\u591C\u8ECA\u300D\u3002\u9760\u7A97\u5750\u4E0B\u53EF\u4EE5\u63DB\u908A\u3001\u770B\u4E0B\u4E00\u666F\u3002\u5728\u6C34\u69FD\u4E0A\u756B\u5149\uFF0C\u7D19\u9B5A\u6703\u8DDF\u8457\u6E38\u3002\u5206\u4FE1\u684C\u80FD\u5BC4\u4FE1\uFF0C\u56DE\u5230\u9000\u4FE1\u8655\u6536\u4FE1\u3002","Call the train at Platform 0 by the stern and board. Sit by a window, switch sides or skip to the next view. Draw light on the glass to lead the fish. Post a letter at the sorting desk and find the reply at Dead Letters."),ve?p("\u5F9E\u53F3\u4E0A\u89D2\u56DE\u6708\u53F0\u3002\u4FE1\u53EA\u7559\u5728\u904A\u6232\u88E1\u3002","Return to the platform at the top right. Letters stay in the game."):p("\u5750\u4E0B\u5F8C\u6309 F \u63DB\u908A\uFF0CN \u770B\u4E0B\u4E00\u666F\u3002\u6C34\u69FD\u524D\u7528\u65B9\u5411\u9375\u756B\u5149\u3002V \u56DE\u6708\u53F0\u3002\u4FE1\u53EA\u7559\u5728\u904A\u6232\u88E1\u3002","Use F to switch sides, N for the next view. At the aquarium draw with the arrows. V returns to the platform. Letters stay in the game.")],["boat","skiff",p("\u63D0\u71C8\u8247\u8207\u56DB\u65B9\u71C8","Tender and four beacons"),p("\u5728\u8235\u8F2A\u6216\u671B\u9060\u93E1\u65C1\u9078\u300C\u642D\u63D0\u71C8\u8247\u300D\u3002\u822A\u5716\u4E0A\u9078\u4E00\u76DE\u71C8\u5C31\u80FD\u81EA\u52D5\u9760\u8FD1\uFF0C\u62B5\u9054\u5F8C\u89AA\u624B\u9EDE\u71C8\u3002\u56DB\u76DE\u90FD\u4EAE\u6642\uFF0C\u62AC\u982D\u770B\u770B\u3002","Board the tender at the wheel or telescope. Pick a beacon on the chart to sail there, then light it yourself. When all four are lit, look up."),ve?p("\u5DE6\u5074\u5212\u884C\uFF0C\u53F3\u5074\u8F49\u5411\u3002\u9EDE\u53F3\u4E0A\u89D2\u56DE\u8239\u3002","Steer on the left and look on the right. Return to the ship at the top right."):p("WASD \u5212\u884C\uFF0CF \u9818\u822A\u6216\u63A5\u624B\uFF0CE \u9EDE\u71C8\uFF0CV \u56DE\u8239\u3002","Use WASD to steer, F to set a course or take over, E to light a beacon, V to return.")],["crow","raven",p("\u7A7A\u90F5\u4FE1\u9D09\u8207\u7D19\u9B5F","The mail crow and the paper ray"),p("\u5F9E\u9000\u4FE1\u8655\u501F\u4E00\u96D9\u7FC5\u8180\u3002\u5DE6\u53F3\u7E5E\u8239\uFF0C\u4E0A\u4E0B\u5347\u964D\u3002\u559A\u8D77\u7D19\u9B5F\uFF0C\u770B\u5931\u5BC4\u7684\u4FE1\u5728\u6845\u6746\u4E0A\u65B9\u91CD\u805A\u3002","Borrow wings at Dead Letters. Fly left or right to circle, up or down to change height. Call the paper ray to gather the undelivered letters over the mast."),ve?p("\u96D9\u6307\u7E2E\u653E\uFF0C\u9EDE\u53F3\u4E0A\u89D2\u964D\u843D\u3002","Pinch to zoom. Land at the top right."):p("W\u3001S \u5347\u964D\uFF0CA\u3001D \u7E5E\u8239\uFF0CE \u547C\u559A\uFF0CV \u964D\u843D\u3002","W and S change height. A and D circle. E calls the ray. V lands.")],["heart","heart",p("\u5347\u964D\u6A5F\u8207\u9BE8\u5FC3\u6A5F\u95DC\u5BA4","The lift and the whale heart"),p("\u5728\u85CF\u66F8\u5BA4\u62BD\u51FA\u5012\u653E\u7684\u66F8\uFF0C\u642D\u5347\u964D\u6A5F\u3002\u6CBF\u9435\u6A4B\u627E\u5EE2\u7A3F\u7210\u3001\u6F6E\u6C50\u95A5\u548C\u767C\u689D\uFF0C\u555F\u52D5\u6B21\u5E8F\u4E0D\u9650\u3002\u9BE8\u5FC3\u7526\u9192\u5F8C\u9078\u300C\u770B\u5168\u8239\u300D\uFF0C\u5C31\u80FD\u99DB\u5411\u7121\u5B57\u6D77\u3002","Pull the inverted book in the library and take the lift. Follow the iron gallery to the furnace, valve and spring. Start them in any order. When the heart wakes, choose View ship to set sail.")],["crossing","whale",p("\u7121\u5B57\u6D77\u7684\u56DB\u6BB5\u6D77\u5CB8","Four shores of the unwritten sea"),p("\u9BE8\u5FC3\u7526\u9192\u5F8C\uFF0C\u5728\u7532\u677F\u4E0A\u9EDE\u767C\u4EAE\u7684\u5E06\u8239\uFF0C\u5C31\u80FD\u9078\u300C\u99DB\u5411\u7121\u5B57\u6D77\u300D\u3002\u62D6\u66F3\u74B0\u8996\uFF0C\u63DB\u5230\u8239\u9996\u6216\u8CBC\u8FD1\u6D77\u9762\u3002\u6BCF\u6BB5\u6D77\u5CB8\u90FD\u6703\u56DE\u61C9\u9CF4\u7B1B\uFF0C\u518D\u9CF4\u4E00\u6B21\u8B93\u8FF4\u8072\u6563\u53BB\u3002","Wake the whale heart. Back on deck, tap the glowing sailboat and choose Set sail. Drag to look around. Try the bow or sea level. Each shore answers the horn. Sound it again to let the echo fade."),ve?p("\u9EDE\u4E0A\u65B9\u5587\u53ED\u9CF4\u7B1B\uFF0C\u53F3\u4E0A\u89D2\u56DE\u6E2F\u3002","Tap the horn above to hail the shore. Dock at the top right."):(O?p("E \u4E0A\u4E00\u666F\uFF0C","E for the previous view, "):p("E \u505C\u8239\u6216\u7E8C\u822A\uFF0C","E to pause or sail, "))+p("N \u4E0B\u4E00\u666F\uFF0CF \u63DB\u8996\u89D2\uFF0CG \u9CF4\u7B1B\uFF0CV \u56DE\u6E2F\u3002","N to skip ahead, F to change views, G for the horn, V to dock.")],["ticket","stamp",p("\u822A\u5370\u8207\u591C\u822A\u66F8\u7C64","Stamps and bookmarks"),p("\u8239\u7968\u4E0A\u53EF\u4EE5\u627E\u4E0B\u4E00\u679A\u822A\u5370\uFF0C\u4E5F\u80FD\u628A\u7968\u5B58\u6210\u5716\u7247\u3002\u60F3\u4E0B\u6B21\u63A5\u8457\u8D70\uFF0C\u5728\u8239\u7968\u4E2D\u593E\u4E0A\u66F8\u7C64\u3002\u53EA\u5728\u9019\u500B\u700F\u89BD\u5668\u624B\u52D5\u4FDD\u5B58\u3002\u4E0B\u6B21\u9078\u300C\u5F9E\u66F8\u7C64\u7E8C\u822A\u300D\u3002","Open Ticket for a hint to the next stamp or to save a picture. Place a bookmark there to save progress in this browser. Saving is manual. Choose Load voyage on a later visit.")]],n=[];for(let[o,a,i,...s]of t){let r=document.createElement("details"),h=document.createElement("summary");r.dataset.topic=o,h.append(hn(a),i,hn("go")),r.append(h);for(let u of s){let f=document.createElement("p");f.textContent=u,r.append(f)}o===e?(r.open=!0,h.id="currentTopic",n.unshift(r)):n.push(r),r.ontoggle=()=>{r.open&&r.isConnected&&r.parentElement.firstElementChild!==r&&r.scrollIntoView({block:"nearest"})}}v("text").replaceChildren(...n)}function lr(e,t){if(Le(e))return-1;let n=Se(e),o=n?zo(e.x,e.z):Lt(e.x,e.z);for(let a=12;a<t.length;a++){let i=t[a];if(!(i.car||i.engine||i.upper!==n)&&!(a>=18&&o!==(a-18)%3)&&!(a===17&&o!==-1)){if(a===12){if(e.x<-9.28&&Math.abs(e.z-i.z)<1.7)return a}else if(a<17){let s=(e.z-i.z)*Math.sign(i.z);if(s<1.78&&s>-2.65&&Math.abs(e.x-i.x)<1.68)return a}else if(pe(i,e)<(a===17?1.64:1.32))return a}}return-1}function Fa(e){let t=[e("\u653E\u4E00\u76DE\u7D19\u71C8","Float a lantern"),e("\u64E6\u53BB\u5857\u9ED1\u7684\u5B57","Lift the black ink"),e("\u6273\u52D5\u98A8\u95A5","Open the wind valve"),e("\u64A5\u52D5\u9418\u91DD","Set the clock"),e("\u8ABF\u914D\u82B1\u9732","Mix a tincture"),e("\u62C9\u97FF\u82B1\u9593\u98A8\u9234","Ring the wind chimes"),e("\u6311\u4E00\u679A\u925B\u5B57","Choose a woodcut"),e("\u4FEE\u88DC\u661F\u5716","Mend the star chart"),e("\u62BD\u51FA\u5012\u653E\u7684\u66F8","Pull the inverted book"),e("\u8F49\u52D5\u8ABF\u983B\u9215","Tune the receiver"),e("\u9760\u7A97\u5750\u4E0B","Take a seat"),e("\u9935\u4E00\u628A\u788E\u7D19","Feed paper scraps"),e("\u5BC4\u4E00\u5C01\u4FE1","Post a letter")],n=[e("\u6536\u56DE\u71C8\u706B","Recall the lights"),e("\u8B80\u6C92\u6709\u522A\u7BC0\u7684\u4FE1","Read the uncut letter"),e("\u95DC\u4E0A\u98A8\u95A5","Close the wind valve"),e("\u91CD\u64A5\u9418\u91DD","Reset the clock"),e("\u63DB\u4E00\u74F6\u82B1\u9732","Change the tincture"),e("\u9001\u87A2\u706B\u56DE\u82B1\u5ECA","Return the fireflies"),e("\u63DB\u4E00\u679A\u925B\u5B57","Change the woodcut"),e("\u518D\u770B\u661F\u5716","Read the chart"),e("\u628A\u66F8\u653E\u56DE\u53BB","Shelve the book"),e("\u5C0B\u627E\u5225\u7684\u8072\u97F3","Find another voice"),e("\u9760\u7A97\u5750\u4E0B","Take a seat"),e("\u8B93\u9B5A\u7FA4\u6563\u958B","Release the shoal"),e("\u91CD\u5BEB\u4E00\u5C01\u4FE1","Write again")],o={12:[e("\u71C8\u90FD\u9760\u5CB8\u4E86\u3002\u53EA\u6709\u6D77\u9762\u4E0A\u90A3\u4E00\u76DE\uFF0C\u9084\u5728\u547C\u5438\u3002","The lamps return. One light is still breathing."),e("\u6D77\u88E1\u6709\u6771\u897F\u7FFB\u4E86\u8EAB\u3002\u7260\u80CC\u4E0A\u662F\u4E00\u6574\u689D\u71C8\u8857\u3002","Something turns in the water, a street of lights on its back.")],14:[e("\u98A8\u88AB\u6536\u9032\u9285\u7BA1\u3002\u9B5A\u53C8\u7761\u4E86\u3002","The wind is back in its pipes. The carp sleep."),e("\u5E03\u505A\u7684\u9BC9\u9B5A\uFF0C\u501F\u4E86\u4ECA\u665A\u7684\u98A8\u3002","The cloth carp borrow tonight\u2019s wind.")],17:[e("\u7260\u5011\u98DB\u56DE\u4E86\u82B1\u88E1\u3002","The fireflies settle among the flowers."),e("\u4E00\u5C0F\u7FA4\u87A2\u706B\u87F2\u6C7A\u5B9A\u66FF\u4F60\u7167\u8DEF\u3002","A handful of fireflies will light your way.")],20:[e("\u7260\u5011\u6392\u597D\u968A\uFF0C\u8B8A\u56DE\u66F8\u88E1\u7684\u4E00\u884C\u5B57\u3002","They line up, a sentence again."),e("\u9019\u4E00\u9801\u990A\u4E86\u6574\u6574\u4E00\u51AC\u5929\u7684\u7D19\u86FE\u3002","A winter\u2019s worth of paper moths lifts from the page.")],23:[e("\u7D19\u9B5A\u53C8\u6E38\u56DE\u4E86\u6C34\u8349\u88E1\u3002","The paper fish slip back into the reeds."),e("\u5403\u4E0B\u53BB\u7684\u662F\u9017\u9EDE\uFF0C\u5410\u51FA\u4F86\u7684\u662F\u6C23\u6CE1\u3002","They swallow commas and breathe out bubbles.")]},a=new Float32Array(12),i=new Float32Array(12),s=0,r=new Float32Array(4),h=new Set([13,15,16,18,19,21,24]),u=c=>c>22?c-13:c-12,f=c=>c!==22&&!!i[u(c)];function b(c,d){if(s||r[0]||r[1]||r[2]||r[3])for(let m=0;m<4;m++){let A=(m===3?+(s===7):s>>m&1)-r[m];A&&(r[m]+=d?A:Y(A,-c,c*(m===3?.54:1.34)))}for(let m=0;m<a.length;m++){let M=i[m]-a[m];M&&(a[m]+=d?M:Y(M,-c*1.5,c*(m===0?.38:1.25)))}}function w(c,d,m){i[u(c)]=+d,b(0,m)}function x(c,d){return w(c,!f(c),d),o[c][+f(c)]}return{values:a,tools:h,lit:f,tick:b,turn:x,change:w,pressure:r,get engine(){return s},set engine(c){s=c},prompt:c=>(f(c)?n:t)[c-12],companion:!1,mark:-1,posted:0,hour:11,station:0,frequency:83,tincture:0,stars:0}}let no=["M12 50Q18 29 45 41C61 49 70 43 77 34Q69 34 64 22Q77 22 82 29Q88 21 94 20Q94 34 86 40C81 75 36 87 12 58L27 59M12 54C51 64 62 51 71 50Q63 58 59 70M44 61Q43 69 54 76M37 61Q37 70 45 76M29 60Q30 68 38 75M24 49h1M28 34Q24 24 17 28M32 32Q32 20 42 22","M21 74Q28 66 29 53Q19 48 21 35L22 21L34 30Q42 27 50 30L62 20L63 37Q63 48 55 54Q66 67 59 76C79 82 79 60 75 49C71 33 88 34 88 45M25 78H60M33 42h3M48 42h3M31 55Q44 60 54 55M44 59v4M38 69v8M46 69v8M14 45l14 2M59 47l11-2","M50 37Q42 23 35 25M50 37Q58 23 65 25M50 37Q39 43 50 71Q61 43 50 37ZM44 46C7 7 2 43 27 54C12 64 28 84 41 65L46 55M56 46C93 7 98 43 73 54C88 64 72 84 59 65L54 55M27 54L45 52M73 54L55 52M19 40L35 47M81 40L65 47M27 69l8-9M73 69l-8-9M27 74L21 83M73 74L79 83"];function cr(e,t,n,o){function a(s){let r=null,h=1/0;for(let u of e){if(!u||!!u.car!=!!s.car||t.has(u.id))continue;let f=pe(s,u)+(Se(s)===u.upper?0:16);f<h&&(r=u,h=f)}return r}let i=a(n);return i||(n.car?o?a(o):null:e.some(s=>s?.car&&!t.has(s.id))?e[11]:null)}function fr(e,t,n,o,a,i,s,r){e.width=752*2,e.height=414*2;let f=e.getContext("2d");if(!f)return!1;f.scale(2,2);let b=t.every(Boolean),w=b?"#ffe4a3":"#f5e4bc",x=b?"#1d3043":"#183e3a",c="#41665a",d="#a42d22",m=731323,M=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function A(y,S,C,F=1){let j=new Path2D(y);S&&(f.fillStyle=S,f.fill(j)),C&&(f.strokeStyle=C,f.lineWidth=F,f.stroke(j))}function z(y,S,C,F,j){f.fillStyle=j,f.fillRect(y,S,C,F)}function E(y,S,C,F,j,W=1){f.strokeStyle=j,f.lineWidth=W,f.strokeRect(y,S,C,F)}function N(y,S,C,F,j,W=1){f.beginPath(),f.arc(y,S,C,0,Math.PI*2),F&&(f.fillStyle=F,f.fill()),j&&(f.strokeStyle=j,f.lineWidth=W,f.stroke())}function T(y,S,C,F,j,W="center",te=!1,q=490){f.font=(te?"bold ":"")+F+'px Georgia,"Noto Serif CJK TC","Songti TC",serif',f.fillStyle=j,f.textAlign=W,f.fillText(y,S,C,q)}let P=f.createLinearGradient(0,0,752,414);for(let[y,S]of[[0,"#e0c392"],[.31,w],[.74,"#ecdbb5"],[1,"#dbc092"]])P.addColorStop(y,S);z(0,0,752,414,P);for(let y=0;y<7600;y++)z(M()*752,M()*414,M()*3+.25,M()*1.6+.3,y%2?"#76482010":"#fff7e928");for(let y of[0,1]){let S=y?590:16,C=y?146:540;E(S,16,C,382,x,2.5),E(S+5,21,C-10,372,x);for(let F of[S+6,S+C-6])for(let j of[22,392])N(F,j,4,x),N(F,j,1.5,w)}for(let y=0;y<23;y++)z(572,y*18+5,1.5,10,c);f.save(),f.beginPath(),f.rect(29,104,514,178),f.clip(),z(29,104,514,178,x);for(let y=0;y<82;y++)z(29,104+y*2.4,514,.48,"#71928292");for(let y=0;y<270;y++)N(29+514*M(),105+M()*145,M()*.88,w);for(let y of[73,65,54])N(413,182,y,null,"#f9e6b680",.7);N(413,182,50,w);for(let y=0;y<35;y++){let S=M()*510;z(S,139+M()*66,M()*97,.55,"#f7e0aa9e")}for(let y of[181,233,335,359]){let S=y===335?123:145;A("M"+y+" "+S+"q-59 34 -104 18q-48 -18 -79 13",null,"#d5bf8e",1.1),A("M"+y+" "+S+"Q"+(y+25)+" 186 "+(y+97)+" 204",null,"#f2d7a3",.92),z(y,S-4,2,100,w),z(y-8,S+16,18,1,w),z(y-18,S+26,36,1,w),A("M"+y+" "+(S-4)+"h-18l7 4-7 3h18Z",w)}for(let y=0;y<2;y++)for(let S=126+y*8;S<459-y*14;){let C=9+Math.floor(M()*17),F=6+Math.floor((1-Math.abs(S-290)/187)*(18+M()*69)/(1+y)),j=213-F;z(S,j,C,F+3,x),E(S,j,C,F+3,w,.8),M()<.55?A("M"+(S-2)+" "+j+"l"+(C/2+2)+" -10l"+(C/2+2)+" 10Z",x,w):z(S-1,j-3,C+2,1.3,w);for(let W=S+3;W<S+C-2;W+=5)for(let te=j+4;te<210;te+=8)M()>.27&&z(W,te,1.9,4,w);S+=C}A("M270 199V146H266V141H270L284 107L297 141H301V146H297V199Z",x,w,1.4),N(283.5,159,10,w),A("M283 150v9l6 5",null,x,1.6);for(let y=0;y<5;y++)z(272+y*5,176,2,11,w);A("M78 192Q164 220 263 211L449 211L488 205L478 229L447 249H125L100 214Z",x,w,1.8),A("M88 201Q181 231 481 214M102 217Q206 239 476 225M112 229Q171 246 457 240",null,w,1);for(let y=0;y<55;y++)N(135+y*6,222+Math.sin(y/17)*3,1.15,w);for(let y=0;y<9;y++)for(let S=28;S<545;){let C=M()*56+4;z(S,247+y*3+M()*2,C,.8,w),S+=C+3+M()*4}let k=[[61,125],[133,117],[461,133],[509,119]];for(let y of s){let[S,C]=k[y];f.save(),f.translate(S,C),f.rotate([.18,-.22,.27,-.13][y]),N(0,0,10,null,"#f4d49f90",.62),A("M-4-6Q-6-2-4 6H4Q6-2 4-6Z","#ec8247",w,1),z(-3,-5,6,9,"#ffc967"),z(-.86,.5,1.72,3,w),A("M-3 7H3M0 8V10M-1 12H1",null,w,.83),f.restore()}if(s.size===4)for(let y=0;y<24;y++){let S=41+M()*485,C=106+M()*35;z(S,C,1.66,2.7,"#ffa853")}if(f.restore(),E(26,101,520,184,x),T(i("\u672A \u520A \u865F","THE UNPUBLISHED"),39,77,i(43,32),x,"left",!0,330),T(i("\u591C \u822A \u8239 \u7968","NIGHT PASSAGE"),530,56,20,x,"right",!0,151),T("DECK   /   00   \xB7   23:59",530,81,15,c,"right"),T(i("\u5C0F \u5C4B \u5730 \u7A96","CELLAR"),41,321,21,x,"left",!0),A("M184 314H337l-13-4m13 4-13 4",null,x,1.4),r){f.save(),f.translate(259,314);for(let y=0;y<16;y++)f.rotate(Math.PI/8),z(-1.58,-22,3.16,5.4,d);N(0,0,18.7,w,d,2.3),N(0,0,15.2,null,d,.9),A("M0 11C-4 8-12 2-12-4A6.6 6.6 0 0 1 0-7A6.6 6.6 0 0 1 12-4C12 2 4 8 0 11Z",d),A("M-12 0H-5L-2-5L1 5L4-1L7 0H12",null,w,1.44),f.restore()}T(b?i("\u672A \u520A \u865F","THE UNPUBLISHED"):a?i("\u5BC4 \u4FE1 \u65E5","POSTMARKED"):i("\u7B2C \u3007 \u6708 \u53F0","PLATFORM  0"),530,321,21,x,"right",!0,177);for(let y=0;y<t.length;y++){let S=45+y*(480/(t.length-1));N(S,357,6.25,t[y]?x:null,c,.92),t[y]&&N(S,357,2,w)}T("SEREN     /     N\xBA  07",285,384,13,c),T(b?i("\u6B78 \u822A","RETURN"):i("\u55AE \u7A0B","SINGLE"),663,64,22,x,"center",!0),T("VII",663,119,52,x),z(608,136,110,1,x),z(608,140,110,1,x);let V=n<0?2:n,H=n<0?c:d;if(f.save(),f.translate(663,207),f.rotate(-.19),N(0,0,55,null,H,2.4),N(0,0,50,null,H,1),f.translate(-50,-50),f.lineCap="round",A(no[V],null,H,3.15),f.restore(),T(i("\u822A \u5370","VISITED"),663,303,17,x),T(String(t.filter(Boolean).length).padStart(2,"0")+" / "+t.length,663,341,29,x,"center",!0),T(o?i("\u5171 \u4E58 \u5169 \u4F4D","PARTY OF 2"):i("\u65C5 \u5BA2 \u4E00 \u4F4D","PARTY OF 1"),663,377,14,x,"center",!0,116),a&&(f.save(),f.translate(469,237),f.rotate(.09),E(-54,-23,108,46,d,3),E(-50,-19,100,38,d),T(i("\u5DF2 \u5BC4 \u51FA","POSTED"),0,8,23,d,"center",!0,90),f.restore()),b){f.save(),f.translate(80,188),f.rotate(-.18),N(0,0,38,w,d,2.5),N(0,0,34,null,d,1);for(let y=0;y<30;y++)f.rotate(Math.PI/15),z(-.5,29,1,2.25,d);T(i("\u5168 \u5370","ALL"),0,-3,16,d,"center",!0,47),T("N\xBA "+t.length,0,15,14,d,"center",!0,47),f.restore()}f.globalCompositeOperation="destination-out";for(let y=0;y<=414;y+=13.8)for(let S of[0,752])N(S,y,4,x);for(let y of[0,414])N(573,y,9,x);return!0}function hr(e){let t=v("apparatus"),n=v("legend"),o=v("result");t.replaceChildren(),v("auxiliary").replaceChildren(),t.dataset.device=e,o.textContent="";let a=(z,E="",N="",T=t)=>{let P=document.createElement(z);return P.className=E,N&&(P.textContent=N),T.append(P),P};function i(z,E,N=t,T=""){let P=a("button",T,z,N);return P.type="button",P.onclick=E,P}function s(z,E,N,T,P){let k=a("input","dial");return k.type="range",k.min=E,k.max=N,k.value=T,k.setAttribute("aria-label",z),k.oninput=()=>P(+k.value),k}function r(z){le&&fe.touch(z)}function h(z,E,N="paper"){We.add(e),_.change(e,z,O),o.textContent=E,r(N),ct()}function u(z,E){for(let[N,T]of[...z.children].entries())T.setAttribute("aria-pressed",String(E===N))}function f(z,E,N){let T=document.createElementNS("http://www.w3.org/2000/svg","svg");if(T.setAttribute("viewBox",E),T.setAttribute("aria-hidden","true"),N){let P=document.createElementNS(T.namespaceURI,"path");P.setAttribute("d",N),T.append(P)}return z.prepend(T),T}function b(){let z=_.lit(e);n.textContent=p("\u5BE9\u67E5\u8A18\u9304\u3000\u7B2C\u4E03\u6B21\u9000\u4EF6","REJECTION SLIP    /    SEVENTH RETURN");let E=a("article","slip");a("div","office",p("\u5BC4\u5F80\u3000\u660E\u5929\u7684\u6211","TO    /    ME, TOMORROW"),E),a("p","",p("\u51C6\u4E88\u6295\u905E\u3002\u60DF\u6536\u4EF6\u4EBA\u6B04\u9808\u6539\u70BA","Delivery permitted. Please redirect to"),E);let N=a("div","redaction","",E),T=a("strong","",p("\u90A3\u500B\u4ECA\u5929\u9084\u6C92\u7761\u7684\u4F60\u3002","you, still awake today."),N);T.setAttribute("aria-hidden",String(!z)),a("div","approved",p("\u7559 \u5B58","FILED"),E);let P=p("\u76E3\u8996\u5668\u9589\u4E0A\u4E86\u773C\u775B\u3002\u73FE\u5728\uFF0C\u6574\u689D\u8857\u90FD\u770B\u4E0D\u898B\u4F60\u4E86\u3002","The cameras close their eyes. The whole street loses sight of you.");if(z){o.textContent=P;return}let k=a("canvas","blot","",N);k.setAttribute("aria-hidden","true"),k.width=640,k.height=154;let V=i(p("\u63ED\u958B\u5C01\u689D","Peel off the seal"),S,v("auxiliary")),H=k.getContext("2d"),y=new Set;o.textContent=p("\u5728\u58A8\u8DE1\u4E0A\u4F86\u56DE\u64E6\u62ED\uFF0C\u6216\u63ED\u958B\u5C01\u689D\u3002","Rub the ink with a finger or lift the seal.");function S(){_.lit(e)||(k.remove(),V.remove(),T.removeAttribute("aria-hidden"),h(1,P),v("close").focus({preventScroll:!0}))}if(!H){T.style.visibility="hidden",V.onclick=()=>{T.style.visibility="",S()};return}H.fillStyle="#15201e",H.fillRect(0,0,640,154),H.fillStyle="#d1b67713";for(let W=1;W<154;W+=3)H.fillRect(W%17,W,638-W%21,1);H.fillStyle="#ecc488",H.font="24px Georgia,serif",H.textAlign="center",H.fillText("\xD7      V I I      \xD7",320,87),H.globalCompositeOperation="destination-out",H.lineCap="round",H.lineWidth=79;let C,F;function j(W){let te=k.getBoundingClientRect(),q=640*(W.clientX-te.left)/te.width,K=154*(W.clientY-te.top)/te.height;H.beginPath(),H.moveTo(C,F),H.lineTo(q+.1,K),H.stroke();let L=Math.ceil(Math.hypot(q-C,K-F)/12)||1;for(let R=1;R<=L;R++){let D=C+(q-C)*R/L,U=F+(K-F)*R/L;D>=0&&D<640&&U>=0&&U<154&&y.add(Math.floor(D/50))}C=q,F=K,y.size>=9&&S()}k.onpointerdown=W=>{if(!W.isPrimary)return;k.setPointerCapture(W.pointerId);let te=k.getBoundingClientRect();C=640*(W.clientX-te.left)/te.width,F=154*(W.clientY-te.top)/te.height,j(W)},k.onpointermove=W=>{k.hasPointerCapture(W.pointerId)&&j(W)}}function w(){n.textContent=p("\u9078\u4E00\u679A\u925B\u5B57\uFF0C\u5728\u8239\u7968\u4E0A\u84CB\u5370\u3002","Choose a block to print on your ticket.");let z=a("div","blocks"),E=[p("\u6F5B\u9BE8","Whale"),p("\u591C\u8C93","Cat"),p("\u7D19\u86FE","Moth")];for(let[N,T]of E.entries()){let P=i(T,()=>{_.mark=N,u(z,N),h((N+1)/3,p("\u300C"+T+"\u300D\u5370\u597D\u4E86\u3002\u6253\u958B\u822A\u5716\u88E1\u7684\u8239\u7968\u770B\u770B\u3002",T+" printed. Find your ticket in the voyage guide."),"press")},z),k=a("span","die","",P);P.prepend(k),f(k,"0 0 100 100",no[N])}u(z,_.mark),o.textContent=p("\u6CBE\u5230\u6307\u5C16\u7684\u7D05\u8272\uFF0C\u805E\u8D77\u4F86\u50CF\u9435\u3002","The red on your fingers smells of iron.")}function x(){n.textContent=p("\u9EDE\u4EAE\u4E03\u9846\u661F\uFF0C\u628A\u65B7\u7DDA\u7684\u661F\u5EA7\u63A5\u56DE\u53BB\u3002","Light the seven stars to mend the broken line.");let z=a("div","planisphere"),E=fa,N=f(z,"0 0 360 226"),T=p("\u8239\u5916\u591A\u4E86\u4E00\u500B\u661F\u5EA7\u3002\u5B83\u7684\u540D\u5B57\u53EB\u300C\u56DE\u8072\u300D\u3002","A constellation appears above the ship. Its name is Echo."),P=(1<<E.length)-1,k=E.map(([H,y],S)=>{let C=i("",()=>{_.stars&1<<S||(_.stars|=1<<S,V(),_.stars===P?h(1,T,"bell"):r("tick"))},z,"point");return C.style.left=H+"%",C.style.top=y+"%",C.setAttribute("aria-label",p("\u7B2C "+(S+1)+" \u9846\u661F","Star "+(S+1))),C.append(hn("star")),C});function V(){let H=0;N.replaceChildren();for(let[y,S]of k.entries()){let C=!!(_.stars&1<<y);if(S.setAttribute("aria-pressed",String(C)),C&&H++,y===0)continue;let F=document.createElementNS(N.namespaceURI,"line");for(let[j,W]of[E[y-1],E[y]].entries())F.setAttribute("x"+(j+1),W[0]+"%"),F.setAttribute("y"+(j+1),W[1]+"%");C&&_.stars&1<<y-1&&F.setAttribute("class","lit"),N.append(F)}o.textContent=H===7?T:p("\u5DF2\u9EDE\u4EAE ","Lit ")+H+" / 7"}V(),i(p("\u91CD\u65B0\u9023\u7DDA","Trace again"),()=>{_.stars=0,_.change(e,0,O),V(),ct()},v("auxiliary"))}function c(){n.textContent=p("\u9078\u5169\u74F6\u82B1\u9732\uFF0C\u8B93\u73BB\u7483\u7A97\u88E1\u7684\u82B1\u958B\u4E00\u56DE\u3002","Pick two tinctures to coax a flower out of the glass.");let z=a("div","blocks vials"),E=[p("\u971C","Frost"),p("\u66AE","Dusk"),p("\u82D4","Moss")],N=[p("\u85E4\u7D2B\u3002\u662F\u66EC\u4E0D\u5230\u592A\u967D\u7684\u82B1\u3002","Wisteria. It has never seen the sun."),p("\u6C34\u9752\u3002\u6839\u7CFB\u624E\u9032\u6D77\u88E1\u3002","Sea glass. Its roots go down to the sea."),p("\u7425\u73C0\u3002\u871C\u88E1\u51DD\u8457\u4E00\u96BB\u5C0F\u5C0F\u7684\u51AC\u5929\u3002","Amber. A tiny winter is trapped in its honey.")],T=-1;for(let[P,k]of E.entries()){let V=i(k,()=>{if(P===T){T=-1,u(z,-1),o.textContent="";return}if(T===-1){T=P,u(z,P),o.textContent=p("\u518D\u9078\u4E00\u74F6\u3002","Choose one more."),r("glass");return}V.setAttribute("aria-pressed","true"),_.tincture=T+P,T=-1,h(_.tincture/3,N[_.tincture-1],"glass")},z);V.setAttribute("aria-pressed","false");let H=a("span","phial","",V);V.prepend(H)}o.textContent=_.tincture?N[_.tincture-1]:p("\u914D\u65B9\u5BEB\u5728\u7B2C\u4E00\u6735\u82B1\u7684\u80CC\u9762\u3002","The recipe is on the back of the first flower.")}function d(){n.textContent=p("\u64A5\u52D5\u6642\u91DD\uFF0C\u66FF\u8239\u4E0A\u7684\u4EBA\u501F\u4E00\u6BB5\u591C\u8272\u3002","Set the hands to borrow a little night for the ship.");let z=a("div","dialFace");for(let y=0;y<12;y++){let S=y*Math.PI/6,C=a("span","",String(y||12),z);C.style.left=50+39*Math.sin(S)+"%",C.style.top=50-39*Math.cos(S)+"%"}let E=a("div","hand","",z),N=s(p("\u6642\u91DD","Hour"),0,11,_.hour,y=>V(y,!0)),T=a("div","presets"),P=[p("\u5B50\u591C","Midnight"),p("\u62C2\u66C9","Dawn"),p("\u8584\u66AE","Dusk")],k=[p("\u9ED1\u591C\u6380\u8D77\u4E00\u89D2\uFF0C\u9732\u51FA\u4E86\u5E95\u4E0B\u7684\u6975\u5149\u3002","The edge of night lifts to reveal an aurora."),p("\u7A97\u5B50\u4EAE\u8D77\u4F86\u3002\u9084\u6C92\u6709\u4EBA\u80AF\u8D77\u5E8A\u3002","The windows light up. Nobody is ready to wake."),p("\u8239\u958B\u56DE\u4E86\u6628\u5929\u7684\u508D\u665A\u3002","The ship slips back to yesterday evening.")];P.forEach((y,S)=>i(y,()=>V(S*4,!0),T));function V(y,S){N.value=_.hour=y;let C=Math.floor(y/4);E.style.transform="rotate("+y*30+"deg)",u(T,C),N.setAttribute("aria-valuetext",P[C]+" \xB7 "+(y||12)),S?h(1-y/12,k[C],"tick"):o.textContent=_.lit(e)?k[C]:p("\u5B50\u591C\u7684\u5929\u7A7A\u88C2\u4E86\u4E00\u9053\u7E2B\u3002","At midnight the sky splits open.")}V(_.hour,!1),z.onpointerdown=y=>{y.isPrimary&&(z.setPointerCapture(y.pointerId),H(y))},z.onpointermove=y=>{z.hasPointerCapture(y.pointerId)&&H(y)};function H(y){let S=z.getBoundingClientRect(),C=Math.atan2(y.clientX-S.left-S.width/2,S.top+S.height/2-y.clientY),F=(Math.round(C*6/Math.PI)+12)%12;(F!==_.hour||!_.lit(e))&&V(F,!0)}}function m(){n.textContent=p("\u6162\u6162\u8ABF\u983B\uFF0C\u6216\u6309\u4E0B\u9285\u9215\u6536\u807D\u3002","Tune slowly, or press a brass preset.");let z=a("div","shortwave"),E=a("span","needle","",z),N=a("div","readout","",z),T=a("div","presets"),P=[87,98,107],k=[p("\u503C\u73ED\u54E1\u3000\u300C\u5F80\u8239\u9996\u8D70\u3002\u7B2C\u4E00\u8072\u9234\u97FF\uFF0C\u8ACB\u628A\u4FE1\u4EA4\u7D66\u9B5A\u3002\u300D","Watchkeeper   \u201CWalk to the bow. At the first bell, give the fish your letters.\u201D"),p("\u5831\u7AD9\u54E1\u3000\u300C\u7B2C\u4E03\u7BC0\u7684\u65C5\u5BA2\u8ACB\u6CE8\u610F\u3002\u7B2C\u3007\u6708\u53F0\u5728\u8239\u5C3E\uFF0C\u8A18\u5F97\u6309\u9234\u3002\u300D","Conductor   \u201CFor car seven, press the call button on Platform 0 at the stern.\u201D"),p("\u5C0F\u5C4B\u3000\u300C\u5982\u679C\u4F60\u807D\u5F97\u898B\uFF0C\u96E2\u958B\u6642\u5225\u95DC\u71C8\u3002\u9084\u6709\u4E00\u500B\u4F60\u6C92\u56DE\u4F86\u3002\u300D","Cabin   \u201CIf you hear this, leave the light on. One of you is still out there.\u201D")],V=s(p("\u6536\u97F3\u983B\u7387","Frequency"),80,110,_.frequency,y=>H(y,!0));t.insertBefore(V,T),P.forEach(y=>i(y+" MHz",()=>H(y,!0),T));function H(y,S){V.value=_.frequency=y,N.textContent=y.toFixed(1)+" MHz",V.setAttribute("aria-valuetext",N.textContent),E.style.left=(y-80)*100/30+"%";let C=P.findIndex(F=>Math.abs(F-y)<=1);u(T,C),C<0?(o.textContent=p("\u6D77\u6D6A\u8072\u3002\u6709\u4EBA\u632A\u52D5\u4E86\u6905\u5B50\u3002","Surf. Somebody moves a chair."),S&&(_.change(e,0,O),ct())):S?(_.station=C+1,h(_.station/3,k[C],"radio")):o.textContent=k[C]}H(_.frequency,!1)}function M(){n.textContent=p("\u6311\u4E00\u4F4D\u6536\u4FE1\u4EBA\uFF0C\u66FF\u7B2C\u4E03\u5C01\u9000\u4FE1\u5BEB\u4E0B\u6700\u5F8C\u4E00\u53E5\u3002","Choose an addressee to finish the seventh returned letter.");let z=_.posted-1,E=a("article","stationery"),N=a("strong","","",E),T=a("p","","",E);a("div","seal","VII",E);let P=a("div","presets"),k=i(p("\u84CB\u4E0A\u90F5\u6233","Postmark"),()=>{_.posted=z+1,h(1,"","press"),V(z)},v("auxiliary"));function V(H){let y=_.posted===H+1;z=H,u(P,H),E.toggleAttribute("data-posted",y),N.textContent=ho[H].who,T.textContent=ho[H].line,k.disabled=y,k.textContent=y?p("\u5DF2\u5BC4\u51FA","Posted"):p("\u84CB\u4E0A\u90F5\u6233","Postmark"),o.textContent=y?p("\u7532\u677F\u4E0A\u7684\u9000\u4FE1\u8655\u6709\u4E00\u5C01\u56DE\u4FE1\u3002","A reply is waiting at Dead Letters on deck."):p("\u4FE1\u53EA\u5BC4\u5F80\u9019\u6B21\u591C\u822A\u88E1\u7684\u4E16\u754C\u3002","This letter travels only within this voyage.")}ho.forEach(({who:H},y)=>i(H,()=>{V(y),r("paper")},P)),V(Math.max(0,z))}({13:b,15:d,16:c,18:w,19:x,21:m,24:M})[e]()}function ur(){let e=new Float32Array(4),t=new Float32Array(4),n={pose:e,gait:t},o=null,a=[],i=0,s=1,r=f=>({x:f.x,y:f.y,z:f.z,yaw:f.yaw});function h(){o=null,a.length=0,i=0,t.fill(0)}function u(f,b,w,x=ut){let c=a.at(-1);c&&(pe(f,c)>2.2||Math.abs(f.y-c.y)>1.72)&&h();let d=!o;d?(s=1,o=r(f),a.push(r(f)),!w&&Math.hypot(f.x+13.37,f.z+5.6)<3.35&&f.y<15&&(i=.57)):pe(f,c)>.072&&a.push(r(f));let m=a.length-1,M=0;for(;m>0&&M<.65;)M+=pe(a[m],a[m-1]),m--;m>0&&a.splice(0,m);let A=a[0],z=A.yaw,E=Math.cos(z),N=Math.sin(z),T=Le(A);function P(L,R){let D=L.y,U=Math.ceil(pe(L,R)/.137);for(let Z=1;Z<U;Z++){let G=x(L.x+(R.x-L.x)*Z/U,L.z+(R.z-L.z)*Z/U,D);if(G===null||Math.abs(G-D)>.21)return!1;D=G}return Math.abs(R.y-D)<.21}let k;for(let L of[.57*s,.32*s,.16*s,0,-.42*s]){let R=Math.max(0,(T?.93:.58)-M),D=A.x+L*E-R*N,U=A.z+L*N+R*E,Z=x(D,U,T?Mn((D-De)*Math.sign(U),Math.sign(U)):A.y);if(!(Z===null||Math.abs(Z-A.y)>(T?.75:.16))&&x(D+.11*Math.sign(L)*E,U+.11*Math.sign(L)*N,Z)!==null&&!(!P(A,{x:D,y:Z,z:U})||!d&&!P(o,{x:D,y:Z,z:U}))){k={x:D,y:Z,z:U},L&&(s=Math.sign(L));break}}k??=A,T&&d&&(o={...o,...k});let V=d?1:Math.min(1-Math.exp(-14*b),b*8.4/(pe(o,k)||1)),H=o.x+V*(k.x-o.x),y=o.z+V*(k.z-o.z);function S(L,R){let D=T||Le(o)||Le(k),U=D?Mn((L-De)*Math.sign(R),Math.sign(R)):k.y,Z=x(L,R,U);if(Z!==null&&Math.abs(Z-k.y)<(D?1.52:.44))return{x:L,y:Z,z:R}}let C=S(H,y)??S(o.x,y)??S(H,o.z);if((!C||pe(f,C)>1.91)&&(C=k),pe(f,C)<.41){let L=Math.atan2(C.z-f.z,C.x-f.x);for(let R of[0,.55*s,-.55*s,1.1*s,-1.1*s]){let D=S(f.x+.414*Math.cos(L+R),f.z+.414*Math.sin(L+R));if(D){C=D;break}}}let F=Math.max(.12,9*b);if(!d&&pe(o,C)>F&&pe(f,o)<1.76){let L=F/pe(o,C);C=S(o.x+(C.x-o.x)*L,o.z+(C.z-o.z)*L)??C}let j=pe(o,C),W=Math.atan2(f.x-C.x,C.z-f.z),te=j>.015&&!d?Math.atan2(C.x-o.x,o.z-C.z):W,q=o.yaw+Ce(te,o.yaw)*(d||w?1:1-Math.exp(-9*b));o={...C,yaw:q};let K=w||d?0:Nt(j/Math.max(1e-4,b*2.2));if(t[0]=(t[0]+j*8.8)%(2*Math.PI),t[1]+=w?-t[1]:(K-t[1])*V,t[2]=Y(Ce(W,q),-.78,.78),t[3]=w?1:Nt(1-t[1]),e[0]=o.x,e[1]=Sn(o),e[2]=o.z,e[3]=q,i){i=w?0:Math.max(0,i-b);let L=i/.57;e[0]+=(-12.07-e[0])*L,e[1]+=(He(-13.37)+.99-e[1])*L+.47*Math.sin(L*Math.PI),e[2]+=(-5.39-e[2])*L,e[3]+=Ce(Math.atan2(o.x+12.07,-5.39-o.z),q)*L}return n}return{reset:h,followTrail:u}}function dr(e){function t(n,o,a,i,s,r){return{id:n,x:0,y:0,z:o,face:a,name:e(i,s),icon:r,upper:!1,car:!0}}return[t(22,7.5,-Math.PI/2,"\u89C0\u666F\u5EA7","Window seat","train"),t(23,0,Math.PI/2,"\u7D19\u9B5A\u6C34\u69FD","Paper fish","whale"),t(24,-8.46,0,"\u5206\u4FE1\u684C","Sorting desk","mail")]}function pr(){return{x:0,y:0,z:9.88,view:0,yaw:0,distance:4.35,tilt:0,step:0,gait:0,car:!0,seated:!1,side:-1,look:0,pitch:0,zoom:1,journey:0,pause:0}}let _a=[0,17.25,29.31,55.23];function gr(e){return _a.find(t=>t>e+.36)??0}function vr(e){return Math.abs(e.z-7.5)<1.86?22:Math.abs(e.z)<1.77&&e.x>-.77?23:e.z<-7.51?24:-1}function En(e,t){if(t>10.64||t<-9.38)return null;let n=Math.abs(e);return n>2.51||t>9.3&&n>1.83||t>=5.6&&t<=9.4&&n>1.046||Math.abs(t)<1.96&&(e>1.42||e<-1.85)||Math.abs(t+7.5)<2.08&&n>1.55||Math.abs(Math.abs(t)-3.75)<1.86&&n>2.06?null:0}function mr(e,t,n){En(e.x+t,e.z)!==null&&(e.x+=t),En(e.x,e.z+n)!==null&&(e.z+=n)}function yr(e,t){return t.car?[{x:e.x,y:0,z:e.z},{x:0,y:0,z:e.z},t]:null}function xr(e,t){let n=$((1.12-t)/.65);if(e.seated){let i=[1.25*e.side,1.65,7.5],s=e.side*Math.PI/2+e.look;return[i,[i[0]+Math.sin(s),i[1]+e.pitch,i[2]-Math.cos(s)],(59+16*n)*e.zoom]}let o=Y(e.distance*.754,2.22,3.72),a=Y(1.87+o*e.tilt,.69,2.97);return[[e.x-Math.sin(e.view)*o,a,e.z+Math.cos(e.view)*o],[e.x,1.08,e.z],66+n*17]}function br(e){return[{who:e("\u7D66\u4ECA\u5929\u7684\u6211","To me, today"),line:e("\u660E\u5929\u5148\u5225\u4F86\u3002\u4ECA\u5929\u7684\u6211\u9084\u6C92\u756B\u5B8C\u3002","Tomorrow can wait. I haven\u2019t finished drawing today."),reply:e(`\u4FE1\u7BB1\u88E1\u662F\u4E00\u5C0F\u622A\u925B\u7B46\uFF0C\u63E1\u904E\u7684\u5730\u65B9\u5149\u4EAE\u5F97\u50CF\u9EC3\u9285\u3002

\u7D19\u689D\u4E0A\u6709\u4E00\u884C\u5B57\u3002\u300C\u9019\u6B21\u6211\u7B49\u4F60\u3002\u300D`,`A stub of pencil lies inside. Where a hand held it, the lacquer shines like brass.

One line on a slip of paper. \u201CThis time I\u2019ll wait for you.\u201D`)},{who:e("\u7D66\u8336\u5C4B\u7684\u8C93","To the tea cat"),line:e("\u56DE\u7A0B\u7684\u90A3\u4E00\u73ED\uFF0C\u7A97\u908A\u7559\u7D66\u4F60\u3002","On the way back, the window seat is yours."),reply:e(`\u4FE1\u5C01\u88E1\u6709\u5169\u5F35\u9760\u7A97\u7684\u8ECA\u7968\u3002\u4E00\u5F35\u6574\u9F4A\u5730\u5C0D\u647A\uFF0C\u53E6\u4E00\u5F35\u7684\u908A\u89D2\u5168\u662F\u9F52\u5370\u3002

\u5169\u5F35\u8ECA\u7968\u90FD\u6C92\u6709\u65E5\u671F\u3002`,`Two window seats. One ticket neatly folded, the other nibbled around the edges.

Neither bears a date.`)},{who:e("\u7D66\u7DA0\u8272\u5C0F\u5C4B","To the green cabin"),line:e("\u665A\u4E00\u9EDE\u56DE\u4F86\u3002\u8ACB\u66FF\u6211\u7559\u4E00\u76DE\u71C8\u3002","I\u2019ll be late. Please leave a lamp on for me."),reply:e(`\u6253\u958B\u4FE1\u5C01\uFF0C\u4E00\u5C0F\u7247\u6696\u9EC3\u7684\u5149\u843D\u5728\u624B\u5FC3\u3002

\u80CC\u9762\u5BEB\u8457\u300C\u9470\u5319\u5728\u8001\u5730\u65B9\u3002\u5225\u8E29\u5230\u7B2C\u4E09\u584A\u5730\u677F\uFF0C\u6703\u5435\u9192\u6574\u7247\u6D77\u3002\u300D`,`As the flap opens, a square of lamplight falls into your palm.

On the back, \u201CThe key is in the usual place. Mind the third floorboard. You\u2019ll wake the whole sea.\u201D`)}]}function wr(e){let t=(n,o,a,i,s,r,h)=>({id:n,x:o,y:0,z:a,face:i,name:e(s,r),upper:!1,engine:!0,icon:h});return[t(25,-5.09,.05,-Math.PI/2,"\u5EE2\u7A3F\u7210","Scrap furnace","flame"),t(26,5.09,.05,Math.PI/2,"\u6F6E\u6C50\u95A5","Tide valve","wheel"),t(27,0,-6.52,Math.PI,"\u9BE8\u5FC3\u767C\u689D","Heart spring","heart")]}function Mr(){return{engine:!0,x:0,y:0,z:9.78,yaw:0,view:0,tilt:0,distance:4.37,step:0,gait:0}}function Qa(e,t,n){return e===0?n>=4.89:e===1?t<=-3.64:e===2?n<=-4.89:t>=3.64}function Cn(e,t){return Math.abs(e)>5.88||Math.abs(t)>10.77?null:Math.abs(e)>=3.64||Math.abs(t)>=4.89?0:null}function kr(e,t,n){Cn(e.x+t,e.z)===0&&(e.x+=t),Cn(e.x,e.z+n)===0&&(e.z+=n)}function zr(e,t){if(!t.engine)return null;let n={x:e.x,z:e.z,y:0},o=[[-5,6.34],[-5,-6.34],[5,-6.34],[5,6.34]],a=null,i=1/0;for(let s=0;s<4;s++)if(Qa(s,e.x,e.z)){for(let r=0;r<4;r++)if(Qa(r,t.x,t.z))for(let h of[1,-1]){let u=[n];for(let b=s;b!==r;b=(b+4+h)%4){let[w,x]=o[h===1?b:(b+3)%4];u.push({x:w,y:0,z:x})}u.push(t);let f=Co(u);f<i&&(i=f,a=u)}}return a}let oo=28;function Pr(e){return e.z>9.98&&Math.abs(e.x)<1.34?oo:Math.abs(e.z-.05)<1.86&&Math.abs(e.x)>3.75?e.x<0?25:26:Math.hypot(e.x,e.z+5.42)<2.28?27:-1}function Ar(e,t){let n=Y(e.distance*.96,2.59,5.62),o=Y(2.37+n*e.tilt,.73,5.18),a=1.7+.64*$((e.z-4.9)/4.8);return[[e.x-Math.sin(e.view)*n,o,e.z+Math.cos(e.view)*n],[e.x,a,e.z],64+16*$((1.27-t)/.817)]}function Ua(e){return(e&1)+(e>>1&1)+(e>>2&1)}function Io(){let e=Ua(_.engine);return p("\u9BE8\u5FC3\u6A5F\u95DC\u5BA4\u3000\xB7\u3000","Whale heart   \xB7   ")+e+" / 3"}function Sr(){let e=Pr(g),t=e===oo?p("\u5347\u964D\u6A5F","Lift"):e<0?Io():rt[e].name;v("place").textContent!==t&&(v("place").textContent=t,ye.toggleAttribute("data-inside",!0),ye.toggleAttribute("data-stop",e>=0)),Xo(e)}function Tr(e){if(e===oo)return p("\u642D\u5347\u964D\u6A5F\u56DE\u85CF\u66F8\u5BA4","Ride up to the library");let t=e-25;return _.engine&1<<t?[p("\u6536\u8D77\u7210\u706B","Bank the fire"),p("\u95DC\u4E0A\u6F6E\u6C50\u95A5","Close the valve"),p("\u9B06\u958B\u767C\u689D","Release the spring")][t]:[p("\u6295\u5165\u4E00\u9801\u5EE2\u7A3F","Feed the fire"),p("\u5F15\u6D77\u6C34\u5165\u8259","Open the valve"),p("\u4E0A\u7DCA\u9BE8\u5FC3\u767C\u689D","Wind the spring")][t]}function qr(e){let t=e-25;_.engine^=1<<t;let n=_.engine===7,o=_.engine&1<<t;_.tick(0,O),le&&fe.touch(["paper","water","gear"][t]),xe(n?p("\u9BE8\u5FC3\u8DF3\u4E86\u4E00\u4E0B\u3002\u5230\u300C\u770B\u5168\u8239\u300D\uFF0C\u5C31\u80FD\u555F\u822A\u3002","A heartbeat. Choose View ship to set sail."):(o?[p("\u7D19\u7070\u5F80\u4E0A\u98C4\u3002\u6C92\u5BEB\u5B8C\u7684\u53E5\u5B50\u71D2\u5F97\u6700\u4EAE\u3002","Ash drifts upwards. Unfinished sentences burn brightest."),p("\u6D77\u6C34\u5728\u7BA1\u88E1\u9006\u6D41\u3002","The tide runs backwards through the pipes."),p("\u767C\u689D\u7E43\u7DCA\uFF0C\u9396\u93C8\u5F80\u4E0A\u63D0\u4E86\u4E00\u5BF8\u3002","The spring tightens. The chains pull up an inch.")][t]+"\u3000\xB7\u3000":"")+Io()),ct(),ee()}let Ba=new Float32Array([19.78,He(19.78)+3.24,6.471,Math.PI+.61,0,0,0,.73]);function Lr(){return{air:!0,view:-.143,rise:.22,tilt:0,distance:1,step:0,gait:0,bank:0,climb:0,x:0,y:35,z:44,yaw:0,summoned:!1,unfold:0,circle:!1,bird:new Float32Array(8)}}function Ro(e,t,n,o,a,i){let s=Math.min(.24,t),r=a?1.51:1;(n||o)&&(e.circle=!1);let h=i?1:1-Math.exp(-8.4*s);e.bank+=(n-e.bank)*h,e.climb+=(o-e.climb)*h,e.view=(e.view+s*(n*.91*r+(e.circle?.096:0)))%nn,e.rise=Y(e.rise+s*o*.34*r,0,1);let u=e.summoned?1:0;e.unfold=i?u:e.unfold+Y(u-e.unfold,-s*.585,s*.385)}function Nr(e,t){let n=$(e.unfold),o=e.view,a=e.rise,i=$((1.12-t)/.69),s=Math.sin(o),r=Math.cos(o),h=1+i*.24,u=[-4+s*(68+17*a+8*n)*h,18.5+83*a+5*n,r*(42+19*a+15*n)*h],f=[-4+s*(18-14*n),18+a*18+(49-a*18)*n+e.tilt*18,0],b=Je(Ze(f,u)),w=at(Je(at(b,$n)),b),x=(53+24*i)*e.distance,c=(4.4+.74*i)/e.distance,d=Re(Re(u,Ge(b,c)),Ge(w,-.455*c*Math.tan(x*Math.PI/360)));return e.x=d[0],e.y=d[1],e.z=d[2],e.yaw=Math.atan2(b[0],-b[2]),e.bird.set([e.x,e.y,e.z,e.yaw,-e.bank*.54,Math.asin(b[1])+e.climb*.22,1,.98]),[u,f,x]}function un(){let e=g;v("act").hidden=v("alt").hidden=!1,v("act").setAttribute("aria-haspopup","false"),v("act").textContent=(ve?"":"E\u3000")+(e.summoned?p("\u8B93\u7D19\u9B5F\u6563\u958B","Release the ray"):p("\u559A\u8D77\u7D19\u9B5F","Call the paper ray")),v("alt").textContent=(ve?"":"F\u3000")+(O?p("\u63DB\u500B\u65B9\u4F4D","Next bearing"):e.circle?p("\u505C\u5728\u9019\u88E1","Hold this view"):p("\u4E58\u98A8\u76E4\u65CB","Circle the ship"))}function Er(e,t,n,o){let a=g,i=a.circle;Ro(a,e,t,n,o,O),i!==a.circle&&un()}function In(){g?.air&&g.circle&&(g.circle=!1,un())}function Cr(){O?g.view=(g.view+Math.PI/4)%nn:g.circle=!g.circle,un(),ee()}function Ir(){let e=g;e.summoned=!e.summoned,e.tilt=0,e.distance=1,Ro(e,0,0,0,!1,O),un(),le&&fe.touch("paper"),xe(e.summoned?p("\u5BC4\u4E0D\u5230\u7684\u4FE1\uFF0C\u5B78\u6703\u4E86\u4E00\u8D77\u6E38\u6CF3\u3002","The letters that never arrived learned to swim together."):p("\u6536\u4EF6\u4EBA\u90A3\u4E00\u6B04\uFF0C\u53C8\u7A7A\u4E86\u4E0B\u4F86\u3002","The line for the address is blank again.")),ee()}let ao=320,io=ao*4;function Rr(e){return{crossing:!0,x:0,y:0,z:0,yaw:0,step:0,gait:0,distance:1,view:.373,height:.1,drifting:!e,speed:e?0:1,mile:0,lens:0,chapter:0,answering:0,voices:new Float32Array(4)}}function Ga(e){return Math.floor(e.mile/ao+.5)%4}function Hr(e,t){e.chapter=(Ga(e)+t+4)%4,e.mile=ao*e.chapter}function Ho(e,t,n){let o=Math.min(t,.5);for(let i=0;i<e.voices.length;i++){let s=e.answering>>i&1,r=s?.87*o:1.29*o;e.voices[i]=n?s:e.voices[i]+Y(s-e.voices[i],-r,r)}if(n){e.drifting=!1,e.speed=0;return}let a=+e.drifting;e.speed+=Y(a-e.speed,-o*1.55,o*.81),e.mile=(e.mile+o*10*e.speed)%io}function Vr(e,t){e.lens=t,e.view=[.373,.14,.36][t],e.height=[.1,.162,.158][t],e.distance=1}function Wa(e,t,n){e.view=(e.view+t)%nn,e.height=Y(e.height+n,...e.lens===0?[0,1]:[-.59,1.23])}function Dr(e,t){if(!e.lens){let s=Math.sin(e.view),r=Math.cos(e.view),h=e.height,u=[-4-137*s,4.5+111*h,133*r],f=[-5-8*s*s,27+7*h,0],b=Math.max(.348,.48/t)*e.distance;return[u,f,2*Math.atan(Math.min(1.45,b))*180/Math.PI]}let n=e.lens===1?[-49.9,24.8,14.8]:[64.5,3.78,19.6],o=e.view-(e.lens===2?Math.PI/2:0),a=Math.cos(e.height),i=(e.lens===1?63:69)+17*$((1.1-t)/.69);return[n,Re(n,[a*Math.sin(o),Math.sin(e.height),-a*Math.cos(o)]),i*e.distance]}function ro(){let e=g,t=[p("\u6F6E\u6C50\u66F8\u5854","The drowned stacks"),p("\u9006\u6F6E\u9CE5\u5C45","Gates of the tide"),p("\u5012\u61F8\u5EAD\u5712","Hanging gardens"),p("\u9BE8\u843D\u661F\u74B0","The whalefall")][e.chapter];v("place").textContent="0"+(e.chapter+1)+"\u3000"+t;let n=v("salute");n.title=p("\u9CF4\u7B1B\u547C\u559A","Sound the horn at ")+t,n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(!!(e.answering&1<<e.chapter)))}function $a(){let e=g;if(!Ae()||!e.crossing||ne.open)return;e.answering^=1<<e.chapter,le&&fe.touch("horn");let t=[p("\u6BCF\u4E00\u6247\u7A97\uFF0C\u90FD\u6709\u4EBA\u8B80\u5230\u4E86\u6700\u5F8C\u4E00\u9801\u3002","A reader at every window turns the last page."),p("\u9418\u5012\u8457\u8D70\u3002\u6709\u4EBA\u60F3\u91CD\u904E\u90A3\u4E00\u5206\u9418\u3002","The clock runs backwards. Someone needed that minute again."),p("\u6A39\u6839\u671D\u5929\uFF0C\u82B1\u537B\u8A18\u5F97\u6D77\u7684\u65B9\u5411\u3002","Roots reach for the sky. Blossoms remember the sea."),p("\u9BE8\u9B5A\u8A18\u8D77\u4E86\u81EA\u5DF1\u767C\u5149\u7684\u6642\u5019\u3002","The whale remembers how to shine.")];xe(e.answering&1<<e.chapter?t[e.chapter]:p("\u8FF4\u8072\u6F38\u9060\u3002","The echo fades.")),Ho(e,0,O),ro(),ee()}function so(){let e=g;v("act").hidden=v("alt").hidden=!1,v("act").setAttribute("aria-haspopup","false"),v("act").textContent=(ve?"":"E\u3000")+(O?p("\u4E0A\u4E00\u666F","Previous"):e.drifting?p("\u505C\u8239","Pause"):p("\u7E8C\u822A","Sail on")),v("alt").textContent=(ve?"":"F\u3000")+[p("\u4E0A\u8239\u9996","Bow view"),p("\u8CBC\u6D77\u9762","Sea level"),p("\u770B\u5168\u8239","Full ship")][e.lens],ro()}function Fr(){Vr(g,(g.lens+1)%3),so(),pt(),ee()}function Oa(e){Hr(g,e),ro(),le&&fe.touch("tick"),pt(),ee()}function _r(){if(O)return Oa(-1);g.drifting=!g.drifting,le&&fe.touch("gear"),so(),ee()}function Qr(e,t,n,o){let a=g;(t||n)&&Wa(a,e*.87*t,e*n*.46),o&&Kt(Math.exp(-o*e*.73)),Ho(a,e,O);let i=Ga(a);a.chapter!==i&&(a.chapter=i,ro())}function Ur(e,t){return(e-t*ao+io*1.5)%io-io*.5}function Br(e,t,n,o,a){l.bindVertexArray(e.vao);for(let[i,s,r,h,u]of e.details){let f=Ur(n.mile,i-90);dt(h,[o[0]-f,o[1],o[2]],a)||(l.uniform1i(t.part,i),l.uniform1f(t.drift,f),l.uniform1f(t.hailed,$(n.voices[i-90])),u&&l.uniform2fv(t.pivot,u),l.drawElements(l.TRIANGLES,r,l.UNSIGNED_INT,s*4))}}function Gr(){let o=new Float32Array([0,1.641,1,0]),a=new Float32Array(68),i=new Float32Array(128),s=0,r=0,h=1.641;for(let m=0;m<17;m++){let M=2.39996*(m+1);a.set([1.03*Math.sin(M),1.641+.415*Math.cos(M*1.68),M,2.04+.68*(m*7%17)/17],m*4)}function u(m){return Y(1.714/m,1.194,2.154)}function f(m,M=0,A=0,z=1){return[[-.092,1.641+A,M],[1.828,1.641+A,M],Math.atan(u(m)*z/(1.828- -.092))*360/Math.PI]}function b(m,M){r=m,h=M,i[s]=m,i[s+1]=M,i[s+2]=1,i[s+3]=o[3],s=(s+4)%i.length}function w(m,M,A,z){let E=Math.max(.16,Math.min(1.31,u(A)*A-.107));m=Y(m,-E,E),M=Y(M,1.04,2.268);let N=m-r,T=M-h,P=Math.hypot(N,T);if(z)b(m,M);else if(m!==o[0]||M!==o[1]){let k=Math.min(32,Math.floor(P/.036));for(let V=k-1;V>=0;V--)b(m-N*V/k,M-T*V/k)}o[0]=m,o[1]=M}function x(m,M,A,z,E){let N=A/z,T=u(N);w((2*m-A)*T/z,1.641+(1-2*M/z)*T,N,E)}function c(m,M,A,z=0,E=0){let N=z*Math.min(m,.13)*1.22,T=E*Math.min(m,.13)*.98;w(o[0]+N,o[1]+T,A,!1);for(let k=2;k<i.length;k+=4)!M&&i[k]>0&&(i[k]=Math.max(0,i[k]-m*.38));let P=M?0:Math.min(m,.21);o[2]=(o[2]+P)%(Math.PI*20);for(let k=0;k<17;k++){let V=k*4,H=.14+.632*(k/16),y=2.39996*(k+1)+(k%2?1:-1)*o[2]*(1+k%5*.3),S=Y(o[0]*.88,-1.27+H,1.27-H),C=Y(o[1],1.121+H*.55,2.169-H*.55),F=S+H*Math.cos(y),j=C+H*.55*Math.sin(y),W=F-a[V],te=j-a[V+1],q=M?1:1-Math.exp(-P*(7.55-.29*k));a[V]+=q*W,a[V+1]+=q*te;let L=(M?Math.atan2(o[1]-j,F-o[0]):Math.hypot(W,te)>.003?Math.atan2(te,-W):a[V+2])-a[V+2];a[V+2]+=Math.atan2(Math.sin(L),Math.cos(L))*(M?1:1-Math.exp(-P*9.24))}}function d(){o[3]=(o[3]+1)%3,b(o[0],o[1])}return{fish:a,trail:i,lure:o,step:c,point:x,camera:f,color:d}}function Wr(e){return{crossing:{mode:"crossing",create:()=>Rr(O),sound:"water",boarding:e("\u8D77\u9328\u3000\xB7\u3000\u7121\u5B57\u6D77","Weighing anchor   \xB7   The unwritten sea"),stay:e("\u7559\u5728\u6E2F\u5167","Stay in port"),retry:e("\u9047\u4E0A\u9006\u6F6E\uFF0C\u7B49\u4E00\u7B49\u518D\u555F\u822A\u3002","The tide is against us. Try setting sail again in a moment."),leave:e("\u56DE\u5230\u51FA\u767C\u8655","Back to port"),short:e("\u56DE\u6E2F","Dock")},sky:{mode:"air",create:Lr,sound:"paper",boarding:e("\u7A7A\u90F5\u8D77\u98DB\u3000\xB7\u3000\u9000\u4FE1\u8655","Taking wing   \xB7   Dead Letters"),stay:e("\u7559\u5728\u9000\u4FE1\u8655","Stay by the letter box"),retry:e("\u9006\u98A8\u592A\u5F37\u3002\u7559\u5728\u4FE1\u7BB1\u908A\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","Headwinds. Try again at the letter box."),leave:e("\u56DE\u5230\u9000\u4FE1\u8655","Back to the letter box"),short:e("\u964D\u843D","Land")},heart:{mode:"play",create:Mr,sound:"gear",boarding:e("\u5347\u964D\u6A5F\u5F80\u4E0B\u3000\xB7\u3000\u9BE8\u5FC3\u6A5F\u95DC\u5BA4","Descending   \xB7   Whale heart"),stay:e("\u7559\u5728\u85CF\u66F8\u5BA4","Stay in the library"),retry:e("\u5347\u964D\u6A5F\u505C\u4E86\u3002\u8ACB\u56DE\u66F8\u67B6\u65C1\u91CD\u8A66\u3002","Lift stalled. Try again at the shelves."),leave:e("\u8FD4\u56DE\u85CF\u66F8\u5BA4","Return to the library"),short:e("\u4E0A\u6A13","Library"),chart:e("\u56DE\u5230\u85CF\u66F8\u5BA4","Back to the library")},harbour:{mode:"sea",create:ns,sound:"water",boarding:e("\u653E\u4E0B\u63D0\u71C8\u8247\u3000\xB7\u3000\u5916\u6E2F","Lowering the tender   \xB7   Outer harbour"),stay:e("\u7559\u5728\u8239\u4E0A","Stay aboard"),retry:e("\u6F6E\u4F4D\u4E0D\u7A69\uFF0C\u7A0D\u5F8C\u518D\u4E0B\u6C34\u3002","The water is rough. Try launching again in a moment."),leave:e("\u56DE\u5230\u672A\u520A\u865F","Return to the ship"),short:e("\u56DE\u8239","Return"),chart:e("\u56DE\u5230\u8239\u4E0A","Back to the ship")},train:{mode:"play",create:pr,sound:"carriage",boarding:e("\u9A57\u7968\u4E2D\u3000\xB7\u3000\u7B2C\u4E03\u7BC0\u8ECA\u5EC2","Checking your ticket   \xB7   Car VII"),stay:e("\u7559\u5728\u6708\u53F0","Stay on the platform"),retry:e("\u8ECA\u9580\u66AB\u6642\u6253\u4E0D\u958B\u3002\u53EF\u4EE5\u7559\u5728\u6708\u53F0\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","The door is stuck. You can try again from the platform."),leave:e("\u8FD4\u56DE\u7B2C\u3007\u6708\u53F0","Return to Platform 0"),short:e("\u56DE\u6708\u53F0","Platform"),chart:e("\u56DE\u5230\u6708\u53F0","Back to platform")}}}function ja(){return g.engine?pn.heart:g.launch?pn.harbour:g.air?pn.sky:g.crossing?pn.crossing:pn.train}let we=null,Bt=null,lo=null;function pt(){lo?.cancel(),O||(lo=ge.animate?.([{opacity:.18},{opacity:1}],{duration:350,easing:"ease-out"}))}function Rn(){Bt&&(Bt.abort(),Bt=null,v("turnstile").close(),Fe&&Gn())}async function Hn(e){let t=e==="harbour",n=e==="heart",o=e==="sky",a=e==="crossing";if(a&&_.engine!==7||!Ae()||we||e==="train"&&!ke.train||n&&!_.lit(20))return;se.sleep(),bn();let i=Bt=new AbortController,s=()=>i.abort();Q.addEventListener("abort",s,{once:!0}),v("turnstile").toggleAttribute("data-water",t||a),v("turnstile").toggleAttribute("data-engine",n),v("turnstile").toggleAttribute("data-air",o);let r=pn[e];v("boarding").textContent=r.boarding,v("stay").textContent=r.stay,v("turnstile").showModal(),le&&fe.touch(r.sound);try{if(await Ia(i.signal,e),i.signal.aborted||!Fe)return;we=g,gt.reset(),g=r.create(),I==="scope"&&Me.reset(),t?ai(g,$t,_.companion):!o&&!a&&_.companion&&(g.buddy=gt.followTrail(g,0,O,n?Cn:En)),X=!1,I=r.mode,Bt=null,v("turnstile").close(),pt(),Xe(),a?xe(ve?p("\u62D6\u66F3\u74B0\u8996\uFF0C\u96D9\u6307\u7E2E\u653E\u3002\u9EDE\u5587\u53ED\uFF0C\u5411\u5CB8\u4E0A\u9CF4\u7B1B\u3002","Drag to look around. Pinch to zoom. Tap the horn to hail the shore."):p("\u62D6\u66F3\u74B0\u8996\u3000\xB7\u3000G \u9CF4\u7B1B\u3000\xB7\u3000F \u63DB\u8996\u89D2\u3000\xB7\u3000N \u4E0B\u4E00\u666F","Drag to orbit \xB7 G to sound the horn \xB7 F for views \xB7 N for the next island")):o?xe(ve?p("\u4E0A\u4E0B\u5347\u964D\uFF0C\u5DE6\u53F3\u7E5E\u8239\u3002\u96D9\u6307\u958B\u5408\u62C9\u8FD1\u98A8\u666F\u3002","Up and down to climb or descend. Left and right to circle. Pinch to zoom."):p("W S \u5347\u964D\u3000\xB7\u3000A D \u7E5E\u8239\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E","W S to climb and descend \xB7 A D to circle \xB7 Scroll to zoom")):n?xe(_.engine===7?p("\u4F60\u56DE\u4F86\u6642\uFF0C\u7260\u9084\u9192\u8457\u3002","Still awake, waiting for you."):p("\u6CBF\u8457\u9435\u6A4B\uFF0C\u627E\u56DE\u9BE8\u5FC3\u7684\u7210\u706B\u3001\u6F6E\u6C34\u548C\u767C\u689D\u3002","Follow the gallery to the furnace, valve and spring.")):t||xe(p("\u7B2C\u4E03\u7BC0\u8ECA\u5EC2\u3000\xB7\u3000\u524D\u65B9\u6709\u7A7A\u7684\u9760\u7A97\u5EA7\u4F4D\u3002","Car VII   \xB7   There\u2019s a free window seat just ahead."))}catch{i.signal.aborted||(Rn(),xe(r.retry))}finally{Q.removeEventListener("abort",s)}}function kt(){if(!we)return;he.open&&he.close(),se.sleep(),gt.reset();let e=!!g.launch,t=!!g.engine,n=!!g.air,o=!!g.crossing,a=ja();g=we,we=null,I="play",X=!1,_.companion&&(g.buddy=gt.followTrail(g,0,O)),le&&fe.touch(a.sound),pt(),Xe(),!(n||o)&&(t?_.engine===7&&xe(p("\u8173\u4E0B\u50B3\u4F86\u8F15\u8F15\u7684\u9707\u52D5\u3002\u9EDE\u4E0A\u65B9\u767C\u4EAE\u7684\u5E06\u8239\uFF0C\u6E96\u5099\u555F\u822A\u3002","The floor stirs. Tap the glowing sailboat above to prepare for departure.")):e&&de.lit.size===4?xe(p("\u56DB\u76DE\u71C8\u90FD\u56DE\u4E86\u4FE1\u3002\u9EDE\u4E0A\u65B9\u7684\u5E06\u8239\uFF0C\u770B\u770B\u5929\u4E0A\u3002","All four lights have answered. Tap the sailboat above to see the sky.")):!e&&_.posted&&xe(p("\u9000\u4FE1\u8655\u7684\u4FE1\u7BB1\u88E1\uFF0C\u591A\u4E86\u4E00\u5C01\u5BEB\u7D66\u4F60\u7684\u4FE1\u3002","A letter is waiting at Dead Letters.")))}function Za(e){let t=g;t.side=e,t.pitch=0,t.look=0,t.zoom=1,t.journey=0,t.pause=3.4,t.caption=null,pt(),Vo(),ee()}function Vo(){let e=_a.findIndex(n=>Math.abs(n-g.journey)<2.66);if(g.caption===e&&g.windowSide===g.side)return;g.caption=e,g.windowSide=g.side;let t=e<0?p("\u6D77\u5E95\u7DDA","Undersea line"):g.side<0?[p("\u6C89\u57CE","Drowned city"),p("\u6F6E\u6C50\u74B0","Tide ring"),p("\u7D19\u9B5A\u7FA4","Silver shoal"),p("\u5FD8\u5DDD","Lost river")][e]:[p("\u6B78\u9014","Homeward"),p("\u9CE5\u5C45","Tide gate"),p("\u6708\u5F71","Moonlight"),p("\u71C8\u6D77","Lanterns")][e];v("place").textContent!==t&&(v("place").textContent=t)}function Ya(){if(Ae()&&I==="crossing")return Oa(1);!Ae()||I!=="window"||(g.journey=gr(g.journey),g.pause=3.4,g.look=g.pitch=0,g.zoom=1,le&&fe.touch("tick"),pt(),Vo(),ee())}function Ka(){g.car&&(g.seated=!g.seated,I=g.seated?"window":"play",g.gait=0,g.seated?Za(g.x>.63?1:-1):pt(),le&&fe.touch("paper"),Xe())}function Do(e,t,n=1){g.look=Y(g.look-e,-.76,.76),g.pitch=Y(g.pitch+t,-.48,.53),g.zoom=Y(g.zoom*n,.47,1.12)}function $r(){let e=vr(g),t=e>=0?rt[e].name:p("\u7B2C\u4E03\u7BC0\u8ECA\u5EC2","Car VII");v("place").textContent!==t&&(v("place").textContent=t,ye.toggleAttribute("data-inside",!0),ye.toggleAttribute("data-stop",e>=0)),Xo(e)}function Fo(){g.car&&(se.sleep(),g.pool=g.pool?null:Gr(),I=g.pool?"tank":"play",g.pool&&(We.add(23),g.pool.step(0,O,innerWidth/innerHeight)),le&&fe.touch("water"),pt(),Xe(),g.pool&&xe(ve?p("\u5728\u73BB\u7483\u4E0A\u756B\u5149\uFF0C\u7D19\u9B5A\u6703\u8DDF\u8457\u4F60\u6E38\u3002","Draw on the glass. The fish will follow."):p("\u62D6\u66F3\u6216\u7528\u65B9\u5411\u9375\u756B\u5149\uFF0C\u7D19\u9B5A\u6703\u8DDF\u8457\u6E38\u3002","Drag or use the arrow keys. The fish follow your pen.")))}function Xa(e,t,n){g.pool.point(e,t,innerWidth,innerHeight,n),n&&(v("discovery").hidden=!0,le&&fe.touch("water")),ee()}function Or(e,t,n,o,a,i){let s=[...o],r=i.journey*2;function h(f,b,w){i.pool&&b===40&&l.uniform4fv(f["school[0]"],i.pool.fish),l.bindVertexArray(qn.vao);for(let[x,c,d,m,M]of qn.details){if(x<b||x>w)continue;let A=x===42||x===43;if(A&&(o[0]-m[0])*Math.sign(m[0])>0)continue;let z=A?r-144*Math.round((r+(m[2]+m[5])*.5)/144):0;s[2]=o[2]-z,!(m[2]>s[2]+48||m[5]<s[2]-48||dt(m,s,a))&&(M&&!i.seated&&Ea(M,o,i)||(l.uniform1f(f.slide,z),l.uniform1i(f.part,x),l.drawElements(l.TRIANGLES,d,l.UNSIGNED_INT,c*4)))}l.bindVertexArray(null)}l.enable(l.DEPTH_TEST),h(t("coach"),40,42),Ja(e,t,i),l.depthMask(!1),l.depthFunc(l.EQUAL),n("deep",6),l.depthFunc(l.LESS),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA);let u=t("coach");h(u,43,43),h(u,44,44),i.pool?(l.uniform4fv(t("plankton")["trace[0]"],i.pool.trail),l.drawArrays(l.TRIANGLES,0,(ne.open?246:247)*6)):n("plankton",1284),ei(qn,t,n,i)}function jr(e,t,n,o,a,i){let s=t("engine");l.enable(l.DEPTH_TEST),l.bindVertexArray(Ln.vao);for(let[r,h,u,f]of Ln.details)dt(f,o,a)||(l.uniform1i(s.part,r),l.drawElements(l.TRIANGLES,u,l.UNSIGNED_INT,h*4));l.bindVertexArray(null),Ja(e,t,i),l.depthMask(!1),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),n("embers",319*6),ei(Ln,t,n,i)}function Ja(e,t,n){if(n.seated||n.pool||n.unseen)return;function o(a,i,s){let[,r,h]=i.find(([u])=>u===s);l.uniform1i(t(a).part,s),l.drawElements(l.TRIANGLES,h,l.UNSIGNED_INT,r*4)}l.bindVertexArray(e.vao),o("model",e.ranges,2),n.buddy&&o("wonder",e.details,29),l.bindVertexArray(null)}function ei(e,t,n,o){o.route&&(l.uniform4fv(t("guide")["route[0]"],o.route),l.drawArrays(l.TRIANGLES,0,66)),l.blendFunc(l.SRC_ALPHA,l.ONE),l.bindVertexArray(e.lamps),n("glow",e.counts[0]),l.bindVertexArray(null),l.disable(l.DEPTH_TEST),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),n("post",6)}let ti=[[19.84,He(19.78)+1.58,6.28],[-13.82,He(-13.37)+1.33,-5.51],[42.13,He(42.13)+1.23,.14],[-3.45,bt+1.98,.25],[4.25,bt+2.12,0],[11.95,bt+1.36,.05],null,[-3.15,qe+1.36,0],[11.65,qe+1.82,.26],[3.44,qe+.12,-.31],[an+.34,He(an)+2.08,0],[kn-.54,He(kn)+1.62,Zn],[-13.18,7.12,20.43],[-23.89,He(-23.95)+2.11,7.03],[-31.51,16.21,-4.89],[26.35,16.07,6.98],[29.8,14.93,-6.02],[14.054,qe+1.91,3.54],[-6.47,bt+1.14,-3.49],[7.71,bt+2.15,-3.58],[15.021,bt+1.392,-3.405],[-5.48,qe+1.46,-2.59],[-2.38,1.24,7.5],[1.82,1.69,0],[0,1.409,-9.81],[-6.99,1.86,0],[6.89,1.55,0],[0,1.27,-4.422]];function Zr(e,t){if(!!e.car!=!!t.car||!!e.engine!=!!t.engine)return!1;if(e.engine)return t.id===27?e.z<-4.19:e.x*t.x>0&&Math.abs(e.x)>3.2;let n=t.id;if(e.car)return n===22?e.z>3.8:n===23?Math.abs(e.z)<5.42:e.z<-3.45;if(Le(e)||Se(e)!==t.upper)return!1;if(n===12)return e.z>16&&e.z<24.1;if(e.z>=10.46)return!1;if(t.upper){let a=zo(e.x,e.z);return n===17?a<0&&e.z>3.1:a===(n===21?0:n-7)}let o=Lt(e.x,e.z);return n>=3&&n<=5?o===n-3:n>=18&&n<=20?o===n-18&&e.z<-1.23:!(o!==-1||n>=13&&n<=16&&Math.sign(e.z)!==Math.sign(t.z))}function Yr(e,t){if(t<3||t===8||t===9||t===22||t===24)return null;let[n,,o]=ti[t],a=Math.atan2(n-e.x,e.z-o);return Math.abs(Ce(a,e.view))<.55?null:{p:e,from:e.view,angle:Ce(a,e.view),tilt:e.tilt,yaw:e.yaw,t:0}}function ni(e,t,n){let{p:o,from:a,angle:i,yaw:s,tilt:r}=e;e.t=n?1:Math.min(1,e.t+t/(.29+Math.abs(i)*.13));let h=$(e.t);return o.view=a+i*h,o.yaw=s+Ce(a+i,s)*h,o.tilt=r*(1-h),e.t<1}function Kr(e,t,n,o,a,i,s){let[r,h,u]=t,f=Je(Ze(h,r)),b=Je(at(f,$n)),w=at(b,f),x=o*.5/Math.tan(u*Math.PI/360),c=null;for(let d of a){if(!d||i.has(d.id)||d.engine&&e.pressure?.[d.id-25]>.05||s>=0&&d.id!==s)continue;let m=d.x-e.x,M=d.z-e.z,A=m*m+M*M;if(A>41||!Zr(e,d))continue;let z=d.id===22&&Math.sin(e.view)>.4?[2.38,1.24,7.5]:ti[d.id],E=Ze(z,r),N=E[0]*f[0]+E[1]*f[1]+E[2]*f[2];if(N<1.8)continue;let T=Math.round(n*.5+x*(E[0]*b[0]+E[2]*b[2])/N),P=Math.round(o*.5-x*(E[0]*w[0]+E[1]*w[1]+E[2]*w[2])/N);if(P-=18,T<29||T>n-29||P<42||P>o-85)continue;if(P=Math.max(P,o<501?61:76),Math.abs(T-n*.5)<o*.066&&P>o*.406){if(d.id!==s)continue;P=Math.round(o*.406)}let k=A+Math.abs(T/n-.5)*7;(!c||k<c.score)&&(c={id:d.id,x:T,y:P,score:k})}return c}function Xr(e){let t=null,n=null;function o(u){let f=I==="play"&&!X&&!se.active&&v("glints").checked?Kr(g,u,innerWidth,innerHeight,rt,We,B):null;if(!f){t&&(e.hidden=!0,t=null);return}let{id:b,x:w,y:x}=f,c=b===B;(!t||t.id!==b||t.close!==c)&&(e.setAttribute("aria-label",c?v("act").textContent:p("\u5F15\u8DEF\u5230","Walk to ")+rt[b].name),e.dataset.port=b,e.toggleAttribute("data-reach",c)),(!t||t.x!==w||t.y!==x)&&(e.style.transform="translate("+(w-24)+"px,"+(x-24)+"px)"),e.hidden=!1,t={id:b,x:w,y:x,close:c}}function a(){if(!(!Ae()||!t||I!=="play"||X||se.active)){if(B===t.id)return Bn();B<0&&yo(t.id)}}let i=(u,f)=>t&&Math.max(Math.abs(u-t.x),Math.abs(f-t.y))<=24;function s(u,f,b){n=Ue.size===0&&i(f,b)?{id:u,x:f,y:b,stop:t.id}:null}function r(u,f,b){n?.id===u&&Math.hypot(n.x-f,n.y-b)>10&&(n=null)}function h(u){let f=n;n=null,f&&u.type==="pointerup"&&f.id===u.pointerId&&t?.id===f.stop&&i(u.clientX,u.clientY)&&a()}return{move:o,down:s,drag:r,release:h,activate:a,reset:()=>{n=null}}}function Jr(e,t,n,o,a,i,s){let r=t.width,h=t.height,u=n?Math.max(1,Math.min(2,1440/Math.max(r,h))):1,f=Math.round(r*u),b=Math.round(h*u),w=Math.min(Math.min(f,b)/699,Math.max(f,b)/1188),x=n?Math.round(29*w):0,c=n?Math.round(111*w):0;e.width=f+x*2,e.height=b+x+c;let d=e.getContext("2d");if(!d||!r||!h)return!1;if(d.imageSmoothingQuality="high",!n)return d.drawImage(t,0,0),!0;let m=e.width,M=e.height,A=d.createLinearGradient(0,M,m,0);A.addColorStop(0,"#dac49e"),A.addColorStop(.4,"#f9efda"),A.addColorStop(.83,"#f1e2bc"),A.addColorStop(1,"#dec59a"),d.fillStyle=A,d.fillRect(0,0,m,M);let z=33719;function E(){return(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296}for(let y=0;y<15578;y++)d.fillStyle=y%2?"#fcf0c566":"#7448231a",d.fillRect(m*E(),M*E(),w*(.49+3*E()),w*(.73+E()));let N="#183c3e",T="#a73c20";d.drawImage(t,x,x,f,b),d.strokeStyle=N,d.lineWidth=w*1.74,d.strokeRect(x-3*w,x-3*w,f+6*w,b+6*w),d.lineWidth=w*.92,d.strokeRect(x-8*w,x-8*w,f+16*w,b+16*w);function P(y,S,C,F,j="normal",W=f,te="left",q=N){d.fillStyle=q,d.textAlign=te,d.font=j+" "+F*w+'px Georgia,"Noto Serif CJK TC","Songti TC",serif',d.fillText(y,S,C,W)}let k=x+b,V=x+f-174*w,H=Math.min(f*.61,V-x-171*w);P(o,x,k+59*w,32,"bold",H),P("THE  UNPUBLISHED     /     SEREN",x,k+86*w,15,"normal",H),P(s("\u672A \u520A \u865F","NIGHT POST"),V,k+58*w,19,"bold",148*w,"right"),P(s("\u822A \u5370","STAMP")+"   "+String(i).padStart(2,"0"),V,k+85*w,15,"normal",148*w,"right"),d.translate(m-x-51*w,k+29*w),d.rotate(-.198),d.scale(w,w),d.strokeStyle=T,d.lineWidth=2.4;for(let y of[49,54])d.beginPath(),d.arc(0,0,y,0,Math.PI*2),d.stroke();for(let y=0;y<3;y++){let S=-6+6*y;d.beginPath(),d.moveTo(-42,S),d.bezierCurveTo(-65,S+12,-76,S-12,-107,S),d.stroke()}return d.translate(-44,-44),d.scale(.88,.88),d.lineJoin="round",d.lineCap="round",d.lineWidth=3.02,d.stroke(new Path2D(no[a<0?2:a])),!0}function es(){let e=!1,t=!1,n=null,o=!0,a=!1,i=0,s=0,r=1,h=null,u=0,f="",b=v("proof"),w=v("photoPrint"),x=v("savePhoto"),c=()=>(I==="play"||I==="sea"||I==="air")&&!X;function d(){u++,h&&URL.revokeObjectURL(h),h=null,x.removeAttribute("href"),x.setAttribute("aria-disabled","true")}function m(){d(),n&&(n.width=n.height=0),n=null,w.width=w.height=0}function M(){e||!Ae()||I==="opening"||(se.pause(),de.pause(),In(),Ke=null,lt(),Jo(),e=!0,a=!1,g.pool&&(s=i=0,r=1),Nn(!0),f=X?Rt.pair?p("\u65C5\u4EBA\u8207\u8C93","Two travellers"):p("\u767D\u8272\u65C5\u4EBA","Little traveller"):I==="ship"?p("\u672A\u520A\u865F","The Unpublished"):I==="scope"?p("\u89C0\u6E2C\u5BA4","Observatory"):v("place").textContent,ye.toggleAttribute("data-finder",!0),v("finder").hidden=!1,v("angle").hidden=!c(),v("angle").setAttribute("aria-pressed","false"),v("angleName").textContent=p("\u62CD\u98A8\u666F","Scenery"),v("shutter").focus({preventScroll:!0}),ee())}function A(){e&&(b.open&&b.close(),(n||h)&&m(),e=t=a=!1,v("shutter").disabled=!1,ye.removeAttribute("data-finder"),v("finder").hidden=!0,lt(),Fe&&(Nn(),v("camera").focus({preventScroll:!0})),ee())}function z(){!e||t||!c()||(a=!a,s=g.view,i=.06,r=1,v("angle").setAttribute("aria-pressed",String(a)),v("angleName").textContent=a?g.air?p("\u62CD\u4FE1\u9D09","Mail crow"):p("\u62CD\u7CBE\u9748","Traveller"):p("\u62CD\u98A8\u666F","Scenery"),ee())}function E(y,S,C=1){let F=2.86/Math.max(450,Math.min(innerWidth,innerHeight*1.3));if(g.pool){s=Y(s-y*F*r,-1.32,1.32),i=Y(i+S*F*r,-.65,.652),r=Y(r*C,.287,1.14),ee();return}s-=y*F*r,i=Y(i+S*F*r,-1.36,1.36),r=Y(r*C,.34,1.31),ee()}function N(y,S){return y.camera(S,s,i,r)}function T(y,S){let C=y.x-.023*Math.sin(s),F=y.z+.023*Math.cos(s),j=Sn(y)+1.118,W=(58+14*$((1.19-S)/.76))*r;return[[C,j,F],[C+Math.sin(s),j+Math.tan(i),F-Math.cos(s)],W]}function P(){!e||!Ae()||t||(t=!0,v("shutter").disabled=!0,ee())}function k(){v("paperError").hidden=!1,v("paperError").textContent=p("\u6C92\u6709\u8DB3\u5920\u7A7A\u9593\u6C96\u5370\uFF0C\u8ACB\u95DC\u9589\u5176\u4ED6\u5206\u9801\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","There isn\u2019t enough space for a print. Close another tab and try again.")}function V(){d(),v("plainPrint").setAttribute("aria-pressed",String(!o)),v("cardPrint").setAttribute("aria-pressed",String(o)),v("paperError").hidden=!0;let y=u;try{if(!n||!Jr(w,n,o,f,_.mark,We.size,p))return k();w.setAttribute("aria-label",f+(o?p("\uFF0C\u591C\u822A\u660E\u4FE1\u7247",", night postcard"):p("\uFF0C\u539F\u666F",", photograph"))),x.download=o?"the-unpublished-postcard.png":"the-unpublished.png",w.toBlob(S=>{if(!(y!==u||Q.aborted)){if(!S)return k();h=URL.createObjectURL(S),x.href=h,x.removeAttribute("aria-disabled")}},"image/png")}catch{k()}}function H(){t=!1,v("shutter").disabled=!1,n=document.createElement("canvas"),n.width=ge.width,n.height=ge.height;let y=n.getContext("2d");try{y?y.drawImage(ge,0,0):n=null}catch{n=null}le&&fe.touch("tick"),b.showModal(),bn(),V()}return J("camera",M),J("finishPhoto",A),J("angle",z),J("shutter",P),J("retake",()=>b.close()),J("donePrint",A),J("plainPrint",()=>{o=!1,V()}),J("cardPrint",()=>{o=!0,V()}),ue(b,"close",()=>{b.open||((n||h)&&m(),e&&v("shutter").focus({preventScroll:!0})),Gn()}),ue(x,"click",y=>{h||y.preventDefault()}),Q.addEventListener("abort",m,{once:!0}),{start:M,end:A,switchAngle:z,shoot:P,landscape:T,aquarium:N,look:E,develop:H,get open(){return e},get proof(){return b.open},get pending(){return t},get first(){return a}}}let Ls=109,oi=[{x:31,z:65,bx:40,bz:86,pitch:.22},{x:72,z:7,bx:94,bz:8,pitch:.25},{x:16,z:-65,bx:20,bz:-87,pitch:.23},{x:-60,z:-19,bx:-81,bz:-27,pitch:.319}],It={x:21,z:35,bx:3,bz:0,pitch:.33};function dn(e,t,n){return e===0?Math.min(n-22,.8660254*t+.5*n-15):e===1?t-57:e===2?-22-n:-57-t}function Gt(e,t){return Math.min(80-Math.hypot(e-4,t-3),Math.max(dn(0,e,t),dn(1,e,t),dn(2,e,t),dn(3,e,t)))}function ts(e,t){let n=[{x:60,z:25},{x:60,z:-25},{x:-60,z:-25}],o=null,a=1/0;for(let i=0;i<4;i++)if(dn(i,e.x,e.z)>=0){for(let s=0;s<4;s++)if(dn(s,t.x,t.z)>=0){let r=i<s?n.slice(i,s):n.slice(s,i).reverse();r.push(t);let h=0,u=e;for(let f of r)h+=pe(f,u),u=f;h<a&&(a=h,o=r)}}return o}function ns(){let e=Math.atan2(It.bx-It.x,It.z-It.bz);return{x:It.x,z:It.z,y:.65,yaw:e,view:e,tilt:It.pitch,step:0,gait:0,distance:8.52,launch:new Float32Array(4),speed:0,passenger:{pose:new Float32Array(4),gait:new Float32Array(4)},path:null,aim:0,previous:-1,wait:0}}function _o(e){return oi.findIndex(t=>pe(t,e)<9.2||Math.hypot(e.x-t.bx,e.z-t.bz)<Math.hypot(t.x-t.bx,t.z-t.bz)+3)}function os(e,t){let n=Math.sin(e.view),o=-Math.cos(e.view);function a(u){let f=e.x-u*n,b=e.z-u*o;return Gt(f,b)>-4.42||f<-49.2&&b<-12.33&&Math.hypot(f-4,b-3)<84}let i=e.distance;if(!a(i)){let u=i;i=3.6;for(let f=0;f<8;f++){let b=(u+i)/2;a(b)?i=b:u=b}}let s=2.74+.29*e.y,r=Y(s+(.365-e.tilt)*i,1.58,9.13);return[[e.x-i*n,r,e.z-i*o],[e.x,s+.46*(e.tilt-.21)*i,e.z],64+15*$((1.08-t)/.69)]}function ai(e,t,n){let{x:o,z:a,yaw:i}=e,s=t*Math.PI/10,r=.32*Math.sin(.387*o+.285*a+4*s)+.22*Math.sin(-.48*o+.76*a+6*s)+.115*Math.sin(.855*o+1.157*a+8*s)+.104*Math.sin(1.48*o-.52*a+8*s);e.y=r+.614;let h=e.launch;if(h[0]=o,h[1]=r+.143,h[2]=a,h[3]=i-Math.PI/2,!n){e.buddy=null;return}e.buddy=e.passenger;let u=e.buddy.pose;u[0]=o-1.04*Math.sin(i)+.23*Math.cos(i),u[1]=e.y+.054,u[2]=a+1.04*Math.cos(i)+.23*Math.sin(i),u[3]=i+.5}function Qo(e,t,n,o,a){let i=s=>Math.atan2(Math.sin(t-s),Math.cos(t-s));e.yaw+=i(e.yaw)*(o?1:1-Math.exp(-n*6.72)),a&&(e.view+=i(e.view)*(o?1:1-Math.exp(-n*2.86)))}function as(e,t,n,o,a,i,s){(n||o||i)&&(e.path=null);let r=Math.max(1,Math.ceil(t*48)),h=t/r,u=!1,f=!1;for(let b=0;b<r;b++){let w=e.x,x=e.z;if(e.path){let d=e.path[0],m=pe(d,e),M=e.path.length===1;if(m>.025){let A=M?Y(m*1.48,2.8,13.8):13.8,z=Math.min(1,A*h/m);e.x+=(d.x-e.x)*z,e.z+=(d.z-e.z)*z,pe(e,d)<.025&&(e.x=d.x,e.z=d.z);let E=Math.atan2(d.x-w,x-d.z);Qo(e,E,h,s,!0),e.tilt+=(.152-e.tilt)*(s?1:1-Math.exp(-h*3.8))}else if(!M)e.path.shift();else{let A=Math.atan2(d.bx-d.x,d.z-d.bz);Qo(e,A,h,s,!0),e.tilt+=(d.pitch-e.tilt)*(s?1:1-Math.exp(-h*4.5)),Math.cos(e.view-A)>.999&&Math.abs(e.tilt-d.pitch)<.015&&(e.view=e.yaw=A,e.tilt=d.pitch,e.path=null,f=!0)}}else{e.view+=i*h*1.54;let d=Math.hypot(o,n);if(d>.01){let m=e.view+Math.atan2(o,n),M=(a?17:10.5)*Math.min(d,1),A=Math.sin(m)*M*h,z=-Math.cos(m)*M*h;if(Qo(e,m,h,s,!1),Gt(w+A,x+z)>=0)e.x+=A,e.z+=z;else{let E=Gt(w+.08,x)-Gt(w-.08,x),N=Gt(w,x+.08)-Gt(w,x-.08),T=Math.hypot(E,N)||1,P=(-N*A+E*z)/T,k=w+(-N*P+E*.024)/T,V=x+(E*P+N*.024)/T;Gt(k,V)>=0&&(e.x=k,e.z=V),u=!0}}}let c=Math.hypot(w-e.x,x-e.z);e.speed+=(Math.min(1,c/(h*10.5||1))-e.speed)*(s?1:1-Math.exp(-h*8)),e.step=(e.step+c*.89)%(2*Math.PI)}return f?"arrived":u?"edge":""}function is(e){let t=[e("\u8D64\u6F6E\u9CE5\u5C45","Vermilion gate"),e("\u807D\u6F6E\u9418","Tide bell"),e("\u6C34\u6BCD\u821E\u5EF3","Moon jellies"),e("\u9BE8\u9AA8\u71C8\u5854","Whalebone light"),e("\u8239\u5074","Broadside")],n=[e("\u653E\u98DB\u8A31\u9858\u7D19","Release the wishes"),e("\u6572\u97FF\u5927\u9418","Sound the bell"),e("\u53EB\u9192\u6C34\u6BCD","Wake the bloom"),e("\u9EDE\u4EAE\u71C8\u5854","Light the tower")],o=[e("\u7B2C\u4E00\u5F35\u7D19\u4E0A\u5BEB\u8457\u300C\u7B49\u300D\u3002\u5176\u9918\u7684\u90FD\u98DB\u56DE\u4E86\u5929\u4E0A\u3002","The first slip says \u201CWait.\u201D The others return to the sky."),e("\u9418\u8072\u5F80\u6C34\u5E95\u6C89\u3002\u5F88\u4E45\u4EE5\u5F8C\uFF0C\u624D\u6709\u4EBA\u5728\u8239\u5E95\u6572\u4E86\u5169\u4E0B\u3002","The note sinks. A long time later, two knocks from under the hull."),e("\u7260\u5011\u4EE5\u70BA\u5929\u4EAE\u4E86\uFF0C\u4FBF\u628A\u6708\u4EAE\u5F80\u4E0A\u63A8\u4E86\u4E00\u9EDE\u3002","Mistaking it for daybreak, they push the moon a little higher."),e("\u71C8\u5854\u7684\u5149\u6383\u904E\u6D77\u9762\u3002\u9ED1\u6697\u5F80\u5F8C\u9000\u4E86\u4E00\u6B65\u3002","The beam sweeps the sea. The dark takes one step back.")],a=new Set,i=new Float32Array(4),s=new Float32Array(4),r=[],h=[],u=v("seaGauge").querySelectorAll("i"),f=oi.concat(It),b=S=>document.createElementNS("http://www.w3.org/2000/svg",S),w,x,c,d;function m(){for(let[S,C]of f.entries()){let F=document.createElement("button");F.dataset.cove=S;let j=document.createElement("span");j.textContent=S===4?"\u2727":["I","II","III","IV"][S],F.append(j,document.createTextNode(t[S]));let W=b("g"),te=b("circle"),q=b("text"),K=S===4?C.x+8:C.bx*.89,L=S===4?C.z+9:C.bz*.89;W.setAttribute("transform","translate("+K+" "+L+")"),te.setAttribute("r",7),q.textContent=j.textContent,W.append(te,q),v("soundMarks").append(W),v("seaPorts").append(F),r.push(W),h.push(F)}}function M(){r.length||m();let S=g;v("tenderPoint").setAttribute("transform","translate("+S.x+" "+S.z+") rotate("+S.view*180/Math.PI+")"),v("lightsCount").textContent=e("\u56DB\u65B9\u71C8\u3000","Beacons   ")+a.size+" / 4";for(let C=0;C<5;C++){let F=a.has(C);r[C].toggleAttribute("data-lit",F),h[C].toggleAttribute("data-lit",F),h[C].setAttribute("aria-label",t[C]+(F?e("\uFF0C\u5DF2\u9EDE\u4EAE",", lit"):""))}}function A(){let S=_o(g);if(B=S<0?-1:25+S,!(S===w&&c===!!g.path&&g.aim===x&&a.size===d)){w=S,c=!!g.path,x=g.aim,d=a.size,v("place").textContent=S<0?e("\u63D0\u71C8\u8247","Tender"):t[S],v("seaGauge").setAttribute("aria-label",e("\u5916\u6E2F\u822A\u5716\uFF0C\u56DB\u65B9\u71C8 ","Harbour chart, lights ")+a.size+" / 4");for(let C=0;C<4;C++)u[C].toggleAttribute("data-lit",a.has(C));v("act").hidden=S<0,v("act").setAttribute("aria-haspopup","false"),S>=0&&(v("act").textContent=(ve?"":"E\u3000")+(a.has(S)?e("\u518D\u807D\u56DE\u97F3","Hear the echo"):n[S])),v("hint").hidden=!0,v("alt").hidden=!1,v("alt").textContent=(ve?"":"F\u3000")+(g.path?e("\u63A5\u624B\u99D5\u99DB","Take control"):e("\u9818\u822A\u81F3","Sail to ")+t[N(S)])}}function z(){w=void 0,s.fill(0),g.aim=E(-1),A(),xe(ve?e("\u5DE6\u5074\u5212\u884C\uFF0C\u53F3\u5074\u8F49\u5411\u3002\u9EDE\u9818\u822A\u5C31\u80FD\u81EA\u52D5\u9760\u8FD1\u6D77\u71C8\u3002","Steer on the left, look on the right. Tap Sail to reach a light."):e("WASD \u5212\u884C\u3000\xB7\u3000F \u9818\u822A\u3000\xB7\u3000H \u822A\u5716\u3000\xB7\u3000V \u56DE\u8239","WASD to steer \xB7 F to sail \xB7 H chart \xB7 V return"))}function E(S){for(let C=1;C<=4;C++){let F=(S+C)%4;if(F!==S&&!a.has(F))return F}return S===4||S===-1?0:4}function N(S){return g.aim===S?E(S):g.aim}function T(S){I==="sea"&&(he.open&&he.close(),lt(),g.aim=S,g.path=ts(g,f[S]),g.distance=8.52,le&&fe.touch("tick"),v("discovery").hidden=!0,A(),ee())}function P(){I!=="sea"||!g.path||(g.path=null,A(),ee())}function k(){g.path?P():T(N(_o(g)))}function V(){let S=_o(g);if(S<0)return;P(),lt();let C=!a.has(S);a.add(S),O||(s[S]=.001),g.aim=E(S),le&&fe.touch(["paper","bell","water","gear"][S]),xe(C&&a.size===4?e("\u56DB\u65B9\u71C8\u5DF2\u9F4A\u3002\u8239\u4E0A\u6709\u4EBA\u653E\u8D77\u4E86\u5929\u71C8\u3002","All four answered. Someone aboard has released sky lanterns."):o[S]),H(0,O),A(),ee()}function H(S,C){for(let F of a)if(i[F]=C?1:Math.min(1,i[F]+S*.68),s[F]>0){let j=s[F]+S*.41;s[F]=C||j>=1?0:j}}function y(S,C,F,j,W){let te=as(g,S,C,F,j,W,O);if(ai(g,$t,_.companion),g.wait=Math.max(0,g.wait-S),te==="arrived"){let q=g.aim;g.aim=E(q),xe(t[q]+(q!==4&&!a.has(q)?e("\u3000\xB7\u3000\u6709\u4E00\u76DE\u71C8\u5728\u7B49\u4F60\u3002","   \xB7   A light awaits you."):""))}else te==="edge"&&!g.wait&&(g.wait=7,xe(e("\u524D\u65B9\u6C34\u6DFA\u3002\u6CBF\u5CB8\u8F49\u5411\uFF0C\u6216\u8ACB\u9818\u822A\u3002","Shallows ahead. Turn along the shore or choose a course.")));A()}return{open:M,lit:a,amounts:i,ripples:s,start:z,choose:T,pilot:k,pause:P,answer:V,tick:H,sail:y}}function rs(e,t,n,o){let a=Math.min(devicePixelRatio||1,2.5),i=e.width=Math.max(1,Math.round(e.clientWidth*a)),s=e.height=Math.max(1,Math.round(e.clientHeight*a)),r=e.getContext("2d");if(!r)return;let h=Math.min(i/285,s/260),u=i/h,f=s/h,b=144-u/2,w=124-f/2;r.translate(-b*h,-w*h),r.scale(h,h),r.lineCap=r.lineJoin="round";let x=[["#21161d","#703332"],["#102529","#37635b"],["#0e1d27","#295470"],["#151d22","#356062"],["#12182b","#313b74"],["#1a1726","#574060"],["#0a1c24","#235258"],null,null,["#281a22","#704331"],["#0b202d","#155969"]],[c,d]=x[t]||x[6],m="#e2b773",M="#ffe3a2",A="#fff1c5",z="#e6be7942",E="#c6dbca",N="#a93f25",T=t*177+111,P=()=>(T=Math.imul(1664525,T)+1013904223>>>0)/4294967296;function k(L,R=m,D=1,U=null){let Z=new Path2D(L);U&&(r.fillStyle=U,r.fill(Z)),R&&(r.strokeStyle=R,r.lineWidth=D,r.stroke(Z))}function V(L,R,D,U,Z=m,G=1){r.beginPath(),r.moveTo(L,R),r.lineTo(D,U),r.strokeStyle=Z,r.lineWidth=G,r.stroke()}function H(L,R,D,U,Z){r.fillStyle=Z,r.fillRect(L,R,D,U)}function y(L,R,D,U=m,Z,G=.9){r.beginPath(),r.arc(L,R,D,0,Math.PI*2),U&&(r.fillStyle=U,r.fill()),Z&&(r.strokeStyle=Z,r.lineWidth=G,r.stroke())}function S(L,R,D,U=M){r.save(),r.translate(L,R),r.scale(D,D),k("M0-1.7Q.1-.15 1 0Q.12.1 0 1.7Q-.12.1-1 0Q-.1-.15 0-1.7Z",null,0,U),r.restore()}function C(L,R,D,U){let Z=r.createRadialGradient(L,R,0,L,R,D);Z.addColorStop(0,U),Z.addColorStop(1,"#e5b67100"),y(L,R,D,Z)}function F(L,R,D,U,Z=3.5,G=z){for(let oe=0;oe<U;oe+=Z)V(L+P()*D*.13,R+oe,L+D-P()*D*.12,R+oe,G,.62)}function j(L,R,D,U,Z=M){r.save(),r.translate(R-U,D-U),r.scale(U*.02,U*.02),k(no[L],Z,2.56),r.restore()}function W(L,R,D){y(L,R,D+5,null,m,.62),y(L,R,D,null,m,1.36),y(L,R,D-11,null,z,1.5);for(let U=0;U<72;U++){let Z=U*Math.PI/36,G=Math.sin(Z),oe=Math.cos(Z),me=D-(U%6===0?12:U%3===0?8:5);V(L+G*me,R+oe*me,L+G*(D-2),R+oe*(D-2),U%6===0?M:m,.88)}}function te(L,R,D){r.save(),r.translate(L,R),r.scale(D,D),C(0,0,4.8,"#f68a2cc2"),k("M-.72-1.22Q-1.29 0-.72 1.22H.72Q1.29 0 .72-1.22Z",M,.09,"#efa553");for(let U of[-1,-.6,-.2,.2,.6,1])V(-.81,U,.81,U,N,.056);H(-.7,1.21,1.4,.2,c),H(-.7,-1.34,1.4,.17,c),V(0,1.34,0,2.24,m,.13),r.restore()}function q(L,R,D,U){let Z=L;for(let G=0;G<U;G++){let oe=D/U*(.7+.6*P()),me=15+P()*30;H(Z,R-me,oe,me,c),k("M"+Z+" "+(R-me)+"l"+oe*.5+" "+-oe*(.3+P())+"L"+(Z+oe)+" "+(R-me)+"Z",m,.81,c);for(let be=2;be<oe-2;be+=4.4)for(let Ne=R-me+4;Ne<R-4;Ne+=6.45)P()<.53&&H(Z+be,Ne,1.7,3,P()>.37?m:"#ce7749");V(Z,R-me,Z,R,z,.69),Z+=oe}}let K=r.createRadialGradient(146,104,12,144,135,226);K.addColorStop(0,d),K.addColorStop(.86,c),H(b,w,u,f,K);for(let L=0;L<1800;L++)H(b+P()*u,w+P()*f,.5+P(),.61,"#dfd2a72b");for(let L=0;L<127;L++)y(b+P()*u,w+P()*f,.18+.53*P(),L%3===1?M:"#d4dba286");for(let L=b+5;L<u+b;L+=21+P()*35)S(L,30+P()*61,1.1+P()*1.83);for(let L=0;L<28;L++){let R=b+P()*u,D=w+P()*f;(R<33||R>255)&&F(R,D,16+P()*52,5+P()*10,2.2)}if(n){C(144,109,130,"#1d1927bb");for(let L of[68,70,93,100])y(144,104,L,null,z,.7);for(let L=0;L<34;L++){let R=L*Math.PI/17;S(144+101*Math.cos(R),104+101*Math.sin(R),L%2?1.35:2.4)}}else if(t===0){W(144,118,91),r.save(),r.translate(144,120),r.rotate(-.135),H(-91,-50,182,103,"#b68652"),H(-89,-48,178,97,"#f5daa1"),F(-87,-45,174,89,3,"#9d744032"),k("M-89 48L-14-11Q0-23 14-11L89 48",c,1.27),k("M-89-48L-11 5Q0 14 11 5L89-48Z",c,1.14,"#e7c489"),y(0,9,19,N,c,1.27),y(0,9,15,null,m,1.31),j(2,0,9,15);for(let L=0;L<7;L++)r.rotate(-.031),y(-70+L*19,35,12,null,"#843b29ad",.97);r.restore(),S(212,58,6)}else if(t===1){te(88,67,15),V(88,46,88,-18),k("M42 184H254M63 190H228M82 197H211",M,.91),k("M62 138Q63 182 90 182Q117 182 120 138Z",m,1.4,c),k("M118 144Q145 139 124 161L113 166M71 168H111M73 172H108",M,1.45),r.beginPath(),r.ellipse(91,138,29,5,0,0,Math.PI*2),r.fillStyle=d,r.fill(),r.stroke(),k("M88 128C64 111 116 111 93 91M98 130Q93 119 113 111Q134 104 117 90",E,.97),k("M151 180Q170 167 158 138Q141 130 143 115L141 85L160 99Q174 96 184 99L207 83L205 115Q205 134 190 138Q208 151 205 176C237 182 242 126 223 138Q216 150 227 153",m,2,c);for(let L of[160,186])y(L,117,5,"#a2e6c7"),H(L-.8,112,1.6,10,c);k("M167 126Q170 130 173 126Q176 130 179 126M131 122L152 125M133 128H151M194 124L218 120M194 128H222",m,1.11),k("M159 140Q174 145 190 140M167 163V181M180 163V181",M,1.4),y(174,146,4,M)}else if(t===3){C(148,112,112,"#e4a05c65"),k("M83 186V91A61 61 0 0 1 205 91V186Z",m,2,d),k("M91 180V91A53 53 0 0 1 197 91V180Z",m,.86,c),y(169,73,17,A),y(164,67,16,c),q(91,163,105,10),F(92,165,103,13,2),k("M144 31V181M88 91H201M88 130H201M144 91L99 53M144 91L188 54",m,2.06),k("M84 187L54 203H231L204 187M74 211H212",m,1.5,c);for(let L=0;L<2;L++)r.save(),r.translate(L?205:83,89),r.scale(L?1:-1,1),k("M0 0L38-16V109L0 98Z",m,1.5,c),k("M5 5L32-6V100L5 94ZM9 10L29 3V90L9 87Z",m,.9),S(19,47,5),r.restore();j(2,123,100,24)}else if(t===4||t===9){let L=t===9;W(144,120,96);for(let R of[-1,1])k(R<0?"M34 120H254":"M144 12V227",z,.92);for(let R=0;R<5;R++)r.save(),r.translate(144,120),r.rotate(.62*R),r.beginPath(),r.ellipse(0,0,78,33,0,0,Math.PI*2),r.strokeStyle=L?z:m,r.lineWidth=.66,r.stroke(),L||y(78,0,R%2?3:5,M),r.restore();if(L){for(let R=0;R<8;R++){r.save(),r.translate(144,120),r.rotate(R*Math.PI/4);let D=R%2?-40:-80;k("M0 "+D+"L-9 0H9Z",m,.77,c),k("M0 "+D+"L-9 0H0Z",null,0,M),r.restore()}y(144,120,13,c,m),S(144,120,7)}else{y(144,120,20,M),y(150,114,18,d),S(145,118,10),k("M87 157L115 103L184 86L199 142L139 177L87 157",E,.91);for(let[R,D]of[[87,157],[115,103],[184,86],[199,142],[139,177]])S(R,D,4)}}else if(t===5){for(let L of[54,61,85])y(144,103,L,null,z,.94);for(let L=0;L<31;L++){let R=45+P()*200;V(R,162+P()*28,R,97+P()*52,z,.72)}k("M44 146Q103 139 144 164Q180 139 244 146L257 194Q204 183 144 206Q101 184 31 194Z",m,1.66,c);for(let L of[-1,1]){r.save(),r.translate(144,166),r.scale(L,1);for(let R=0;R<5;R++)r.translate(0,-2.52),k("M0 5Q33-24 86-24L101 19Q46 7 0 37Z",m,.95,R===4?d:c);for(let R=0;R<8;R++)k("M8 "+(R*4+2)+"q32-17 72-17",m,.65);r.restore()}j(2,144,81,59);for(let[L,R]of[[97,49],[182,34],[61,89],[204,92]])S(L,R,4)}else{let L=t===10,R=L?144:175;for(let D of[52,59,64,79])y(R,89,D,null,m,.57);y(R,89,46,M),L||y(R-2,86,44,c);for(let D=0;D<17;D++){let U=P()*273-25,Z=55+P()*90;F(U,Z,11+P()*45,P()*11,2.3)}if(L){for(let[D,U]of[[52,88],[84,54],[214,77],[239,112]])te(D,U,7);k("M39 150Q144 172 248 150L209 188H80Z",m,1.6,c),k("M55 163Q144 175 234 163M62 171Q144 182 221 171M104 170L66 197M184 170L222 197",M,1),k("M82 156V113H111M103 114V120",m,2),te(102,130,6),y(146,131,14,M,c),k("M138 119L146 91L153 119Z M140 144L133 159H159L153 144",c,.9,M),o&&j(1,185,146,21)}else{q(65,172,163,11),k("M104 165V76M87 78H123M101 79Q76 97 80 118L104 115ZM177 139V105L201 118L177 116Z",m,1.4,c),k("M103 88Q165 131 213 133M103 78Q99 136 55 157M103 131L142 121",M,.79),k("M137 163V120L132 115H138L146 84L155 115H161L156 121V163Z",m,1.05,c),y(146.5,128,6,m),V(146.5,128,146.5,124,c,1);for(let D=0;D<3;D++)H(141+D*4.8,139,2.2,12,M);k("M37 152Q77 173 245 158L228 187L189 195H87L54 177Z",m,1.44,c),k("M45 159Q68 174 239 165M55 169Q103 185 233 177M61 179Q95 194 221 188",m,.86);for(let D=0;D<25;D++)y(82+D*5.99,174-1.2*Math.cos(D*.25),1,M);k("M104 77L86 71L91 76L86 80Z",null,0,"#d25736")}for(let D=0;D<11;D++)for(let U=25+P()*60;U<236;){let Z=7+P()*31;V(U,195+2.84*D,U+Z,195+2.84*D,D%3?z:m,.77),U+=Z+5+P()*32}S(73,56,4)}for(let L=0;L<4400;L++)H(b+u*P(),w+f*P(),.42+P()*1.17,.6+P()*.61,L%2?"#fff3b315":"#120f121c");for(let L of[-1,1])for(let R of[-1,1]){let D=144+L*(u/2-19),U=124+R*(f/2-19);S(D,U,3.1),V(D-L*7,U,D-L*32,U,m,.54),V(D,U-R*8,D,U-R*27,m,.54)}}function ss(e){let t={0:[11,e("\u6536\u4EF6\u5730\u5740\u88AB\u522E\u6389\u4E86\u3002\u659C\u8457\u770B\uFF0C\u9084\u8A8D\u5F97\u51FA\u4E00\u500B\u300C\u3007\u300D\u3002","The address was scraped away. In raking light one mark remains. A zero.")],1:[1,e("\u9019\u5F35\u7D19\u7684\u56DB\u89D2\u90FD\u6709\u9F52\u5370\u3002\u4ECA\u665A\uFF0C\u8336\u5C4B\u6709\u4F4D\u5BA2\u4EBA\u60F3\u8DDF\u4F60\u8D70\u3002","There are tooth marks on every corner. Someone at the tea house wants to come along.")],2:[15,e("\u8981\u8B93\u4E00\u500B\u665A\u4E0A\u518D\u904E\u4E00\u6B21\uFF0C\u8ACB\u627E\u90A3\u4F4D\u5012\u8457\u8D70\u8DEF\u7684\u9418\u9336\u5320\u3002","For a second helping of tonight, find the clockmender who walks backwards.")],3:[18,e("\u7A97\u6846\u7684\u5F62\u72C0\uFF0C\u548C\u5370\u5237\u6A5F\u5F8C\u9762\u90A3\u500B\u62BD\u5C5C\u4E00\u6A21\u4E00\u6A23\u3002","The window frame fits a drawer behind the press, down to the last notch.")],4:[19,e("\u6709\u4E03\u9846\u661F\u6C92\u8DDF\u4E0A\u3002\u661F\u8C61\u5100\u53F3\u5F8C\u65B9\uFF0C\u9084\u7559\u8457\u7260\u5011\u7684\u5EA7\u4F4D\u3002","Seven stars have fallen behind. Their seats are just beyond the orrery, on the right.")],5:[20,e("\u501F\u66F8\u5361\u80CC\u9762\u5BEB\u8457\u300C\u9084\u66F8\u6642\uFF0C\u8ACB\u628A\u66F8\u5012\u904E\u4F86\u653E\u300D\u3002","A note on the back of the card. \u201CPlease shelve this book upside down.\u201D")],6:[7,e("\u9084\u7F3A\u4E00\u9801\u5F8C\u8A18\u3002\u99D5\u99DB\u5BA4\u653E\u4E0B\u7684\u5C0F\u8247\uFF0C\u80FD\u8F09\u4F60\u53BB\u627E\u56DB\u76DE\u71C8\u3002","One leaf is missing. The tender at the wheel can take you out to the four lights.")],9:[10,e("\u5148\u807D\u4E00\u8072\u8239\u9996\u7684\u9234\uFF0C\u518D\u770B\u4E00\u73ED\u8239\u5C3E\u7684\u8ECA\u3002\u5225\u5FD8\u4E86\u56DE\u4F86\u770B\u7F85\u76E4\u3002","Ring the bow bell and call a train at the stern. Then visit the compass again.")],10:[12,e("\u6CBF\u77F3\u677F\u8DEF\u5F80\u56DE\u8D70\u3002\u6D77\u88E1\u6700\u5927\u7684\u90A3\u76DE\u71C8\uFF0C\u9084\u5728\u7B49\u4F60\u653E\u7260\u56DE\u5BB6\u3002","Follow the stone pier back. The biggest lantern in the sea is still waiting to be set free.")]},n=[e("\u5F8C\u8A18\u30FB\u56DB\u65B9\u71C8","Afterword \xB7 Four Lights"),e(`\u9760\u5CB8\u524D\uFF0C\u6211\u6578\u4E86\u5169\u904D\u3002\u56DB\u76DE\u6D77\u71C8\uFF0C\u4E94\u500B\u5012\u5F71\u3002

\u591A\u51FA\u4F86\u7684\u90A3\u4E00\u500B\uFF0C\u9694\u8457\u6D77\u9762\u5411\u6211\u63EE\u4E86\u63EE\u624B\u3002

\u6211\u4E5F\u63EE\u4E86\u63EE\u624B\uFF0C\u624D\u767C\u73FE\u81EA\u5DF1\u4E00\u76F4\u7AD9\u5728\u6C34\u7684\u53E6\u4E00\u908A\u3002`,`Just before we docked, I counted twice. Four lights, five reflections.

The extra one waved up at me through the water.

I waved back. Only then did I realise which side of the water I was on.`)],o=v("plate"),a=v("etching"),i=v("leafNav"),s=v("illustration"),r=-1,h=[],u=!1,f=-1,b=null,w=null,x="";function c(){T.toggleAttribute("data-more",r!==-1&&T.scrollHeight-T.scrollTop>T.clientHeight+1)}function d(){if(r===-1||!he.open)return;c();let k=[r,u,a.clientWidth,a.clientHeight,devicePixelRatio].join("/");x!==k&&(x=k,rs(a,r,u,_.companion))}function m(){r=-1,x="",w=null,b?.cancel(),b=null,a.width=a.height=0}function M(k){u=k;let V=r===1&&_.companion?[12,e("\u9019\u56DE\u8173\u5370\u6210\u4E86\u5169\u6392\uFF0C\u4E00\u8DEF\u5370\u5230\u9577\u5824\u3002\u9ED1\u8C93\u60F3\u53BB\u770B\u9BE8\u3002","Two sets of prints lead to the pier. The cat would like to see a whale.")]:r===6&&de.lit.size===4?[8,e("\u56DB\u76DE\u71C8\u7684\u5149\u7A7F\u904E\u93E1\u7247\uFF0C\u5F8C\u8A18\u88E1\u7684\u5B57\u624D\u7D42\u65BC\u4E7E\u4E86\u3002","Four lights through one lens. At last the ink on the afterword has dried.")]:t[r];f=V[0],v("asideNote").textContent=V[1],v("asideNote").hidden=v("pursue").hidden=!u,v("pursue").textContent=(g.engine?e("\u4E0A\u6A13\u524D\u5F80","Go up and visit "):g.car?e("\u4E0B\u8ECA\u524D\u5F80","Leave for "):e("\u5F15\u8DEF\u81F3","Guide me to "))+rt[f].name,v("flipLabel").textContent=u?e("\u770B\u6B63\u9762","Show front"):e("\u7FFB\u5230\u80CC\u9762","Turn over"),o.setAttribute("aria-pressed",String(u)),s.toggleAttribute("data-back",u),d()}function A(k){r=k;let V=r!==-1;he.toggleAttribute("data-folio",V),s.hidden=!V;let H=Ie.found.size===3&&r>=vt&&r<=Vn;h=H?[Vn,vt,vt+1,vt+2]:[],H&&de.lit.size===4&&h.push(10),i.hidden=!H,V&&(H&&z(),M(!1))}function z(){let k=h.indexOf(r)+1+" / "+h.length;v("folioIndex").textContent=k,v("folioTitle").textContent=v("heading").textContent+"  "+k}function E(k,V){le&&fe.touch("paper"),b?.cancel(),O||(b=k.animate?.([{opacity:.65,transform:"perspective(850px) rotateY("+V*16+"deg)"},{opacity:1,transform:"none"}],{duration:286,easing:"ease-out"}))}function N(k){if(!he.open||i.hidden||r<0)return;r=h[(h.indexOf(r)+k+h.length)%h.length];let V=r===10?n:$e[r].slice(3);v("mark").textContent=r===10?"P. S.":r===Vn?"N\xBA  00":Ie.rooms[r-vt][0],v("heading").textContent=V[0],v("text").textContent=V[1],v("leaves").scrollTop=0,z(),M(!1),E(s,k)}J("plate",()=>{M(!u),E(o,u?-1:1)}),J("previousLeaf",()=>N(-1)),J("nextLeaf",()=>N(1)),J("pursue",()=>{he.close(),we&&kt(),yo(f)}),ue(he,"keydown",k=>{i.hidden||r<0||k.metaKey||k.ctrlKey||k.altKey||(k.key==="ArrowLeft"||k.key==="ArrowRight")&&(k.preventDefault(),k.repeat||N(k.key==="ArrowLeft"?-1:1))});let T=v("leaves");ue(T,"touchstart",k=>{if(w=null,r<0||i.hidden||k.touches.length!==1)return;let V=k.touches[0];w={x:V.clientX,y:V.clientY,id:V.identifier}},{passive:!0}),ue(T,"touchend",k=>{let V=w,H=k.changedTouches[0];if(w=null,!V||V.id!==H.identifier||document.getSelection()?.type==="Range")return;let y=H.clientX-V.x,S=H.clientY-V.y;Math.abs(y)>48&&Math.abs(y)>2*Math.abs(S)&&N(y>0?-1:1)},{passive:!0}),ue(T,"touchcancel",()=>{w=null},{passive:!0}),ue(T,"scroll",c,{passive:!0});let P=new ResizeObserver(d);return P.observe(T),P.observe(o),Q.addEventListener("abort",()=>{P.disconnect(),m()},{once:!0}),{set:A,draw:d,release:m}}let co="seren-voyage-bookmark";function ls(e,t,n,o,a,i){let{x:s,y:r,z:h,yaw:u,view:f,tilt:b,distance:w}=e,{mark:x,hour:c,frequency:d,station:m,tincture:M,stars:A,posted:z,companion:E}=o,N=[...t].filter(T=>T===7?a.lit:T===10?i.bell:T===11?i.train:T>=12&&o.lit(T));return JSON.stringify({version:1,pose:[s,r,h,u,f,b,w],stamps:[...t],lights:[...n],active:N,mark:x,hour:c,frequency:d,station:m,tincture:M,stars:A,posted:z,companion:E,engine:o.engine})}function cs(e){if(typeof e!="string"||e.length>2048)return null;let t;try{t=JSON.parse(e)}catch{return null}if(t?.version!==1)return null;let{pose:n,stamps:o,lights:a,engine:i=0,active:s,mark:r,hour:h,frequency:u,station:f,tincture:b,stars:w,posted:x,companion:c}=t,d=(H,y,S)=>Number.isInteger(H)&&y<=H&&H<=S,m=(H,y)=>Array.isArray(H)&&H.length<=y+1&&H.every(S=>d(S,0,y))&&new Set(H).size===H.length;if(!d(i,0,7)||!m(o,24)||o.includes(6)||!m(a,3)||!m(s,24)||!s.every(H=>o.includes(H)&&(H===7||H>=10&&H!==22))||!d(r,-1,2)||!d(h,0,11)||!d(u,80,110)||!d(f,0,3)||!d(b,0,3)||!d(w,0,(1<<fa.length)-1)||!d(x,0,3)||typeof c!="boolean"||!Array.isArray(n)||n.length!==7||!n.every(Number.isFinite))return null;let[M,A,z,E,N,T,P]=n;if(Math.max(Math.abs(M),Math.abs(z),Math.abs(A))>99||Math.abs(T)>1||P<2||P>10)return null;let k=ut(M,z,A);return{position:k!=null&&Math.abs(A-k)<.22?{...Xn(),x:M,y:k,z,yaw:E%(2*Math.PI),view:N%(2*Math.PI),tilt:T,distance:P}:Xn(),stamps:o,lights:a,active:s,engine:i,mark:r,hour:h,frequency:u,station:f,tincture:b,stars:w,posted:x,companion:c}}function fs(e,t){let n=Ra(t),o=Fa(t),a=Ha(t),i=Va(t),{active:s,mark:r,hour:h,frequency:u,station:f,tincture:b,stars:w,posted:x,companion:c}=e;Object.assign(o,{mark:r,hour:h,frequency:u,station:f,tincture:b,stars:w,posted:x,companion:c,engine:e.engine}),o.tick(0,!0);let d={15:1-h/12,16:b/3,18:(r+1)/3,21:f/3};for(let m of e.stamps)m<2&&i.read(m,!0),m>=3&&m<=5&&n.found.add(m-3),(m===10||m===11)&&(i.act(m-10,!0),s.includes(m)||i.act(m-10,!0)),s.includes(m)&&(m===7&&a.steer(),m>=12&&o.change(m,d[m]??1,!0));return n.tick(3,!1),a.tick(3,!0,!1),{record:n,night:o,watch:a,letters:i}}function hs(e){let t=v("ribbonInfo"),n=v("ribbonTools"),o=v("ribbonCheck"),a=v("ribbonSave"),i=v("ribbonLoad"),s=v("ribbonRemove"),r=v("ribbonConfirm"),h=v("ribbonCancel"),u=e("\u9019\u500B\u700F\u89BD\u5668\u7121\u6CD5\u5B58\u53D6\u66F8\u7C64\u3002\u9019\u6B21\u4ECD\u53EF\u7E7C\u7E8C\u63A2\u7D22\u3002","This browser can\u2019t access bookmarks. You can still explore."),f=e("\u53E6\u4E00\u500B\u5206\u9801\u6539\u52D5\u4E86\u66F8\u7C64\u3002\u8ACB\u91CD\u65B0\u78BA\u8A8D\u3002","Another tab changed the bookmark. Please check it again."),b=null,w=null,x=null,c=null;function d(){c?.abort(),c=null}let m=v("ribbonToggle"),M=v("ribbon");function A(){d(),M.hidden=!0,m.setAttribute("aria-expanded","false")}J("ribbonToggle",()=>{if(!M.hidden)return A();m.setAttribute("aria-expanded","true"),M.hidden=!1,z(),M.scrollIntoView({block:"nearest"})});function z(P=""){d(),o.hidden=!0,n.hidden=!1,r.hidden=!1,x=null;try{b=localStorage.getItem(co)}catch{n.hidden=!0,t.textContent=u;return}w=cs(b),a.textContent=b===null?e("\u593E\u4E0A\u66F8\u7C64","Place bookmark"):e("\u66F4\u65B0\u66F8\u7C64","Update"),i.hidden=!w,s.hidden=b===null;let k;if(!w)k=b===null?e("\u53EA\u5728\u6B64\u700F\u89BD\u5668\u624B\u52D5\u4FDD\u5B58\u4F4D\u7F6E\u8207\u9032\u5EA6\u3002","Save your place and progress in this browser only."):e("\u9019\u5F35\u820A\u66F8\u7C64\u7121\u6CD5\u8B80\u53D6\u3002\u53EF\u4EE5\u91CD\u65B0\u593E\u4E00\u5F35\u3002","Unreadable bookmark. You can replace it.");else{let V=w.position;k=(Se(V)?e("\u4E0A\u5C64","Upper deck"):Le(V)?e("\u8237\u68AF","Stairs"):V.z<10.47?e("\u4E3B\u7532\u677F","Main deck"):Oo(ht(V.x,V.z)))+" \xB7 "+e("\u822A\u5370 ","Stamps ")+w.stamps.length+"/24 \xB7 "+e("\u6D77\u71C8 ","Lights ")+w.lights.length+"/4"+e("\u3000\u50C5\u6B64\u700F\u89BD\u5668"," \xB7 This browser only")}we&&(k+=e("\u3002\u7E8C\u822A\u6642\u5F9E\u767B\u4E58\u8655\u51FA\u767C\u3002",". Resume at the boarding point.")),t.textContent=P?P+"\u3000"+k:k,P&&M.scrollIntoView({block:"nearest"})}function E(P){x=P,n.hidden=!0,o.hidden=!1;let k=P===a?[e("\u8981\u4EE5\u9019\u6B21\u822A\u7A0B\u8986\u84CB\u539F\u4F86\u7684\u66F8\u7C64\u55CE\uFF1F","Replace the bookmark with this voyage?"),e("\u8986\u84CB\u66F8\u7C64","Replace")]:P===i?[e("\u7E8C\u822A\u6703\u53D6\u4EE3\u9019\u6B21\u5C1A\u672A\u4FDD\u5B58\u7684\u9032\u5EA6\u3002","Resuming replaces any unsaved progress."),i.textContent]:[e("\u8981\u5F9E\u9019\u500B\u700F\u89BD\u5668\u79FB\u9664\u66F8\u7C64\u55CE\uFF1F\u9019\u8D9F\u822A\u7A0B\u6703\u4FDD\u7559\u3002","Remove the bookmark from this browser? Your current voyage will continue."),e("\u79FB\u9664\u66F8\u7C64","Remove")];t.textContent=k[0],r.textContent=k[1],h.focus({preventScroll:!0})}function N(P){if(!c){try{if(localStorage.getItem(co)!==b)return z(f);if(P===i)return T(w);P===a?localStorage.setItem(co,ls(we||g,We,de.lit,_,Me,ke)):localStorage.removeItem(co)}catch{z(u);return}le&&fe.touch("paper"),z(P===a?e("\u5DF2\u593E\u4E0A\u66F8\u7C64\u3002","Bookmarked."):e("\u5DF2\u79FB\u9664\u66F8\u7C64\u3002","Bookmark removed.")),a.focus({preventScroll:!0})}}async function T(P){let k=c=new AbortController;n.hidden=!0,o.hidden=!1,r.hidden=!0,h.focus({preventScroll:!0}),t.textContent=e("\u6B63\u6CBF\u8457\u66F8\u7C64\u56DE\u53BB\u2026\u2026","Following the bookmark\u2026");let V=()=>k.abort();Q.addEventListener("abort",V,{once:!0});try{P.lights.length&&await Ia(k.signal,"harbour")}catch{k.signal.aborted||z(e("\u5916\u6E2F\u66AB\u6642\u7121\u6CD5\u8F09\u5165\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002","The harbour didn\u2019t load. Please try again later."));return}finally{Q.removeEventListener("abort",V),c===k&&(c=null)}if(k.signal.aborted||!he.open||!Fe||v("stub").hidden)return;let H=fs(P,e);se.sleep(),gt.reset(),We.clear(),de.lit.clear(),de.amounts.fill(0),de.ripples.fill(0);for(let y of P.stamps)We.add(y);for(let y of P.lights)de.lit.add(y);de.tick(0,!0),Ie=H.record,_=H.night,Me=H.watch,ke=H.letters,g=P.position,_.companion&&(g.buddy=gt.followTrail(g,0,!0)),we=null,I="play",X=!1,nt=Ve.openingSeconds,po=g.z>10.47,he.close(),pt(),Xe(),le&&fe.touch("paper"),xe(e("\u593E\u8457\u66F8\u7C64\u7684\u90A3\u4E00\u591C\uFF0C\u9084\u6C92\u904E\u5B8C\u3002","The bookmarked night isn\u2019t over yet."))}return J("ribbonSave",()=>b===null?N(a):E(a)),J("ribbonLoad",()=>We.size||de.lit.size||_.stars?E(i):N(i)),J("ribbonRemove",()=>E(s)),J("ribbonConfirm",()=>{x&&N(x)}),J("ribbonCancel",()=>{let P=x??i;z(),P.focus({preventScroll:!0})}),{close:A}}function us(e){let t=[e("\u63EE\u63EE\u624B","Wave"),e("\u97A0\u500B\u8EAC","Bow"),e("\u559A\u4F86\u7D19\u86FE","Call a moth"),e("\u7AD9\u597D","Stand still")],n=new Float32Array(4),o=new Float32Array(32),a={pose:new Float32Array(4),gait:new Float32Array(4)},i=0,s=!1,r=0;function h(){i=0,s=!1,n.fill(0),r=g.yaw,Fn=Dn=0,_n=2.52}function u(){let d=v("poseSpirit"),m=v("pair");d.hidden=!X,m.hidden=!X||!_.companion,X&&(v("hint").hidden=!0,d.textContent=(ve?"":"E\u3000")+t[i],m.textContent=(ve?"":"F\u3000")+(s?e("\u7368\u7167","Solo"):e("\u8207\u8C93\u5408\u7167","With the cat")),m.setAttribute("aria-pressed",String(s)))}function f(d,m){let M=m?1:1-Math.exp(-13*d);for(let A=0;A<3;A++){let z=+(A+1===i);n[A]+=(z-n[A])*M,Math.abs(n[A]-z)<.002&&(n[A]=z)}n[3]=!m&&i!==2&&!ne.open?ii($t):0}function b(){!Ae()||!X||ne.open||(i=(i+1)%4,le&&fe.touch(i===3?"paper":"tick"),f(0,O),u(),ee())}function w(){if(!(!Ae()||!X||!_.companion||ne.open)){if(s=!s,r=g.yaw,s){let d=ds(g,g.engine?Cn:g.car?En:ut);a.pose.set([d.x,Sn(d),d.z,d.angle-.127*d.side]),a.gait.set([0,0,0,.45]),r=d.angle}Dn=Fn=0,_n=2.52,u(),pt(),ee()}}function x(d,m){let M=r+Dn,A=_n,z=a.pose,E=s?(d.x+z[0])*.5:d.x,N=s?(d.z+z[2])*.5:d.z,T=Sn(d),P=innerHeight<470?.417:.363,k=Math.atan(Math.min(.84,Math.max(P,(s?.72:.435)/(2.52*m))))*360/Math.PI;return[[E+A*Math.sin(M),T+.974+Fn,N-A*Math.cos(M)],[E,T+.535,N],k]}function c(d){return ne.open&&f(0,!0),{...d,gait:0,yaw:r,gestures:n,buddy:s?a:null,route:n[2]?o:null}}return J("poseSpirit",b),J("pair",w),{reset:h,controls:u,step:f,pose:b,together:w,camera:x,portrait:c,get pair(){return s}}}function ds(e,t){let n=null;for(let r of[0,.37,-.37,.73,-.73,1.13,-1.13,Math.PI/2]){let h=e.yaw+r;for(let u of[1,-1]){let f=e.x+.585*u*Math.cos(h),b=e.z+.585*u*Math.sin(h),w=t(f,b,e.y);if(w==null||Math.abs(e.y-w)>.135)continue;let x={x:f,y:w,z:b,angle:h,side:u};if(n??=x,[[.13,0],[-.13,0],[0,.13],[0,-.13],[(e.x-f)*.5,(e.z-b)*.5]].every(([c,d])=>{let m=t(f+c,b+d,w);return m!=null&&Math.abs(w-m)<.19}))return x}}if(n)return n;let[o,a,i]=e.buddy?.pose??[e.x,e.y,e.z],s=Math.cos(e.yaw)*(o-e.x)+Math.sin(e.yaw)*(i-e.z)<0?-1:1;return{x:o,y:a,z:i,side:s,angle:Math.atan2(s*(i-e.z),s*(o-e.x))}}function ii(e){let t=e%5;return $(1-Math.abs(t-3.69)*9.4)}let v=e=>Pa(e),ye=v("scene").closest("main");re&&(ye.inert=!0,v("curtain").hidden=!0);let ue=(e,t,n,o={})=>e.addEventListener(t,n,{...o,signal:Q}),Fe=!1,fo=!1,p=(e,t)=>document.documentElement.lang.startsWith("en")?t:e,pn=Wr(p),he=v("panel"),ve=ln,Wt=new Set,Ue=new Map,Ie=Ra(p),Me=Ha(p),ke=Va(p),Uo=[...Ji(p),...dr(p)],We=new Set,rt=[...Uo,...wr(p)],ho=br(p),se=ir(rt,p,v,We,()=>({night:_,train:ke.train,lights:de.lit.size})),gn=Xr(v("glint")),_=Fa(p),gt=ur(),fe=Ki(),ne=es(),Rt=us(p),de=is(p),ri=p("\u5728\u5DE6\u5074\u8F15\u63A8\u6162\u8D70\uFF0C\u6301\u7E8C\u5F80\u4E0A\u63A8\u5C31\u80FD\u767B\u8239\u3002\u5728\u53F3\u5074\u62D6\u66F3\u8F49\u5411\uFF0C\u5169\u6307\u958B\u5408\u53EF\u7E2E\u653E\u3002\u9760\u8FD1\u7269\u4EF6\u6642\uFF0C\u9EDE\u4E0B\u65B9\u7684\u63D0\u793A\u3002","Push gently on the left to walk slowly, or hold straight up to board. Drag on the right to turn or pinch there to zoom. Tap a prompt to interact.");ve&&(v("controls").textContent=ri);let $e=[[20.35,5.55,p("\u6253\u958B\u4FE1\u7BB1","Open the letter box"),p("\u7B2C\u4E03\u5C01\u9000\u4FE1","Returned for the Seventh Time"),p(`\u4FE1\u5C01\u4E0A\u53EA\u5BEB\u4E86\u300C\u7D66\u660E\u5929\u7684\u6211\u300D\u3002

\u90F5\u6233\u84CB\u4E86\u6574\u6574\u4E03\u6B21\u3002\u6BCF\u4E00\u6B21\uFF0C\u6536\u4FE1\u4EBA\u90FD\u5DF2\u7D93\u642C\u53BB\u4E86\u5F8C\u5929\u3002`,`The envelope says only \u201CTo my future self, tomorrow.\u201D

Seven postmarks. Each time, the addressee had already moved on to the day after tomorrow.`)],[-14.5,-5.6,p("\u7FFB\u958B\u624B\u7A3F","Read the manuscript"),p("\u71C8\u4E0B\u7684\u7A7A\u767D","A Blank Page by Lamplight"),p(`\u7D19\u4E0A\u6709\u4E00\u9053\u5F88\u6DFA\u7684\u647A\u75D5\u3002\u628A\u5B83\u6CBF\u8457\u5149\u5C0D\u647A\uFF0C\u5169\u908A\u7684\u58A8\u9EDE\u525B\u597D\u5408\u6210\u4E00\u8258\u8239\u3002

\u80CC\u9762\u7684\u5C0F\u5B57\u5BEB\u8457\u300C\u4ECA\u5929\u5148\u756B\u5230\u9019\u88E1\u3002\u300D`,`There\u2019s a faint crease in the paper. Hold it up to the light and fold it along that line. The ink on either side comes together in the shape of a ship.

On the back, in tiny letters, \u201CThat\u2019s enough drawing for today.\u201D`)],[42.1,0,p("\u8B80\u822A\u6D77\u8A8C","Read the logbook"),p("\u7121\u540D\u7684\u9760\u5CB8\u65E5","An Undated Entry"),p(`\u591C\u88E1\uFF0C\u7532\u677F\u4E0A\u53C8\u591A\u4E86\u4E00\u68DF\u623F\u5B50\u3002

\u6709\u4EBA\u5728\u5CB8\u4E0A\u64F1\u4E0B\u4E86\u4E00\u500B\u5FF5\u982D\u3002\u7B49\u5B83\u7684\u7A97\u71C8\u4EAE\u8D77\uFF0C\u6211\u5011\u5C31\u8D77\u822A\u3002`,`Another house appeared on deck overnight.

Someone ashore set an idea aside. When the light in its window comes on, we\u2019ll sail.`)]],vt=$e.length;for(let[e,[,t,,n,o]]of Ie.rooms.entries())$e.push([Ye[e].x,0,t,n,o]);let Vn=$e.length;$e.push([0,0,"",...Ie.issue]);let st=$e.length;$e.push([0,0,Me.prompts[0]],[0,0,Me.prompts[1]],Me.plaque);let vn=$e.length,Bo=ss(p),si=hs(p),g=Xn(),I="floor",$t=0,nt=-1,B=-1,uo=!1,mt=!1,po=!0,Ot=0,le=!1,yt=null,zt=null,X=!1,Dn=0,Fn=0,_n=2.52,Ke=null,go=.667,jt=-.128,mn=130,vo=!1,Oe=null,Pt=0,At=0,Go=0,Wo=0,Zt=null;function yn(e,t=6200){clearTimeout(Go),v("hint").textContent=e,v("hint").style.opacity=1,Go=setTimeout(()=>v("hint").style.opacity=0,t)}function $o(){Oe=null,Pt=At=0,v("thumb").style.transform="",v("stick").removeAttribute("data-active"),v("stick").style.left=v("stick").style.top=""}function lt(){Wt.clear(),gn.reset(),Zt=null;for(let e of Ue.keys())ge.hasPointerCapture(e)&&ge.releasePointerCapture(e);Ue.clear(),$o()}function Qn(e,t){let n=v(e);n.setAttribute("aria-haspopup",t?"dialog":"false"),t?n.setAttribute("aria-controls",t):n.removeAttribute("aria-controls")}function Xe(e=!1){Ke=null,v("itinerary").hidden=!se.active||X||I!=="play",v("discovery").hidden=!0,v("issue").hidden=Ie.found.size!==3||X||I!=="play",e||lt();let t=I==="scope",n=I==="window",o=I==="sea",a=I==="tank",i=I==="air",s=I==="crossing";if(ye.toggleAttribute("data-crossing",s),ye.toggleAttribute("data-air",i),ye.toggleAttribute("data-tank",a),ye.toggleAttribute("data-scope",t),ye.toggleAttribute("data-car",!!g.car),ye.toggleAttribute("data-engine",!!g.engine),ye.toggleAttribute("data-tender",o),v("seaGauge").hidden=!o,v("portrait").hidden=t||n||o||a||i||s,v("nextView").hidden=!n&&!s,v("orbit").hidden=t||!!we,v("leaveCar").hidden=!we,v("salute").hidden=!s,we){let u=v("leaveCar"),f=ja();u.title=f.leave,u.setAttribute("aria-label",f.leave),u.querySelector("span").textContent=f.short,v("platform").textContent=f.chart||f.leave}v("portrait").disabled=I==="opening",v("camera").disabled=I==="opening",v("portrait").title=X?p("\u8FD4\u56DE","Back"):p("\u8FD1\u770B\u7CBE\u9748","View the spirit"),v("portrait").setAttribute("aria-label",v("portrait").title),v("portrait").setAttribute("aria-pressed",String(X)),v("place").hidden=X||I!=="play"&&!n&&!o&&!a&&!i&&!s,v("orbitText").textContent=I==="ship"?p("\u53BB\u63A2\u7D22","Explore"):p("\u770B\u5168\u8239","View ship");let r=I==="play"&&!X&&!we&&_.engine===7;v("orbit").toggleAttribute("data-ready",r),v("orbit").title=r?p("\u770B\u5168\u8239\uFF0C\u6E96\u5099\u555F\u822A","View ship to set sail"):v("orbitText").textContent,v("orbit").setAttribute("aria-label",v("orbit").title),v("orbit").setAttribute("aria-pressed",String(!X&&I==="ship")),v("stick").hidden=X||!(ve&&(I==="play"||o||i)),v("act").hidden=v("alt").hidden=!0,v("hint").hidden=!1,B=-1,Qn("act"),Qn("alt");let h=ve?p("\u62D6\u66F3\u8F49\u52D5\u3000\u96D9\u6307\u7E2E\u653E","Drag to turn \xB7 Pinch to zoom"):p("\u62D6\u66F3\u8F49\u52D5\u3000\u6EFE\u8F2A\u7E2E\u653E","Drag to turn \xB7 Scroll to zoom");yn(X?p("\u62D6\u66F3\u8F49\u52D5\u8996\u89D2\u3000\u518D\u9EDE\u5C16\u5E3D\u8FD4\u56DE","Drag to turn \xB7 Tap the hat to return"):I==="ship"?h:I==="opening"?"":ve?p("\u5DE6\u5074\u8D70\u52D5\u3000\u53F3\u5074\u8F49\u5411\u3000\u9EDE\u7F85\u76E4\u5F15\u8DEF","Walk on the left \xB7 Look on the right \xB7 Compass for routes"):p("W A S D  \u8D70\u52D5\u3000\xB7\u3000\u62D6\u66F3\u8F49\u5411\u3000\xB7\u3000Shift \u5FEB\u8D70\u3000\xB7\u3000H \u822A\u5716","WASD to walk \xB7 Drag to look \xB7 Shift to hurry \xB7 H for chart")),Rt.controls(),I==="play"&&!X&&pi(),o&&de.start(),i&&(v("hint").hidden=!0,v("place").textContent=p("\u7A7A\u90F5\u4FE1\u9D09","Air mail"),ye.toggleAttribute("data-inside",!1),ye.toggleAttribute("data-stop",!0),un()),s&&(v("hint").hidden=!0,ye.toggleAttribute("data-inside",!1),ye.toggleAttribute("data-stop",!0),so()),I==="ship"&&!X&&_.engine===7&&(v("hint").hidden=!0,v("act").hidden=!1,Qn("act","turnstile"),v("act").textContent=(ve?"":"E\u3000")+p("\u99DB\u5411\u7121\u5B57\u6D77","Set sail")),(t||n||a)&&(B=a?23:n?22:st+1,v("act").hidden=!1,v("hint").hidden=!0,ct()),ee()}function li(){!Fe||!le||document.hidden||mt||yt.play().catch(()=>{!Fe||!le||document.hidden||mt||(ci(!1),yn(p("\u74B0\u5883\u97F3\u66AB\u6642\u7121\u6CD5\u64AD\u653E\u3002","Ambient sound is unavailable.")))})}function ci(e){le=e,e?(yt||(yt=new Audio(St.sea),yt.volume=.59,yt.loop=!0),li(),fe.touch("ready")):(yt?.pause(),zt?.pause(),fe.release()),v("sound").setAttribute("aria-pressed",String(e)),v("audioIcon").setAttribute("d",e?"M16 9q3 3 0 6M19 6q6 6 0 12":"m16 10 5 5m0-5-5 5")}function fi(){nt=O?Ve.openingSeconds:0,I=O?"play":"opening",Ot=performance.now(),Xe(!0),le&&!O&&!document.hidden&&(zt||(zt=new Audio(St.hatch)),zt.volume=.8,zt.currentTime=0,zt.play().catch(()=>{}))}function Un(){nt=Ve.openingSeconds,I="play",Xe(!0)}function hi(){I!=="opening"&&(se.pause(),X=!X,Rt.reset(),Xe())}function mo(){if(we)return kt();se.pause(),X=!1,I==="ship"?(I="play",nt=Ve.openingSeconds):(I="ship",go=.667,jt=-.128,mn=130,vo=!1),Xe()}function Oo({s:e,d:t}){return e<zn?p("\u77F3\u968E","Stone steps"):e<et-4.5?p("\u77F3\u677F\u9577\u5824","Stone pier"):t<.5?p("\u7F85\u76E4\u5EE3\u5834","Compass rose"):p("\u767B\u8239\u68AF","Gangway")}function ps(){if(g.air||g.crossing){v("where").textContent=g.crossing?p("\u7121\u5B57\u6D77\u3000\xB7\u3000\u9078\u4E00\u8655\u9760\u5CB8\u5F15\u8DEF","Pick a stop to dock and walk"):p("\u7A7A\u90F5\u4FE1\u9D09\u3000\xB7\u3000\u9078\u4E00\u8655\u964D\u843D\u5F15\u8DEF","Air mail   \xB7   Pick a stop to land and walk"),v("chartPoint").setAttribute("transform","translate("+we.x+" "+we.z+")");return}if(g.engine){let u=g;v("where").textContent=Io(),v("chartPoint").setAttribute("transform","translate("+u.z*1.86+" "+-u.x*1.86+") rotate("+(u.view*180/Math.PI-90)+")");return}if(g.car){let u=g;v("where").textContent=p("\u591C\u8ECA\u3000\xB7\u3000\u7B2C\u4E03\u7BC0\u8ECA\u5EC2","Night train   \xB7   Car VII");let f=u.seated?u.side*Math.PI/2+u.look:u.view;v("chartPoint").setAttribute("transform",`translate(${u.z*4} ${-u.x*4}) rotate(${f*180/Math.PI-90})`);return}let e=Se(g),t=Le(g),n=g.z<=10.47&&g.y>13;v("chart").toggleAttribute("data-upper",e);let a=e?p("\u4E0A\u5C64\u7532\u677F","Upper deck"):t?p("\u8237\u68AF","Stairs"):n?p("\u4E3B\u7532\u677F","Main deck"):p("\u767B\u8239\u524D","Approach"),i=n?v("place").textContent:Oo(ht(g.x,g.z));v("where").textContent=i&&i!==a?a+"\u3000\xB7\u3000"+i:a;let s=n?g.x:-1.42,r=n?g.z:14.2,h=n?g.view:Kn;v("chartPoint").setAttribute("transform",`translate(${s} ${r}) rotate(${h*180/Math.PI})`)}function ui(e){let t=e==="routes";for(let n of v("guideTabs").children)n.setAttribute("aria-pressed",String(n.id===e));v("glintOption").hidden=v("text").hidden=e!=="manual",v("destinations").hidden=v("guideFoot").hidden=!t||I==="sea",v("channel").hidden=!t||I!=="sea",v("stub").hidden=e!=="souvenir",t&&(I==="sea"?de.open():se.open(g.air||g.crossing?we:g)),si.close(),e==="souvenir"&&gs(),e==="manual"&&sr(),he.setAttribute("aria-describedby",t?I==="sea"?"lightsCount":"where":e==="manual"?"currentTopic":"receipt"),v("leaves").scrollTop=0}function gs(){let e=Uo.filter(Boolean).map(u=>We.has(u.id)),t=v("ticket"),n=p("\u672A\u520A\u865F\u591C\u822A\u8239\u7968","Night passage on The Unpublished"),o=de.lit.size?p("\u3000\xB7\u3000\u56DB\u65B9\u71C8 ","   \xB7   Beacons ")+de.lit.size+" / 4":"",a=_.engine===7;t.setAttribute("aria-label",n+o+(a?p("\u3000\xB7\u3000\u9BE8\u5FC3\u5370\u8A18","   \xB7   Whale heart seal"):""));let i=fr(t,e,_.mark,_.companion,_.posted,p,de.lit,a);v("saveTicket").hidden=t.hidden=!i;let s=p("\u672C\u6B21\u822A\u5370 ","Stamps this voyage ")+e.filter(Boolean).length+" / "+e.length+o,r=cr(Uo,We,I==="sea"||g.engine||g.air||g.crossing?we:g,we),h=!r;if(v("nextPunch").hidden=h,r){let u=B===r.id&&I==="play"&&!X,f=g.crossing?p("\u9760\u5CB8\u5F8C\u524D\u5F80","Dock and visit "):g.air?p("\u964D\u843D\u5F8C\u524D\u5F80","Land and visit "):g.engine?p("\u4E0A\u6A13\u524D\u5F80","Go up and visit "):I==="sea"?p("\u56DE\u8239\u5F8C\u524D\u5F80","Return and visit "):g.car&&!r.car?p("\u4E0B\u8ECA\u8D70\u5230","Leave the train for "):u?p("\u5C31\u5728\u773C\u524D\u3000","Here now \xB7 "):p("\u7D19\u86FE\u5E36\u6211\u53BB","Guide me to "),b=B===11&&ke.train?v("alt"):v("act");v("punchName").textContent=f+(u?b.textContent.replace(/^[EF]　/,""):r.name),v("nextPunch").dataset.port=r.id}v("receipt").textContent=s+"\u3000\xB7\u3000"+(h?p("\u6700\u5F8C\u4E00\u679A\u822A\u5370\u843D\u4E0B\uFF0C\u55AE\u7A0B\u7968\u8B8A\u6210\u4E86\u56DE\u7A0B\u7968\u3002\u9019\u6B21\uFF0C\u63DB\u5C0F\u5C4B\u7B49\u4F60\u9760\u5CB8\u3002","One last punch and your ticket is good for the journey home. The cabin waits at the water\u2019s edge."):r.id===11&&We.has(11)?p("\u5728\u7B2C\u3007\u6708\u53F0\u53EB\u8ECA\uFF0C\u767B\u4E0A\u591C\u8ECA\u627E\u5176\u9918\u7684\u822A\u5370\u3002","Call and board the night train at Platform 0 for the remaining stamps."):_.mark<0?p("\u5370\u5237\u5BA4\u88E1\u6709\u4E09\u679A\u925B\u5B57\uFF0C\u80FD\u66FF\u8239\u7968\u843D\u6B3E\u3002","Look in the print room for three woodcuts to sign this ticket."):_.companion?p("\u9ED1\u8C93\u4E5F\u6709\u5EA7\u4F4D\u3002","The cat has a seat too."):p("\u6BCF\u5230\u4E00\u8655\u4E92\u52D5\uFF0C\u5C31\u5728\u7968\u4E0A\u7559\u4E00\u9053\u5370\u3002","Each stop you interact with leaves a punch on the ticket."))}J("nextPunch",()=>{let e=+v("nextPunch").dataset.port,t=e===B&&I==="play"&&!X;if(he.close(),t)return e===11&&ke.train?Ko():Bn();we&&!rt[e].car&&kt(),(e!==B||X||I!=="play")&&yo(e)}),J("saveTicket",()=>{let e=document.createElement("a");e.download="the-unpublished-ticket.png",e.href=v("ticket").toDataURL("image/png"),e.click()});function Yt(e,t=!1){let n=e<0;v("workbench").hidden=!t,he.toggleAttribute("data-workshop",t),he.setAttribute("aria-describedby",n?I==="sea"?"lightsCount":"where":t?"legend":"text"),v("guideTabs").hidden=!n,v("glintOption").hidden=!0,v("destinations").hidden=v("guideFoot").hidden=v("channel").hidden=v("stub").hidden=!0,v("text").hidden=t,he.toggleAttribute("data-guide",n),v("chart").hidden=!n||I==="sea",n&&I!=="sea"&&ps(),le&&!n&&fe.touch("paper");let o=e===st+2&&ke.answered;lt();let a=e===0&&_.posted;v("mark").textContent=t?"ATELIER   /   "+e:n?"THE UNPUBLISHED":e===Vn?"N\xBA  00":e>=st?Me.names[e-st]:e>=vt?Ie.rooms[e-vt][0]:"LOG  \xB7  0"+(e+1),v("heading").textContent=t?rt[e].name:n?p("\u822A\u884C\u6307\u5357","Voyage guide"):o?ke.answer[1]:a?p("\u7B2C\u516B\u5C01\u4FE1","The Eighth Letter"):$e[e][3],v("text").textContent=t||n?"":a?ho[_.posted-1].reply+p(`

\u2500\u2500 \u539F\u4F86\u7684\u9000\u4FE1 \u2500\u2500
`,`

\u2014 The returned letter \u2014
`)+$e[0][4]:o?ke.answer[2]+p(`

\u2500\u2500 \u7F85\u76E4\u523B\u5B57 \u2500\u2500
`,`

\u2014 On the compass \u2014
`)+Me.plaque[4]:$e[e][4],n&&ui("routes"),t&&hr(e),v("restart").hidden=v("board").hidden=v("stairs").hidden=!n||!!we,v("platform").hidden=!n||!we,v("close").textContent=n?p("\u7E7C\u7E8C","Resume"):t?p(g.car?"\u56DE\u5230\u8ECA\u5EC2":"\u56DE\u5230\u8239\u4E0A","Step back"):p("\u6536\u597D","Put it back"),Bo.set(!n&&!t?e:-1),he.showModal(),Bo.draw(),v("leaves").scrollTop=0,bn()}function jo(e,t=!1){if(se.sleep(),gt.reset(),he.close(),X=!1,g=Xn(),po=!e,e){let n=t?ae.z:9.35,o=t?Math.PI/2:0;Object.assign(g,{x:De,y:ut(De,n),z:n,view:o,yaw:o}),I="play",nt=Ve.openingSeconds,Xe()}else re?Un():fi()}function J(e,t){ue(v(e),"click",n=>{Fe&&t(n)})}J("portrait",hi),J("orbit",mo),J("leaveCar",kt),J("salute",$a),J("platform",kt),J("stay",Rn),ue(v("turnstile"),"cancel",Rn),J("sound",()=>ci(!le)),J("help",()=>Yt(-1)),J("seaGauge",()=>Yt(-1)),J("seaPorts",e=>{let t=e.target.closest("[data-cove]");t&&de.choose(+t.dataset.cove)}),J("close",()=>he.close()),J("board",()=>jo(!0)),J("stairs",()=>jo(!0,!0)),J("restart",()=>jo(!1));for(let e of["routes","manual","souvenir"])J(e,()=>ui(e));for(let[e,t]of[...v("floors").children].entries())ue(t,"click",()=>se.shelf(e));function Zo(){xe(p("\u9019\u88E1\u592A\u7A84\u4E86\u3002\u5F80\u8D70\u9053\u4E2D\u592E\u8D70\u4E00\u6B65\uFF0C\u518D\u53EB\u7D19\u86FE\u3002","Step into the aisle and call the paper moth again."))}J("stops",e=>{let t=e.target.closest("[data-port]");t&&(he.close(),yo(+t.dataset.port))});function yo(e){(g.air||g.crossing)&&kt(),I==="scope"&&Me.reset(),g.car&&(g.seated=!1,g.pool=null),X=!1,I="play",nt=Ve.openingSeconds;let t=se.track(rt[e],g);Xe(),t?yn(se.auto?p("\u81EA\u5DF1\u8D70\u52D5\u6216\u8F49\u5411\u5C31\u80FD\u63A5\u624B","Move or turn to take over"):p("\u6CBF\u8457\u7D19\u86FE\u8D70\uFF0C\u6216\u9EDE\u4E0A\u65B9\u300C\u8DDF\u96A8\u300D","Follow the moth or tap Follow"),3300):Zo()}J("glint",e=>{e.detail||gn.activate()}),J("endRoute",()=>{se.sleep(),ee()}),J("follow",()=>{se.toggle(g)?se.auto&&lt():Zo(),ee()}),J("act",Bn),J("alt",Ko),J("nextView",Ya),J("issue",()=>Yt(Vn));for(let e of[v("choices"),v("actions"),v("itinerary")])ue(e,"touchstart",t=>{Zt=null;let n=t.target.closest("button");if(!n||!Oe||!Ae()||t.touches.length!==2)return;let{clientX:o,clientY:a,identifier:i}=t.changedTouches[0];Zt={button:n,x:o,y:a,identifier:i,nearby:B}},{passive:!0}),ue(e,"touchend",t=>{if(!Zt)return;let n=Zt;Zt=null;let o=t.changedTouches[0];o.identifier===n.identifier&&(t.cancelable&&t.preventDefault(),!(!Ae()||n.button.hidden||n.button.disabled)&&(e===v("choices")&&B!==n.nearby||Math.hypot(o.clientX-n.x,o.clientY-n.y)<14&&n.button.click()))},{passive:!1}),ue(e,"touchcancel",()=>{Zt=null});let Yo;function di(){I=I==="scope"?"play":"scope",Me.reset(),Me.tick(0,O,I==="scope"),Xe()}function xe(e){v("discovery").hidden=!1,v("discovery").textContent=e,clearTimeout(Yo),Yo=setTimeout(()=>v("discovery").hidden=!0,4900)}function Ko(){if(!(!Ae()||v("alt").hidden)){if(se.pause(),I==="sea")return de.pilot();if(I==="crossing")return Fr();if(g.engine&&_.engine===7){kt(),mo();return}if(I==="air")return Cr();if(B===0)return Hn("sky");if(B===23){if(!g.pool)return Fo();g.pool.color(),le&&fe.touch("water"),xe([p("\u7425\u73C0","Amber"),p("\u6DFA\u6D77","Lagoon"),p("\u8594\u8587","Wild rose")][g.pool.lure[3]]),ee();return}if(B===20&&_.lit(20))return Hn("heart");if(B===7||B===8)return Hn("harbour");if(B===11)return Hn("train");if(I==="window"){Za(-g.side),le&&fe.touch("paper");return}B===1&&(_.companion=!_.companion,gt.reset(),g.buddy=_.companion?gt.followTrail(g,0,O):null,ke.read(1,O),We.add(1),xe(_.companion?p("\u7260\u5148\u8DDF\u4F60\u8D70\u4E00\u6BB5\u3002","The cat decides to come along."):p("\u7260\u5728\u8336\u58FA\u908A\u7D66\u4F60\u7559\u4E86\u500B\u4F4D\u5B50\u3002","The cat saves you a seat by the teapot.")),le&&fe.touch("paper"),ct(),ee())}}function Bn(){if(!Ae())return;if(I==="ship"&&!X&&_.engine===7)return Hn("crossing");if(I==="crossing")return _r();if(I==="air")return Ir();if(B<0)return;if(I==="sea")return de.answer();if(I==="tank")return Fo();if(g.engine&&B===oo)return kt();if(se.stop?.id===B?se.sleep():se.pause(),I==="play"&&!bo()&&!Ue.size&&v("glints").checked&&(Ke=Yr(g,B),Ke&&O&&(ni(Ke,0,!0),Ke=null)),g.engine)return qr(B);if(_.tools.has(B))return Yt(B,!0);if(We.add(B),B===22)return Ka();if(B>=12){le&&fe.touch(B===12||B===23?"water":B===17?"bell":B===14?"gear":"paper");let n=_.turn(B,O);xe(B===20&&_.lit(20)?p("\u7D19\u86FE\u98DB\u8D77\uFF0C\u66F8\u67B6\u6DF1\u8655\u50B3\u4F86\u5347\u964D\u6A5F\u7684\u9234\u8072\u3002","Paper moths rise. A lift bell rings behind the books."):n),ct(),ee();return}if(B>=vn){le&&fe.touch(B===vn?"bell":"ticket"),xe(ke.act(B-vn,O)),ct(),ee();return}if(B===st){le&&fe.touch("gear"),xe(Me.steer()),Me.tick(0,O,!1),ct(),ee();return}if(B===st+1)return di();if(B===st+2)return Yt(B);let e=B-vt;if(e<0&&ke.read(B,O),e<0||Ie.found.has(e))return Yt(B);le&&fe.touch(["press","gear","paper"][e]),Ie.found.add(e),Ie.tick(0,O);let t=Ie.found.size;v("issue").hidden=t!==3,xe(Ie.rooms[e][2]+"  \xB7  "+(t===3?p("\u7B2C\u3007\u671F\u5DF2\u88DD\u8A02","Issue No. 0 is bound"):t+" / 3")),ct(),ee()}function ct(){let e=B-vt,t=Ie.found.has(e),n=I==="scope"?p("\u653E\u4E0B\u671B\u9060\u93E1","Step back"):I==="window"?p("\u8D77\u8EAB","Stand up"):I==="tank"?p("\u96E2\u958B\u6C34\u69FD","Step back"):g.engine?Tr(B):B===0&&_.posted?p("\u6536\u4E0B\u56DE\u4FE1","Read the reply"):B===st+2&&ke.answered?ke.answer[0]:B>=12?_.prompt(B):B>=vn?ke.prompt(B-vn):B===st&&Me.lit?p("\u56DE\u6B63\u8235\u8F2A","Reset the wheel"):t?p("\u95B1\u8B80\u9019\u4E00\u9801","Read this page"):$e[B][2],o=g.engine&&_.engine===7?p("\u770B\u5168\u8239\uFF0C\u6E96\u5099\u555F\u822A","View ship to set sail"):B===0?p("\u501F\u4FE1\u9D09\u7684\u7FC5\u8180","Fly the mail crow"):B===1?_.companion?p("\u9001\u7260\u56DE\u8336\u5C4B","Let the cat rest"):p("\u9080\u9ED1\u8C93\u540C\u884C","Invite the cat"):B===23?g.pool?p("\u63DB\u58A8\u8272","Change ink"):p("\u756B\u5149\u9935\u9B5A","Draw with light"):B===7||B===8?p("\u642D\u63D0\u71C8\u8247","Board tender"):B===20&&_.lit(20)?p("\u642D\u5347\u964D\u6A5F","Take the lift"):B===11&&ke.train?p("\u767B\u4E0A\u591C\u8ECA","Board train"):I==="window"?p("\u63DB\u5230\u5C0D\u9762","Switch sides"):"";v("alt").hidden=!o,v("alt").textContent=o?(ve?"":"F\u3000")+o:"",Qn("act",e<0||t||B===st+2||_.tools.has(B)?"panel":null),Qn("alt",o&&[0,7,8,11,20].includes(B)?"turnstile":null),v("act").textContent=(ve?"":"E\u3000")+n}re&&ue(v("returnCabin"),"click",e=>{e.preventDefault(),Fe&&je()}),ue(he,"click",e=>{let t=he.getBoundingClientRect();e.target===he&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&he.close()}),ue(he,"close",()=>{he.open||(Bo.release(),si.close(),v("apparatus").replaceChildren(),v("auxiliary").replaceChildren()),Gn()});function pi(){let e=g;if(e.engine)return Sr();if(e.car)return $r();let t=e.z<=10.47&&e.y>13,n=Se(e),o=Le(e),a=n||o?-1:Lt(e.x,e.z),i=n?zo(e.x,e.z):-1,s=t?Hi(e.x,e.z):-1,r=t?Ri(e.x,e.z):-1,h=lr(e,rt),u=p("\u8237\u68AF","Stairs"),f=h>=0?rt[h].name:o?u:n?i>=0?Me.names[i]:p("\u4E0A\u5C64\u7532\u677F","Upper deck"):a>=0?Ie.rooms[a][0]:s===0?p("\u8239\u9996\u7960","Bow shrine"):s===1?p("\u7B2C\u3007\u6708\u53F0","Platform 0"):r===0?p("\u9000\u4FE1\u8655","Dead letters"):r===1?p("\u5BB5\u5F85\u8336\u5C4B","Night tea"):t?e.x<-39?p("\u8239\u9996","Bow"):e.x>39?p("\u8239\u5C3E","Stern"):Math.abs(e.z)<6.9?p("\u62F1\u5ECA","Arcade"):e.z>0?p("\u5DE6\u8237\u7532\u677F","Port deck"):p("\u53F3\u8237\u7532\u677F","Starboard deck"):Oo(ht(e.x,e.z));if(v("place").textContent!==f){let x=n&&v("place").textContent===u;v("place").textContent=f,ye.toggleAttribute("data-inside",a>=0||n||o),ye.toggleAttribute("data-stop",s>=0||r>=0||h>=0),x&&yn(p("\u4E0A\u6A13\u5F8C\u5DE6\u8F49\uFF0C\u6CBF\u8457\u5916\u5ECA\u627E\u6708\u4EAE\u9418\u3002","Turn left at the top and look for the moon clock."),4200),a>=0&&yn(p("\u7A7F\u904E\u62F1\u9580\uFF0C\u63A2\u7D22\u9694\u58C1\u8239\u8259","Side arches lead to the next room"),3100)}t&&po&&(po=!1,yn(p("\u85CD\u9580\u901A\u5F80\u661F\u5716\u5BA4\uFF0C\u53F3\u908A\u7684\u6A13\u68AF\u901A\u5F80\u4E0A\u5C64\u3002","Blue doors to the chart room \xB7 Stairs on the right")));let b=i>=0&&Math.hypot(e.x-(da[i]?.x??De),e.z)<(i===2?2.02:2.38),w=h>=0?h:b?st+i:o||n?-1:a>=0?ua(a,e.x,e.z)<1.65?vt+a:-1:s>=0?vn+s:r>=0?r:t&&Math.hypot($e[2][0]-e.x,$e[2][1]-e.z)<2.88?2:-1;Xo(w)}function Xo(e){e!==B&&(B=e,v("act").hidden=e<0,v("alt").hidden=!0,v("hint").hidden=e>=0,e>=0&&(v("hint").style.opacity=0,ct()))}function gi(e,t,n){if(Ke=null,!g.air&&(ne.first||ne.open&&g.pool))return ne.look(e,t);let o=3.35/Math.max(480,Math.min(innerWidth,innerHeight*1.37));I==="crossing"?Wa(g,-e*o,t*o*(g.lens?1:.42)):I==="air"?(In(),g.view-=e*o,g.rise=Y(g.rise+t*o*.237,0,1)):I==="sea"?(de.pause(),g.view-=e*(n?ka(innerWidth,innerHeight):o),g.tilt=Y(g.tilt+t*o*.36,-.38,.91)):I==="scope"?Me.point(e*o*.17,t*o*4.2):I==="window"?Do(e*o*.62,t*o*.49):X?(Dn-=e*o,Fn=Y(Fn+t*o,-.8,2.85)):I==="ship"?(vo=!0,go-=e*o,jt=Y(jt+t*o*.49,Math.asin(-18.2/mn),1.29)):I==="play"&&(se.pause(),g.view-=e*(n?ka(innerWidth,innerHeight):o),g.tilt=Y(g.tilt-t*o*.49,-.49,.82)),ee()}function Kt(e){if(Ke=null,!g.air&&(ne.first||ne.open&&g.pool))return ne.look(0,0,e);I!=="tank"&&(I==="crossing"?g.distance=Y(g.distance*e,.52,1.29):I==="air"?g.distance=Y(g.distance*e,.58,1.27):I==="sea"?g.distance=Y(g.distance*e,4.1,10.3):I==="scope"?Me.point(0,0,e):I==="window"?Do(0,0,e):X?_n=Y(_n*e,2.22,4.3):I==="ship"?(mn=Y(mn*e,42,195),jt=Math.max(jt,Math.asin(-18.2/mn))):g.distance=Y(g.distance*e,2.85,7.5),ee())}function vi(e){if(!Ae()||e.button!==0)return;Ke=null;let t=e.pointerId,n=e.clientX,o=e.clientY;if(I==="tank"&&!ne.open&&Ue.size)return;I==="air"&&Oe&&$o();let a=!(I==="air"&&Ue.size)&&!ne.open&&!X&&e.pointerType!=="mouse"&&(I==="play"||I==="opening"||I==="sea"||I==="air")&&n<innerWidth*.47&&!Oe;if(!(!a&&Ue.size-(Oe?1:0)>=2)){if(Wo=innerWidth,ne.open||gn.down(t,n,o),ge.setPointerCapture(t),Ue.set(t,[n,o]),I==="tank"&&!ne.open)return Xa(n,o,!0);if(a){In(),de.pause(),se.pause(),Oe={id:t,x:n,y:o};let i=v("stick");i.hidden=!1,i.setAttribute("data-active",""),i.style.left=n+"px",i.style.top=o+"px"}}}ue(ge,"pointerdown",vi),ue(v("glint"),"pointerdown",vi),ue(ye,"pointermove",e=>{let t=e.pointerId,n=e.clientX,o=e.clientY;if(!Ue.has(t))return;gn.drag(t,n,o);let[a,i]=Ue.get(t);if(Ue.set(t,[n,o]),I==="tank"&&!ne.open)return Xa(n,o,!1);if(Oe?.id===t){let[s,r]=Ui(n-Oe.x,o-Oe.y);if(s===Pt&&r===At)return;Pt=s,At=r,v("thumb").style.transform="translate("+Pt*62+"%,"+-At*62+"%)",ee();return}for(let[s,[r,h]]of Ue)if(!(s===t||Oe?.id===s)){Kt(Y(Math.hypot(r-a,h-i)/Math.max(1,Math.hypot(r-n,h)),.8,1.25));return}gi(n-a,o-i,e.pointerType==="touch")});function vs(e){Ue.delete(e.pointerId)&&(Oe?.id===e.pointerId&&$o(),gn.release(e),ee())}for(let e of["pointerup","pointercancel","lostpointercapture"])ue(ye,e,vs);ue(ge,"wheel",e=>{!Ae()||e.ctrlKey||(e.preventDefault(),Kt(Math.exp(Y(e.deltaY*.001,-.25,.25))))},{passive:!1});let ze=(e,t)=>+(Wt.has(e)||Wt.has(t)),xo=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyR","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];ue(window,"keydown",e=>{if(re&&!Fe||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;let t=e.code;if(t==="Escape"){if(e.preventDefault(),re&&e.stopPropagation(),e.repeat)return;ne.proof?v("proof").close():ne.open?ne.end():Bt?Rn():he.open?he.close():I==="scope"?di():I==="window"?Ka():I==="tank"?Fo():X?hi():I==="ship"?mo():se.active?(se.sleep(),ee()):we?kt():re?je():v("returnCabin").click();return}if(Ae()){if(t==="KeyP"&&!e.repeat){ne.open?ne.end():ne.start();return}if(ne.open&&!xo.includes(t)){if(e.repeat)return;t==="KeyE"?ne.shoot():t==="KeyF"&&ne.switchAngle();return}if(t==="Enter"||t==="Space"){if(e.composedPath()[0]?.closest?.("a,button"))return;e.preventDefault(),I==="opening"?Un():!v("act").hidden&&!e.repeat&&Bn();return}X&&t==="KeyE"&&!e.repeat?Rt.pose():X&&t==="KeyF"&&!e.repeat?Rt.together():t==="KeyE"&&!v("act").hidden&&!e.repeat?Bn():t==="KeyF"&&!e.repeat&&!v("alt").hidden?Ko():t==="KeyN"&&!e.repeat&&(I==="window"||I==="crossing")?Ya():t==="KeyV"&&!e.repeat?mo():t==="KeyH"&&!e.repeat?Yt(-1):t==="KeyG"&&!e.repeat&&I==="crossing"?$a():t==="KeyG"&&!e.repeat&&se.active&&I==="play"&&!X?v("follow").click():(xo.includes(t)||t==="ShiftLeft"||t==="ShiftRight")&&(e.preventDefault(),xo.includes(t)&&(Ke=null,se.pause()),Wt.add(t),ee())}},{capture:re}),ue(window,"keyup",e=>{Fe&&Wt.delete(e.code)&&ee()}),ue(window,"blur",()=>{se.pause(),de.pause(),In(),lt()}),ue(window,"resize",()=>{Ue.size&&Wo!==innerWidth&&lt(),Mt?.reset(),Tn&&!mt&&(Nn(ne.open),ee())});function ms(){let e=go+(vo||O?0:.042*Math.sin($t*Math.PI/10)),t=ge.width/ge.height,n=.275*Math.max(1,1.44/t),o=mn*Math.max(1,n/.77),a=Math.atan(Math.min(.77,n))*360/Math.PI,i=[-5-15*Math.sin(e)**2,20.05,0],s=o*Math.cos(jt);return[[i[0]-s*Math.sin(e),Math.max(1.7,20.05+o*Math.sin(jt)),s*Math.cos(e)],i,a]}function mi(e){if(!Ae())return;Ue.size&&Wo!==innerWidth&&lt();let t=Ot?Y((e-Ot)/1e3,0,2):0;if(Ot=e,t<=0)return;if(ne.open){let s=ze("KeyD","ArrowRight")-ze("KeyA","ArrowLeft"),r=ze("KeyW","ArrowUp")-ze("KeyS","ArrowDown"),h=ze("KeyR")-ze("KeyQ");(s||r)&&gi(-s*t*285,r*t*222,!1),h&&Kt(Math.exp(-h*t*.78));return}O||($t=($t+t)%20),Me.tick(t,O,I==="scope"),Ie.tick(t,O),ke.tick(t,O),_.tick(t,O),de.tick(t,O);let n=nt,o=g.step;I==="opening"&&(nt+=t,(nt>=Ve.openingSeconds||O)&&Un());let a=ze("KeyW","ArrowUp")-ze("KeyS","ArrowDown"),i=ze("KeyD","ArrowRight")-ze("KeyA","ArrowLeft");if(I==="crossing")Qr(t,i,a,ze("KeyR")-ze("KeyQ"));else if(I==="air"){Er(Oe?Math.min(t,.125):t,Pt+i,At+a,ze("ShiftLeft","ShiftRight"));let s=ze("KeyR")-ze("KeyQ");s&&Kt(Math.exp(-s*t*.78))}else if(I==="sea")de.sail(Oe?Math.min(t,.125):t,At+a,Pt+i,ze("ShiftLeft","ShiftRight"),ze("KeyR")-ze("KeyQ"));else if(I==="scope")Me.point(-t*.2*i,t*5*a);else if(I==="window")Do(-t*.91*i,t*.68*a);else if(I==="tank")g.pool.step(t,O,innerWidth/innerHeight,i,a);else if(X)Rt.step(t,O),g.gait*=Math.exp(-10*t),Dn+=t*1.6*i,a&&Kt(Math.exp(-a*t*.62));else if(I==="play"){Ke&&!ni(Ke,t,O)&&(Ke=null);let s=Oe?Math.min(t,.125):t,r=se.auto;if(r||_i(g,n,s,At+a,Pt+i,ze("ShiftLeft","ShiftRight"),ze("KeyR")-ze("KeyQ")),r||At||Pt||a||i){let h=se.tick(g,s);pi(),h==="stopped"&&Zo()}}else I==="ship"&&(i&&(vo=!0),go+=t*.68*i,a&&Kt(Math.exp(-a*t*.62)));if(le&&o!==g.step&&fe.travel(g,o),g.car&&!O){let s=g.seated?Math.min(g.pause,t):0;g.pause-=s,g.journey=(g.journey+t-s)%72,g.seated&&Vo()}_.companion&&!g.launch&&!g.air&&!g.crossing&&(g.buddy=gt.followTrail(g,t,O,g.engine?Cn:g.car?En:ut))}let Ht=null,xn=0,Xt=0;function Ae(){return Fe&&uo&&!mt&&!Q.aborted&&!document.hidden&&!he.open&&!Bt&&!ne.proof}function bo(){return se.auto||!!g.path||Math.abs(Pt)+Math.abs(At)>.001||xo.some(e=>Wt.has(e))}function ee(e=!0){Ae()&&(e&&Mt?.wake(performance.now()),cn&&(bo()?Xt||(Xt=setInterval(()=>mi(performance.now()),1e3/60)):Xt&&(clearInterval(Xt),Xt=0)),!xn&&(Ot||(Ot=performance.now()),xn=requestAnimationFrame(ys)))}function ys(e){if(xn=0,!!Ae())try{if(Ht){if(l.clientWaitSync(Ht,0,0)===l.TIMEOUT_EXPIRED){ee(!1);return}l.deleteSync(Ht),Ht=null}if(Mt){let r=Mt.scale;if(!Mt.due(e,I==="opening"||bo())){ee(!1);return}Mt.scale!==r&&Nn(ne.open)}mi(performance.now());let t=!X&&(I==="ship"||g.crossing),n=ge.width/ge.height,o=_e&&I==="opening"?nt/Ve.openingSeconds:1,a=o<1?za(g,n,o):g.crossing?Dr(g,n):g.air?Nr(g,n):g.pool?ne.open?ne.aquarium(g.pool,n):g.pool.camera(n):ne.first?ne.landscape(g,n):I==="sea"?os(g,n):I==="scope"?Me.sight(n):X?Rt.camera(g,n):t?ms():Ma(g,n);g.reply=ke.reply,g.tales=ke.values,g.night=_.values,g.pressure=_.pressure,ne.open||gn.move(a),g.lights=de.amounts,g.ripples=de.ripples,g.service=ke.service(O),g.devices=Ie.devices,g.instruments=Me.angles,g.route=I==="play"&&!X&&!ne.open?se.glints(g):null;let i=X?Rt.portrait(g):ne.first?{...g,unseen:!0,buddy:null}:O?{...g,gait:0}:g;Tn($t,a,i,!t,t||X?6:Qi(nt),o);let s=qo;qo=!1,ne.pending&&ne.develop(),(cn||en)&&(Ht=l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0),l.flush()),s||!O&&!ne.open||bo()?ee(!1):xn||Jo()}catch(t){wo(t)}}function Jo(){Mt?.reset(),cancelAnimationFrame(xn),clearInterval(Xt),xn=0,Xt=0,Ot=0}function bn(){Jo(),lt(),(document.hidden||mt)&&(se.pause(),de.pause(),In(),yt?.pause(),zt?.pause(),fe.release())}function Gn(){Ae()&&(yt?.paused&&li(),ee())}ue(document,"visibilitychange",()=>document.hidden?bn():Gn()),ue(window,"pagehide",bn),ue(window,"pageshow",Gn);function yi(){O=Be(),O&&lo?.cancel(),g.crossing&&(Ho(g,0,O),so()),g.air&&(O&&(g.circle=!1),Ro(g,0,0,0,!1,O),un()),Ie.tick(0,O),ke.tick(0,O),_.tick(0,O),de.tick(0,O),Me.tick(0,O,I==="scope"),re&&(Ee.host.dataset.motion=O?"off":"on"),Fe&&(O&&I==="opening"&&Un(),ee())}let xi=new MutationObserver(yi);xi.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),yi();function wo(e){if(!(mt||Q.aborted)){if(mt=!0,uo=!1,ea(),re){ce(e);return}console.error(e),v("curtain").hidden=!1,v("actions").hidden=v("stick").hidden=v("act").hidden=v("hint").hidden=!0,v("loading").textContent=!l||l.isContextLost()?p("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762\u3002\u8ACB\u78BA\u8A8D\u700F\u89BD\u5668\u652F\u63F4 WebGL 2 \u4E26\u555F\u7528\u786C\u9AD4\u52A0\u901F\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","The 3D view is unavailable. Check that your browser supports WebGL 2 and hardware acceleration, then try again."):p("\u672A\u520A\u865F\u8F09\u5165\u5931\u6557\u3002\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u9023\u7DDA\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","The ship couldn\u2019t load. Check your connection and try again.")}}ue(ge,"webglcontextlost",e=>{e.preventDefault(),wo(new Error("WebGL context lost"))});let Ns;function bi(e){if(!(fo||mt||Fe))try{Tn(0,za(g,ge.width/ge.height,e),g,!0,6,e)}catch(t){throw wo(t),t}}function wi(e=[]){if(!(fo||mt||Fe))if(Fe=!0,uo=!0,v("curtain").hidden=!0,v("actions").hidden=!1,re){ye.inert=!1;for(let t of e)Wt.add(t);Un()}else location.hash==="#ship"||location.hash==="#play"?(I=location.hash.slice(1),nt=Ve.openingSeconds,Xe()):fi()}function ea(){Fe=!1,uo=!1,ne.end(),Rn(),lo?.cancel(),re&&(ye.inert=!0),clearTimeout(Go),clearTimeout(Yo),bn(),he.open&&he.close(),le=!1,fe.release(),yt?.pause(),zt?.pause()}function Mi(){if(!fo){fo=!0,ea(),xi.disconnect();for(let e of[yt,zt])e&&(e.removeAttribute("src"),e.load());l&&!l.isContextLost()&&(Ht&&l.deleteSync(Ht),l.getExtension("WEBGL_lose_context")?.loseContext()),Ht=null,Tn=null}}Q.aborted?Mi():Q.addEventListener("abort",Mi,{once:!0});try{if(Q.throwIfAborted(),await Promise.all([Zi(),Ti]),Q.throwIfAborted(),mt)throw new Error("WebGL context lost");return re?bi(0):wi(),{draw:bi,begin:wi,stop:ea}}catch(e){if(wo(e),re)throw e}}export{Ds as start};
