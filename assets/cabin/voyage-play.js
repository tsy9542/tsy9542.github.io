function Cs(Ne){let Q=Ne?"BOW":"\u8239\u9996",Oe=Ne?"STERN":"\u8239\u5C3E";return`<figure id="chart" hidden>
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
        <g stroke="#f2bd73" stroke-width=".17">${[1,-1].map(pe=>`<g transform="translate(4.25 0) scale(${pe}) translate(2.1 7.34)">
      <rect y="-.85" width="6.24" height="1.7" fill="#9c4e35"/>
      <path d="M.6-.65V.65M1.35-.65V.65M2.1-.65V.65M2.85-.65V.65M3.6-.65V.65M4.35-.65V.65M5.1-.65V.65M5.85-.65V.65"/>
    </g>`).join("")}</g>
      </g>
      <g fill="#d3b785" stroke="none" font-size="3.3" text-anchor="middle" letter-spacing=".36">
        <text x="-46.5" y="-9.4">${Q}</text><text x="42.5" y="-9.4">${Oe}</text>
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
  </figure>`}function Ni(Ne){let Q=(Qe,He)=>Ne?He:Qe,Oe=Ne?"/en/cabin/":"/cabin/",Ke=(Qe,He,$)=>Ne?`<span>${He}</span><span class="short" aria-hidden="true">${$}</span>`:Qe,pe=Qe=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${Qe}</svg>`,ae=Qe=>`title="${Qe}" aria-label="${Qe}"`;return`<main aria-labelledby="name">
  <canvas id="scene" aria-label="${Q("\u672A\u520A\u865F\u7B2C\u4E09\u4EBA\u7A31\u63A2\u7D22","Explore The Unpublished in third person")}" aria-describedby="controls"></canvas>
  <div id="veil" aria-hidden="true"></div>
  <button id="glint" hidden>${pe('<path d="M12 2C13 9 15 11 22 12C15 13 13 15 12 22C11 15 9 13 2 12C9 11 11 9 12 2Z"/>')}</button>
  <header>
    <a id="returnCabin" href="${Oe}#from-unpublished" aria-keyshortcuts="Escape" ${ae(Q("\u8FD4\u56DE\u5C0F\u5C4B","Return to the cabin"))}>${pe('<path d="M20 12 H4 M11 5l-7 7 7 7"/>')}<span>${Q("\u5C0F\u5C4B","Cabin")}</span></a>
    <h1 id="name">${Q("\u672A\u520A\u865F","The Unpublished")}</h1><span id="place" hidden aria-live="polite"></span>
  </header>
  <nav id="actions" aria-label="${Q("\u63A2\u7D22\u5DE5\u5177","Exploration controls")}" hidden>
    <button id="issue" hidden aria-haspopup="dialog" aria-controls="panel" ${ae(Q("\u95B1\u8B80\u672A\u520A\u865F\u7B2C\u3007\u671F","Read issue No. 0"))}>${pe('<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14"/><path d="m7 8 1 2 1 1-1 1-1 2-1-2-1-1 1-1Z"/>')}</button>
    <button id="orbit" aria-keyshortcuts="V" aria-pressed="false">${pe('<path d="m3 15 9-3 9 3-3 5H6ZM12 2v10M12 3l7 8-7-2ZM10 5v5l-5 2Z"/>')}<span id="orbitText">${Q("\u770B\u5168\u8239","View ship")}</span></button>
    <button id="leaveCar" hidden aria-keyshortcuts="V" ${ae(Q("\u8FD4\u56DE\u7B2C\u3007\u6708\u53F0","Return to Platform 0"))}>${pe('<path d="M10 3H4v18h6m-1-9h13l-5 5m5-5-5-5"/>')}<span>${Q("\u56DE\u6708\u53F0","Platform")}</span></button>
    <button id="salute" hidden aria-pressed="false" aria-keyshortcuts="G">${pe('<g transform="rotate(-13 12 12)"><path d="M2 9v4m0-2h8m-4 0V7m3 4V7m1 3q7 0 11-5v12q-4-5-11-5ZM21 4v14M6 11v5a3 3 0 0 0 3 3h3a3 3 0 0 0 0-6h-2"/></g>')}<span>${Q("\u9CF4\u7B1B","Horn")}</span></button>
    <button id="portrait" ${ae(Q("\u8FD1\u770B\u7CBE\u9748","View the spirit"))} aria-pressed="false">${pe('<path d="M7 12 12 2l5 10c3 5 2 9-5 9s-8-4-5-9ZM7 12q5 2 10 0M12 2 6 9l-2 6"/><path d="M10.5 16v1m3-1v1" stroke-width="1.8"/>')}</button>
    <button id="camera" aria-keyshortcuts="P" ${ae(Q("\u7559\u5F71\uFF0C\u88FD\u4F5C\u660E\u4FE1\u7247","Take a photo or make a postcard"))}>${pe('<path d="M3 7h4l2-3h6l2 3h4v13H3ZM4 10h3"/><circle cx="12" cy="13" r="4.2"/>')}</button>
    <button id="sound" ${ae(Q("\u74B0\u5883\u97F3","Ambient sound"))} aria-pressed="false">${pe('<path d="M4 9h3l5-4v14l-5-4H4Z"/><path id="audioIcon" d="m16 10 5 5m0-5-5 5"/>')}</button>
    <button id="help" aria-haspopup="dialog" aria-controls="panel" aria-keyshortcuts="H" ${ae(Q("\u822A\u884C\u6307\u5357","Voyage guide"))}>${pe('<circle cx="12" cy="12" r="9"/><path d="m7 17 3.4-6.6L17 7l-3.4 6.6Z"/><circle cx="12" cy="12" r=".7"/>')}</button>
  </nav>
  <div id="stick" aria-hidden="true" hidden><div id="thumb"></div></div>
  <p id="controls" class="sr">${Q("\u7528\u65B9\u5411\u9375\u6216 WASD \u79FB\u52D5\u3002Q \u548C R \u8F49\u5411\u3002\u6309 H \u67E5\u770B\u6307\u5357\uFF0C\u6309 Esc \u56DE\u5C0F\u5C4B\u3002","Move with WASD or the arrow keys. Turn with Q and R. Press H for the guide or Escape to return to the cabin.")}</p>
  <div id="itinerary" hidden>
    <button id="follow" aria-pressed="false"></button>
    <button id="endRoute" ${ae(Q("\u505C\u6B62\u5F15\u8DEF","End route"))}>${pe('<path d="m7 7 10 10M7 17 17 7"/>')}</button>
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
    <button id="nextView" aria-keyshortcuts="N" hidden>${Q("\u4E0B\u4E00\u666F","Next view")}${pe('<path d="m5 6 6 6-6 6m8-12 6 6-6 6"/>')}</button>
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
        ${Cs(Ne)}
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
        <button id="nextPunch" hidden>${pe('<path d="M19 14l3-3-4-6-6 4-6-4-4 6 3 3-2 4 4 1 5-4 5 4 4-1ZM12 9v9"/>')}<span id="punchName"></span></button>
        <button id="saveTicket" ${ae(Q("\u5B58\u4E0B\u8239\u7968\u5716\u7247","Save ticket image"))}>${pe('<path d="M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5"/>')}${Q("\u5B58\u5716","Save image")}</button>
        <button id="ribbonToggle" aria-expanded="false" aria-controls="ribbon">${pe('<path d="M5 3h14v19l-7-5-7 5z"/>')}${Q("\u66F8\u7C64","Bookmark")}</button>
        <section id="ribbon" aria-labelledby="ribbonTitle" hidden>
          <h3 id="ribbonTitle">${pe('<path d="M5 3h14v19l-7-5-7 5zM12 6v7m-3-3h6"/>')}${Q("\u591C\u822A\u66F8\u7C64","Voyage bookmark")}</h3>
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
        <button id="previousLeaf" aria-keyshortcuts="ArrowLeft" ${ae(Q("\u4E0A\u4E00\u9801","Previous page"))}>${pe('<path d="M21 12H3m7-7-7 7 7 7"/>')}</button>
        <span id="folioIndex" aria-hidden="true"></span><span id="folioTitle" class="sr" aria-live="polite"></span>
        <button id="nextLeaf" aria-keyshortcuts="ArrowRight" ${ae(Q("\u4E0B\u4E00\u9801","Next page"))}>${pe('<path d="M3 12h18m-7-7 7 7-7 7"/>')}</button>
      </div>
      <button id="restart">${Ke("\u56DE\u5230\u77F3\u968E","Back to the steps","Steps")}</button>
      <button id="board">${Ke("\u524D\u5F80\u7532\u677F","Go to the deck","Deck")}</button>
      <button id="stairs">${Ke("\u524D\u5F80\u6A13\u68AF","Find the stairs","Stairs")}</button>
      <button id="platform" hidden>${Q("\u56DE\u5230\u6708\u53F0","Back to platform")}</button>
      <button id="close" autofocus>${Q("\u7E7C\u7E8C","Resume")}</button>
    </footer>
  </dialog>
  <section id="finder" hidden aria-label="${Q("\u76F8\u6A5F","Camera")}">
    <div id="sights" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <button id="finishPhoto" aria-keyshortcuts="Escape">${pe('<path d="M5 5l14 14M19 5 5 19"/>')}${Q("\u7D50\u675F\u7559\u5F71","Exit camera")}</button>
    <p id="compose">${Q("\u62D6\u66F3\u69CB\u5716\u3000\xB7\u3000\u96D9\u6307\u6216\u6EFE\u8F2A\u7E2E\u653E","Drag to frame   \xB7   Pinch or scroll to zoom")}</p>
    <button id="angle" aria-pressed="false" aria-keyshortcuts="F">${pe('<path d="M2 5h20v14H2Zm1 13 6-8 4 5 3-4 5 7"/><circle cx="15" cy="8" r="1"/>')}<span id="angleName"></span></button>
    <button id="shutter" ${ae(Q("\u6309\u4E0B\u5FEB\u9580","Take photo"))} aria-haspopup="dialog" aria-controls="proof" aria-keyshortcuts="E"></button>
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
      <a id="savePhoto" aria-disabled="true">${pe('<path d="M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5"/>')}${Q("\u5132\u5B58\u5716\u7247","Save photo")}</a>
      <button id="donePrint" autofocus>${Q("\u5B8C\u6210","Done")}</button>
    </footer>
  </dialog>
  <dialog id="turnstile" aria-labelledby="boarding">
    ${pe('<path d="M4 14V6q0-3 8-3t8 3v8q0 3-3 3H7q-3 0-3-3ZM4 7h16M4 12h16M7 15h1m8 0h1m-5-8v5M4 22l4-5m12 5-4-5"/>')}
    ${pe('<path d="M12 2v12M12 3l6 8-6-2M2 15l10-3 10 3-4 5H6ZM1 22q2-1 5 0t6 0 6 0 5 0"/>')}
    ${pe('<path d="M12 21Q1 14 2 8A5.4 5.4 0 0 1 12 6A5.4 5.4 0 0 1 22 8Q23 14 12 21ZM5 11H9L11 8L13 15L15 11H19"/>')}
    ${pe('<path d="M12 19L2 5l10 5 10-5-7 11-3 3Zm0 0v-9M2 5l7 8m13-8-7 8M7 17l-4 3m5-1-2 3"/>')}
    <p id="boarding" role="status"></p>
    <button id="stay" autofocus></button>
  </dialog>
  <div id="curtain">
    <div>
      ${pe('<path d="M12 1C11 9 9 11 1 12c8 1 10 3 11 11 1-8 3-10 11-11-8-1-10-3-11-11Z"/><circle cx="12" cy="12" r="2"/>')}
      <div id="loading" role="status">${Q("\u6B63\u5728\u8F09\u5165\u672A\u520A\u865F\u2026","Loading The Unpublished\u2026")}</div>
      <noscript>${Q("\u8ACB\u555F\u7528 JavaScript \u4E26\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002","Enable JavaScript and reload the page.")}</noscript>
      <a id="retry" href="${Oe}unpublished/">${Q("\u91CD\u65B0\u8F09\u5165","Reload")}</a>
    </div>
  </div>
</main>`}function Ii(Ne,Q,Oe){let Ke=document.createElement("link");return Ke.rel="stylesheet",Ke.href=Q,new Promise((pe,ae)=>{Oe.throwIfAborted();let Qe=()=>ae(Oe.reason);Oe.addEventListener("abort",Qe,{once:!0}),Ke.onload=()=>{Oe.removeEventListener("abort",Qe),pe()},Ke.onerror=()=>ae(new Error("Voyage stylesheet unavailable")),Ne.append(Ke,document.createRange().createContextualFragment(Ni(document.documentElement.lang.startsWith("en"))))})}function Ri({userAgent:Ne,platform:Q,maxTouchPoints:Oe}){return/iPhone|iPad|iPod/.test(Ne)||Oe>1&&(Q==="MacIntel"||/Macintosh/.test(Ne))}var St={ao:"/assets/cabin/voyage-ao.bin.gz?v=3dca79badcd0",noise:"/assets/cabin/voyage-noise.bin?v=43bee01f8d81",etching:"/assets/cabin/voyage-etching.webp?v=33928433d411",sky:"/assets/cabin/voyage-sky.webp?v=9dd00e374eec",floor:"/assets/cabin/voyage-floor.webp?v=2907a8accaf5",sea:"/assets/cabin/voyage-sea.m4a?v=c1608f7639f2",hatch:"/assets/cabin/voyage-hatch.m4a?v=58706598252d",journeys:{"seventh-car":{url:"/assets/cabin/voyage-seventh-car.js?v=da8e382b0836",programs:["coach","deep","plankton"]},"night-ferry":{url:"/assets/cabin/voyage-night-ferry.js?v=f3ac2de054ed",programs:["beacon","flotilla"]},"whale-heart":{url:"/assets/cabin/voyage-whale-heart.js?v=2a6687eef744",programs:["engine","embers"]},"sky-post":{url:"/assets/cabin/voyage-sky-post.js?v=83c79e5d04a4",programs:["paper"]},"sea-letters":{url:"/assets/cabin/voyage-sea-letters.js?v=6b349480020c",programs:["islands","spindrift"]}},worker:"/assets/cabin/voyage-shapes.js?v=8393d2aaecbd"},ia={"air.f":`in vec2 st;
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
}`},ra={step:.08,min:-600,max:600,rows:[[-569,-569,-59,-59,59,59],[-568,-568,-60,-59,59,60],[-567,-567,-60,-59,58,60],[-566,-566,-60,-59,56,60],[-565,-565,-61,-59,56,61],[-564,-564,-61,-59,57,61],[-563,-562,-62,-58,57,62],[-561,-561,-62,-58,56,62],[-560,-559,-63,-58,56,63],[-558,-558,-64,-57,39,40,55,64],[-557,-557,-64,-56,36,41,49,64],[-556,-556,-65,-55,-51,-47,-36,-36,-34,-34,-31,-29,29,65],[-555,-555,-65,-25,25,65],[-554,-554,-65,-20,20,65],[-553,-553,-66,-16,16,66],[-552,-552,-66,-11,11,66],[-551,-551,-67,-7,7,67],[-550,-549,-67,67],[-548,-547,-68,68],[-546,-544,-69,69],[-543,-542,-70,70],[-541,-539,-71,71],[-538,-536,-72,72],[-535,-535,-73,-33,-30,30,33,73],[-534,-534,-73,-36,-26,26,36,73],[-533,-533,-74,-38,-25,25,38,74],[-532,-532,-74,-39,-24,24,39,74],[-531,-531,-74,-40,-23,23,40,74],[-530,-529,-75,-41,-22,22,41,75],[-528,-528,-75,-41,-21,21,41,75],[-527,-524,-76,-42,-21,21,42,76],[-523,-523,-77,-42,-21,21,42,77],[-522,-522,-77,-41,-21,21,41,77],[-521,-520,-78,-41,-22,22,41,78],[-519,-519,-78,-40,-23,23,40,78],[-518,-518,-79,-39,-24,24,39,79],[-517,-517,-79,-38,-25,25,38,79],[-516,-516,-80,-36,-26,26,36,80],[-515,-515,-80,-33,-30,30,33,80],[-514,-514,-80,80],[-513,-510,-81,81],[-509,-507,-82,82],[-506,-505,-83,83],[-504,-504,-83,-21,-17,-16,-2,-2,3,4,17,18,22,83],[-503,-503,-84,-23,24,84],[-502,-502,-84,-23,25,84],[-501,-500,-84,-25,26,84],[-499,-499,-84,-26,27,84],[-498,-497,-85,-26,27,85],[-496,-496,-86,-25,27,86],[-495,-494,-86,-25,26,86],[-493,-490,-87,-25,25,87],[-489,-487,-88,-25,25,88],[-486,-486,-89,-25,25,88],[-485,-483,-89,-25,25,89],[-482,-478,-90,-25,25,90],[-477,-475,-89,-25,25,89],[-474,-473,-89,-24,25,89],[-472,-472,-89,-24,25,90],[-471,-471,-90,-24,25,90],[-470,-470,-92,-24,25,92],[-469,-468,-93,-24,25,93],[-467,-466,-94,-24,25,94],[-465,-465,-94,-25,25,61,73,94],[-464,-464,-94,-25,26,59,75,94],[-463,-463,-95,-25,26,59,75,95],[-462,-462,-95,-25,26,59,76,95],[-461,-461,-95,-25,26,58,76,95],[-460,-460,-95,-25,25,58,76,95],[-459,-458,-96,-25,25,59,76,96],[-457,-457,-96,-25,25,25,29,35,49,55,59,59,76,96],[-456,-456,-96,-25,31,33,51,53,76,96],[-455,-455,-97,-25,76,96],[-454,-452,-97,-25,76,97],[-451,-451,-97,-58,-52,-49,-33,-30,76,97],[-450,-450,-97,-59,76,97],[-449,-449,-97,-63,76,97],[-448,-447,-98,-65,76,98],[-446,-446,-98,-66,76,98],[-445,-443,-99,-66,76,99],[-442,-442,-99,-65,76,99],[-441,-441,-100,-65,76,100],[-440,-440,-100,-64,76,100],[-439,-436,-100,-62,76,100],[-435,-432,-101,-62,76,101],[-431,-428,-102,-62,76,102],[-427,-427,-102,-73,-67,-62,76,102],[-426,-426,-103,-75,-65,-62,76,103],[-425,-425,-103,-76,-65,-61,77,103],[-424,-424,-103,-76,-64,-61,78,103],[-423,-423,-103,-77,-63,-61,78,103],[-422,-422,-103,-77,-63,-60,78,103],[-421,-421,-104,-77,-63,-60,78,104],[-420,-420,-104,-77,-64,-60,62,66,78,104],[-419,-419,-104,-76,-64,-60,63,66,78,104],[-418,-418,-104,-76,-64,-60,63,66,77,104],[-417,-417,-104,-75,-65,-60,63,67,76,104],[-416,-416,-104,-74,-66,-62,63,69,75,104],[-415,-415,-105,-63,62,105],[-414,-410,-105,-63,63,105],[-409,-404,-106,-63,63,106],[-403,-403,-107,-63,65,107],[-402,-398,-107,-63,67,107],[-397,-395,-108,-63,67,108],[-394,-394,-108,-63,66,108],[-393,-393,-108,-62,62,108],[-392,-392,-108,-62,68,108],[-391,-391,-109,-62,69,109],[-390,-390,-109,-62,70,109],[-389,-389,-109,-61,70,109],[-388,-388,-109,-60,70,109],[-387,-387,-109,-66,71,109],[-386,-385,-109,-68,71,109],[-384,-384,-110,-72,71,110],[-383,-383,-110,-73,71,110],[-382,-380,-110,-74,70,110],[-379,-378,-110,-74,72,110],[-377,-377,-111,-74,73,111],[-376,-375,-111,-73,73,111],[-374,-371,-111,-69,73,111],[-370,-370,-112,-69,73,112],[-369,-364,-112,-70,73,112],[-363,-362,-113,-70,73,113],[-361,-361,-113,-69,73,113],[-360,-359,-113,-69,72,113],[-358,-357,-113,-69,71,113],[-356,-348,-114,-69,70,114],[-347,-345,-115,-69,71,115],[-344,-344,-115,-69,72,115],[-343,-342,-115,-70,72,115],[-341,-341,-115,-71,72,115],[-340,-333,-116,-71,72,116],[-332,-331,-117,-71,72,117],[-330,-330,-117,-71,73,75,87,117],[-329,-329,-116,-71,73,73,89,116],[-328,-328,-115,-81,-75,-73,89,115],[-327,-327,-115,-82,90,115],[-326,-326,-114,-82,90,114],[-325,-324,-114,-83,89,114],[-323,-322,-115,-83,89,115],[-321,-321,-116,-83,89,116],[-320,-320,-118,-83,90,117],[-319,-315,-118,-83,90,118],[-314,-306,-119,-83,90,119],[-305,-305,-119,-82,90,119],[-304,-304,-120,-82,90,120],[-303,-303,-120,-81,90,120],[-302,-297,-120,-77,90,120],[-296,-296,-120,-76,90,120],[-295,-295,-120,-88,-83,-76,90,120],[-294,-294,-121,-90,-81,-76,90,121],[-293,-292,-121,-91,-80,-76,90,121],[-291,-291,-121,-91,-79,-76,90,121],[-290,-289,-121,-92,-79,-76,90,121],[-288,-287,-121,-91,-80,-77,90,121],[-286,-286,-121,-90,-81,-77,90,121],[-285,-285,-121,-89,-82,-77,90,121],[-284,-284,-121,-87,-84,-77,90,121],[-283,-283,-121,-77,90,121],[-282,-281,-122,-77,91,122],[-280,-279,-122,-77,92,122],[-278,-278,-122,-77,79,80,91,122],[-277,-277,-122,-77,76,80,91,122],[-276,-276,-122,-77,77,81,90,122],[-275,-275,-122,-77,77,82,89,122],[-274,-274,-122,-77,76,84,87,122],[-273,-273,-122,-77,76,122],[-272,-270,-122,-77,77,122],[-269,-269,-122,-76,77,122],[-268,-268,-123,-76,77,123],[-267,-267,-123,-77,77,123],[-266,-266,-123,-78,77,123],[-265,-265,-123,-78,78,123],[-264,-259,-123,-78,79,123],[-258,-258,-123,-78,80,123],[-257,-251,-123,-78,81,123],[-250,-250,-123,-78,80,123],[-249,-249,-123,-78,78,123],[-248,-248,-123,-78,75,123],[-247,-247,-123,-78,74,123],[-246,-246,-123,-77,37,123],[-245,-244,-123,-76,37,123],[-243,-242,-124,-75,37,124],[-241,-241,-124,-73,37,124],[-240,-227,-124,-31,37,124],[-226,-224,-124,-32,37,124],[-223,-223,-124,-33,37,124],[-222,-221,-124,-32,37,124],[-220,-219,-124,-31,37,124],[-218,-218,-125,-30,37,125],[-217,-217,-125,-30,36,125],[-216,-216,-125,-28,34,125],[-215,-197,-125,125],[-196,-196,-125,-79,-61,125],[-195,-195,-125,-80,-60,125],[-194,-188,-125,-81,-59,125],[-187,-169,-126,-81,-59,126],[-168,-167,-126,-80,-60,126],[-166,-166,-125,124],[-165,-164,-124,124],[-163,-162,-123,123],[-161,-160,-124,124],[-159,-159,-124,125],[-158,-149,-126,126],[-148,-148,-127,-32,25,127],[-147,-146,-127,-33,26,127],[-145,-143,-127,-34,27,127],[-142,-140,-127,-34,28,127],[-139,-95,-127,-34,27,127],[-94,-94,-127,-34,78,127],[-93,-93,-127,-34,80,127],[-92,-91,-127,-34,81,127],[-90,-89,-127,-34,82,127],[-88,-88,-127,-80,83,127],[-87,-87,-128,-80,83,128],[-86,-86,-128,-81,83,128],[-85,-82,-128,-81,82,128],[-81,-81,-128,-83,82,128],[-80,-76,-128,-84,82,128],[-75,-74,-127,-84,82,127],[-73,-63,-128,-84,82,128],[-62,-59,-128,-84,81,128],[-58,-58,-128,-84,82,128],[-57,-57,-128,-84,84,128],[-56,-56,-128,-83,84,128],[-55,-54,-128,-81,85,128],[-53,-35,-128,-82,85,128],[-34,-33,-128,-82,84,128],[-32,-32,-128,-82,83,128],[-31,-29,-128,-82,81,128],[-28,-27,-128,-83,81,128],[-26,-26,-128,-83,80,128],[-25,-25,-128,-83,78,128],[-24,-24,-128,-82,79,128],[-23,-22,-128,-81,80,128],[-21,-21,-128,-80,81,128],[-20,-20,-128,-81,82,128],[-19,-18,-128,-83,82,128],[-17,-17,-127,-84,82,127],[-16,-16,-126,-84,81,126],[-15,-15,-126,-85,81,126],[-14,-13,-125,-87,80,125],[-12,-11,-125,-88,80,125],[-10,-10,-126,-88,80,126],[-9,-9,-126,-88,81,126],[-8,-8,-127,-88,81,127],[-7,8,-128,-88,81,128],[9,10,-128,-87,81,128],[11,11,-128,-85,81,128],[12,12,-128,-84,81,128],[13,13,-128,-85,81,128],[14,24,-128,-85,80,128],[25,25,-128,-85,81,128],[26,30,-128,-85,83,128],[31,35,-128,-85,83,133],[36,38,-128,-84,83,133],[39,44,-128,-85,83,133],[45,45,-128,-97,-90,-88,83,133],[46,46,-128,-97,-89,-89,83,133],[47,49,-128,-98,83,133],[50,50,-127,-98,91,133],[51,51,-128,-98,92,133],[52,53,-128,-98,93,133],[54,69,-128,-98,94,133],[70,73,-128,-98,94,128],[74,74,-128,-97,94,128],[75,75,-127,-96,94,127],[76,76,-127,-85,94,127],[77,78,-128,-85,93,128],[79,79,-128,-85,91,128],[80,82,-128,-85,81,128],[83,83,-127,-85,81,127],[84,84,-126,-85,81,126],[85,90,-125,-85,81,125],[91,91,-126,-84,81,126],[92,92,-127,-84,80,127],[93,99,-128,-82,80,128],[100,101,-127,-82,80,127],[102,104,-128,-82,80,128],[105,105,-128,-82,82,128],[106,112,-128,-82,83,128],[113,115,-127,-82,83,127],[116,118,-127,-81,83,127],[119,129,-127,-82,83,127],[130,130,-127,-82,82,127],[131,133,-127,-82,80,127],[134,134,-127,-82,80,80,94,127],[135,136,-127,-82,95,127],[137,137,-127,-82,96,127],[138,141,-127,-83,96,127],[142,142,-127,-82,96,127],[143,144,-127,-81,96,127],[145,145,-127,-80,96,127],[146,146,-127,-79,96,127],[147,147,-127,-77,96,127],[148,149,-127,-78,96,127],[150,151,-127,-79,96,127],[152,152,-127,-80,96,127],[153,153,-127,-81,96,127],[154,176,-127,-82,96,127],[177,177,-127,-81,96,127],[178,180,-127,-79,96,127],[181,192,-127,-80,96,127],[193,193,-127,-80,95,127],[194,194,-127,-80,94,127],[195,196,-127,-80,83,127],[197,198,-127,-80,82,127],[199,199,-127,-80,83,127],[200,201,-126,-80,85,126],[202,206,-126,-79,86,126],[207,208,-126,-80,86,126],[209,209,-125,-80,86,125],[210,210,-124,-80,86,124],[211,211,-124,-80,-22,22,86,124],[212,213,-123,-80,-22,22,86,123],[214,215,-124,-80,-22,22,86,124],[216,216,-125,-80,-22,22,86,125],[217,222,-126,-80,-22,22,86,126],[223,224,-126,-80,-22,22,85,126],[225,225,-126,-80,-22,22,83,126],[226,228,-126,-80,-22,22,82,126],[229,229,-126,-80,-22,23,81,126],[230,230,-126,-80,-22,24,80,126],[231,232,-126,-79,-22,126],[233,234,-126,-78,-22,126],[235,235,-126,-77,-23,126],[236,240,-126,126],[241,241,-126,62,77,126],[242,242,-126,60,78,126],[243,243,-126,60,79,126],[244,246,-125,60,79,125],[247,247,-125,59,79,125],[248,249,-125,59,80,125],[250,251,-125,60,79,125],[252,257,-125,59,79,125],[258,259,-125,60,79,125],[260,261,-125,59,80,125],[262,262,-125,59,79,125],[263,266,-125,60,79,125],[267,267,-125,61,78,125],[268,268,-125,63,66,73,76,125],[269,274,-125,125],[275,276,-124,124],[277,278,-125,125],[279,279,-125,-30,27,125],[280,280,-125,-31,29,125],[281,281,-124,-32,29,124],[282,283,-124,-32,30,124],[284,285,-124,-32,31,124],[286,286,-124,-32,32,124],[287,288,-124,-32,31,124],[289,299,-124,-32,30,124],[300,300,-123,-32,30,72,87,123],[301,301,-123,-32,30,71,88,123],[302,305,-124,-32,30,71,88,124],[306,307,-123,-32,30,71,88,123],[308,312,-123,-32,88,123],[313,313,-123,-73,88,123],[314,314,-123,-74,88,123],[315,315,-123,-75,88,123],[316,316,-123,-79,88,123],[317,318,-123,-80,88,123],[319,320,-123,-81,88,123],[321,322,-122,-81,88,122],[323,324,-122,-80,88,122],[325,335,-122,-79,88,122],[336,336,-122,-78,88,122],[337,337,-122,-88,-82,-78,88,122],[338,338,-122,-89,-81,-76,88,122],[339,339,-122,-89,-81,-75,88,122],[340,340,-122,-90,-80,-75,88,122],[341,341,-122,-90,-80,-76,88,122],[342,343,-121,-89,-81,-76,88,121],[344,344,-121,-87,-83,-76,88,121],[345,347,-121,-76,88,121],[348,348,-121,-76,89,121],[349,350,-121,-76,90,121],[351,351,-121,-76,74,78,90,121],[352,352,-121,-76,75,79,90,121],[353,353,-121,-76,75,79,89,121],[354,354,-121,-76,75,80,89,121],[355,355,-121,-76,75,82,87,121],[356,357,-121,-76,75,121],[358,358,-119,-76,75,119],[359,359,-118,-76,75,118],[360,360,-118,-76,76,118],[361,361,-117,-77,76,117],[362,363,-117,-78,76,117],[364,364,-117,-78,75,117],[365,366,-118,-78,75,118],[367,367,-119,-78,75,119],[368,370,-120,-78,75,120],[371,371,-119,-78,78,119],[372,373,-119,-78,79,119],[374,377,-119,-78,80,119],[378,379,-119,-78,79,119],[380,380,-119,-78,78,119],[381,382,-119,-78,74,119],[383,383,-119,-78,72,119],[384,384,-118,-77,68,118],[385,386,-118,-75,69,118],[387,387,-118,-74,70,118],[388,388,-118,-73,71,118],[389,389,-118,-64,71,118],[390,390,-118,-66,71,118],[391,391,-118,-68,70,118],[392,392,-118,-69,70,118],[393,395,-118,-69,69,118],[396,398,-117,-69,69,117],[399,400,-117,-68,70,117],[401,402,-117,-68,71,117],[403,403,-117,-67,71,117],[404,404,-117,-67,72,117],[405,406,-117,-65,72,117],[407,407,-116,-65,72,116],[408,409,-116,-65,71,116],[410,413,-116,-65,72,116],[414,415,-116,-65,71,116],[416,416,-116,-65,72,116],[417,419,-115,-64,72,115],[420,422,-115,-64,71,115],[423,423,-114,-64,70,114],[424,424,-114,-64,69,114],[425,428,-114,-65,69,114],[429,429,-114,-76,-71,-68,69,114],[430,430,-114,-77,-70,-69,69,114],[431,431,-114,-78,69,114],[432,436,-113,-78,69,113],[437,437,-113,-78,81,113],[438,438,-113,-78,83,113],[439,439,-112,-78,83,112],[440,442,-112,-78,84,112],[443,444,-112,-78,83,112],[445,445,-112,-78,81,112],[446,449,-111,-78,70,111],[450,450,-110,-78,70,110],[451,451,-111,-78,70,111],[452,457,-110,-78,70,110],[458,460,-109,-78,70,109],[461,462,-109,-78,69,109],[463,466,-108,-78,69,108],[467,467,-108,-78,72,108],[468,468,-107,-78,73,107],[469,471,-107,-78,74,107],[472,474,-106,-78,74,106],[475,475,-106,-78,73,106],[476,476,-106,-78,72,106],[477,478,-105,-78,68,105],[479,479,-105,-78,66,105],[480,480,-105,-78,32,105],[481,482,-104,-78,32,104],[483,483,-104,-78,-55,-52,-34,-31,32,104],[484,484,-104,-78,-61,-61,-57,-50,-36,-29,-25,-25,32,104],[485,488,-103,-78,-61,-25,32,103],[489,490,-102,-78,-61,-25,32,102],[491,491,-102,-77,-62,-25,32,102],[492,492,-102,-76,-63,-25,32,102],[493,494,-101,-25,32,101],[495,495,-100,-25,32,100],[496,496,-98,-25,32,98],[497,497,-98,-25,32,97],[498,501,-97,-25,32,97],[502,502,-97,-25,31,97],[503,504,-98,-25,31,98],[505,506,-98,-26,31,98],[507,507,-97,-27,31,97],[508,509,-97,-27,32,97],[510,511,-96,-26,32,96],[512,512,-96,-25,32,96],[513,513,-95,-25,32,95],[514,514,-95,-24,-17,-10,10,24,31,95],[515,515,-95,-33,-30,-11,11,30,33,95],[516,516,-94,-36,-26,-11,11,26,36,94],[517,517,-94,-38,-25,-11,12,25,38,94],[518,518,-94,-39,-24,-11,12,24,39,94],[519,519,-93,-40,-23,-11,12,23,40,93],[520,521,-93,-41,-22,-11,12,22,41,93],[522,522,-92,-41,-21,-11,12,21,41,92],[523,523,-91,-42,-21,-11,12,21,42,91],[524,526,-91,-42,-21,-12,12,21,42,91],[527,527,-90,-42,-21,-12,12,21,42,90],[528,528,-90,-41,-21,-12,12,21,41,90],[529,530,-89,-41,-22,-11,12,22,41,89],[531,531,-88,-40,-23,-11,12,23,40,88],[532,532,-88,-39,-24,-11,12,24,39,88],[533,533,-87,-38,-25,-10,12,25,38,87],[534,534,-87,-36,-26,-10,12,26,36,87],[535,535,-86,-33,-30,-10,12,30,33,86],[536,536,-86,-10,11,86],[537,537,-85,-9,10,85],[538,538,-85,-12,12,85],[539,539,-84,-13,13,84],[540,540,-84,-14,14,84],[541,541,-83,-14,14,83],[542,543,-82,-14,14,82],[544,545,-81,-14,14,81],[546,546,-80,-14,14,80],[547,547,-79,-14,14,79],[548,549,-78,-14,14,78],[550,550,-77,-14,14,77],[551,552,-76,-14,14,76],[553,553,-75,-14,14,75],[554,554,-74,-14,14,74],[555,556,-73,-14,14,73],[557,557,-72,-14,14,72],[558,558,-71,-14,14,71],[559,560,-70,-14,14,70],[561,561,-69,-13,13,69],[562,562,-68,-12,12,68],[563,563,-67,67],[564,564,-66,66],[565,565,-65,65],[566,566,-64,64],[567,567,-63,63],[568,568,-62,62],[569,569,-61,61],[570,570,-60,60],[571,571,-59,59],[572,572,-58,58],[573,573,-56,56],[574,574,-54,54],[575,575,-51,51],[576,576,-49,49],[577,577,-47,47],[578,578,-45,45],[579,579,-43,43],[580,580,-41,41],[581,581,-39,39],[582,582,-36,36],[583,583,-34,34],[584,584,-32,32],[585,585,-29,29],[586,586,-26,26],[587,587,-24,24],[588,588,-21,21],[589,589,-18,18],[590,590,-15,15],[591,591,-12,12],[592,592,-9,9],[593,593,-6,6],[594,594,-4,4],[595,595,-1,1]]};async function $s(Ne,{signal:Q,motion:Oe,exit:Ke,failedToLoad:pe}){let ae=Ne!==document,Qe=!ae&&location.hash==="#cellar",He=Ri(navigator),$=Oe(),Hi=ae?Ii(Ne,"/assets/cabin/voyage-screen.css?v=a56e3172d647",Q):Promise.resolve(),Ve=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Xe=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],$e=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],zo=(e,t,n)=>Ve($e(e,1-n),$e(t,n)),lt=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],tt=e=>$e(e,1/(Math.hypot(...e)||1)),De=e=>13.6+6.4*Math.pow(Math.max(0,-e/54),3)+2.5*Math.pow(Math.max(0,e/48),4),sn=[[-54,0],[-52,1.4],[-47,4.5],[-40,7.2],[-32,9],[-20,10.3],[5,10.65],[28,10.1],[40,8.4],[46,5],[48,0]];function Vi(e){if(e<=-54||e>=48)return 0;let t=0;for(;sn[t+1][0]<e;)t++;let[n,a]=sn[t],[o,i]=sn[t+1],s=u=>{let h=sn[Math.max(0,u-1)],f=sn[Math.min(sn.length-1,u+1)];return(f[1]-h[1])/(f[0]-h[0])},r=(e-n)/(o-n);return a+(i-a)*r*r*(3-2*r)+(o-n)*r*(1-r)*((1-r)*s(t)-r*s(t+1))}function Es(e,t){let n=Math.max(0,Math.min(1.4,1-t/De(e)));return Vi((e-(-54+n*5))*102/(102-9*n)+-54)*(1-.084*n-.073*n*n)}let Zn=[0,1,0],Ns=[1,0,0],Di=[0,0,1],ln=2*Math.PI,Ue=null,ct=0;function _i(){let e=new ArrayBuffer(Ue.buffer.byteLength*2);new Uint8Array(e).set(new Uint8Array(Ue.buffer)),Ue=new Float32Array(e,Ue.byteOffset)}function Po(e,t,n,a,o,i){Ue[ct++]=e[0],Ue[ct++]=e[1],Ue[ct++]=e[2],Ue[ct++]=t[0],Ue[ct++]=t[1],Ue[ct++]=t[2],Ue[ct++]=n,Ue[ct++]=a,Ue[ct++]=o,Ue[ct++]=i}function It(e,t,n,a,o=0,i,s,r){ct+30>Ue.length&&_i();let u=i||tt(lt(Xe(t,e),Xe(n,e))),h=(a>>16&255)/255,f=(a>>8&255)/255,y=(a&255)/255;Po(e,u,h,f,y,o),Po(t,s||u,h,f,y,o),Po(n,r||u,h,f,y,o)}function cn(e,t,n,a,o,i=0){It(e,t,n,o,i),It(e,n,a,o,i)}function sa(e,t,n,a,o,i){let s=$e(Xe(Xe(Xe($e(e,2),t),n),a),.5),r=Ve(s,t),u=Ve(r,n),h=Ve(s,n),f=Ve(s,a),y=Ve(r,a),x=Ve(u,a),b=Ve(h,a);cn(f,y,x,b,o,i),cn(r,s,h,u,o,i),cn(u,h,b,x,o,i),cn(s,r,y,f,o,i),cn(y,r,u,x,o,i),cn(s,f,b,h,o,i)}function Is(e,t,n,a=0,o=0,i=0,s=0){let r=Math.cos(o),u=Math.sin(o),h=Math.cos(i),f=Math.sin(i),y=Math.cos(s),x=Math.sin(s);function b(c,d,m){let M=y*d-x*m,A=x*d+y*m,S=h*c-f*M;return[r*S+u*A,f*c+h*M,r*A-u*S]}sa(e,b(t[0],0,0),b(0,t[1],0),b(0,0,t[2]),n,a)}function la(e){let t=tt(lt(Math.abs(e[1])>.999?Di:Zn,e));return[t,lt(e,t)]}function Rs(e,t,n,a,o=0,i=n){let s=Xe(t,e),[r,u]=la(tt(s));sa(zo(e,t,.5),s,$e(r,n),$e(u,i),a,o)}function ca(e,t,n,a,o,i){let s,r,u;for(let h=0;h<e.length;h++){let f=tt(Xe(e[Math.min(e.length-1,h+1)],e[Math.max(0,h-1)])),y=u?tt(lt(u,f)):la(f)[0],x=lt(f,y);u=x;let b=[],c=[],d=e[h];for(let m=0;m<o;m++){let M=ln*m/o,A=Ve($e(y,Math.cos(M)),$e(x,Math.sin(M)));c.push(A),b.push(Ve(d,$e(A,typeof t=="number"?t:t[h])))}for(let m=0;m<o;m++){let M=(m+1)%o;h>0&&(It(s[m],s[M],b[M],n,a,r[m],r[M],c[M]),It(s[m],b[M],b[m],n,a,r[m],c[M],c[m])),i&&m>=1&&M>0&&(h||It(b[0],b[M],b[m],n,a),h===e.length-1&&It(b[0],b[m],b[M],n,a))}s=b,r=c}}function Hs(e,t,n,a,o=0,i=7,s=n){ca([e,t],[n,s],a,o,i,!0)}function Vs(e,t,n,a=0,o=5){ca(e,t,n,a,o,!1)}function Ds(e,t,n,a=0,o=12,i=8){typeof t=="number"&&(t=[t,t,t]);let s,r;for(let u=0;u<=i;u++){let h=ln*.5*u/i,f=Math.cos(h),y=Math.sin(h),x=[],b=[];for(let c=0;c<o;c++){let d=ln*c/o,m=Math.cos(d)*y,M=Math.sin(d)*y;x.push(Ve(e,[m*t[0],f*t[1],M*t[2]])),b.push(tt([m/t[0],f/t[1],M/t[2]]))}if(u)for(let c=0;c<o;c++){let d=(c+1)%o;u>1&&It(s[c],s[d],x[d],n,a,r[c],r[d],b[d]),u<i&&It(s[c],x[d],x[c],n,a,r[c],b[d],b[c])}s=x,r=b}}let _e=Object.freeze({quayX:-7.75,quayZ:20.5,quayS:56,quayY:5.8,topY:14.5,stairStart:4,stairEnd:20,gateX:4,gateZ:10.55,gateY:13.65,openingSeconds:2,approachSpeed:5.43,deckSpeed:4.35}),Je=[{x:-3.45,rx:1.46,rz:1.06,color:6499366},{x:4.25,radius:1.24,color:1784916},{x:11.95,rx:1.38,rz:.94,color:2244918}],Yn=3.85,Tt=5.9,qt=13.658,fa=1.28,ha=[[13,31],[16,61],[32,76],[47,52],[59,24],[75,43],[87,17]],Lt=Je[0].x-Yn,Rt=Je[2].x+Yn,ua=e=>Math.min(2,Math.max(0,Math.floor((e-Lt)/(Yn*2))));function Ht(e,t){return e>Lt&&e<Rt&&Math.abs(t)<Tt?ua(e):-1}function da(e,t,n){let a=Je[e],o=Math.abs(t-a.x),i=Math.abs(n);return a.radius?Math.hypot(o,i)-a.radius:Math.hypot(Math.max(0,o-a.rx),Math.max(0,i-a.rz))}function Kn(e,t){let n=ua(e),a=Math.abs(e-Je[n].x),o=Math.abs(t);if(!(e<Lt-.4||e>Rt+.4||o>8))return o>Tt+.61?De(e)+.012:e<Lt+.4||e>Rt-.4||o>Tt-.57&&a>fa-.35?null:o>Tt-.57?qt+(De(e)+.012-qt)*Math.max(0,(o-Tt)/.61):a>Yn-.43&&o>fa-.35||a>2.71&&(o>1.25||e<Je[0].x||e>Je[2].x)||da(n,e,t)<.295?null:qt}function Fi(e,t){let n=t[0]-e.x,a=t[2]-e.z,o=Math.hypot(n,a);if(e.x<Lt-o||e.x>Rt+o||Math.abs(e.z)>Tt+o)return 99;let i=qe(e);for(let s=.2;s<o;s+=.095){let r=e.x+n*s/o,u=e.z+a*s/o;if(i?ga(r,u)===null:Kn(r,u)===null)return Math.max(.16,s-.07)}return 99}let Ce=17.95,Fe=Je[1].x,oe={toe:2.1,top:8.34,z:7.34,half:.85,steps:24,clearance:.35},pa=[{x:Fe-7.4,radius:1.02},{x:Fe+7.4,radius:1.15}];function qn(e,t){let n=De(Fe+t*oe.toe)+.012,a=Math.max(0,Math.min(1,(e-oe.toe)/(oe.top-oe.toe)));return n+(Ce-n)*a}function qe(e){return e.y===Ce&&e.x>Lt&&e.x<Rt&&Math.abs(e.z)<8.34}function Ee(e){let t=Math.sign(e.z),n=(e.x-Fe)*t;return n>=oe.toe&&n<oe.top&&Math.abs(Math.abs(e.z)-oe.z)<oe.half&&Math.abs(e.y-qn(n,t))<.001}function Ao(e,t){return Math.abs(t)<3.1?e<1?0:e>7.5?1:2:-1}function ga(e,t){let n=Math.abs(t),a=(e-Fe)*Math.sign(t);if(e<Lt+.34||e>Rt-.34||n>oe.z+oe.half-oe.clearance||a>oe.toe-.3&&a<oe.top+.29&&n>oe.z-oe.half-.29&&(a<oe.top||n<oe.z-oe.half+.29))return null;if(n>3.73)return Ce;let o=Math.abs(e-Fe);if(o<2.55)return Ce;if(o<3.25)return null;let i=pa[e<Fe?0:1],s=Math.abs(e-i.x);return n>2.47&&s>.91||s>3.23||Math.hypot(s,n)<i.radius+.3?null:Ce}function Qi(e,t,n){if(e<Lt-.3||e>Rt+.3||Math.abs(t)>8.7)return;let a=Math.sign(t),o=(e-Fe)*a,i=Math.abs(Math.abs(t)-oe.z);if(o>=oe.toe&&o<oe.top&&i<=oe.half-oe.clearance){let s=qn(o,a);if(s<De(e)+.23||Math.abs(n-s)<.22)return s}if(n>Ce-.22)return ga(e,t);if(o>=oe.toe-.22&&o<oe.toe+3.04&&i<oe.half+.24&&(o>=oe.toe||i>oe.half-oe.clearance))return null}let fn=-44.88,Ln=44.61,Xn=-3.98,va=[[fn,0,.72,2.82],[Ln,Xn,.92,1.47],[-13.37,-5.6,2.43,1.06],[19.78,5.55,1.73,.96],[29.8,-5.73,1.39,.684]];function Ui(e,t){return va.some(([n,a,o,i])=>Math.abs(e-n)<o&&Math.abs(t-a)<i)}function Bi(e,t){for(let n=0;n<2;n++){let[a,o,i]=va[3-n];if(Math.hypot(Math.max(0,Math.abs(e-a)-i+.61),t-o)<2.88)return n}return-1}function Gi(e,t){return Math.hypot(e-fn,t)<3.01?0:Math.hypot(e-Ln,t-Xn)<2.99?1:-1}let Y=(e,t,n)=>Math.min(n,Math.max(t,e)),Vt=e=>Y(e,0,1),O=e=>Vt(e)**2*(3-2*Vt(e)),Ie=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),{quayX:Ut,quayZ:Bt,quayS:nt,quayY:hn,topY:So,stairStart:ma,stairEnd:Cn,gateX:En,gateY:Wi,gateZ:Jn}=_e,un=Math.sqrt(.75),Nn=Math.hypot(En-Ut,Bt-Jn),Gt=(En-Ut)/Nn,Wt=(Bt-Jn)/Nn,Dt=Math.PI/6,eo=Math.atan2(Gt,Wt);function yt(e,t){let n=e-Ut,a=t-Bt;return{s:nt+.5*n-un*a,l:un*n+.5*a,d:Gt*n-Wt*a,b:Wt*n+Gt*a}}function ya(e){return So-Vt((e-ma)/(Cn-ma))*(So-hn)}function xa(e,t=0){return[Ut+.5*(e-nt)+un*t,Bt-un*(e-nt)+.5*t]}function ba(e,t=0){return[Ut+Gt*e+Wt*t,Bt-Wt*e+Gt*t]}function to(){let[e,t]=xa(2.8);return{x:e,z:t,y:So,yaw:Dt,view:Dt,tilt:0,distance:4.15,step:0,gait:0}}let wa=new Map;for(let[e,t,...n]of ra.rows)for(let a=e;a<=t;a++)wa.set(a,n);function Oi(e,t){if(Ui(e,t))return!1;let n=Kn(e,t);if(n!==void 0)return n!==null;let a=wa.get(Math.round(e/ra.step)),o=Math.round(t/ra.step);if(!a)return!1;for(let i=0;i<a.length;i+=2)if(o>=a[i]&&o<=a[i+1])return!0;return!1}function xt(e,t,n=0){let a=Qi(e,t,n);if(a!==void 0)return a;if(t<10.46&&Oi(e,t))return Kn(e,t)??De(e)+.012;let{s:o,l:i,d:s,b:r}=yt(e,t),u=Nn-s,h=-1.346+.5*O((3.8-u)/1.6);if(s>=0&&u>=0&&r>=h&&r<=1.346){let f=hn+.011+(Wi-hn)*s/Nn,y=1-O((t-10.46)/.62);return f+y*Math.max(0,De(e)+.012-f)}return u<0&&e>2.43&&e<5.61&&t>=9.3&&t<=10.72+Math.max(0,5.6-e)*1.65&&r<1.45?De(e)+.012:o>=-1.58&&o<=nt+.3&&Math.abs(i)<2.69?ya(o):(e-Ut)**2+(t-Bt)**2<=4.85**2&&(s<=.14||Math.abs(r)>2.14)?hn+.01:null}function Ma(e,t,n){if(e.engine)return Cr(e,t,n);if(e.car)return Pr(e,t,n);let{s:a,d:o,b:i}=yt(e.x,e.z),s=(r,u)=>{let h=xt(r,u,e.y);return h===null||Math.abs(h-e.y)>.22?!1:(e.x=r,e.z=u,e.y=h,!0)};if(!s(e.x+t,e.z+n)){if(o<Nn+.1&&Math.abs(i)<1.72&&o>-.2){let r=t*Gt-n*Wt;if(s(e.x+Gt*r,e.z-Wt*r))return}else if(a<=nt-4.5){let r=.5*t-un*n;if(s(e.x+.5*r,e.z-un*r))return}if(!(Math.abs(t)>1e-7&&s(e.x+t,e.z))&&!(Math.abs(n)>1e-7&&s(e.x,e.z+n))&&!(Kn(e.x,e.z)!==void 0||Ee(e)||qe(e))){for(let r of[1,-1])if(Math.abs(t)>Math.abs(n)&&s(e.x+t,e.z+r*.081)||Math.abs(n)>Math.abs(t)&&s(e.x+r*.081,e.z+n))return}}}function To(e){if(qe(e))return O((4.85-Math.abs(e.z))/2.6);if(Ee(e))return O((Tt+2.35-Math.abs(e.z))/3.25)*O((Ce-e.y)/1.35);let t=Math.min(e.x-Lt,Rt-e.x);return O((t+1.8)/1.8)*O((Tt+2.35-Math.abs(e.z))/3.25)}function qo(e,t){if(e.engine)return t?5.76:3.17;if(e.car)return t?4.32:2.48;if(Ee(e))return t?3.8:2.24;if(qe(e))return(t?5.1:3.08)-.56*To(e);let n=To(e);if(n>0){let o=t?7.25:_e.deckSpeed;return o+((t?4.7:2.58)-o)*n}if(t)return 7.25;let a=O((10.48-e.z)/1.4);return _e.approachSpeed+(_e.deckSpeed-_e.approachSpeed)*a}function $i(e,t,n,a,o){let i=Math.hypot(n,a),s=Math.min(1,i);(!i||e.routeHeading!==e.view)&&(e.approaching=!1);let r=e.x,u=e.z,h=Math.max(1,Math.ceil(t*qo(e,o)*s/.048));for(let y=0;y<h&&i>.01;y++){let{s:x,l:b,d:c,b:d}=yt(e.x,e.z),m=!e.engine&&!e.car&&n>.5&&Math.abs(a)<.14&&x>nt-6&&c<7&&(Math.abs(b)<3.36||Math.abs(d)<1.5)&&Math.abs(Ie(e.view,Dt+(eo-Dt)*O((x-nt+2)/4)))<.48,M=qo(e,o)*s*t/h,A=e.view+Math.atan2(a,n);if(m){let S=Dt+(eo-Dt)*O((x-nt+2)/4);e.view+=Ie(S,e.view)*(1-Math.exp(-t*5/h)),A=c<0?Dt-Math.atan2(b,Math.max(.45,nt-x)):eo-Math.atan2(d,2.3)}m&&(e.approaching=!0),(!n||Math.abs(a)>.04||Math.abs(Ie(A,e.view))>.35||e.z<6.2)&&(e.approaching=!1),e.approaching&&e.z<10.46&&e.x>3.1&&e.x<5.5&&(A=Math.atan2(Je[1].x-e.x,Math.max(.4,e.z-Tt)),e.view+=Ie(A,e.view)*(1-Math.exp(-t*5/h))),e.approaching&&(e.routeHeading=e.view),Ma(e,Math.sin(A)*M,-Math.cos(A)*M)}let f=Math.hypot(e.x-r,e.z-u);if(f>5e-4){let y=Math.atan2(e.x-r,u-e.z);e.yaw+=Ie(y,e.yaw)*(1-Math.exp(-t*15)),e.step+=f*(o?3.25:3.92)}e.gait+=((f>.001?s:0)-e.gait)*(1-Math.exp(-13*t))}function In(e){if(!Ee(e))return e.y;let t=qn(oe.toe,Math.sign(e.z)),n=(Ce-t)/oe.steps;return e.y+.5*n*O((e.y-t)/n)*O((Ce-e.y)/n)}function ka(e,t=1.5){if(e.engine)return Ir(e,t);if(e.car)return Sr(e,t);let{s:n}=yt(e.x,e.z),a=To(e),o=Math.sin(e.view),i=-Math.cos(e.view),s=Math.sign(e.z),r=(e.x-Fe)*s,f=O((1.66-Math.abs(Math.abs(e.z)-oe.z))/.99)*O((r-oe.toe+2.05)/2.65)*O((oe.top+2-r)/2.65)*(Ee(e)||qe(e)?1:1-O((r-oe.toe)/1.9)),y=qe(e)?1:Ee(e)?O((r-oe.top+1.6)/1.6):0,x=Math.max(a,f*.83,y*.33),b=e.distance+(Y(e.distance*.78,2.38,4.1)-e.distance)*x,c=(1-O((n-3.2)/6.8))*O((t-.58)/.65)*O((Math.cos(e.view-Dt)-.15)/.75),d=c*b*.157,m=c*b*.106,M=e.x-o*b-i*d,A=e.z-i*b+o*d,S=O((n-3)/5)*(1-O((n-Cn+1.8)/6)),E=n<Cn+8?Math.max(0,ya(yt(M,A).s)-e.y):0,C=O((13-e.z)/3),T=2.06+.2*S+.39*C,z=e.y+T+b*e.tilt+E*.74,k=e.y+1.76-.41*S-.35*C-.23*O((n-Cn)/12),H=e.y+Y(1.96+b*e.tilt,.7,3.08),V=O((7.4-Math.hypot(e.x-fn,e.z))/4.6)*O((-o-.3)/.64)+O((6.7-Math.hypot(e.x-Ln,e.z-Xn))/4.1)*O((o-.28)/.66)+1.43*O((5.12-Math.hypot(e.x+32.67,e.z+6.85))/3.81)*O((i-.34)/.61)+.64*O((3.71-Math.hypot(e.x-26.35,e.z-8.23))/3.22)*O((-i-.31)/.66),w=O((1.01-t)/.58),P=o*s*f,N=Y(z+(H-z)*a-b*(.26*P-.29*Math.max(0,-P)),e.y+.66,e.y+9);return[[M,N,A],[e.x+i*m,k+(e.y+1.07-k)*a+.56*P+.09*y+.57*V,e.z-o*m],61+5*a+5*f+w*18+5*V]}function ji(e,t,n,a,o,i,s=0){let r=Math.max(0,t+n-Math.max(t,_e.openingSeconds));for(;r>1e-8;){let u=Math.min(r,.016666666666666666);s&&(e.approaching=!1),e.view+=s*u*1.8,$i(e,u,a,o,i),r-=u}}function Zi(e){return 5.2*e/_e.openingSeconds}function Yi(e,t){let n=Math.hypot(e,t);if(n<=5)return[0,0];let a=Math.min(1,(n-5)/27),o=Math.abs(e),i=Math.abs(t),s=Math.min(o,i)/Math.max(o,i),r=O((s-.22)/.45);o<i?e*=r:t*=r;let u=a/Math.hypot(e,t);return[e*u,-t*u]}function za(e,t){return Math.PI/2/Y(Math.min(e,t)*.37,112,175)}function Pa(e,t,n){let a=ka(e,t);if(n>=1)return a;let o=O((n-.28)/.58),i=O((n-.67)/.33),{x:s,y:r,z:u,view:h}=e,f=1.65+1.03*o,y=-.36*(1-o),x=[s-f*Math.sin(h+y),r+7.35-5.7*o,u+f*Math.cos(h+y)],b=[s,r+2.67-2*O((n-.31)/.43),u],c=51+6*(1-O((t-.45)/.42)),d=.33+.16*O((1.01-t)/.58),m=O(1-(1-n)/d);return[zo(x,a[0],i),zo(b,a[1],i),c+(a[2]-c)*m]}let Ot=new Float32Array(96);function Ki(e,t){let n=O((t-.625)/.158),a=Vt((t-.742)/.09),o=.245*(1-a*a),i=O((t-.832)/.037)*(1-O((t-.869)/.085)),s=O((t-.91)/.035)*(1-O((t-.945)/.055));for(let r=0;r<32;r++){let u=t-r*.0058,h=e.view+(u-.29)*17.5,f=.47*O((u-.2)/.22)*(1-O((u-.53)/.22));Ot[3*r]=e.x+Math.cos(h)*f,Ot[3*r+1]=e.y+2.95-2.15*O((u-.24)/.5)-.245*O((u-.742)/.09),Ot[3*r+2]=e.z+Math.sin(h)*f}return[t,n,o,.084*i-.018*s]}let Aa=e=>Ne.getElementById(e),dn=matchMedia("(pointer: coarse)").matches,Sa={alpha:!1,antialias:!He,powerPreference:dn?"default":"high-performance"},se=Aa("scene"),l=se.getContext("webgl2",Sa);function Xi(){let e=se.cloneNode(!1);e.width=e.height=1;let t=e.getContext("webgl2",Sa);return!t||t.isContextLost()?!1:(se.width=se.height=1,se.replaceWith(e),se=e,l=t,!0)}let pn=!1,Ct=null,gn=null,ft=new Map,Ta={crossing:"sea-letters",sky:"sky-post",harbour:"night-ferry",heart:"whale-heart",train:"seventh-car"},bt=dn||He?Ji(He):null,no=!1,oo=!1;function Ji(e=!1){let t=[1,.84,.7],n=0,a=0,o=0,i=0,s=0,r=0,u=0;function h(){o=i=s=r=u=0}function f(x){x>a&&h(),a=x+2400}function y(x,b){if(b&&f(x),x>a)return o&&x-o<(e?40:31)?!1:(o=x,!0);let c=x-o;if(e&&o&&c<15)return!1;if(o&&c>0&&c<750&&(i+=Math.min(c,100),s++,c>26&&r++,s>=12&&i>=750)){let d=i/s;d>27&&r>s*.35&&n<t.length-1?(n++,h()):(u=d<19&&r<s*.1?u+i:0,n>0&&u>6e3&&(n--,h())),i=s=r=0}return o=x,!0}return{wake:f,due:y,reset:h,get scale(){return t[n]}}}function vn(e=!1){if(!l||l.isContextLost())return;let t=Math.max(1,innerWidth),n=Math.max(1,innerHeight),a=He&&!e,o=pn?780:a?oo?920:1152:dn||He?1280:1780,i=pn?5e5:a?oo?48e4:72e4:dn||He?95e4:21e5,s=e?Math.max(devicePixelRatio||1,1440/Math.max(t,n)):devicePixelRatio||1,r=Math.min(s,o/Math.max(t,n),Math.sqrt(i/(t*n))),u=bt&&!e?Math.min(r,Math.max(.85,r*bt.scale)):r,h=Math.max(1,Math.floor(t*u)),f=Math.max(1,Math.floor(n*u));(se.width!==h||se.height!==f)&&(no=!0),f<se.height&&(se.height=f),se.width!==h&&(se.width=h),f>se.height&&(se.height=f),l.viewport(0,0,l.drawingBufferWidth,l.drawingBufferHeight)}async function qa(e,t){let n=await fetch(e,{mode:"same-origin",signal:t});if(!n.ok)throw new Error("Scene asset HTTP "+n.status);return new Uint8Array(await n.arrayBuffer())}async function Lo(e,t){let n=new Image,a=()=>n.removeAttribute("src");t.addEventListener("abort",a,{once:!0});try{return n.src=e,await n.decode(),n}finally{t.removeEventListener("abort",a)}}async function er(e){e.throwIfAborted();let t=new Worker(St.worker),n=new AbortController,a=()=>{t.terminate(),n.abort(e.reason)};e.addEventListener("abort",a,{once:!0});try{let o=new Promise((i,s)=>{n.signal.addEventListener("abort",()=>s(n.signal.reason),{once:!0}),t.onmessage=r=>i(r.data),t.onerror=r=>s(new Error(r.message||"Scene worker failed")),t.onmessageerror=()=>s(new Error("Unreadable scene data")),qa(St.ao,n.signal).then(r=>{n.signal.aborted||t.postMessage(r,[r.buffer])}).catch(s)});return await Promise.all([o,Lo(St.sky,n.signal),ae?null:Lo(St.floor,n.signal),qa(St.noise,n.signal),Lo(St.etching,n.signal)])}finally{e.removeEventListener("abort",a),n.signal.aborted||a()}}function La(e,t=ia){let n=`#version 300 es
precision highp float;
precision highp int;
`+ia[e==="hatch"?"hatchBase":"base"],a=l.createProgram();for(let[o,i]of[[".v",l.VERTEX_SHADER],[".f",l.FRAGMENT_SHADER]]){let s=l.createShader(i),r=o===".f"&&(e==="sky"||e==="islands")?ia.horizon:"";l.shaderSource(s,n+`
`+r+`
`+t[e+o]),l.compileShader(s),l.attachShader(a,s),l.deleteShader(s)}return l.linkProgram(a),{name:e,program:a}}function Ca({name:e,program:t}){if(!l.getProgramParameter(t,l.LINK_STATUS)){let o=l.getAttachedShaders(t)?.map(i=>l.getShaderInfoLog(i))||[];throw new Error([e,l.getProgramInfoLog(t),...o].join(`
`))}l.useProgram(t);let n={},a=l.getProgramParameter(t,l.ACTIVE_UNIFORMS);for(let o=0;o<a;o++){let i=l.getActiveUniform(t,o).name;n[i]=l.getUniformLocation(t,i)}return n.clouds&&l.uniform1i(n.clouds,0),n.noiseMap&&l.uniform1i(n.noiseMap,1),n.plates&&l.uniform1i(n.plates,3),n.floorArt&&l.uniform1i(n.floorArt,2),{u:n,program:t}}function Rn(e,t){let n=e===1,a=l.createTexture();l.activeTexture(l.TEXTURE0+e),l.bindTexture(l.TEXTURE_2D,a);for(let o of[l.TEXTURE_MIN_FILTER,l.TEXTURE_MAG_FILTER])l.texParameteri(l.TEXTURE_2D,o,l.LINEAR);for(let o of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,o,n?l.REPEAT:l.CLAMP_TO_EDGE);if(n){if(t.length!==256*256*2)throw new Error("Noise asset mismatch");l.texImage2D(l.TEXTURE_2D,0,l.RG8,256,256,0,l.RG,l.UNSIGNED_BYTE,t)}else e===3?(l.texImage2D(l.TEXTURE_2D,0,l.R8,l.RED,l.UNSIGNED_BYTE,t),l.generateMipmap(l.TEXTURE_2D),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR)):l.texImage2D(l.TEXTURE_2D,0,l.RGB,l.RGB,l.UNSIGNED_BYTE,t);return a}function Ea(e,t,n){let a=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,a),l.bufferData(l.ARRAY_BUFFER,e,l.STATIC_DRAW);for(let[o,i,s,r=l.FLOAT,u=!1]of n)l.enableVertexAttribArray(o),l.vertexAttribPointer(o,i,r,u,t,s);return a}function Na(e){let t=l.createVertexArray();l.bindVertexArray(t);let n=Ea(e.vertices,20,[[0,3,0],[1,3,12,l.BYTE,!0],[2,3,16,l.UNSIGNED_BYTE,!0],[3,1,15,l.UNSIGNED_BYTE],[4,1,19,l.UNSIGNED_BYTE,!0]]),a=l.createBuffer();l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,a),l.bufferData(l.ELEMENT_ARRAY_BUFFER,e.indices,l.STATIC_DRAW);let o=l.createVertexArray();l.bindVertexArray(o);let i=Ea(e.lamps,16,[[0,3,0],[1,1,12]]);l.bindVertexArray(null),l.bindBuffer(l.ARRAY_BUFFER,null);let{details:s,sentries:r,ranges:u,counts:h,roomBoxes:f,upperBoxes:y}=e;return{vao:t,lamps:o,buffers:[n,a,i],details:s,sentries:r,ranges:u,counts:h,roomBoxes:f,upperBoxes:y}}function ao(e){l.deleteVertexArray(e.vao),l.deleteVertexArray(e.lamps);for(let t of e.buffers)l.deleteBuffer(t)}function Ia(){if(!(!He||!gn)){for(let[e,t]of ft)if(!(e==="harbour"&&ue.lit.size)){ao(t);for(let n of St.journeys[Ta[e]].programs)l.deleteProgram(gn[n].program),delete gn[n];ft.delete(e)}}}function io(e,t,n){let a=tt(lt(e,Zn)),o=lt(a,e),i=$e(e,t),s=$e(i,n);return[Xe(i,o),Ve(i,o),Xe(s,a),Ve(s,a)]}function wt(e,t,n){for(let a=0;a<n.length;a++){let o=n[a],i=o[0],s=o[1],r=o[2];if((e[i<0?0:3]-t[0])*i+(e[s<0?1:4]-t[1])*s+(e[r<0?2:5]-t[2])*r<-.03)return!0}return!1}function tr(e,t,n,a,o,i=io(n,a,o),s=0,r=0){let u=[];for(let h of e){let f=h[6];if(!wt(h,t,i)){let y=u[u.length-1];y&&s-y[1]<=r?y[1]=f:u.push([s,f])}s=f}return u}function nr(e,t,n,a){let o=Math.hypot(t[0],t[2])-Math.abs(t[1])*n;if(o<=0)return 0;let i=Math.atan2(a*n,o),s=2.64+3.643*O((-t[1]-.05)/.48);return Math.max(0,Math.floor(e*(.5-i/s))-1)}function Ra([e,t,n,a],o,i){let s=0,r=1;for(let[u,h,f,y]of[[i.x,o[0],e,n],[i.z,o[2],t,a]]){let x=h-u;if(Math.abs(x)<1e-4){if(Math.abs(f-u)>y)return!1}else{let b=(f-u-y)/x,c=(f-u+y)/x;s=Math.max(s,Math.min(b,c)),r=Math.min(r,Math.max(b,c))}}return s<=r}let Ha=[0,0,0,0];function or(e,t){let n=Ha;for(let[a,o,i]of e){let s=Math.abs(t.x-a),r=(t.z-i)*Math.sign(i);if(s>=2.78||r<=-.24||r>=5.6||t.y>o-1.3)continue;let u=O((2.78-s)/1.43)*O((r+.24)/1.24)*O((5.6-r)/1.7);u>n[3]&&(n=[a,o,i,u])}return n}async function Va(e=Q){if(e.throwIfAborted(),!l)throw new Error("WebGL 2");let t=l.getExtension("WEBGL_debug_renderer_info");pn=!!t&&/swiftshader|llvmpipe|software/i.test(l.getParameter(t.UNMASKED_RENDERER_WEBGL)),vn();let n=["sky","wave","model","trim","wonder","steam","air","glow","guide","post"];ae||n.push("hatch"),(ae||Qe)&&n.push("motes");let a=n.map(b=>La(b)),[o,i,s,r,u]=await er(e);if(e.throwIfAborted(),l.isContextLost())throw new Error("WebGL context lost");let h=[Rn(0,i),Rn(1,r)];if(s)if(He){let b=document.createElement("canvas");b.width=960,b.height=640;let c=b.getContext("2d");c&&c.drawImage(s,0,0,b.width,b.height),h.push(Rn(2,c?b:s)),b.width=b.height=0}else h.push(Rn(2,s));h.push(Rn(3,u));let f=Na(o),y={};for(let b of a)y[b.name]=Ca(b);let x=l.getError();if(x!==l.NO_ERROR)throw new Error("WebGL scene setup failed: "+x);l.clearColor(.045,.05,.052,1),Ct=ar(f,y),gn=y,Ct.release=()=>{l.bindVertexArray(null),l.useProgram(null),ao(f);for(let b of ft.values())ao(b);for(let{program:b}of Object.values(y))l.deleteProgram(b);for(let b of h)l.deleteTexture(b);l.flush()}}async function ro(e,t){if(ft.has(t))return;let n=Ta[t];e.throwIfAborted();let{url:a,programs:o}=St.journeys[n],i=new Worker(a,{name:n}),s=[],r,u,h,f=!1,y=()=>u(e.reason);try{let b=await new Promise((d,m)=>{u=m,i.onmessage=({data:M})=>{try{if(e.throwIfAborted(),M.sources){if(s.length)throw new Error(n+" duplicate shaders");for(let A of o)s.push(La(A,M.sources))}else{if(s.length!==o.length)throw new Error(n+" missing shaders");d(M)}}catch(A){m(A)}},i.onerror=M=>m(new Error(M.message||n+" worker failed")),i.onmessageerror=()=>m(new Error(n+" unreadable geometry")),r=setTimeout(()=>m(new Error(n+" timeout")),16e3),e.addEventListener("abort",y,{once:!0}),i.postMessage(n)});e.throwIfAborted();let c={};for(let d of s)c[d.name]=Ca(d);if(h=Na(b),l.isContextLost()||l.getError()!==l.NO_ERROR)throw new Error(n+" setup failed");Object.assign(gn,c),f=!0,ft.set(t,h)}finally{if(clearTimeout(r),e.removeEventListener("abort",y),i.terminate(),!f){h&&ao(h);for(let{program:x}of s)l.deleteProgram(x)}}}function ar(e,t){let n=new Float32Array(12),a=[0,-200,0,0],[o,i]=pn?[124,80]:dn?[208,128]:[272,162],s=l.getExtension("WEBGL_multi_draw"),r=Math.max(...e.ranges.map(y=>y[3]?.length??0)),u=new Int32Array(r),h=new Int32Array(r);function f(y){if(s&&y.length>1){for(let x=0;x<y.length;x++){let[b,c]=y[x];u[x]=b*4,h[x]=c-b}s.multiDrawElementsWEBGL(l.TRIANGLES,h,0,l.UNSIGNED_INT,u,0,y.length)}else for(let[x,b]of y)l.drawElements(l.TRIANGLES,b-x,l.UNSIGNED_INT,x*4)}return function(x,b,c,d,m,M=1){let[A,S,E]=b,C=In(c),T=tt(Xe(S,A)),z=se.width/se.height,k=Math.tan(Math.PI*E/360),H=c.gestures?1/Math.hypot(T[0],T[2]):0,V=(ae||Qe)&&d&&M<1,w=V?Ki(c,M):null,P=d&&!c.car&&!c.engine?or(e.sentries,c):Ha,N=d&&!c.car&&!c.engine?Fi(c,A):99;function _(W){let{program:ne,u:q}=t[W];return l.useProgram(ne),q.eye&&l.uniform3fv(q.eye,A),q.dir&&l.uniform3fv(q.dir,T),q.time&&l.uniform1f(q.time,x),q.rail&&l.uniform2f(q.rail,c.journey??0,+!!c.seated),q.pressure&&l.uniform4fv(q.pressure,c.pressure??n,0,4),q.inkNib&&(c.pool?l.uniform4fv(q.inkNib,c.pool.lure):l.uniform4f(q.inkNib,0,0,-1,0)),q.cut&&l.uniform1f(q.cut,N),q.instruments&&l.uniform3fv(q.instruments,c.instruments??[0,0,0]),q.devices&&l.uniform4fv(q.devices,c.devices??[0,0,0,0]),q.tales&&l.uniform4fv(q.tales,c.tales??[0,0,0,0]),q.tender&&l.uniform4fv(q.tender,c.launch??a),q.strokes&&l.uniform1f(q.strokes,c.speed??0),q.beacons&&l.uniform4fv(q.beacons,c.lights??n,0,4),q.echoes&&l.uniform4fv(q.echoes,c.ripples??n,0,4),q.companion&&l.uniform4fv(q.companion,c.buddy?.pose??a),q.paws&&l.uniform4fv(q.paws,c.buddy?.gait??n,0,4),q["corvid[0]"]&&l.uniform4fv(q["corvid[0]"],c.bird??Oa),q.manifest&&l.uniform1f(q.manifest,c.unfold),q.course&&l.uniform2f(q.course,c.crossing?c.mile:-1,c.speed??0),q.weather&&l.uniform4fv(q.weather,c.night??n,0,4),q.garden&&l.uniform4fv(q.garden,c.night??n,4,4),q.archive&&l.uniform4fv(q.archive,c.night??n,8,4),q.reply&&l.uniform1f(q.reply,c.reply??0),q.service&&l.uniform1f(q.service,c.service??0),q.sentry&&l.uniform4fv(q.sentry,P),q.hero&&l.uniform4f(q.hero,c.x,C,c.z,c.yaw),q.run&&l.uniform4f(q.run,c.step,c.gait,+d,+!!c.unseen),q.portraitPlane&&l.uniform3f(q.portraitPlane,-T[0]*H,-T[2]*H,H?.246:0),q.gestures&&(c.gestures?l.uniform4fv(q.gestures,c.gestures):l.uniform4f(q.gestures,0,0,0,$||!d||V||X.open?0:ui(x))),q.proj&&l.uniform2f(q.proj,k,z),q.arrival&&(V?l.uniform4fv(q.arrival,w):l.uniform4f(q.arrival,1,1,0,0)),V&&q.wisp&&l.uniform3f(q.wisp,Ot[0],Ot[1],Ot[2]),V&&q["wake[0]"]&&l.uniform3fv(q["wake[0]"],Ot),q}function j(W,ne){_(W),l.drawArrays(l.TRIANGLES,0,ne)}if(l.depthMask(!0),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT),l.disable(l.DEPTH_TEST),l.disable(l.BLEND),c.engine){ns(e,_,j,A,io(T,k,z),c);return}if(c.car){ts(e,_,j,A,io(T,k,z),c);return}if(m>.88){let W=io(T,k,z),ne=qe(c),q=d&&c.y<Ce&&Ht(c.x,c.z)>=0&&Math.abs(c.z)<2.7&&Ht(A[0],A[2])>=0;l.enable(l.DEPTH_TEST);let K=_("model");l.bindVertexArray(e.vao);for(let[B,de,ze,be]of e.ranges)(c.unseen||c.air)&&B===2||c.crossing&&(B===1||B===12)||!d&&(B===2||B===3)||q&&(B<2||B===3||B>=8)||d&&B>=4&&B<8&&wt(e.roomBoxes[B-4],A,W)||d&&B>=8&&B<12&&wt(e.upperBoxes[B-8],A,W)||B>4&&B<8&&(!d||ne||Math.abs(c.z)>10.8||Math.abs(c.x-Je[B-5].x)>14)||V&&B===2&&w[1]===0||(l.uniform1i(K.part,B),d&&be?f(tr(be,A,T,k,z,W,de,s?0:2304)):l.drawElements(l.TRIANGLES,ze,l.UNSIGNED_INT,de*4));let L=_("trim"),R;for(let[B,de,ze,be,We]of e.details)if(!(c.crossing&&(B===14||B===15||B===27||B===30||B===31))){if(B>=29){if(B===29){if(!d||!c.buddy||V)continue}else if(B===45){if(c.air?c.unseen:!d||q||V||c.z<0||Math.abs(c.x-Oa[0])>21)continue}else if(B===30){if(!c.night?.[0]||q||wt(be,A,W))continue}else{if(B>=36&&B<=38){if(!d||ne||Math.abs(c.z)>10.8||Math.abs(c.x-Je[B-36].x)>10)continue}else if(q)continue;if(d&&wt(be,A,W))continue}R??=_("wonder"),l.uniform1i(R.part,B),l.drawElements(l.TRIANGLES,ze,l.UNSIGNED_INT,de*4);continue}if(!(!d&&B===13)&&!(q&&(B<21||B>23))&&!(B>=21&&B<=23&&(!d||ne||Math.abs(c.z)>10.8||Math.abs(c.x-Je[B-21].x)>14))){if(B===15){if(!c.tales?.[1])continue}else if((d||B===14)&&wt(be,A,W))continue;d&&We&&Ra(We,A,c)||(l.uniform1i(L.part,B),l.drawElements(l.TRIANGLES,ze,l.UNSIGNED_INT,de*4))}}if(c.air&&c.unfold>0){let B=ft.get("sky"),de=_("paper");l.bindVertexArray(B.vao);for(let[ze,be,We]of B.details)ze===80&&c.unfold<.54||(l.uniform1i(de.part,ze),l.drawElements(l.TRIANGLES,We,l.UNSIGNED_INT,be*4))}c.crossing&&Kr(ft.get("crossing"),_("islands"),c,A,W);let D=ft.get("harbour"),G=D&&!q&&!c.crossing&&(c.launch||c.lights?.some(B=>B>0)),Z;if(G){let B=_("beacon");l.bindVertexArray(D.vao);for(let[de,ze,be,We]of D.details){if(de===64){if(!c.launch)continue}else if(!c.launch&&!c.lights?.[de===65?2:de-60]||wt(We,A,W))continue;if(de===65){Z=[ze,be];continue}l.uniform1i(B.part,de),l.drawElements(l.TRIANGLES,be,l.UNSIGNED_INT,ze*4)}}l.bindVertexArray(null),l.uniform2f(_("wave").grid,o,i);let xe=nr(o,T,k,z);if(l.drawArraysInstanced(l.TRIANGLE_STRIP,xe*2,(o+1-2*xe)*2,i),l.depthMask(!1),l.depthFunc(l.EQUAL),j("sky",6),l.depthFunc(l.LESS),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),q||j("steam",504),c.crossing&&j("spindrift",416*6),G){if(Z){l.bindVertexArray(D.vao),l.uniform1i(_("beacon").part,65),l.enable(l.CULL_FACE);for(let de of[l.FRONT,l.BACK])l.cullFace(de),l.drawElements(l.TRIANGLES,Z[1],l.UNSIGNED_INT,Z[0]*4);l.disable(l.CULL_FACE),l.bindVertexArray(null)}let B=c.lights?.every(de=>de>0);j("flotilla",(B?400:160)*6)}d&&!V&&!c.air&&(c.route&&(l.uniform4fv(_("guide")["route[0]"],c.route),l.drawArrays(l.TRIANGLES,0,66)),_("air"),Math.abs(c.x-Fe)<17&&Math.abs(c.z)<13&&l.drawArrays(l.TRIANGLES,0,1224),Math.abs(c.x+13)<11&&Math.abs(c.z+5.6)<10&&l.drawArrays(l.TRIANGLES,1224,96),Math.abs(c.x-fn)<17&&l.drawArrays(l.TRIANGLES,1320,252),c.night?.[5]&&l.drawArrays(l.TRIANGLES,262*6,144),c.night?.[7]&&!q&&l.drawArrays(l.TRIANGLES,286*6,78),c.night?.[0]&&!q&&c.z>4&&l.drawArrays(l.TRIANGLES,299*6,426)),l.blendFunc(l.SRC_ALPHA,l.ONE),l.bindVertexArray(e.lamps),j("glow",e.counts[+d]),l.bindVertexArray(null),V&&j("motes",960),l.disable(l.DEPTH_TEST),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),j("post",6)}if(!ae&&m<5.2){l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA);let W=_("hatch");l.uniform1f(W.t,x),l.uniform1f(W.opening,m),l.uniform2f(W.frame,0,1.5/z),l.drawArrays(l.TRIANGLES,0,6)}}}function Da(e){let t=[[e("\u6D3B\u7248\u5370\u5237\u5BA4","Print room"),e("\u58D3\u4E0B\u5370\u5237\u6A5F","Pull the press"),e("\u7D19\u4E0A\u6D6E\u51FA\u4E00\u6392\u6C92\u6709\u5730\u5740\u7684\u7A97\u3002","A row of windows appears on the paper. None has an address."),e("\u7A97\u7684\u53CD\u9762","The Other Side of a Window"),e(`\u6392\u5B57\u76E4\u88E1\uFF0C\u53EA\u6709\u4E00\u500B\u925B\u5B57\u6C92\u6709\u5DE6\u53F3\u985B\u5012\u3002

\u6211\u628A\u5B83\u6392\u5728\u6700\u5F8C\u3002\u5370\u51FA\u4F86\u624D\u767C\u73FE\uFF0C\u90A3\u662F\u4E00\u6247\u7A97\uFF0C\u7A97\u88E1\u6709\u4EBA\u4E5F\u6B63\u4F4E\u982D\u8B80\u8457\u6211\u3002`,`One piece of type in the tray was the right way round.

I set it last. On the printed page it became a window. Someone on the other side was looking down, reading me.`)],[e("\u661F\u5716\u5BA4","Chart room"),e("\u8F49\u52D5\u661F\u8C61\u5100","Turn the orrery"),e("\u6709\u9846\u661F\u812B\u96E2\u8ECC\u9053\uFF0C\u843D\u5728\u4E00\u884C\u5C0F\u5B57\u65C1\u3002","A star slips out of orbit and settles beside a line of type."),e("\u6D77\u5716\u4E0A\u591A\u51FA\u4F86\u7684\u661F","The Extra Star"),e(`\u9818\u822A\u54E1\u6BCF\u665A\u90FD\u8981\u6578\u5169\u6B21\u661F\u661F\u3002

\u7B2C\u4E00\u6B21\u78BA\u5B9A\u8239\u7684\u4F4D\u7F6E\u3002\u7B2C\u4E8C\u6B21\uFF0C\u662F\u70BA\u4E86\u627E\u51FA\u54EA\u4E00\u76DE\u7A97\u71C8\uFF0C\u9084\u5728\u7B49\u6211\u5011\u56DE\u5BB6\u3002`,`The navigator counts the stars twice every night.

Once to find our position. Once to find the light in the window of whoever is waiting for us to come home.`)],[e("\u85CF\u66F8\u5BA4","Library"),e("\u559A\u9192\u66F8\u9801","Wake the pages"),e("\u7D19\u9801\u96E2\u958B\u4E86\u66F8\u810A\uFF0C\u61F8\u5728\u71ED\u5149\u4E0A\u3002","The pages lift from the binding and hang above the candles."),e("\u501F\u66F8\u5361","The Library Card"),e(`\u501F\u95B1\u4EBA\u90A3\u4E00\u6B04\uFF0C\u5BC6\u5BC6\u9EBB\u9EBB\u5BEB\u8457\u540C\u4E00\u500B\u540D\u5B57\u3002

\u6700\u5F8C\u4E00\u6B21\u501F\u51FA\u662F\u4E00\u767E\u5E74\u5F8C\u7684\u4ECA\u5929\u3002\u5B57\u8DE1\u662F\u6211\u7684\u3002`,`The same name fills every line of the card.

The last loan is dated a hundred years from today. The handwriting is mine.`)]],n=[e("\u672A\u520A\u865F\u30FB\u7B2C\u3007\u671F","The Unpublished \xB7 No. 0"),e(`\u672C\u671F\u53EA\u5370\u4E00\u4EFD\u3002

\u90A3\u4EBA\u628A\u661F\u661F\u593E\u9032\u66F8\u88E1\uFF0C\u7A7F\u904E\u7D19\u4E0A\u7684\u7A97\uFF0C\u5C07\u9019\u4E00\u518A\u64F1\u5728\u5C0F\u5C4B\u5E8A\u908A\u3002

\u5929\u4EAE\u5F8C\uFF0C\u8ACB\u628A\u66F8\u7559\u5728\u539F\u8655\u3002\u4ECA\u665A\u7684\u4F60\u9084\u6C92\u8B80\u904E\u3002`,`Only one copy was printed.

Someone tucked a star between its leaves, stepped through the window on the page, and left this volume beside the bed in the cabin.

In the morning, please leave it there. The you who arrives tonight has yet to read it.`)],a=new Set,o=[0,0,0],i=[0,0,0,0];function s(r,u){for(let h of a)o[h]+=r;a.has(0)&&(i[0]=u?1:O(o[0]*3.1)*(1-.87*O((o[0]-.44)*2.65)),i[3]=u?0:O(o[0]*.84)*5.92),a.has(1)&&(i[1]=u?1.57:1.57*O(o[1]*.69)+.23*o[1]),a.has(2)&&(i[2]=u?1:O(o[2]*.74))}return{rooms:t,issue:n,found:a,tick:s,devices:i}}function _a(e){let t=[e("\u99D5\u99DB\u5BA4","Pilot house"),e("\u89C0\u6E2C\u5BA4","Observatory"),e("\u9418\u5854\u62F1\u5ECA","Clock arcade")],n=[e("\u8F49\u52D5\u8235\u8F2A","Turn the wheel"),e("\u671B\u5411\u6D77\u9762","Look through the telescope"),e("\u8B80\u7F85\u76E4\u4E0A\u7684\u523B\u5B57","Read the inscription")],a=[0,0,n[2],e("\u7D66\u503C\u591C\u7684\u4EBA","For the Night Watch"),e(`\u4EA4\u73ED\u524D\uFF0C\u628A\u8235\u8F2A\u5411\u53F3\u8F49\u4E00\u5708\u3002

\u518D\u53BB\u9418\u5854\u53E6\u4E00\u982D\uFF0C\u5F80\u671B\u9060\u93E1\u88E1\u770B\u3002\u53EA\u8981\u90A3\u76DE\u71C8\u9084\u4EAE\u8457\uFF0C\u5C31\u6709\u4EBA\u8A18\u5F97\u56DE\u4F86\u7684\u8DEF\u3002`,`Before you leave the wheel, give it a turn to starboard.

Then cross under the clock and look through the telescope. As long as that lantern burns, someone remembers the way home.`)],o=[0,0,0],i=!1,s=0,r=0,u=0,h=0,f=1;function y(d,m,M){r+=d,o[0]=s+((i?-6.57:0)-s)*(m?1:O(r/1.72));let A=M?1.57+u:0;o[1]+=(A-o[1])*(m?1:1-Math.exp(-d*3.4)),m||(o[2]=(o[2]+d*Math.PI/10)%(Math.PI*24))}function x(){return i=!i,s=o[0],r=0,i?e("\u6D77\u4E0A\u4EAE\u8D77\u4E00\u76DE\u71C8\u3002\u53BB\u89C0\u6E2C\u5BA4\u770B\u770B\u3002","A light appears at sea. Look through the telescope."):e("\u8235\u8F2A\u56DE\u5230\u539F\u4F4D\uFF0C\u9060\u8655\u7684\u71C8\u7184\u4E86\u3002","The wheel returns. The distant light goes out.")}function b(d){let m=360/Math.PI*Math.atan(.165*f/Math.min(1,d)),M=[11.65,19.52,10.82],A=Math.atan2(9.35,24.18)+u;return[M,[M[0]+26*Math.sin(A),.57+h,M[2]+26*Math.cos(A)],m]}function c(d,m,M=1){u=Y(u+d,-.32,.32),h=Y(h+m,-6,8),f=Y(f*M,.66,1.8)}return{names:t,prompts:n,plaque:a,angles:o,tick:y,steer:x,sight:b,point:c,get lit(){return i},reset(){u=h=0,f=1}}}function Fa(e){let t=[[e("\u6416\u97FF\u8239\u9996\u7684\u9234","Ring the bow bell"),e("\u518D\u6416\u4E00\u6B21\u9234","Ring the bell again")],[e("\u6309\u4E0B\u5019\u8ECA\u9215","Call the night train"),e("\u6536\u56DE\u8ECA\u7968","Return the ticket")]],n=[[e("\u9234\u8072\u843D\u9032\u6C34\u88E1\u3002\u90A3\u4E9B\u4FE1\uFF0C\u9577\u51FA\u4E86\u5C3E\u5DF4\u3002","The bell rings under water. The letters have grown tails."),e("\u6F6E\u6C34\u628A\u4FE1\u5E36\u56DE\u4E86\u8239\u9996\u3002","The tide carries the letters back to the bow.")],[e("\u7B2C\u3007\u6708\u53F0\u4EAE\u4E86\u3002\u5F80\u6D77\u4E0A\u770B\uFF0C\u591C\u8ECA\u9032\u7AD9\u4E86\u3002","Platform 0 lights up. Look out to sea for the night train."),e("\u9A57\u7968\u53E3\u5410\u51FA\u4E00\u5F35\u4FE1\u5C01\u3002\u5730\u5740\u662F\u4F60\u7684\u5C0F\u5C4B\u3002","The ticket slot returns an envelope, addressed to your cabin.")]],a=[!1,!1,!1,!1],o=[0,0,0,0],i=[e("\u8B80\u7F85\u76E4\u4E0B\u7684\u56DE\u4FE1","Read the letter under the compass"),e("\u5BC4\u4EF6\u4EBA\u7559\u767D","No Return Address"),e(`\u7F85\u76E4\u5E95\u4E0B\u58D3\u8457\u4E00\u5F35\u8ECA\u7968\uFF0C\u80CC\u9762\u662F\u6211\u81EA\u5DF1\u7684\u5B57\u3002

\u300C\u4F60\u6416\u9234\u7684\u6642\u5019\uFF0C\u6211\u5728\u7B2C\u4E03\u7BC0\u8ECA\u5EC2\u9192\u4F86\u3002\u8ECA\u7A97\u5916\u6709\u4E00\u9593\u7DA0\u8272\u7684\u5C0F\u5C4B\u3002\u71C8\u9084\u4EAE\u8457\u3002\u300D

\u6211\u6578\u904E\u4E86\u3002\u525B\u624D\u7D93\u904E\u7684\u591C\u8ECA\uFF0C\u53EA\u6709\u4E94\u7BC0\u3002`,`Under the compass is a ticket. I know the handwriting on the back. It\u2019s mine.

\u201CWhen you rang the bell, I woke up in the seventh car. There was a green cabin outside my window. The light was still on.\u201D

I counted the cars as the night train passed. There were only five.`)],s=new Set,r=0,u=0;function h(b,c){s.size===2&&(u=c?1:Vt(u+b*.65));for(let d=0;d<4;d++){let m=a[d]?1:-1;o[d]=c?+a[d]:Vt(o[d]+m*b*(d===0?.52:1.13))}!c&&a[1]&&(r=(r+b)%34)}function f(b,c){let d=n[b][+a[b]],m=!s.has(b);return s.add(b),a[b]=!a[b],b===1&&a[b]&&(r=0),h(0,c),m&&s.size===2?d+e(" \u9418\u5854\u7684\u7F85\u76E4\u4E0B\u6709\u4E00\u5C01\u56DE\u4FE1\u3002"," A reply waits under the clock tower compass."):d}function y(b,c){(b===0||b===1)&&(a[3-b]=!0),h(0,c)}function x(b){return b?1.129:2.26-(.883+r*5.03/34)%5.03}return{values:o,act:f,read:y,tick:h,service:x,answer:i,prompt:b=>t[b][+a[b]],get bell(){return a[0]},get train(){return a[1]},get answered(){return s.size===2},get reply(){return u}}}function ir(){let e=null,t=null,n=null,a=null,o=!1,i=-1;function s(){n?.disconnect(),a?.disconnect(),n=a=null,i=-1,o=!1,t=null,e?.close().catch(()=>{}),e=null}function r(h,f=0){if(!o)try{let c=function(M,A,S,E,C,T){let z=y+S,k=e.createGain();k.gain.setValueAtTime(0,z),k.gain.linearRampToValueAtTime(T,z+E),k.gain.exponentialRampToValueAtTime(5e-5,z+C),A.connect(k).connect(b),M.start(z),M.stop(z+C+.01)},d=function(M,A,S,E,C){let T=e.createBufferSource(),z=e.createBiquadFilter();T.buffer=t,T.loop=!0,z.type="bandpass",z.frequency.setValueAtTime(S,y+M),z.frequency.exponentialRampToValueAtTime(E,y+M+A),T.connect(z),c(T,z,M,Math.min(.07,A*.21),A,C)},m=function(M,A,S,E){let C=e.createOscillator();C.frequency.value=A,c(C,C,M,.004,S,E)};if(!e){e=new AudioContext,t=e.createBuffer(1,Math.ceil(e.sampleRate*.5),e.sampleRate);let M=t.getChannelData(0);for(let A=0;A<M.length;A++)M[A]=Math.random()*2-1}if(e.state==="suspended"&&e.resume().catch(()=>{}),h==="ready")return;let y=e.currentTime;if(f>0){if(y-i<.124)return;i=y}let x=f>0?a:n;x&&x.gain.setTargetAtTime(0,y,.017);let b=e.createGain();if(b.connect(e.destination),f>0?a=b:n=b,f>0){let M=(.383+.617*f)*(.87+.26*Math.random()),A=.915+.17*Math.random();if(h==="oar")d(0,.39,506*A,2008,.055*M),d(.07,.53,1238,173*A,.077*M);else{let S=h==="velvet",E=h==="stone",C=S?427:E?2589:1212,T=S?.021:E?.043:.034;d(0,E?.056:.086,C*A,C*.36,T*M),d(.014,S?.121:.103,576,167,T*M),S||m(.008,(E?286:114)*A,E?.05:.106,(E?.009:.018)*M),h==="bridge"&&d(.019,.186,603,1263*A,.022*M)}}else if(h==="horn"){d(0,.87,322,1107,.102);for(let[M,A,S]of[[94,0,.064],[188.7,.023,.023],[94.6,.73,.012]]){let E=e.createOscillator(),C=y+A;E.frequency.setValueAtTime(.92*M,C),E.frequency.linearRampToValueAtTime(M,C+.12),E.frequency.exponentialRampToValueAtTime(.964*M,C+1.06),c(E,E,A,.27,1.74,S)}}else if(h==="bell")d(.012,.087,1800,454,.152),m(.018,317,2.94,.059),m(.018,663,2.1,.038),m(.018,909,1.76,.016),m(.018,1497,.73,.012);else if(h==="ticket")d(0,.089,2410,913,.132),m(.01,213,.106,.065),d(.096,.576,821,2206,.092),d(.409,.164,3365,1663,.071),m(.435,137,.108,.042);else if(h==="press")d(0,.5,449,129,.126),m(.29,103,.38,.141),d(.286,.21,1151,317,.225),m(.52,231,.13,.057);else if(h==="gear"){d(0,1.01,253,712,.163);for(let M=0;M<6;M++)d(.024*M*(M+1),.083,1544,496,.072-M*.006)}else h==="radio"?(d(0,.19,350,8900,.085),d(.09,.56,3900,369,.086),m(.04,118,.093,.035)):h==="glass"?(m(.01,1280,.29,.036),m(.01,2745,.127,.021),d(.025,.41,2190,763,.063)):h==="tick"?(m(0,428,.06,.045),d(0,.064,2507,1305,.1)):h==="water"?(d(0,.85,319,1902,.11),d(.12,1.3,1286,178,.165)):h==="carriage"?(d(0,.66,340,148,.16),d(.28,.61,983,120,.09),m(.36,82,.6,.074),m(.64,72,.36,.05)):(d(0,.358,1165,5741,.056),d(.126,.296,4233,1156,.049))}catch{s(),o=!0}}function u(h,f){h.launch?f>h.step&&r("oar",Math.max(.01,h.speed)):Math.floor(.48+f/Math.PI)<Math.floor(.48+h.step/Math.PI)&&r(rr(h),Math.max(.01,h.gait))}return{touch:r,travel:u,release:s}}function rr(e){if(e.engine)return"bridge";if(e.car)return Math.abs(e.x)<.96?"velvet":"wood";if(e.z>10.46)return yt(e.x,e.z).d>.19&&e.y>hn+.025?"bridge":"stone";if(Ee(e))return Math.abs(Math.abs(e.z)-7.34)<.5?"velvet":"wood";if(qe(e))return Math.hypot(e.x+3.15,e.z)<1.65?"velvet":"wood";let t=Ht(e.x,e.z);if(t===0||t===2){let n=Math.abs(e.x-Je[t].x);if(t===0?n<1.99&&Math.abs(e.z)<2.68:n<2.32&&Math.abs(e.z)<3.56)return"velvet"}return"wood"}function sr(e){let t=-Math.PI/2,n=-t,a=Math.PI;function o(i,s,r,u,h,f,y,x=0){return{id:i,x:s,z:r,face:u,name:e(h,f),icon:y,level:x,upper:x===1,quay:i===12}}return[o(0,19.86,7.54,0,"\u9000\u4FE1\u8655","Dead letters","mail"),o(1,-13.02,-3.43,0,"\u5BB5\u5F85\u8336\u5C4B","Night tea","cup"),o(2,42.32,1.46,0,"\u8239\u5C3E\u822A\u6D77\u8A8C","Stern logbook","book"),o(3,-3.45,2.13,0,"\u6D3B\u7248\u5370\u5237\u5BA4","Print room","press"),o(4,4.25,2.39,0,"\u661F\u5716\u5BA4","Chart room","star"),o(5,11.95,2.03,0,"\u85CF\u66F8\u5BA4","Library","book"),null,o(7,-3.15,2.12,0,"\u99D5\u99DB\u5BA4","Wheelhouse","wheel",1),o(8,11.65,2.1,0,"\u89C0\u6E2C\u5BA4","Observatory","scope",1),o(9,4.25,.97,0,"\u9418\u5854\u62F1\u5ECA","Clock arcade","compass",1),o(10,-42.72,0,t,"\u8239\u9996\u7960","Bow shrine","bell"),o(11,42.3,-4.08,n,"\u7B2C\u3007\u6708\u53F0","Platform 0","train"),o(12,-9.88,20.56,t,"\u653E\u71C8\u6E21\u53E3","Lantern quay","whale"),o(13,-23.95,8.37,0,"\u5BE9\u5B57\u7F72","Censor\u2019s office","eye"),o(14,-32.67,-6.85,a,"\u501F\u98A8\u5C40","House of winds","wind"),o(15,26.35,8.23,0,"\u9006\u6642\u9418\u8216","Clockmender","clock"),o(16,29.81,-7.87,a,"\u73BB\u7483\u85E5\u623F","Glass apothecary","leaf"),o(17,14.1,4.96,0,"\u7D2B\u85E4\u82B1\u5ECA","Wisteria walk","bell",1),o(18,-5.45,-3.35,t,"\u925B\u5B57\u62BD\u5C5C","Type drawer","stamp"),o(19,6.28,-3.44,n,"\u5931\u661F\u5716","Missing stars","star"),o(20,14.02,-3.45,n,"\u7981\u66F8\u67B6","Sealed shelves","book"),o(21,-5.51,-1.72,0,"\u503C\u591C\u96FB\u53F0","Night receiver","radio",1)]}let ve=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),ot=(e,t,n=0)=>({x:e,z:t,y:xt(e,t,n)});function _t(e,t,n=0,a=.042){if(!e||!t||e.y==null||t.y==null)return!1;let o=t.x-e.x,i=t.z-e.z,s=Math.hypot(o,i),r=Math.max(1,Math.ceil(s/a)),u=-i*n/(s||1),h=o*n/(s||1),f=e.y;for(let y=1;y<=r;y++){let x=e.x+o*y/r,b=e.z+i*y/r,c=xt(x,b,f);if(c===null||Math.abs(c-f)>.21||n&&y<r&&(xt(x+u,b+h,c)==null||xt(x-u,b-h,c)==null))return!1;f=c}return Math.abs(f-t.y)<.21}function lr(e){let n=e?64:234,a=e?43:53,o=e?-8:-46,i=n*a,s=new Array(i),r=new Int32Array(i),u=new Int32Array(i),h=new Uint8Array(i),f=[1,n,-1,-n];function y(c){if(c<0||c>=i)return null;if(s[c]===void 0){let d=ot(o+c%n*.4,((c/n|0)-(a>>1))*.4,e?Ce:0);s[c]=d.y!==null&&qe(d)===e&&!Ee(d)&&d.z<10.46?d:null}return s[c]}function x(c,d=!1,m=!1){let M=Math.round((c.x-o)/.4),A=Math.round(c.z/.4)+(a>>1),S,E=1/0;for(let C=0;C<=4;C++){for(let T=A-C;T<=A+C;T++)for(let z=M-C;z<=M+C;z++){if(z<0||z>=n||Math.max(Math.abs(z-M),Math.abs(T-A))!==C)continue;let k=z+T*n,H=y(k);if(!H||d&&u[k]!==-1)continue;let V=ve(c,H);if(!(V>=E)){if(_t(c,H,0,.006))S={id:k},E=V;else if(m)for(let w of[ot(H.x,c.z,c.y),ot(c.x,H.z,c.y)]){let P=ve(c,w)+ve(w,H);P<E&&_t(c,w,0,.006)&&_t(w,H,0,.006)&&(S={id:k,turn:w},E=P)}}}if(S)return S}}function b(c,d){u.fill(-1),u[c]=c,r[0]=c;for(let m=0,M=1;m<M&&u[d]===-1;m++){let A=r[m];for(let S=0;S<4;S++){let E=A+f[S];u[E]===-1&&!(h[A]&1<<S)&&y(E)&&Math.abs(s[E].x-s[A].x)<.5&&(u[E]=A,r[M++]=E)}}return u[d]!==-1}return function(d,m){if(_t(d,m,.12))return[d,m];let M=x(d)??x(d,!1,!0),A=x(m)?.id;if(!M||A==null)return null;let S=[];for(let C=0;C<8;C++){if(!b(M.id,A)&&(M=x(d,!0,!0),!M||!b(M.id,A)))return null;S.length=0,S.push(m);let T=!0;for(let z=A;z!==M.id;z=u[z]){let k=u[z];if(!_t(s[k],s[z])){let H=f.indexOf(z-k);h[k]|=1<<H,h[z]|=1<<(H^2),T=!1}S.push(s[z])}if(T)break;if(C===7)return null}S.push(s[M.id],M.turn??d);let E=M.turn?[d,M.turn]:[d];for(let C=S.length-1;C>0;){let T=C-1;for(let z of[.112,.035]){let k=1,H=Math.min(32,C);for(;H>k;){let V=Math.ceil((H+k)/2);_t(S[C],S[C-V],z)?k=V:H=V-1}if(k>1){T=C-k;break}}E.push(S[T]),C=T}return E}}let Qa=[];function Co(e,t,n){let a=+n;return Qa[a]??=lr(n),Qa[a](e,t)}function Eo(e,t){return ot(Fe+e*(t?oe.top+.63:oe.toe-.65),e*oe.z,t?Ce:0)}function No(e){let t=0;for(let n=1;n<e.length;n++)t+=ve(e[n-1],e[n]);return t}function cr(e,t){let n=qe(e);if(n===qe(t))return Co(e,t,n);let a=null;for(let o of[-1,1]){let i=Eo(o,n),s=Eo(o,!n),r=Co(e,i,n),u=Co(s,t,!n);if(!r||!u||!_t(i,s))continue;let h=r.concat(u);(!a||No(h)<No(a))&&(a=h)}return a}function fr(e,t){let n=ot(t.x,t.z,t.upper?Ce:0);if(n.y===null)return null;let a=ot(Ut,Bt),o=ot(En,9.71),i={x:e.x,z:e.z,y:e.y},s=[i];if(Ee(i))s.push(Eo(Math.sign(i.z),!!t.upper));else if(i.z>=10.46){let{s:r,d:u,b:h}=yt(i.x,i.z),f=u>.1&&Math.abs(h)<1.55&&i.y>hn+.025;f&&(t.quay?h>1.346:h<-.84)&&s.push(ot(...ba(u))),!f&&u>0&&Math.abs(h)>1.346?s.push(ot(...ba(-.36,Y(h,-2.7,2.7)))):r<nt-4.5&&!f&&s.push(ot(...xa(Math.min(nt-4.35,r+2.4)))),(!f||t.quay)&&s.push(a),t.quay?s.push(n):s.push(ot(En,Jn),o)}if(!t.quay||i.z<10.46){let r=cr(s.at(-1),t.quay?o:n);if(!r)return null;s.push(...r.slice(1)),t.quay&&s.push(ot(En,Jn),a,n)}return s.every((r,u)=>u===0||_t(s[u-1],r))?s:null}function hr(e,t,n){let a=Math.min(n,.25),o=0;for(;a>1e-8&&t.next<t.path.length;){let r=t.path[t.next],u=ve(e,r);if(u<.001){t.next++;continue}let h=Math.min(a,1/120),f=Math.atan2(r.x-e.x,e.z-r.z),y=Math.abs(Ie(f,e.view)),x=Math.min(u,qo(e,!1)*h*Y(1.55-y,.12,1)),b=e.x,c=e.z;Ma(e,(r.x-e.x)*x/u,(r.z-e.z)*x/u);let d=Math.hypot(e.x-b,e.z-c);if(d<x*.5)return"stopped";o+=d,e.view+=Ie(f,e.view)*(1-Math.exp(-h*5.6)),e.yaw+=Ie(f,e.yaw)*(1-Math.exp(-h*12)),e.tilt*=Math.exp(-h*5),a-=h}if(e.step+=o*3.92,e.gait+=((o>.001?1:0)-e.gait)*(1-Math.exp(-13*n)),t.next<t.path.length)return"walking";let i=Ie(t.stop.face,e.view),s=1-Math.exp(-n*7);return e.yaw+=Ie(t.stop.face,e.yaw)*s,e.view+=i*s,Math.abs(i)>.02||e.gait>.02?"turning":(e.gait=0,e.view=e.yaw=t.stop.face,"here")}function ur(e,{night:t,train:n,lights:a}){let o={};return n&&(o[11]=e("\u8ECA\u5DF2\u5230\u7AD9\uFF0C\u9078\u300C\u767B\u4E0A\u591C\u8ECA\u300D","Train waiting at Platform 0")),t.companion&&(o[1]=e("\u6B63\u5728\u540C\u884C\uFF0C\u53EF\u56DE\u8336\u5C4B\u6B47\u8173","Walking with you")),t.posted&&(o[0]=e("\u4FE1\u7BB1\u88E1\u6709\u56DE\u4FE1\uFF0C\u4E5F\u80FD\u501F\u7FFC","A reply and a pair of wings")),a&&(o[7]=e("\u5916\u6E2F\u6D77\u71C8\u3000","Beacons lit   ")+a+" / 4"),t.engine===7?o[20]=e("\u9BE8\u5FC3\u5DF2\u9192\uFF0C\u53EF\u91CD\u56DE\u6A5F\u95DC\u5BA4","Heart awake \xB7 Revisit the lift"):t.engine?o[20]=e("\u6A5F\u95DC\u904B\u8F49\u4E2D\u3000","Running   ")+Wa(t.engine)+" / 3":t.lit(20)&&(o[20]=e("\u5347\u964D\u6A5F\u5728\u66F8\u67B6\u65C1\u7B49\u4F60","Lift ready by the shelves")),o}function dr(e,t,n,a,o){let i=null,s=!1,r,u=[[12,10,14,13,1,0,15,16,2,11],[3,18,4,19,5,20],[7,21,9,8,17],[11,7,0,1,20],[22,23,24],[25,26,27]],h={0:[t("\u7A7A\u90F5\u4FE1\u9D09","The mail crow"),t("\u5230\u9000\u4FE1\u8655\u501F\u4E00\u96D9\u7FC5\u8180","Fly from Dead Letters"),"raven"],20:[t("\u9BE8\u5FC3\u6A5F\u95DC\u5BA4","Whale heart"),t("\u85CF\u66F8\u5BA4\u62BD\u51FA\u5012\u653E\u7684\u66F8","Pull a library book"),"heart"],11:[t("\u6D77\u5E95\u591C\u8ECA","Undersea train"),t("\u5728\u7B2C\u3007\u6708\u53F0\u53EB\u8ECA","Call at Platform 0"),"railcar"],7:[t("\u63D0\u71C8\u8247","Lantern tender"),t("\u5F9E\u99D5\u99DB\u5BA4\u51FA\u767C\uFF0C\u9EDE\u4EAE\u56DB\u65B9\u71C8","Board in the wheelhouse"),"skiff"],1:[t("\u540C\u884C\u7684\u9ED1\u8C93","The travelling cat"),t("\u53BB\u8336\u5C4B\u9080\u7260\u540C\u884C\u3001\u5408\u5F71","Meet at the tea house"),"kitten"]},f=n("chart"),y=n("stops"),x=n("chartStops"),b=[...n("floors").children],c=f.ownerDocument,d=f.querySelector("svg"),m=n("chartTrace"),M=n("mapCall"),A=n("follow"),S=mn("arrow"),E=c.createElement("span"),C=c.createElement("small");A.append(S,E,C);function T(){i=null,n("itinerary").hidden=!0}function z(){if(!i)return;let q=i.auto,K=q?t("\u66AB\u505C","Pause"):t("\u8DDF\u96A8","Follow");A.setAttribute("aria-pressed",String(q)),E.textContent=i.stop.name,C.textContent=K,A.setAttribute("aria-label",E.textContent+" \xB7 "+K)}let k=(q,K)=>q.engine?Er(q,K):q.car?Ar(q,K):fr(q,K);function H(q){let K=k(q,i.stop);return K?(i.path=K,i.next=1,i.last={x:q.x,z:q.z},q.approaching=!1,!0):(T(),!1)}function V(q,K){return i={stop:q,auto:n("escort").checked,retry:0,lights:new Float32Array(32)},H(K)?(z(),n("itinerary").hidden=!1,!0):!1}function w(){i?.auto&&(i.auto=!1,z())}function P(q){if(!i)return!1;if(i.auto)w();else{if(!H(q))return!1;i.auto=!0,z()}return!0}function N(q,K){let L=i;if(L){if(L.auto){let R=hr(q,L,K);if(R==="stopped")return!L.retry++&&H(q)?void 0:(T(),"stopped");if(R!=="here")return}else if(ve(L.stop,q)>.62||qe(q)!==L.stop.upper){let R=L.path[L.next];return R&&ve(R,q)<.61&&Math.abs(q.y-R.y)<.6&&L.next+1<L.path.length&&L.next++,ve(q,L.last)>1.32&&!H(q)?"stopped":void 0}return T(),"here"}}let _="";function j(q){let K=i;if(!K)return null;let L=K.next,R=q,D=0;for(let xe=0;xe<8;xe++){let B=xe*4,ze=(xe===0?.76:.49)+D;for(;L<K.path.length&&ve(R,K.path[L])<=ze;)ze-=ve(R,K.path[L]),R=K.path[L++];let be=K.path[L]??R,We=Math.min(1,ze/Math.max(1e-4,ve(R,be)));K.lights[B]=R.x+We*(be.x-R.x),K.lights[B+1]=R.y+We*(be.y-R.y),K.lights[B+2]=R.z+We*(be.z-R.z),K.lights[B+3]=L<K.path.length?Math.atan2(be.x-R.x,R.z-be.z):K.stop.face,D=ze}let G=Ie(Math.atan2(K.lights[8]-q.x,q.z-K.lights[10]),q.view),Z="rotate("+Math.round(G*180/Math.PI)+"deg)";return Z!==_&&(_=Z,S.style.transform=Z),K.lights}function W(q){let K=q===4,L=q===3,R=q===5,D=o(),G=L?ur(t,D):null;y.toggleAttribute("data-outings",L),n("floors").hidden=K||R,f.toggleAttribute("data-engine",R),f.toggleAttribute("data-train",K),b.forEach((ie,Se)=>ie.setAttribute("aria-pressed",String(Se===q))),f.toggleAttribute("data-upper",q===2),n("chartPoint").setAttribute("visibility",L||q===2===s?"visible":"hidden");let Z=[],xe=[],B=[],de=null,ze=null,be=ie=>R?[1.86*ie.z,-1.86*ie.x]:K?[4*ie.z,-4*ie.x]:ie.z>=10.46?[-1.42,14.2]:[ie.x,ie.z];function We(ie){if(ze!==ie){if(ze?.highlight(!1),ze=ie,!ie){m.removeAttribute("d");return}ie.path??=k(r,ie.stop)?.map(Se=>be(Se).join(" ")).join("L")||"",ie.path?m.setAttribute("d","M"+ie.path):m.removeAttribute("d"),ie.highlight(!0)}}function Ts(ie){if(de=ie,We(ie),M.hidden=!ie,!ie)return;let Se=L?h[ie.stop.id][0]:ie.stop.name;M.textContent=Se+"  \u2192",M.setAttribute("aria-label",t("\u8ACB\u7D19\u86FE\u5E36\u6211\u53BB","Guide me to ")+Se)}m.removeAttribute("d"),M.hidden=!0,M.onclick=()=>de?.button.click(),d.onclick=ie=>{let Se=d.getScreenCTM();if(!Se)return;let mt=null,Tn=23;for(let Le of B){let jn=Se.a*Le.x+Se.c*Le.y+Se.e-ie.clientX,na=Se.b*Le.x+Se.d*Le.y+Se.f-ie.clientY,st=Math.hypot(jn,na);st<Tn&&(Tn=st,mt=Le)}mt&&mt===de?mt.button.click():Ts(mt)};for(let ie of u[q]){let qs=function(rn){Le.toggleAttribute("data-traced",rn),st.setAttribute("r",rn?1.95:Tn?1.38:.88),st.setAttribute("fill",rn?"#fffdd7":mt?"#95d8c8":"#f6cc86")},Se=e[ie],mt=R?!!(D.night.engine&1<<ie-25):!L&&a.has(ie),Tn=i?.stop===Se,Le=c.createElement("button");Le.type="button",Le.dataset.port=ie;let jn=c.createElement("span");if(L){let[rn,Ls]=h[ie],aa=c.createElement("small");aa.textContent=G[ie]||Ls,aa.toggleAttribute("data-news",!!G[ie]),jn.append(rn,aa)}else jn.textContent=Se.name,Le.setAttribute("aria-label",Se.name+(mt?R?t("\uFF0C\u904B\u8F49\u4E2D",", running"):t("\uFF0C\u5DF2\u7559\u4E0B\u822A\u5370",", stamped"):""));let na=mn(mt?"stampMark":"go");Le.append(mn(L?h[ie][2]:Se.icon),jn,na),Le.toggleAttribute("data-done",mt),Tn&&Le.setAttribute("aria-current","true");let st=c.createElementNS("http://www.w3.org/2000/svg","circle"),[Ci,Ei]=be(Se);st.setAttribute("cx",Ci),st.setAttribute("cy",Ei),st.setAttribute("r",Tn?1.38:.88),st.setAttribute("fill",mt?"#95d8c8":"#f6cc86"),st.setAttribute("stroke-width",".26"),st.setAttribute("stroke","#372213");let oa={x:Ci,y:Ei,stop:Se,button:Le,highlight:qs};B.push(oa),Le.onfocus=()=>We(oa),Le.onpointerenter=rn=>{rn.pointerType==="mouse"&&We(oa)},Le.onblur=Le.onpointerleave=()=>We(de),xe.push(Le),Z.push(st)}x.replaceChildren(...Z),y.replaceChildren(...xe)}function ne(q){r=q,s=qe(q),W(q.engine?5:q.car?4:s?2:Ht(q.x,q.z)>=0?1:0)}return{sleep:T,pause:w,track:V,toggle:P,glints:j,tick:N,open:ne,shelf:W,get active(){return!!i},get auto(){return!!i?.auto},get stop(){return i?.stop}}}function mn(e){let t={heart:"M12 21Q1 14 2 8A5.4 5.4 0 0 1 12 6A5.4 5.4 0 0 1 22 8Q23 14 12 21ZM5 11H9L11 8L13 15L15 11H19",flame:"M12 2Q14 10 9 12Q6 8 7 6Q0 14 7 20T20 16Q22 10 12 2ZM11 21Q7 18 14 13Q18 19 13 21",arrow:"M12 2 3 21l9-5 9 5Z M12 2v14",go:"m10 7 5 5-5 5",stampMark:"M4 8l4-4h8l4 4v8l-4 4H8l-4-4Z m4 4 3 3 5-6",mail:"M2 5h20v14H2Z M2 5l10 8L22 5M2 19l7-8m6 0 7 8",cup:"M3 10h14v3a7 7 0 0 1-14 0zM17 10h1a3 3 0 1 1-2 5M5 21h12M8 7Q5 5 9 3m4 4q-3-2 1-5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14M17 5v8l2-2 1 1V5",press:"M4 20V4h16v16M2 20h20M2 4h20M12 2v10m-6 0h12v3H6ZM8 9l8-3",star:"M12 2C12 9 9 12 2 12c7 0 10 3 10 10 0-7 3-10 10-10-7 0-10-3-10-10ZM19 2v4m-2-2h4M4 17v4m-2-2h4",wheel:"M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0 M2 12h20M12 2v20M5 5l14 14M19 5 5 19",scope:"M2 13l3 5 7-5-3-5ZM9 8l8-6 5 9-10 2M2 13l-1 1 3 6 1-2m7-5-4 9m4-9 5 9",compass:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M7 17l3-7 7-3-3 7Z",bell:"M6 14q6-6 12 0M4 17q2-2 2-6a6 6 0 1 1 12 0q0 4 2 6ZM12 2v3m-2 15q2 3 4 0",train:"M4 15V6q0-3 8-3t8 3v9q0 3-3 3H7q-3 0-3-3ZM4 7h16M4 12h16M7 15h1m8 0h1m-5-8v5M4 22l4-4m8 0 4 4",raven:"M3 4Q6 5 9 10L11 9Q11 6 14 7L16 8 14 9 15 10Q17 5 23 4L20 8 22 7 19 10 21 9Q18 13 15 14L16 17 18 20 12 19 8 21 10 15Q7 15 3 11L5 12 2 8 5 10 1 5 5 7ZM9 11H15V15H9ZM9 11L12 13 15 11M16 2V6M14 4H18M4 16V20M2 18H6",railcar:"M2 16V8Q3 4 9 5L22 8V15L9 18H4L2 16ZM2 8L10 8L22 10M2 13H10L22 12M2 14.6H10L22 13M6 8V13M10 6V17M13 8.5V13M16 9V12M19 10V12M4 16H4.6M8 16H8.6M1 19H11L23 15.5M4 20.5L9 21M7 19V21M15 18.5L20 17M14 3L16 4M19 2V6M17 4H21",skiff:"M1 13Q12 16 23 13L19 17H5ZM3 14V12H10V14M8 12V10Q11 7 13 10V14M17 14V3L21 5V6H19M19 6L18 9 19 11H21L22 9 21 6ZM18 7H22M18 10H22M21 12V13M1 18.6Q4 17 8 18.5T16 18.5T23 18.5M7 20.5H14M16 21H19M14 4Q10 5 11 2Q9 4 11 5.5Q13 6 14 4M3 6H7M5 4V8",kitten:"M4 11L5 3L8.7 6Q11 5 13 6L17 3L17 10Q17 12 14 13Q19 15 16 19H13V17M9 14Q7 15 7 19L13 19M7 9H8M13 9H14M10 11L11 12 12 11M8 13Q4 13 4 10M2 10L6 11M1 12H5M15 11L19 10M16 12H20M16 19C22 19 18 15 21 14C23 13 24 17 21 19L18 20H4M9 14Q11 16 14 14M11 15V19M20 2V6M18 4H22",whale:"M2 14Q3 7 9 10t9 1q-3-1-3-5l4 2 3-3q1 14-11 14-7 0-9-5Zm4 0h1m1-7q-1-3-4-3m5 3q0-4 3-4",eye:"M1 12Q12-3 23 12 12 27 1 12Zm7 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v3m0 14v3",wind:"M2 9h11q5 0 4-4t-5 0M2 12h18q3 0 2 3t-4 0M2 15h9q4 0 3 4t-5 0",clock:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 6v6l-5 2m5-11v1m9 8h-1M4 12H3m9 8v1",leaf:"M4 17Q1 6 20 3q2 20-14 16M2 22 16 8M8 16l-1-5m4 2h5",stamp:"M3 17h18v4H3ZM6 17q0-4 4-5V9a4 4 0 1 1 4 0v3q4 1 4 5",radio:"M2 8h20v13H2ZM5 8l14-6M5 15a3 3 0 1 0 6 0 3 3 0 1 0-6 0M14 13h5m-5 4h5"},n="http://www.w3.org/2000/svg",a=document.createElementNS(n,"svg"),o=document.createElementNS(n,"path");return a.setAttribute("viewBox","0 0 24 24"),a.setAttribute("aria-hidden","true"),o.setAttribute("d",t[e]),a.append(o),a}function pr(){if(J)return"portrait";if(v.crossing||I==="ship"&&F.engine===7)return"crossing";if(v.engine)return"heart";if(v.launch||I==="scope")return"boat";if(v.air)return"crow";if(v.car)return"train";if(I==="play"){if(re.active)return"chart";if(U===20)return"heart";if(U===11)return"train";if(U===0)return"crow";if(U===1)return"portrait";if(U===7||U===8)return"boat";if(Ht(v.x,v.z)>=0||Ee(v))return"cabin"}return"walk"}function gr(){let e=pr(),t=[["walk","arrow",p("\u8D70\u52D5\u8207\u4E92\u52D5","Walking and interacting"),me?gi:p("\u7528 WASD \u6216\u65B9\u5411\u9375\u8D70\u52D5\uFF0C\u6309\u4F4F Shift \u5FEB\u8D70\u3002\u62D6\u66F3\u6216\u6309 Q\u3001R \u8F49\u5411\uFF0C\u6EFE\u8F2A\u7E2E\u653E\u3002E \u4E92\u52D5\uFF0CF \u505A\u7B2C\u4E8C\u500B\u52D5\u4F5C\u3002V \u770B\u5168\u8239\u6216\u7D50\u675F\u65C5\u7A0B\uFF0CH \u958B\u6307\u5357\uFF0CEsc \u9000\u56DE\u4E0A\u4E00\u6B65\u3002","Walk with WASD or the arrows. Hold Shift to hurry. Drag or use Q and R to turn. Scroll to zoom. Use E to interact and F for a second action. V shows the ship or ends a trip. H opens the guide. Escape goes back.")],["chart","compass",p("\u822A\u5716\u4E0A\u7684\u7D19\u86FE\u8207\u661F\u5149","The paper moth and the chart"),p("\u9EDE\u822A\u5716\u4E0A\u7684\u5713\u9EDE\u5148\u770B\u8DEF\u7DDA\uFF0C\u518D\u9EDE\u4E00\u6B21\u8B93\u7D19\u86FE\u5E36\u8DEF\u3002\u4E5F\u80FD\u76F4\u63A5\u9078\u5730\u540D\u3002\u300C\u5947\u9047\u300D\u6536\u8457\u5E7E\u689D\u7279\u5225\u7684\u8DEF\u7DDA\u3002\u8D70\u52D5\u6216\u8F49\u5411\u5C31\u80FD\u63A5\u624B\u3002","Tap a dot to trace a route, then tap again to follow the moth. Or choose a name from the list. Trips shows special routes. Move or turn to take over.")+(me?p("\u9EDE\u5DE6\u4E0A\u5730\u540D\u53EF\u7E7C\u7E8C\u8DDF\u96A8\u3002"," Tap the place name to resume."):p("\u6309 G \u66AB\u505C\u6216\u8DDF\u4E0A\u3002"," Press G to pause or resume.")),p("\u9EDE\u9060\u8655\u7684\u661F\u5149\u53EF\u8ACB\u7D19\u86FE\u5F15\u8DEF\uFF0C\u8FD1\u8655\u53EF\u76F4\u63A5\u4E92\u52D5\u3002","Tap a distant glint for directions. Up close, tap it to interact.")],["portrait","kitten",p("\u9ED1\u8C93\u540C\u884C\u8207\u7559\u5F71","Cat companion and photos"),p("\u5230\u5BB5\u5F85\u8336\u5C4B\u9080\u9ED1\u8C93\u540C\u884C\u3002\u9EDE\u5C16\u5E3D\u8B93\u7CBE\u9748\u63EE\u624B\u3001\u97A0\u8EAC\u3001\u559A\u7D19\u86FE\uFF0C\u9084\u80FD\u548C\u8C93\u5408\u5F71\u3002","Invite the cat at the tea house. Tap the hat to wave, bow, call the moth or pose with the cat."),me?p("\u9EDE\u76F8\u6A5F\u66AB\u505C\u7559\u5F71\u3002\u62D6\u66F3\u69CB\u5716\uFF0C\u96D9\u6307\u7E2E\u653E\u3002\u300C\u62CD\u98A8\u666F\u300D\u80FD\u5F9E\u7CBE\u9748\u773C\u524D\u770B\u51FA\u53BB\u3002\u53EF\u5B58\u539F\u5716\u6216\u660E\u4FE1\u7247\u3002","Tap the camera to pause. Drag to frame, pinch to zoom. Choose Scenery to see through the traveller\u2019s eyes. Save the photo or a postcard."):p("\u6309 P \u66AB\u505C\u7559\u5F71\u3002\u62D6\u66F3\u69CB\u5716\uFF0C\u6EFE\u8F2A\u6216 Q\u3001R \u7E2E\u653E\uFF0CF \u5207\u63DB\u8996\u89D2\uFF0CE \u62CD\u7167\u3002\u53EF\u5B58\u539F\u5716\u6216\u660E\u4FE1\u7247\u3002","Press P to pause for a photo. Drag to frame, scroll or use Q and R to zoom. F changes perspective. E takes the picture. Save the photo or a postcard.")],["cabin","book",p("\u85CD\u9580\u3001\u6A13\u68AF\u8207\u7B2C\u3007\u671F","Blue doors, stairs and issue No. 0"),p("\u8D70\u8FD1\u85CD\u9580\uFF0C\u9580\u5C31\u6703\u6253\u958B\u3002\u5074\u9580\u9023\u8457\u4E09\u9593\u8239\u8259\u3002\u58D3\u4E0B\u5370\u5237\u6A5F\u3001\u8F49\u52D5\u661F\u8C61\u5100\u3001\u559A\u9192\u66F8\u9801\uFF0C\u96C6\u9F4A\u4E09\u9801\u5C31\u80FD\u8B80\u7B2C\u3007\u671F\u3002","The blue doors open as you approach. Side arches link the cabins. Work the press, turn the orrery and wake the pages to bind issue No. 0."),p("\u85CD\u9580\u53F3\u908A\u7684\u7D05\u6BEF\u6A13\u68AF\u901A\u5F80\u4E0A\u5C64\u3002\u7A7F\u904E\u9418\u5854\u62F1\u5ECA\uFF0C\u5C31\u80FD\u5F9E\u53E6\u4E00\u8237\u4E0B\u6A13\u3002","Take the red stairs to the right of the blue doors. Cross under the clock to find the other stairs.")],["train","railcar",p("\u6D77\u5E95\u591C\u8ECA\u8207\u7D19\u9B5A","Undersea train and paper fish"),p("\u5728\u8239\u5C3E\u7B2C\u3007\u6708\u53F0\u53EB\u8ECA\uFF0C\u9078\u300C\u767B\u4E0A\u591C\u8ECA\u300D\u3002\u9760\u7A97\u5750\u4E0B\u53EF\u4EE5\u63DB\u908A\u3001\u770B\u4E0B\u4E00\u666F\u3002\u5728\u6C34\u69FD\u4E0A\u756B\u5149\uFF0C\u7D19\u9B5A\u6703\u8DDF\u8457\u6E38\u3002\u5206\u4FE1\u684C\u80FD\u5BC4\u4FE1\uFF0C\u56DE\u5230\u9000\u4FE1\u8655\u6536\u4FE1\u3002","Call the train at Platform 0 by the stern and board. Sit by a window, switch sides or skip to the next view. Draw light on the glass to lead the fish. Post a letter at the sorting desk and find the reply at Dead Letters."),me?p("\u5F9E\u53F3\u4E0A\u89D2\u56DE\u6708\u53F0\u3002\u4FE1\u53EA\u7559\u5728\u904A\u6232\u88E1\u3002","Return to the platform at the top right. Letters stay in the game."):p("\u5750\u4E0B\u5F8C\u6309 F \u63DB\u908A\uFF0CN \u770B\u4E0B\u4E00\u666F\u3002\u6C34\u69FD\u524D\u7528\u65B9\u5411\u9375\u756B\u5149\u3002V \u56DE\u6708\u53F0\u3002\u4FE1\u53EA\u7559\u5728\u904A\u6232\u88E1\u3002","Use F to switch sides, N for the next view. At the aquarium draw with the arrows. V returns to the platform. Letters stay in the game.")],["boat","skiff",p("\u63D0\u71C8\u8247\u8207\u56DB\u65B9\u71C8","Tender and four beacons"),p("\u5728\u8235\u8F2A\u6216\u671B\u9060\u93E1\u65C1\u9078\u300C\u642D\u63D0\u71C8\u8247\u300D\u3002\u822A\u5716\u4E0A\u9078\u4E00\u76DE\u71C8\u5C31\u80FD\u81EA\u52D5\u9760\u8FD1\uFF0C\u62B5\u9054\u5F8C\u89AA\u624B\u9EDE\u71C8\u3002\u56DB\u76DE\u90FD\u4EAE\u6642\uFF0C\u62AC\u982D\u770B\u770B\u3002","Board the tender at the wheel or telescope. Pick a beacon on the chart to sail there, then light it yourself. When all four are lit, look up."),me?p("\u5DE6\u5074\u5212\u884C\uFF0C\u53F3\u5074\u8F49\u5411\u3002\u9EDE\u53F3\u4E0A\u89D2\u56DE\u8239\u3002","Steer on the left and look on the right. Return to the ship at the top right."):p("WASD \u5212\u884C\uFF0CF \u9818\u822A\u6216\u63A5\u624B\uFF0CE \u9EDE\u71C8\uFF0CV \u56DE\u8239\u3002","Use WASD to steer, F to set a course or take over, E to light a beacon, V to return.")],["crow","raven",p("\u7A7A\u90F5\u4FE1\u9D09\u8207\u7D19\u9B5F","The mail crow and the paper ray"),p("\u5F9E\u9000\u4FE1\u8655\u501F\u4E00\u96D9\u7FC5\u8180\u3002\u5DE6\u53F3\u7E5E\u8239\uFF0C\u4E0A\u4E0B\u5347\u964D\u3002\u559A\u8D77\u7D19\u9B5F\uFF0C\u770B\u5931\u5BC4\u7684\u4FE1\u5728\u6845\u6746\u4E0A\u65B9\u91CD\u805A\u3002","Borrow wings at Dead Letters. Fly left or right to circle, up or down to change height. Call the paper ray to gather the undelivered letters over the mast."),me?p("\u96D9\u6307\u7E2E\u653E\uFF0C\u9EDE\u53F3\u4E0A\u89D2\u964D\u843D\u3002","Pinch to zoom. Land at the top right."):p("W\u3001S \u5347\u964D\uFF0CA\u3001D \u7E5E\u8239\uFF0CE \u547C\u559A\uFF0CV \u964D\u843D\u3002","W and S change height. A and D circle. E calls the ray. V lands.")],["heart","heart",p("\u5347\u964D\u6A5F\u8207\u9BE8\u5FC3\u6A5F\u95DC\u5BA4","The lift and the whale heart"),p("\u5728\u85CF\u66F8\u5BA4\u62BD\u51FA\u5012\u653E\u7684\u66F8\uFF0C\u642D\u5347\u964D\u6A5F\u3002\u6CBF\u9435\u6A4B\u627E\u5EE2\u7A3F\u7210\u3001\u6F6E\u6C50\u95A5\u548C\u767C\u689D\uFF0C\u555F\u52D5\u6B21\u5E8F\u4E0D\u9650\u3002\u9BE8\u5FC3\u7526\u9192\u5F8C\u9078\u300C\u770B\u5168\u8239\u300D\uFF0C\u5C31\u80FD\u99DB\u5411\u7121\u5B57\u6D77\u3002","Pull the inverted book in the library and take the lift. Follow the iron gallery to the furnace, valve and spring. Start them in any order. When the heart wakes, choose View ship to set sail.")],["crossing","whale",p("\u7121\u5B57\u6D77\u7684\u56DB\u6BB5\u6D77\u5CB8","Four shores of the unwritten sea"),p("\u9BE8\u5FC3\u7526\u9192\u5F8C\uFF0C\u5728\u7532\u677F\u4E0A\u9EDE\u767C\u4EAE\u7684\u5E06\u8239\uFF0C\u5C31\u80FD\u9078\u300C\u99DB\u5411\u7121\u5B57\u6D77\u300D\u3002\u62D6\u66F3\u74B0\u8996\uFF0C\u63DB\u5230\u8239\u9996\u6216\u8CBC\u8FD1\u6D77\u9762\u3002\u6BCF\u6BB5\u6D77\u5CB8\u90FD\u6703\u56DE\u61C9\u9CF4\u7B1B\uFF0C\u518D\u9CF4\u4E00\u6B21\u8B93\u8FF4\u8072\u6563\u53BB\u3002","Wake the whale heart. Back on deck, tap the glowing sailboat and choose Set sail. Drag to look around. Try the bow or sea level. Each shore answers the horn. Sound it again to let the echo fade."),me?p("\u9EDE\u4E0A\u65B9\u5587\u53ED\u9CF4\u7B1B\uFF0C\u53F3\u4E0A\u89D2\u56DE\u6E2F\u3002","Tap the horn above to hail the shore. Dock at the top right."):($?p("E \u4E0A\u4E00\u666F\uFF0C","E for the previous view, "):p("E \u505C\u8239\u6216\u7E8C\u822A\uFF0C","E to pause or sail, "))+p("N \u4E0B\u4E00\u666F\uFF0CF \u63DB\u8996\u89D2\uFF0CG \u9CF4\u7B1B\uFF0CV \u56DE\u6E2F\u3002","N to skip ahead, F to change views, G for the horn, V to dock.")],["ticket","stamp",p("\u822A\u5370\u8207\u591C\u822A\u66F8\u7C64","Stamps and bookmarks"),p("\u8239\u7968\u4E0A\u53EF\u4EE5\u627E\u4E0B\u4E00\u679A\u822A\u5370\uFF0C\u4E5F\u80FD\u628A\u7968\u5B58\u6210\u5716\u7247\u3002\u60F3\u4E0B\u6B21\u63A5\u8457\u8D70\uFF0C\u5728\u8239\u7968\u4E2D\u593E\u4E0A\u66F8\u7C64\u3002\u53EA\u5728\u9019\u500B\u700F\u89BD\u5668\u624B\u52D5\u4FDD\u5B58\u3002\u4E0B\u6B21\u9078\u300C\u5F9E\u66F8\u7C64\u7E8C\u822A\u300D\u3002","Open Ticket for a hint to the next stamp or to save a picture. Place a bookmark there to save progress in this browser. Saving is manual. Choose Load voyage on a later visit.")]],n=[];for(let[a,o,i,...s]of t){let r=document.createElement("details"),u=document.createElement("summary");r.dataset.topic=a,u.append(mn(o),i,mn("go")),r.append(u);for(let h of s){let f=document.createElement("p");f.textContent=h,r.append(f)}a===e?(r.open=!0,u.id="currentTopic",n.unshift(r)):n.push(r),r.ontoggle=()=>{r.open&&r.isConnected&&r.parentElement.firstElementChild!==r&&r.scrollIntoView({block:"nearest"})}}g("text").replaceChildren(...n)}function vr(e,t){if(Ee(e))return-1;let n=qe(e),a=n?Ao(e.x,e.z):Ht(e.x,e.z);for(let o=12;o<t.length;o++){let i=t[o];if(!(i.car||i.engine||i.upper!==n)&&!(o>=18&&a!==(o-18)%3)&&!(o===17&&a!==-1)){if(o===12){if(e.x<-9.28&&Math.abs(e.z-i.z)<1.7)return o}else if(o<17){let s=(e.z-i.z)*Math.sign(i.z);if(s<1.78&&s>-2.65&&Math.abs(e.x-i.x)<1.68)return o}else if(ve(i,e)<(o===17?1.64:1.32))return o}}return-1}function Ua(e){let t=[e("\u653E\u4E00\u76DE\u7D19\u71C8","Float a lantern"),e("\u64E6\u53BB\u5857\u9ED1\u7684\u5B57","Lift the black ink"),e("\u6273\u52D5\u98A8\u95A5","Open the wind valve"),e("\u64A5\u52D5\u9418\u91DD","Set the clock"),e("\u8ABF\u914D\u82B1\u9732","Mix a tincture"),e("\u62C9\u97FF\u82B1\u9593\u98A8\u9234","Ring the wind chimes"),e("\u6311\u4E00\u679A\u925B\u5B57","Choose a woodcut"),e("\u4FEE\u88DC\u661F\u5716","Mend the star chart"),e("\u62BD\u51FA\u5012\u653E\u7684\u66F8","Pull the inverted book"),e("\u8F49\u52D5\u8ABF\u983B\u9215","Tune the receiver"),e("\u9760\u7A97\u5750\u4E0B","Take a seat"),e("\u9935\u4E00\u628A\u788E\u7D19","Feed paper scraps"),e("\u5BC4\u4E00\u5C01\u4FE1","Post a letter")],n=[e("\u6536\u56DE\u71C8\u706B","Recall the lights"),e("\u8B80\u6C92\u6709\u522A\u7BC0\u7684\u4FE1","Read the uncut letter"),e("\u95DC\u4E0A\u98A8\u95A5","Close the wind valve"),e("\u91CD\u64A5\u9418\u91DD","Reset the clock"),e("\u63DB\u4E00\u74F6\u82B1\u9732","Change the tincture"),e("\u9001\u87A2\u706B\u56DE\u82B1\u5ECA","Return the fireflies"),e("\u63DB\u4E00\u679A\u925B\u5B57","Change the woodcut"),e("\u518D\u770B\u661F\u5716","Read the chart"),e("\u628A\u66F8\u653E\u56DE\u53BB","Shelve the book"),e("\u5C0B\u627E\u5225\u7684\u8072\u97F3","Find another voice"),e("\u9760\u7A97\u5750\u4E0B","Take a seat"),e("\u8B93\u9B5A\u7FA4\u6563\u958B","Release the shoal"),e("\u91CD\u5BEB\u4E00\u5C01\u4FE1","Write again")],a={12:[e("\u71C8\u90FD\u9760\u5CB8\u4E86\u3002\u53EA\u6709\u6D77\u9762\u4E0A\u90A3\u4E00\u76DE\uFF0C\u9084\u5728\u547C\u5438\u3002","The lamps return. One light is still breathing."),e("\u6D77\u88E1\u6709\u6771\u897F\u7FFB\u4E86\u8EAB\u3002\u7260\u80CC\u4E0A\u662F\u4E00\u6574\u689D\u71C8\u8857\u3002","Something turns in the water, a street of lights on its back.")],14:[e("\u98A8\u88AB\u6536\u9032\u9285\u7BA1\u3002\u9B5A\u53C8\u7761\u4E86\u3002","The wind is back in its pipes. The carp sleep."),e("\u5E03\u505A\u7684\u9BC9\u9B5A\uFF0C\u501F\u4E86\u4ECA\u665A\u7684\u98A8\u3002","The cloth carp borrow tonight\u2019s wind.")],17:[e("\u7260\u5011\u98DB\u56DE\u4E86\u82B1\u88E1\u3002","The fireflies settle among the flowers."),e("\u4E00\u5C0F\u7FA4\u87A2\u706B\u87F2\u6C7A\u5B9A\u66FF\u4F60\u7167\u8DEF\u3002","A handful of fireflies will light your way.")],20:[e("\u7260\u5011\u6392\u597D\u968A\uFF0C\u8B8A\u56DE\u66F8\u88E1\u7684\u4E00\u884C\u5B57\u3002","They line up, a sentence again."),e("\u9019\u4E00\u9801\u990A\u4E86\u6574\u6574\u4E00\u51AC\u5929\u7684\u7D19\u86FE\u3002","A winter\u2019s worth of paper moths lifts from the page.")],23:[e("\u7D19\u9B5A\u53C8\u6E38\u56DE\u4E86\u6C34\u8349\u88E1\u3002","The paper fish slip back into the reeds."),e("\u5403\u4E0B\u53BB\u7684\u662F\u9017\u9EDE\uFF0C\u5410\u51FA\u4F86\u7684\u662F\u6C23\u6CE1\u3002","They swallow commas and breathe out bubbles.")]},o=new Float32Array(12),i=new Float32Array(12),s=0,r=new Float32Array(4),u=new Set([13,15,16,18,19,21,24]),h=c=>c>22?c-13:c-12,f=c=>c!==22&&!!i[h(c)];function y(c,d){if(s||r[0]||r[1]||r[2]||r[3])for(let m=0;m<4;m++){let A=(m===3?+(s===7):s>>m&1)-r[m];A&&(r[m]+=d?A:Y(A,-c,c*(m===3?.54:1.34)))}for(let m=0;m<o.length;m++){let M=i[m]-o[m];M&&(o[m]+=d?M:Y(M,-c*1.5,c*(m===0?.38:1.25)))}}function x(c,d,m){i[h(c)]=+d,y(0,m)}function b(c,d){return x(c,!f(c),d),a[c][+f(c)]}return{values:o,tools:u,lit:f,tick:y,turn:b,change:x,pressure:r,get engine(){return s},set engine(c){s=c},prompt:c=>(f(c)?n:t)[c-12],companion:!1,mark:-1,posted:0,hour:11,station:0,frequency:83,tincture:0,stars:0}}let so=["M12 50Q18 29 45 41C61 49 70 43 77 34Q69 34 64 22Q77 22 82 29Q88 21 94 20Q94 34 86 40C81 75 36 87 12 58L27 59M12 54C51 64 62 51 71 50Q63 58 59 70M44 61Q43 69 54 76M37 61Q37 70 45 76M29 60Q30 68 38 75M24 49h1M28 34Q24 24 17 28M32 32Q32 20 42 22","M21 74Q28 66 29 53Q19 48 21 35L22 21L34 30Q42 27 50 30L62 20L63 37Q63 48 55 54Q66 67 59 76C79 82 79 60 75 49C71 33 88 34 88 45M25 78H60M33 42h3M48 42h3M31 55Q44 60 54 55M44 59v4M38 69v8M46 69v8M14 45l14 2M59 47l11-2","M50 37Q42 23 35 25M50 37Q58 23 65 25M50 37Q39 43 50 71Q61 43 50 37ZM44 46C7 7 2 43 27 54C12 64 28 84 41 65L46 55M56 46C93 7 98 43 73 54C88 64 72 84 59 65L54 55M27 54L45 52M73 54L55 52M19 40L35 47M81 40L65 47M27 69l8-9M73 69l-8-9M27 74L21 83M73 74L79 83"];function mr(e,t,n,a){function o(s){let r=null,u=1/0;for(let h of e){if(!h||!!h.car!=!!s.car||t.has(h.id))continue;let f=ve(s,h)+(qe(s)===h.upper?0:16);f<u&&(r=h,u=f)}return r}let i=o(n);return i||(n.car?a?o(a):null:e.some(s=>s?.car&&!t.has(s.id))?e[11]:null)}function yr(e,t,n,a,o,i,s,r){e.width=752*2,e.height=414*2;let f=e.getContext("2d");if(!f)return!1;f.scale(2,2);let y=t.every(Boolean),x=y?"#ffe4a3":"#f5e4bc",b=y?"#1d3043":"#183e3a",c="#41665a",d="#a42d22",m=731323,M=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function A(w,P,N,_=1){let j=new Path2D(w);P&&(f.fillStyle=P,f.fill(j)),N&&(f.strokeStyle=N,f.lineWidth=_,f.stroke(j))}function S(w,P,N,_,j){f.fillStyle=j,f.fillRect(w,P,N,_)}function E(w,P,N,_,j,W=1){f.strokeStyle=j,f.lineWidth=W,f.strokeRect(w,P,N,_)}function C(w,P,N,_,j,W=1){f.beginPath(),f.arc(w,P,N,0,Math.PI*2),_&&(f.fillStyle=_,f.fill()),j&&(f.strokeStyle=j,f.lineWidth=W,f.stroke())}function T(w,P,N,_,j,W="center",ne=!1,q=490){f.font=(ne?"bold ":"")+_+'px Georgia,"Noto Serif CJK TC","Songti TC",serif',f.fillStyle=j,f.textAlign=W,f.fillText(w,P,N,q)}let z=f.createLinearGradient(0,0,752,414);for(let[w,P]of[[0,"#e0c392"],[.31,x],[.74,"#ecdbb5"],[1,"#dbc092"]])z.addColorStop(w,P);S(0,0,752,414,z);for(let w=0;w<7600;w++)S(M()*752,M()*414,M()*3+.25,M()*1.6+.3,w%2?"#76482010":"#fff7e928");for(let w of[0,1]){let P=w?590:16,N=w?146:540;E(P,16,N,382,b,2.5),E(P+5,21,N-10,372,b);for(let _ of[P+6,P+N-6])for(let j of[22,392])C(_,j,4,b),C(_,j,1.5,x)}for(let w=0;w<23;w++)S(572,w*18+5,1.5,10,c);f.save(),f.beginPath(),f.rect(29,104,514,178),f.clip(),S(29,104,514,178,b);for(let w=0;w<82;w++)S(29,104+w*2.4,514,.48,"#71928292");for(let w=0;w<270;w++)C(29+514*M(),105+M()*145,M()*.88,x);for(let w of[73,65,54])C(413,182,w,null,"#f9e6b680",.7);C(413,182,50,x);for(let w=0;w<35;w++){let P=M()*510;S(P,139+M()*66,M()*97,.55,"#f7e0aa9e")}for(let w of[181,233,335,359]){let P=w===335?123:145;A("M"+w+" "+P+"q-59 34 -104 18q-48 -18 -79 13",null,"#d5bf8e",1.1),A("M"+w+" "+P+"Q"+(w+25)+" 186 "+(w+97)+" 204",null,"#f2d7a3",.92),S(w,P-4,2,100,x),S(w-8,P+16,18,1,x),S(w-18,P+26,36,1,x),A("M"+w+" "+(P-4)+"h-18l7 4-7 3h18Z",x)}for(let w=0;w<2;w++)for(let P=126+w*8;P<459-w*14;){let N=9+Math.floor(M()*17),_=6+Math.floor((1-Math.abs(P-290)/187)*(18+M()*69)/(1+w)),j=213-_;S(P,j,N,_+3,b),E(P,j,N,_+3,x,.8),M()<.55?A("M"+(P-2)+" "+j+"l"+(N/2+2)+" -10l"+(N/2+2)+" 10Z",b,x):S(P-1,j-3,N+2,1.3,x);for(let W=P+3;W<P+N-2;W+=5)for(let ne=j+4;ne<210;ne+=8)M()>.27&&S(W,ne,1.9,4,x);P+=N}A("M270 199V146H266V141H270L284 107L297 141H301V146H297V199Z",b,x,1.4),C(283.5,159,10,x),A("M283 150v9l6 5",null,b,1.6);for(let w=0;w<5;w++)S(272+w*5,176,2,11,x);A("M78 192Q164 220 263 211L449 211L488 205L478 229L447 249H125L100 214Z",b,x,1.8),A("M88 201Q181 231 481 214M102 217Q206 239 476 225M112 229Q171 246 457 240",null,x,1);for(let w=0;w<55;w++)C(135+w*6,222+Math.sin(w/17)*3,1.15,x);for(let w=0;w<9;w++)for(let P=28;P<545;){let N=M()*56+4;S(P,247+w*3+M()*2,N,.8,x),P+=N+3+M()*4}let k=[[61,125],[133,117],[461,133],[509,119]];for(let w of s){let[P,N]=k[w];f.save(),f.translate(P,N),f.rotate([.18,-.22,.27,-.13][w]),C(0,0,10,null,"#f4d49f90",.62),A("M-4-6Q-6-2-4 6H4Q6-2 4-6Z","#ec8247",x,1),S(-3,-5,6,9,"#ffc967"),S(-.86,.5,1.72,3,x),A("M-3 7H3M0 8V10M-1 12H1",null,x,.83),f.restore()}if(s.size===4)for(let w=0;w<24;w++){let P=41+M()*485,N=106+M()*35;S(P,N,1.66,2.7,"#ffa853")}if(f.restore(),E(26,101,520,184,b),T(i("\u672A \u520A \u865F","THE UNPUBLISHED"),39,77,i(43,32),b,"left",!0,330),T(i("\u591C \u822A \u8239 \u7968","NIGHT PASSAGE"),530,56,20,b,"right",!0,151),T("DECK   /   00   \xB7   23:59",530,81,15,c,"right"),T(i("\u5C0F \u5C4B \u5730 \u7A96","CELLAR"),41,321,21,b,"left",!0),A("M184 314H337l-13-4m13 4-13 4",null,b,1.4),r){f.save(),f.translate(259,314);for(let w=0;w<16;w++)f.rotate(Math.PI/8),S(-1.58,-22,3.16,5.4,d);C(0,0,18.7,x,d,2.3),C(0,0,15.2,null,d,.9),A("M0 11C-4 8-12 2-12-4A6.6 6.6 0 0 1 0-7A6.6 6.6 0 0 1 12-4C12 2 4 8 0 11Z",d),A("M-12 0H-5L-2-5L1 5L4-1L7 0H12",null,x,1.44),f.restore()}T(y?i("\u672A \u520A \u865F","THE UNPUBLISHED"):o?i("\u5BC4 \u4FE1 \u65E5","POSTMARKED"):i("\u7B2C \u3007 \u6708 \u53F0","PLATFORM  0"),530,321,21,b,"right",!0,177);for(let w=0;w<t.length;w++){let P=45+w*(480/(t.length-1));C(P,357,6.25,t[w]?b:null,c,.92),t[w]&&C(P,357,2,x)}T("SEREN     /     N\xBA  07",285,384,13,c),T(y?i("\u6B78 \u822A","RETURN"):i("\u55AE \u7A0B","SINGLE"),663,64,22,b,"center",!0),T("VII",663,119,52,b),S(608,136,110,1,b),S(608,140,110,1,b);let H=n<0?2:n,V=n<0?c:d;if(f.save(),f.translate(663,207),f.rotate(-.19),C(0,0,55,null,V,2.4),C(0,0,50,null,V,1),f.translate(-50,-50),f.lineCap="round",A(so[H],null,V,3.15),f.restore(),T(i("\u822A \u5370","VISITED"),663,303,17,b),T(String(t.filter(Boolean).length).padStart(2,"0")+" / "+t.length,663,341,29,b,"center",!0),T(a?i("\u5171 \u4E58 \u5169 \u4F4D","PARTY OF 2"):i("\u65C5 \u5BA2 \u4E00 \u4F4D","PARTY OF 1"),663,377,14,b,"center",!0,116),o&&(f.save(),f.translate(469,237),f.rotate(.09),E(-54,-23,108,46,d,3),E(-50,-19,100,38,d),T(i("\u5DF2 \u5BC4 \u51FA","POSTED"),0,8,23,d,"center",!0,90),f.restore()),y){f.save(),f.translate(80,188),f.rotate(-.18),C(0,0,38,x,d,2.5),C(0,0,34,null,d,1);for(let w=0;w<30;w++)f.rotate(Math.PI/15),S(-.5,29,1,2.25,d);T(i("\u5168 \u5370","ALL"),0,-3,16,d,"center",!0,47),T("N\xBA "+t.length,0,15,14,d,"center",!0,47),f.restore()}f.globalCompositeOperation="destination-out";for(let w=0;w<=414;w+=13.8)for(let P of[0,752])C(P,w,4,b);for(let w of[0,414])C(573,w,9,b);return!0}function xr(e){let t=g("apparatus"),n=g("legend"),a=g("result");t.replaceChildren(),g("auxiliary").replaceChildren(),t.dataset.device=e,a.textContent="";let o=(S,E="",C="",T=t)=>{let z=document.createElement(S);return z.className=E,C&&(z.textContent=C),T.append(z),z};function i(S,E,C=t,T=""){let z=o("button",T,S,C);return z.type="button",z.onclick=E,z}function s(S,E,C,T,z){let k=o("input","dial");return k.type="range",k.min=E,k.max=C,k.value=T,k.setAttribute("aria-label",S),k.oninput=()=>z(+k.value),k}function r(S){ce&&he.touch(S)}function u(S,E,C="paper"){Ge.add(e),F.change(e,S,$),rt?.schedule(),a.textContent=E,r(C),gt()}function h(S,E){for(let[C,T]of[...S.children].entries())T.setAttribute("aria-pressed",String(E===C))}function f(S,E,C){let T=document.createElementNS("http://www.w3.org/2000/svg","svg");if(T.setAttribute("viewBox",E),T.setAttribute("aria-hidden","true"),C){let z=document.createElementNS(T.namespaceURI,"path");z.setAttribute("d",C),T.append(z)}return S.prepend(T),T}function y(){let S=F.lit(e);n.textContent=p("\u5BE9\u67E5\u8A18\u9304\u3000\u7B2C\u4E03\u6B21\u9000\u4EF6","REJECTION SLIP    /    SEVENTH RETURN");let E=o("article","slip");o("div","office",p("\u5BC4\u5F80\u3000\u660E\u5929\u7684\u6211","TO    /    ME, TOMORROW"),E),o("p","",p("\u51C6\u4E88\u6295\u905E\u3002\u60DF\u6536\u4EF6\u4EBA\u6B04\u9808\u6539\u70BA","Delivery permitted. Please redirect to"),E);let C=o("div","redaction","",E),T=o("strong","",p("\u90A3\u500B\u4ECA\u5929\u9084\u6C92\u7761\u7684\u4F60\u3002","you, still awake today."),C);T.setAttribute("aria-hidden",String(!S)),o("div","approved",p("\u7559 \u5B58","FILED"),E);let z=p("\u76E3\u8996\u5668\u9589\u4E0A\u4E86\u773C\u775B\u3002\u73FE\u5728\uFF0C\u6574\u689D\u8857\u90FD\u770B\u4E0D\u898B\u4F60\u4E86\u3002","The cameras close their eyes. The whole street loses sight of you.");if(S){a.textContent=z;return}let k=o("canvas","blot","",C);k.setAttribute("aria-hidden","true"),k.width=640,k.height=154;let H=i(p("\u63ED\u958B\u5C01\u689D","Peel off the seal"),P,g("auxiliary")),V=k.getContext("2d"),w=new Set;a.textContent=p("\u5728\u58A8\u8DE1\u4E0A\u4F86\u56DE\u64E6\u62ED\uFF0C\u6216\u63ED\u958B\u5C01\u689D\u3002","Rub the ink with a finger or lift the seal.");function P(){F.lit(e)||(k.remove(),H.remove(),T.removeAttribute("aria-hidden"),u(1,z),g("close").focus({preventScroll:!0}))}if(!V){T.style.visibility="hidden",H.onclick=()=>{T.style.visibility="",P()};return}V.fillStyle="#15201e",V.fillRect(0,0,640,154),V.fillStyle="#d1b67713";for(let W=1;W<154;W+=3)V.fillRect(W%17,W,638-W%21,1);V.fillStyle="#ecc488",V.font="24px Georgia,serif",V.textAlign="center",V.fillText("\xD7      V I I      \xD7",320,87),V.globalCompositeOperation="destination-out",V.lineCap="round",V.lineWidth=79;let N,_;function j(W){let ne=k.getBoundingClientRect(),q=640*(W.clientX-ne.left)/ne.width,K=154*(W.clientY-ne.top)/ne.height;V.beginPath(),V.moveTo(N,_),V.lineTo(q+.1,K),V.stroke();let L=Math.ceil(Math.hypot(q-N,K-_)/12)||1;for(let R=1;R<=L;R++){let D=N+(q-N)*R/L,G=_+(K-_)*R/L;D>=0&&D<640&&G>=0&&G<154&&w.add(Math.floor(D/50))}N=q,_=K,w.size>=9&&P()}k.onpointerdown=W=>{if(!W.isPrimary)return;k.setPointerCapture(W.pointerId);let ne=k.getBoundingClientRect();N=640*(W.clientX-ne.left)/ne.width,_=154*(W.clientY-ne.top)/ne.height,j(W)},k.onpointermove=W=>{k.hasPointerCapture(W.pointerId)&&j(W)}}function x(){n.textContent=p("\u9078\u4E00\u679A\u925B\u5B57\uFF0C\u5728\u8239\u7968\u4E0A\u84CB\u5370\u3002","Choose a block to print on your ticket.");let S=o("div","blocks"),E=[p("\u6F5B\u9BE8","Whale"),p("\u591C\u8C93","Cat"),p("\u7D19\u86FE","Moth")];for(let[C,T]of E.entries()){let z=i(T,()=>{F.mark=C,h(S,C),u((C+1)/3,p("\u300C"+T+"\u300D\u5370\u597D\u4E86\u3002\u6253\u958B\u822A\u5716\u88E1\u7684\u8239\u7968\u770B\u770B\u3002",T+" printed. Find your ticket in the voyage guide."),"press")},S),k=o("span","die","",z);z.prepend(k),f(k,"0 0 100 100",so[C])}h(S,F.mark),a.textContent=p("\u6CBE\u5230\u6307\u5C16\u7684\u7D05\u8272\uFF0C\u805E\u8D77\u4F86\u50CF\u9435\u3002","The red on your fingers smells of iron.")}function b(){n.textContent=p("\u9EDE\u4EAE\u4E03\u9846\u661F\uFF0C\u628A\u65B7\u7DDA\u7684\u661F\u5EA7\u63A5\u56DE\u53BB\u3002","Light the seven stars to mend the broken line.");let S=o("div","planisphere"),E=ha,C=f(S,"0 0 360 226"),T=p("\u8239\u5916\u591A\u4E86\u4E00\u500B\u661F\u5EA7\u3002\u5B83\u7684\u540D\u5B57\u53EB\u300C\u56DE\u8072\u300D\u3002","A constellation appears above the ship. Its name is Echo."),z=(1<<E.length)-1,k=E.map(([V,w],P)=>{let N=i("",()=>{F.stars&1<<P||(F.stars|=1<<P,H(),F.stars===z?u(1,T,"bell"):r("tick"))},S,"point");return N.style.left=V+"%",N.style.top=w+"%",N.setAttribute("aria-label",p("\u7B2C "+(P+1)+" \u9846\u661F","Star "+(P+1))),N.append(mn("star")),N});function H(){let V=0;C.replaceChildren();for(let[w,P]of k.entries()){let N=!!(F.stars&1<<w);if(P.setAttribute("aria-pressed",String(N)),N&&V++,w===0)continue;let _=document.createElementNS(C.namespaceURI,"line");for(let[j,W]of[E[w-1],E[w]].entries())_.setAttribute("x"+(j+1),W[0]+"%"),_.setAttribute("y"+(j+1),W[1]+"%");N&&F.stars&1<<w-1&&_.setAttribute("class","lit"),C.append(_)}a.textContent=V===7?T:p("\u5DF2\u9EDE\u4EAE ","Lit ")+V+" / 7"}H(),i(p("\u91CD\u65B0\u9023\u7DDA","Trace again"),()=>{F.stars=0,F.change(e,0,$),H(),gt()},g("auxiliary"))}function c(){n.textContent=p("\u9078\u5169\u74F6\u82B1\u9732\uFF0C\u8B93\u73BB\u7483\u7A97\u88E1\u7684\u82B1\u958B\u4E00\u56DE\u3002","Pick two tinctures to coax a flower out of the glass.");let S=o("div","blocks vials"),E=[p("\u971C","Frost"),p("\u66AE","Dusk"),p("\u82D4","Moss")],C=[p("\u85E4\u7D2B\u3002\u662F\u66EC\u4E0D\u5230\u592A\u967D\u7684\u82B1\u3002","Wisteria. It has never seen the sun."),p("\u6C34\u9752\u3002\u6839\u7CFB\u624E\u9032\u6D77\u88E1\u3002","Sea glass. Its roots go down to the sea."),p("\u7425\u73C0\u3002\u871C\u88E1\u51DD\u8457\u4E00\u96BB\u5C0F\u5C0F\u7684\u51AC\u5929\u3002","Amber. A tiny winter is trapped in its honey.")],T=-1;for(let[z,k]of E.entries()){let H=i(k,()=>{if(z===T){T=-1,h(S,-1),a.textContent="";return}if(T===-1){T=z,h(S,z),a.textContent=p("\u518D\u9078\u4E00\u74F6\u3002","Choose one more."),r("glass");return}H.setAttribute("aria-pressed","true"),F.tincture=T+z,T=-1,u(F.tincture/3,C[F.tincture-1],"glass")},S);H.setAttribute("aria-pressed","false");let V=o("span","phial","",H);H.prepend(V)}a.textContent=F.tincture?C[F.tincture-1]:p("\u914D\u65B9\u5BEB\u5728\u7B2C\u4E00\u6735\u82B1\u7684\u80CC\u9762\u3002","The recipe is on the back of the first flower.")}function d(){n.textContent=p("\u64A5\u52D5\u6642\u91DD\uFF0C\u66FF\u8239\u4E0A\u7684\u4EBA\u501F\u4E00\u6BB5\u591C\u8272\u3002","Set the hands to borrow a little night for the ship.");let S=o("div","dialFace");for(let w=0;w<12;w++){let P=w*Math.PI/6,N=o("span","",String(w||12),S);N.style.left=50+39*Math.sin(P)+"%",N.style.top=50-39*Math.cos(P)+"%"}let E=o("div","hand","",S),C=s(p("\u6642\u91DD","Hour"),0,11,F.hour,w=>H(w,!0)),T=o("div","presets"),z=[p("\u5B50\u591C","Midnight"),p("\u62C2\u66C9","Dawn"),p("\u8584\u66AE","Dusk")],k=[p("\u9ED1\u591C\u6380\u8D77\u4E00\u89D2\uFF0C\u9732\u51FA\u4E86\u5E95\u4E0B\u7684\u6975\u5149\u3002","The edge of night lifts to reveal an aurora."),p("\u7A97\u5B50\u4EAE\u8D77\u4F86\u3002\u9084\u6C92\u6709\u4EBA\u80AF\u8D77\u5E8A\u3002","The windows light up. Nobody is ready to wake."),p("\u8239\u958B\u56DE\u4E86\u6628\u5929\u7684\u508D\u665A\u3002","The ship slips back to yesterday evening.")];z.forEach((w,P)=>i(w,()=>H(P*4,!0),T));function H(w,P){C.value=F.hour=w;let N=Math.floor(w/4);E.style.transform="rotate("+w*30+"deg)",h(T,N),C.setAttribute("aria-valuetext",z[N]+" \xB7 "+(w||12)),P?u(1-w/12,k[N],"tick"):a.textContent=F.lit(e)?k[N]:p("\u5B50\u591C\u7684\u5929\u7A7A\u88C2\u4E86\u4E00\u9053\u7E2B\u3002","At midnight the sky splits open.")}H(F.hour,!1),S.onpointerdown=w=>{w.isPrimary&&(S.setPointerCapture(w.pointerId),V(w))},S.onpointermove=w=>{S.hasPointerCapture(w.pointerId)&&V(w)};function V(w){let P=S.getBoundingClientRect(),N=Math.atan2(w.clientX-P.left-P.width/2,P.top+P.height/2-w.clientY),_=(Math.round(N*6/Math.PI)+12)%12;(_!==F.hour||!F.lit(e))&&H(_,!0)}}function m(){n.textContent=p("\u6162\u6162\u8ABF\u983B\uFF0C\u6216\u6309\u4E0B\u9285\u9215\u6536\u807D\u3002","Tune slowly, or press a brass preset.");let S=o("div","shortwave"),E=o("span","needle","",S),C=o("div","readout","",S),T=o("div","presets"),z=[87,98,107],k=[p("\u503C\u73ED\u54E1\u3000\u300C\u5F80\u8239\u9996\u8D70\u3002\u7B2C\u4E00\u8072\u9234\u97FF\uFF0C\u8ACB\u628A\u4FE1\u4EA4\u7D66\u9B5A\u3002\u300D","Watchkeeper   \u201CWalk to the bow. At the first bell, give the fish your letters.\u201D"),p("\u5831\u7AD9\u54E1\u3000\u300C\u7B2C\u4E03\u7BC0\u7684\u65C5\u5BA2\u8ACB\u6CE8\u610F\u3002\u7B2C\u3007\u6708\u53F0\u5728\u8239\u5C3E\uFF0C\u8A18\u5F97\u6309\u9234\u3002\u300D","Conductor   \u201CFor car seven, press the call button on Platform 0 at the stern.\u201D"),p("\u5C0F\u5C4B\u3000\u300C\u5982\u679C\u4F60\u807D\u5F97\u898B\uFF0C\u96E2\u958B\u6642\u5225\u95DC\u71C8\u3002\u9084\u6709\u4E00\u500B\u4F60\u6C92\u56DE\u4F86\u3002\u300D","Cabin   \u201CIf you hear this, leave the light on. One of you is still out there.\u201D")],H=s(p("\u6536\u97F3\u983B\u7387","Frequency"),80,110,F.frequency,w=>V(w,!0));t.insertBefore(H,T),z.forEach(w=>i(w+" MHz",()=>V(w,!0),T));function V(w,P){H.value=F.frequency=w,C.textContent=w.toFixed(1)+" MHz",H.setAttribute("aria-valuetext",C.textContent),E.style.left=(w-80)*100/30+"%";let N=z.findIndex(_=>Math.abs(_-w)<=1);h(T,N),N<0?(a.textContent=p("\u6D77\u6D6A\u8072\u3002\u6709\u4EBA\u632A\u52D5\u4E86\u6905\u5B50\u3002","Surf. Somebody moves a chair."),P&&(F.change(e,0,$),gt())):P?(F.station=N+1,u(F.station/3,k[N],"radio")):a.textContent=k[N]}V(F.frequency,!1)}function M(){n.textContent=p("\u6311\u4E00\u4F4D\u6536\u4FE1\u4EBA\uFF0C\u66FF\u7B2C\u4E03\u5C01\u9000\u4FE1\u5BEB\u4E0B\u6700\u5F8C\u4E00\u53E5\u3002","Choose an addressee to finish the seventh returned letter.");let S=F.posted-1,E=o("article","stationery"),C=o("strong","","",E),T=o("p","","",E);o("div","seal","VII",E);let z=o("div","presets"),k=i(p("\u84CB\u4E0A\u90F5\u6233","Postmark"),()=>{F.posted=S+1,u(1,"","press"),H(S)},g("auxiliary"));function H(V){let w=F.posted===V+1;S=V,h(z,V),E.toggleAttribute("data-posted",w),C.textContent=mo[V].who,T.textContent=mo[V].line,k.disabled=w,k.textContent=w?p("\u5DF2\u5BC4\u51FA","Posted"):p("\u84CB\u4E0A\u90F5\u6233","Postmark"),a.textContent=w?p("\u7532\u677F\u4E0A\u7684\u9000\u4FE1\u8655\u6709\u4E00\u5C01\u56DE\u4FE1\u3002","A reply is waiting at Dead Letters on deck."):p("\u4FE1\u53EA\u5BC4\u5F80\u9019\u6B21\u591C\u822A\u88E1\u7684\u4E16\u754C\u3002","This letter travels only within this voyage.")}mo.forEach(({who:V},w)=>i(V,()=>{H(w),r("paper")},z)),H(Math.max(0,S))}({13:y,15:d,16:c,18:x,19:b,21:m,24:M})[e]()}function br(){let e=new Float32Array(4),t=new Float32Array(4),n={pose:e,gait:t},a=null,o=[],i=0,s=1,r=f=>({x:f.x,y:f.y,z:f.z,yaw:f.yaw});function u(){a=null,o.length=0,i=0,t.fill(0)}function h(f,y,x,b=xt){let c=o.at(-1);c&&(ve(f,c)>2.2||Math.abs(f.y-c.y)>1.72)&&u();let d=!a;d?(s=1,a=r(f),o.push(r(f)),!x&&Math.hypot(f.x+13.37,f.z+5.6)<3.35&&f.y<15&&(i=.57)):ve(f,c)>.072&&o.push(r(f));let m=o.length-1,M=0;for(;m>0&&M<.65;)M+=ve(o[m],o[m-1]),m--;m>0&&o.splice(0,m);let A=o[0],S=A.yaw,E=Math.cos(S),C=Math.sin(S),T=Ee(A);function z(L,R){let D=L.y,G=Math.ceil(ve(L,R)/.137);for(let Z=1;Z<G;Z++){let xe=b(L.x+(R.x-L.x)*Z/G,L.z+(R.z-L.z)*Z/G,D);if(xe===null||Math.abs(xe-D)>.21)return!1;D=xe}return Math.abs(R.y-D)<.21}let k;for(let L of[.57*s,.32*s,.16*s,0,-.42*s]){let R=Math.max(0,(T?.93:.58)-M),D=A.x+L*E-R*C,G=A.z+L*C+R*E,Z=b(D,G,T?qn((D-Fe)*Math.sign(G),Math.sign(G)):A.y);if(!(Z===null||Math.abs(Z-A.y)>(T?.75:.16))&&b(D+.11*Math.sign(L)*E,G+.11*Math.sign(L)*C,Z)!==null&&!(!z(A,{x:D,y:Z,z:G})||!d&&!z(a,{x:D,y:Z,z:G}))){k={x:D,y:Z,z:G},L&&(s=Math.sign(L));break}}k??=A,T&&d&&(a={...a,...k});let H=d?1:Math.min(1-Math.exp(-14*y),y*8.4/(ve(a,k)||1)),V=a.x+H*(k.x-a.x),w=a.z+H*(k.z-a.z);function P(L,R){let D=T||Ee(a)||Ee(k),G=D?qn((L-Fe)*Math.sign(R),Math.sign(R)):k.y,Z=b(L,R,G);if(Z!==null&&Math.abs(Z-k.y)<(D?1.52:.44))return{x:L,y:Z,z:R}}let N=P(V,w)??P(a.x,w)??P(V,a.z);if((!N||ve(f,N)>1.91)&&(N=k),ve(f,N)<.41){let L=Math.atan2(N.z-f.z,N.x-f.x);for(let R of[0,.55*s,-.55*s,1.1*s,-1.1*s]){let D=P(f.x+.414*Math.cos(L+R),f.z+.414*Math.sin(L+R));if(D){N=D;break}}}let _=Math.max(.12,9*y);if(!d&&ve(a,N)>_&&ve(f,a)<1.76){let L=_/ve(a,N);N=P(a.x+(N.x-a.x)*L,a.z+(N.z-a.z)*L)??N}let j=ve(a,N),W=Math.atan2(f.x-N.x,N.z-f.z),ne=j>.015&&!d?Math.atan2(N.x-a.x,a.z-N.z):W,q=a.yaw+Ie(ne,a.yaw)*(d||x?1:1-Math.exp(-9*y));a={...N,yaw:q};let K=x||d?0:Vt(j/Math.max(1e-4,y*2.2));if(t[0]=(t[0]+j*8.8)%(2*Math.PI),t[1]+=x?-t[1]:(K-t[1])*H,t[2]=Y(Ie(W,q),-.78,.78),t[3]=x?1:Vt(1-t[1]),e[0]=a.x,e[1]=In(a),e[2]=a.z,e[3]=q,i){i=x?0:Math.max(0,i-y);let L=i/.57;e[0]+=(-12.07-e[0])*L,e[1]+=(De(-13.37)+.99-e[1])*L+.47*Math.sin(L*Math.PI),e[2]+=(-5.39-e[2])*L,e[3]+=Ie(Math.atan2(a.x+12.07,-5.39-a.z),q)*L}return n}return{reset:u,followTrail:h}}function wr(e){function t(n,a,o,i,s,r){return{id:n,x:0,y:0,z:a,face:o,name:e(i,s),icon:r,upper:!1,car:!0}}return[t(22,7.5,-Math.PI/2,"\u89C0\u666F\u5EA7","Window seat","train"),t(23,0,Math.PI/2,"\u7D19\u9B5A\u6C34\u69FD","Paper fish","whale"),t(24,-8.46,0,"\u5206\u4FE1\u684C","Sorting desk","mail")]}function Mr(){return{x:0,y:0,z:9.88,view:0,yaw:0,distance:4.35,tilt:0,step:0,gait:0,car:!0,seated:!1,side:-1,look:0,pitch:0,zoom:1,journey:0,pause:0}}let Ba=[0,17.25,29.31,55.23];function kr(e){return Ba.find(t=>t>e+.36)??0}function zr(e){return Math.abs(e.z-7.5)<1.86?22:Math.abs(e.z)<1.77&&e.x>-.77?23:e.z<-7.51?24:-1}function Hn(e,t){if(t>10.64||t<-9.38)return null;let n=Math.abs(e);return n>2.51||t>9.3&&n>1.83||t>=5.6&&t<=9.4&&n>1.046||Math.abs(t)<1.96&&(e>1.42||e<-1.85)||Math.abs(t+7.5)<2.08&&n>1.55||Math.abs(Math.abs(t)-3.75)<1.86&&n>2.06?null:0}function Pr(e,t,n){Hn(e.x+t,e.z)!==null&&(e.x+=t),Hn(e.x,e.z+n)!==null&&(e.z+=n)}function Ar(e,t){return t.car?[{x:e.x,y:0,z:e.z},{x:0,y:0,z:e.z},t]:null}function Sr(e,t){let n=O((1.12-t)/.65);if(e.seated){let i=[1.25*e.side,1.65,7.5],s=e.side*Math.PI/2+e.look;return[i,[i[0]+Math.sin(s),i[1]+e.pitch,i[2]-Math.cos(s)],(59+16*n)*e.zoom]}let a=Y(e.distance*.754,2.22,3.72),o=Y(1.87+a*e.tilt,.69,2.97);return[[e.x-Math.sin(e.view)*a,o,e.z+Math.cos(e.view)*a],[e.x,1.08,e.z],66+n*17]}function Tr(e){return[{who:e("\u7D66\u4ECA\u5929\u7684\u6211","To me, today"),line:e("\u660E\u5929\u5148\u5225\u4F86\u3002\u4ECA\u5929\u7684\u6211\u9084\u6C92\u756B\u5B8C\u3002","Tomorrow can wait. I haven\u2019t finished drawing today."),reply:e(`\u4FE1\u7BB1\u88E1\u662F\u4E00\u5C0F\u622A\u925B\u7B46\uFF0C\u63E1\u904E\u7684\u5730\u65B9\u5149\u4EAE\u5F97\u50CF\u9EC3\u9285\u3002

\u7D19\u689D\u4E0A\u6709\u4E00\u884C\u5B57\u3002\u300C\u9019\u6B21\u6211\u7B49\u4F60\u3002\u300D`,`A stub of pencil lies inside. Where a hand held it, the lacquer shines like brass.

One line on a slip of paper. \u201CThis time I\u2019ll wait for you.\u201D`)},{who:e("\u7D66\u8336\u5C4B\u7684\u8C93","To the tea cat"),line:e("\u56DE\u7A0B\u7684\u90A3\u4E00\u73ED\uFF0C\u7A97\u908A\u7559\u7D66\u4F60\u3002","On the way back, the window seat is yours."),reply:e(`\u4FE1\u5C01\u88E1\u6709\u5169\u5F35\u9760\u7A97\u7684\u8ECA\u7968\u3002\u4E00\u5F35\u6574\u9F4A\u5730\u5C0D\u647A\uFF0C\u53E6\u4E00\u5F35\u7684\u908A\u89D2\u5168\u662F\u9F52\u5370\u3002

\u5169\u5F35\u8ECA\u7968\u90FD\u6C92\u6709\u65E5\u671F\u3002`,`Two window seats. One ticket neatly folded, the other nibbled around the edges.

Neither bears a date.`)},{who:e("\u7D66\u7DA0\u8272\u5C0F\u5C4B","To the green cabin"),line:e("\u665A\u4E00\u9EDE\u56DE\u4F86\u3002\u8ACB\u66FF\u6211\u7559\u4E00\u76DE\u71C8\u3002","I\u2019ll be late. Please leave a lamp on for me."),reply:e(`\u6253\u958B\u4FE1\u5C01\uFF0C\u4E00\u5C0F\u7247\u6696\u9EC3\u7684\u5149\u843D\u5728\u624B\u5FC3\u3002

\u80CC\u9762\u5BEB\u8457\u300C\u9470\u5319\u5728\u8001\u5730\u65B9\u3002\u5225\u8E29\u5230\u7B2C\u4E09\u584A\u5730\u677F\uFF0C\u6703\u5435\u9192\u6574\u7247\u6D77\u3002\u300D`,`As the flap opens, a square of lamplight falls into your palm.

On the back, \u201CThe key is in the usual place. Mind the third floorboard. You\u2019ll wake the whole sea.\u201D`)}]}function qr(e){let t=(n,a,o,i,s,r,u)=>({id:n,x:a,y:0,z:o,face:i,name:e(s,r),upper:!1,engine:!0,icon:u});return[t(25,-5.09,.05,-Math.PI/2,"\u5EE2\u7A3F\u7210","Scrap furnace","flame"),t(26,5.09,.05,Math.PI/2,"\u6F6E\u6C50\u95A5","Tide valve","wheel"),t(27,0,-6.52,Math.PI,"\u9BE8\u5FC3\u767C\u689D","Heart spring","heart")]}function Lr(){return{engine:!0,x:0,y:0,z:9.78,yaw:0,view:0,tilt:0,distance:4.37,step:0,gait:0}}function Ga(e,t,n){return e===0?n>=4.89:e===1?t<=-3.64:e===2?n<=-4.89:t>=3.64}function Vn(e,t){return Math.abs(e)>5.88||Math.abs(t)>10.77?null:Math.abs(e)>=3.64||Math.abs(t)>=4.89?0:null}function Cr(e,t,n){Vn(e.x+t,e.z)===0&&(e.x+=t),Vn(e.x,e.z+n)===0&&(e.z+=n)}function Er(e,t){if(!t.engine)return null;let n={x:e.x,z:e.z,y:0},a=[[-5,6.34],[-5,-6.34],[5,-6.34],[5,6.34]],o=null,i=1/0;for(let s=0;s<4;s++)if(Ga(s,e.x,e.z)){for(let r=0;r<4;r++)if(Ga(r,t.x,t.z))for(let u of[1,-1]){let h=[n];for(let y=s;y!==r;y=(y+4+u)%4){let[x,b]=a[u===1?y:(y+3)%4];h.push({x,y:0,z:b})}h.push(t);let f=No(h);f<i&&(i=f,o=h)}}return o}let lo=28;function Nr(e){return e.z>9.98&&Math.abs(e.x)<1.34?lo:Math.abs(e.z-.05)<1.86&&Math.abs(e.x)>3.75?e.x<0?25:26:Math.hypot(e.x,e.z+5.42)<2.28?27:-1}function Ir(e,t){let n=Y(e.distance*.96,2.59,5.62),a=Y(2.37+n*e.tilt,.73,5.18),o=1.7+.64*O((e.z-4.9)/4.8);return[[e.x-Math.sin(e.view)*n,a,e.z+Math.cos(e.view)*n],[e.x,o,e.z],64+16*O((1.27-t)/.817)]}function Wa(e){return(e&1)+(e>>1&1)+(e>>2&1)}function Io(){let e=Wa(F.engine);return p("\u9BE8\u5FC3\u6A5F\u95DC\u5BA4\u3000\xB7\u3000","Whale heart   \xB7   ")+e+" / 3"}function Rr(){let e=Nr(v),t=e===lo?p("\u5347\u964D\u6A5F","Lift"):e<0?Io():ht[e].name;g("place").textContent!==t&&(g("place").textContent=t,ge.toggleAttribute("data-inside",!0),ge.toggleAttribute("data-stop",e>=0)),Jo(e)}function Hr(e){if(e===lo)return p("\u642D\u5347\u964D\u6A5F\u56DE\u85CF\u66F8\u5BA4","Ride up to the library");let t=e-25;return F.engine&1<<t?[p("\u6536\u8D77\u7210\u706B","Bank the fire"),p("\u95DC\u4E0A\u6F6E\u6C50\u95A5","Close the valve"),p("\u9B06\u958B\u767C\u689D","Release the spring")][t]:[p("\u6295\u5165\u4E00\u9801\u5EE2\u7A3F","Feed the fire"),p("\u5F15\u6D77\u6C34\u5165\u8259","Open the valve"),p("\u4E0A\u7DCA\u9BE8\u5FC3\u767C\u689D","Wind the spring")][t]}function Vr(e){let t=e-25;F.engine^=1<<t;let n=F.engine===7,a=F.engine&1<<t;F.tick(0,$),ce&&he.touch(["paper","water","gear"][t]),ye(n?p("\u9BE8\u5FC3\u8DF3\u4E86\u4E00\u4E0B\u3002\u5230\u300C\u770B\u5168\u8239\u300D\uFF0C\u5C31\u80FD\u555F\u822A\u3002","A heartbeat. Choose View ship to set sail."):(a?[p("\u7D19\u7070\u5F80\u4E0A\u98C4\u3002\u6C92\u5BEB\u5B8C\u7684\u53E5\u5B50\u71D2\u5F97\u6700\u4EAE\u3002","Ash drifts upwards. Unfinished sentences burn brightest."),p("\u6D77\u6C34\u5728\u7BA1\u88E1\u9006\u6D41\u3002","The tide runs backwards through the pipes."),p("\u767C\u689D\u7E43\u7DCA\uFF0C\u9396\u93C8\u5F80\u4E0A\u63D0\u4E86\u4E00\u5BF8\u3002","The spring tightens. The chains pull up an inch.")][t]+"\u3000\xB7\u3000":"")+Io()),gt(),te()}let Oa=new Float32Array([19.78,De(19.78)+3.24,6.471,Math.PI+.61,0,0,0,.73]);function Dr(){return{air:!0,view:-.143,rise:.22,tilt:0,distance:1,step:0,gait:0,bank:0,climb:0,x:0,y:35,z:44,yaw:0,summoned:!1,unfold:0,circle:!1,bird:new Float32Array(8)}}function Ro(e,t,n,a,o,i){let s=Math.min(.24,t),r=o?1.51:1;(n||a)&&(e.circle=!1);let u=i?1:1-Math.exp(-8.4*s);e.bank+=(n-e.bank)*u,e.climb+=(a-e.climb)*u,e.view=(e.view+s*(n*.91*r+(e.circle?.096:0)))%ln,e.rise=Y(e.rise+s*a*.34*r,0,1);let h=e.summoned?1:0;e.unfold=i?h:e.unfold+Y(h-e.unfold,-s*.585,s*.385)}function _r(e,t){let n=O(e.unfold),a=e.view,o=e.rise,i=O((1.12-t)/.69),s=Math.sin(a),r=Math.cos(a),u=1+i*.24,h=[-4+s*(68+17*o+8*n)*u,18.5+83*o+5*n,r*(42+19*o+15*n)*u],f=[-4+s*(18-14*n),18+o*18+(49-o*18)*n+e.tilt*18,0],y=tt(Xe(f,h)),x=lt(tt(lt(y,Zn)),y),b=(53+24*i)*e.distance,c=(4.4+.74*i)/e.distance,d=Ve(Ve(h,$e(y,c)),$e(x,-.455*c*Math.tan(b*Math.PI/360)));return e.x=d[0],e.y=d[1],e.z=d[2],e.yaw=Math.atan2(y[0],-y[2]),e.bird.set([e.x,e.y,e.z,e.yaw,-e.bank*.54,Math.asin(y[1])+e.climb*.22,1,.98]),[h,f,b]}function yn(){let e=v;g("act").hidden=g("alt").hidden=!1,g("act").setAttribute("aria-haspopup","false"),g("act").textContent=(me?"":"E\u3000")+(e.summoned?p("\u8B93\u7D19\u9B5F\u6563\u958B","Release the ray"):p("\u559A\u8D77\u7D19\u9B5F","Call the paper ray")),g("alt").textContent=(me?"":"F\u3000")+($?p("\u63DB\u500B\u65B9\u4F4D","Next bearing"):e.circle?p("\u505C\u5728\u9019\u88E1","Hold this view"):p("\u4E58\u98A8\u76E4\u65CB","Circle the ship"))}function Fr(e,t,n,a){let o=v,i=o.circle;Ro(o,e,t,n,a,$),i!==o.circle&&yn()}function xn(){v?.air&&v.circle&&(v.circle=!1,yn())}function Qr(){$?v.view=(v.view+Math.PI/4)%ln:v.circle=!v.circle,yn(),te()}function Ur(){let e=v;e.summoned=!e.summoned,e.tilt=0,e.distance=1,Ro(e,0,0,0,!1,$),yn(),ce&&he.touch("paper"),ye(e.summoned?p("\u5BC4\u4E0D\u5230\u7684\u4FE1\uFF0C\u5B78\u6703\u4E86\u4E00\u8D77\u6E38\u6CF3\u3002","The letters that never arrived learned to swim together."):p("\u6536\u4EF6\u4EBA\u90A3\u4E00\u6B04\uFF0C\u53C8\u7A7A\u4E86\u4E0B\u4F86\u3002","The line for the address is blank again.")),te()}let co=320,fo=co*4;function Br(e){return{crossing:!0,x:0,y:0,z:0,yaw:0,step:0,gait:0,distance:1,view:.373,height:.1,drifting:!e,speed:e?0:1,mile:0,lens:0,chapter:0,answering:0,voices:new Float32Array(4)}}function $a(e){return Math.floor(e.mile/co+.5)%4}function Gr(e,t){e.chapter=($a(e)+t+4)%4,e.mile=co*e.chapter}function Ho(e,t,n){let a=Math.min(t,.5);for(let i=0;i<e.voices.length;i++){let s=e.answering>>i&1,r=s?.87*a:1.29*a;e.voices[i]=n?s:e.voices[i]+Y(s-e.voices[i],-r,r)}if(n){e.drifting=!1,e.speed=0;return}let o=+e.drifting;e.speed+=Y(o-e.speed,-a*1.55,a*.81),e.mile=(e.mile+a*10*e.speed)%fo}function Wr(e,t){e.lens=t,e.view=[.373,.14,.36][t],e.height=[.1,.162,.158][t],e.distance=1}function ja(e,t,n){e.view=(e.view+t)%ln,e.height=Y(e.height+n,...e.lens===0?[0,1]:[-.59,1.23])}function Or(e,t){if(!e.lens){let s=Math.sin(e.view),r=Math.cos(e.view),u=e.height,h=[-4-137*s,4.5+111*u,133*r],f=[-5-8*s*s,27+7*u,0],y=Math.max(.348,.48/t)*e.distance;return[h,f,2*Math.atan(Math.min(1.45,y))*180/Math.PI]}let n=e.lens===1?[-49.9,24.8,14.8]:[64.5,3.78,19.6],a=e.view-(e.lens===2?Math.PI/2:0),o=Math.cos(e.height),i=(e.lens===1?63:69)+17*O((1.1-t)/.69);return[n,Ve(n,[o*Math.sin(a),Math.sin(e.height),-o*Math.cos(a)]),i*e.distance]}function ho(){let e=v,t=[p("\u6F6E\u6C50\u66F8\u5854","The drowned stacks"),p("\u9006\u6F6E\u9CE5\u5C45","Gates of the tide"),p("\u5012\u61F8\u5EAD\u5712","Hanging gardens"),p("\u9BE8\u843D\u661F\u74B0","The whalefall")][e.chapter];g("place").textContent="0"+(e.chapter+1)+"\u3000"+t;let n=g("salute");n.title=p("\u9CF4\u7B1B\u547C\u559A","Sound the horn at ")+t,n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(!!(e.answering&1<<e.chapter)))}function Za(){let e=v;if(!Te()||!e.crossing||X.open)return;e.answering^=1<<e.chapter,ce&&he.touch("horn");let t=[p("\u6BCF\u4E00\u6247\u7A97\uFF0C\u90FD\u6709\u4EBA\u8B80\u5230\u4E86\u6700\u5F8C\u4E00\u9801\u3002","A reader at every window turns the last page."),p("\u9418\u5012\u8457\u8D70\u3002\u6709\u4EBA\u60F3\u91CD\u904E\u90A3\u4E00\u5206\u9418\u3002","The clock runs backwards. Someone needed that minute again."),p("\u6A39\u6839\u671D\u5929\uFF0C\u82B1\u537B\u8A18\u5F97\u6D77\u7684\u65B9\u5411\u3002","Roots reach for the sky. Blossoms remember the sea."),p("\u9BE8\u9B5A\u8A18\u8D77\u4E86\u81EA\u5DF1\u767C\u5149\u7684\u6642\u5019\u3002","The whale remembers how to shine.")];ye(e.answering&1<<e.chapter?t[e.chapter]:p("\u8FF4\u8072\u6F38\u9060\u3002","The echo fades.")),Ho(e,0,$),ho(),te()}function uo(){let e=v;g("act").hidden=g("alt").hidden=!1,g("act").setAttribute("aria-haspopup","false"),g("act").textContent=(me?"":"E\u3000")+($?p("\u4E0A\u4E00\u666F","Previous"):e.drifting?p("\u505C\u8239","Pause"):p("\u7E8C\u822A","Sail on")),g("alt").textContent=(me?"":"F\u3000")+[p("\u4E0A\u8239\u9996","Bow view"),p("\u8CBC\u6D77\u9762","Sea level"),p("\u770B\u5168\u8239","Full ship")][e.lens],ho()}function $r(){Wr(v,(v.lens+1)%3),uo(),Mt(),te()}function Ya(e){Gr(v,e),ho(),ce&&he.touch("tick"),Mt(),te()}function jr(){if($)return Ya(-1);v.drifting=!v.drifting,ce&&he.touch("gear"),uo(),te()}function Zr(e,t,n,a){let o=v;(t||n)&&ja(o,e*.87*t,e*n*.46),a&&nn(Math.exp(-a*e*.73)),Ho(o,e,$);let i=$a(o);o.chapter!==i&&(o.chapter=i,ho())}function Yr(e,t){return(e-t*co+fo*1.5)%fo-fo*.5}function Kr(e,t,n,a,o){l.bindVertexArray(e.vao);for(let[i,s,r,u,h]of e.details){let f=Yr(n.mile,i-90);wt(u,[a[0]-f,a[1],a[2]],o)||(l.uniform1i(t.part,i),l.uniform1f(t.drift,f),l.uniform1f(t.hailed,O(n.voices[i-90])),h&&l.uniform2fv(t.pivot,h),l.drawElements(l.TRIANGLES,r,l.UNSIGNED_INT,s*4))}}function Xr(){let a=new Float32Array([0,1.641,1,0]),o=new Float32Array(68),i=new Float32Array(128),s=0,r=0,u=1.641;for(let m=0;m<17;m++){let M=2.39996*(m+1);o.set([1.03*Math.sin(M),1.641+.415*Math.cos(M*1.68),M,2.04+.68*(m*7%17)/17],m*4)}function h(m){return Y(1.714/m,1.194,2.154)}function f(m,M=0,A=0,S=1){return[[-.092,1.641+A,M],[1.828,1.641+A,M],Math.atan(h(m)*S/(1.828- -.092))*360/Math.PI]}function y(m,M){r=m,u=M,i[s]=m,i[s+1]=M,i[s+2]=1,i[s+3]=a[3],s=(s+4)%i.length}function x(m,M,A,S){let E=Math.max(.16,Math.min(1.31,h(A)*A-.107));m=Y(m,-E,E),M=Y(M,1.04,2.268);let C=m-r,T=M-u,z=Math.hypot(C,T);if(S)y(m,M);else if(m!==a[0]||M!==a[1]){let k=Math.min(32,Math.floor(z/.036));for(let H=k-1;H>=0;H--)y(m-C*H/k,M-T*H/k)}a[0]=m,a[1]=M}function b(m,M,A,S,E){let C=A/S,T=h(C);x((2*m-A)*T/S,1.641+(1-2*M/S)*T,C,E)}function c(m,M,A,S=0,E=0){let C=S*Math.min(m,.13)*1.22,T=E*Math.min(m,.13)*.98;x(a[0]+C,a[1]+T,A,!1);for(let k=2;k<i.length;k+=4)!M&&i[k]>0&&(i[k]=Math.max(0,i[k]-m*.38));let z=M?0:Math.min(m,.21);a[2]=(a[2]+z)%(Math.PI*20);for(let k=0;k<17;k++){let H=k*4,V=.14+.632*(k/16),w=2.39996*(k+1)+(k%2?1:-1)*a[2]*(1+k%5*.3),P=Y(a[0]*.88,-1.27+V,1.27-V),N=Y(a[1],1.121+V*.55,2.169-V*.55),_=P+V*Math.cos(w),j=N+V*.55*Math.sin(w),W=_-o[H],ne=j-o[H+1],q=M?1:1-Math.exp(-z*(7.55-.29*k));o[H]+=q*W,o[H+1]+=q*ne;let L=(M?Math.atan2(a[1]-j,_-a[0]):Math.hypot(W,ne)>.003?Math.atan2(ne,-W):o[H+2])-o[H+2];o[H+2]+=Math.atan2(Math.sin(L),Math.cos(L))*(M?1:1-Math.exp(-z*9.24))}}function d(){a[3]=(a[3]+1)%3,y(a[0],a[1])}return{fish:o,trail:i,lure:a,step:c,point:b,camera:f,color:d}}function Jr(e){return{crossing:{mode:"crossing",create:()=>Br($),sound:"water",boarding:e("\u8D77\u9328\u3000\xB7\u3000\u7121\u5B57\u6D77","Weighing anchor   \xB7   The unwritten sea"),stay:e("\u7559\u5728\u6E2F\u5167","Stay in port"),retry:e("\u9047\u4E0A\u9006\u6F6E\uFF0C\u7B49\u4E00\u7B49\u518D\u555F\u822A\u3002","The tide is against us. Try setting sail again in a moment."),leave:e("\u56DE\u5230\u51FA\u767C\u8655","Back to port"),short:e("\u56DE\u6E2F","Dock")},sky:{mode:"air",create:Dr,sound:"paper",boarding:e("\u7A7A\u90F5\u8D77\u98DB\u3000\xB7\u3000\u9000\u4FE1\u8655","Taking wing   \xB7   Dead Letters"),stay:e("\u7559\u5728\u9000\u4FE1\u8655","Stay by the letter box"),retry:e("\u9006\u98A8\u592A\u5F37\u3002\u7559\u5728\u4FE1\u7BB1\u908A\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","Headwinds. Try again at the letter box."),leave:e("\u56DE\u5230\u9000\u4FE1\u8655","Back to the letter box"),short:e("\u964D\u843D","Land")},heart:{mode:"play",create:Lr,sound:"gear",boarding:e("\u5347\u964D\u6A5F\u5F80\u4E0B\u3000\xB7\u3000\u9BE8\u5FC3\u6A5F\u95DC\u5BA4","Descending   \xB7   Whale heart"),stay:e("\u7559\u5728\u85CF\u66F8\u5BA4","Stay in the library"),retry:e("\u5347\u964D\u6A5F\u505C\u4E86\u3002\u8ACB\u56DE\u66F8\u67B6\u65C1\u91CD\u8A66\u3002","Lift stalled. Try again at the shelves."),leave:e("\u8FD4\u56DE\u85CF\u66F8\u5BA4","Return to the library"),short:e("\u4E0A\u6A13","Library"),chart:e("\u56DE\u5230\u85CF\u66F8\u5BA4","Back to the library")},harbour:{mode:"sea",create:fs,sound:"water",boarding:e("\u653E\u4E0B\u63D0\u71C8\u8247\u3000\xB7\u3000\u5916\u6E2F","Lowering the tender   \xB7   Outer harbour"),stay:e("\u7559\u5728\u8239\u4E0A","Stay aboard"),retry:e("\u6F6E\u4F4D\u4E0D\u7A69\uFF0C\u7A0D\u5F8C\u518D\u4E0B\u6C34\u3002","The water is rough. Try launching again in a moment."),leave:e("\u56DE\u5230\u672A\u520A\u865F","Return to the ship"),short:e("\u56DE\u8239","Return"),chart:e("\u56DE\u5230\u8239\u4E0A","Back to the ship")},train:{mode:"play",create:Mr,sound:"carriage",boarding:e("\u9A57\u7968\u4E2D\u3000\xB7\u3000\u7B2C\u4E03\u7BC0\u8ECA\u5EC2","Checking your ticket   \xB7   Car VII"),stay:e("\u7559\u5728\u6708\u53F0","Stay on the platform"),retry:e("\u8ECA\u9580\u66AB\u6642\u6253\u4E0D\u958B\u3002\u53EF\u4EE5\u7559\u5728\u6708\u53F0\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","The door is stuck. You can try again from the platform."),leave:e("\u8FD4\u56DE\u7B2C\u3007\u6708\u53F0","Return to Platform 0"),short:e("\u56DE\u6708\u53F0","Platform"),chart:e("\u56DE\u5230\u6708\u53F0","Back to platform")}}}function Ka(e){if(e.engine)return"heart";if(e.launch)return"harbour";if(e.air)return"sky";if(e.crossing)return"crossing";if(e.car)return"train"}function Xa(){return pi[Ka(v)]}let we=null,$t=null,po=null;function Mt(){po?.cancel(),$||(po=se.animate?.([{opacity:.18},{opacity:1}],{duration:350,easing:"ease-out"}))}function bn(){$t&&($t.abort(),$t=null,g("turnstile").close(),Me&&Sn())}async function Dn(e){let t=e==="harbour",n=e==="heart",a=e==="sky",o=e==="crossing";if(o&&F.engine!==7||!Te()||we||e==="train"&&!Pe.train||n&&!F.lit(20))return;re.sleep(),an();let i=$t=new AbortController,s=()=>i.abort();Q.addEventListener("abort",s,{once:!0}),g("turnstile").toggleAttribute("data-water",t||o),g("turnstile").toggleAttribute("data-engine",n),g("turnstile").toggleAttribute("data-air",a);let r=pi[e];g("boarding").textContent=r.boarding,g("stay").textContent=r.stay,g("turnstile").showModal(),ce&&he.touch(r.sound);try{if(await ro(i.signal,e),i.signal.aborted||!Me)return;we=v,zt.reset(),v=r.create(),I==="scope"&&ke.reset(),t?li(v,Yt,F.companion):!a&&!o&&F.companion&&(v.buddy=zt.followTrail(v,0,$,n?Vn:Hn)),J=!1,I=r.mode,$t=null,g("turnstile").close(),Mt(),Ye(),o?ye(me?p("\u62D6\u66F3\u74B0\u8996\uFF0C\u96D9\u6307\u7E2E\u653E\u3002\u9EDE\u5587\u53ED\uFF0C\u5411\u5CB8\u4E0A\u9CF4\u7B1B\u3002","Drag to look around. Pinch to zoom. Tap the horn to hail the shore."):p("\u62D6\u66F3\u74B0\u8996\u3000\xB7\u3000G \u9CF4\u7B1B\u3000\xB7\u3000F \u63DB\u8996\u89D2\u3000\xB7\u3000N \u4E0B\u4E00\u666F","Drag to orbit \xB7 G to sound the horn \xB7 F for views \xB7 N for the next island")):a?ye(me?p("\u4E0A\u4E0B\u5347\u964D\uFF0C\u5DE6\u53F3\u7E5E\u8239\u3002\u96D9\u6307\u958B\u5408\u62C9\u8FD1\u98A8\u666F\u3002","Up and down to climb or descend. Left and right to circle. Pinch to zoom."):p("W S \u5347\u964D\u3000\xB7\u3000A D \u7E5E\u8239\u3000\xB7\u3000\u6EFE\u8F2A\u7E2E\u653E","W S to climb and descend \xB7 A D to circle \xB7 Scroll to zoom")):n?ye(F.engine===7?p("\u4F60\u56DE\u4F86\u6642\uFF0C\u7260\u9084\u9192\u8457\u3002","Still awake, waiting for you."):p("\u6CBF\u8457\u9435\u6A4B\uFF0C\u627E\u56DE\u9BE8\u5FC3\u7684\u7210\u706B\u3001\u6F6E\u6C34\u548C\u767C\u689D\u3002","Follow the gallery to the furnace, valve and spring.")):t||ye(p("\u7B2C\u4E03\u7BC0\u8ECA\u5EC2\u3000\xB7\u3000\u524D\u65B9\u6709\u7A7A\u7684\u9760\u7A97\u5EA7\u4F4D\u3002","Car VII   \xB7   There\u2019s a free window seat just ahead."))}catch{i.signal.aborted||(bn(),ye(r.retry))}finally{Q.removeEventListener("abort",s)}}function kt(){if(!we)return;fe.open&&fe.close(),re.sleep(),zt.reset();let e=!!v.launch,t=!!v.engine,n=!!v.air,a=!!v.crossing,o=Xa();v=we,we=null,I="play",J=!1,Ia(),F.companion&&(v.buddy=zt.followTrail(v,0,$)),ce&&he.touch(o.sound),Mt(),Ye(),!(n||a)&&(t?F.engine===7&&ye(p("\u8173\u4E0B\u50B3\u4F86\u8F15\u8F15\u7684\u9707\u52D5\u3002\u9EDE\u4E0A\u65B9\u767C\u4EAE\u7684\u5E06\u8239\uFF0C\u6E96\u5099\u555F\u822A\u3002","The floor stirs. Tap the glowing sailboat above to prepare for departure.")):e&&ue.lit.size===4?ye(p("\u56DB\u76DE\u71C8\u90FD\u56DE\u4E86\u4FE1\u3002\u9EDE\u4E0A\u65B9\u7684\u5E06\u8239\uFF0C\u770B\u770B\u5929\u4E0A\u3002","All four lights have answered. Tap the sailboat above to see the sky.")):!e&&F.posted&&ye(p("\u9000\u4FE1\u8655\u7684\u4FE1\u7BB1\u88E1\uFF0C\u591A\u4E86\u4E00\u5C01\u5BEB\u7D66\u4F60\u7684\u4FE1\u3002","A letter is waiting at Dead Letters.")))}function Ja(e){let t=v;t.side=e,t.pitch=0,t.look=0,t.zoom=1,t.journey=0,t.pause=3.4,t.caption=null,Mt(),Vo(),te()}function Vo(){let e=Ba.findIndex(n=>Math.abs(n-v.journey)<2.66);if(v.caption===e&&v.windowSide===v.side)return;v.caption=e,v.windowSide=v.side;let t=e<0?p("\u6D77\u5E95\u7DDA","Undersea line"):v.side<0?[p("\u6C89\u57CE","Drowned city"),p("\u6F6E\u6C50\u74B0","Tide ring"),p("\u7D19\u9B5A\u7FA4","Silver shoal"),p("\u5FD8\u5DDD","Lost river")][e]:[p("\u6B78\u9014","Homeward"),p("\u9CE5\u5C45","Tide gate"),p("\u6708\u5F71","Moonlight"),p("\u71C8\u6D77","Lanterns")][e];g("place").textContent!==t&&(g("place").textContent=t)}function ei(){if(Te()&&I==="crossing")return Ya(1);!Te()||I!=="window"||(v.journey=kr(v.journey),v.pause=3.4,v.look=v.pitch=0,v.zoom=1,ce&&he.touch("tick"),Mt(),Vo(),te())}function ti(){v.car&&(v.seated=!v.seated,I=v.seated?"window":"play",v.gait=0,v.seated?Ja(v.x>.63?1:-1):Mt(),ce&&he.touch("paper"),Ye())}function Do(e,t,n=1){v.look=Y(v.look-e,-.76,.76),v.pitch=Y(v.pitch+t,-.48,.53),v.zoom=Y(v.zoom*n,.47,1.12)}function es(){let e=zr(v),t=e>=0?ht[e].name:p("\u7B2C\u4E03\u7BC0\u8ECA\u5EC2","Car VII");g("place").textContent!==t&&(g("place").textContent=t,ge.toggleAttribute("data-inside",!0),ge.toggleAttribute("data-stop",e>=0)),Jo(e)}function _o(){v.car&&(re.sleep(),v.pool=v.pool?null:Xr(),I=v.pool?"tank":"play",v.pool&&(Ge.add(23),v.pool.step(0,$,innerWidth/innerHeight)),ce&&he.touch("water"),Mt(),Ye(),v.pool&&ye(me?p("\u5728\u73BB\u7483\u4E0A\u756B\u5149\uFF0C\u7D19\u9B5A\u6703\u8DDF\u8457\u4F60\u6E38\u3002","Draw on the glass. The fish will follow."):p("\u62D6\u66F3\u6216\u7528\u65B9\u5411\u9375\u756B\u5149\uFF0C\u7D19\u9B5A\u6703\u8DDF\u8457\u6E38\u3002","Drag or use the arrow keys. The fish follow your pen.")))}function ni(e,t,n){v.pool.point(e,t,innerWidth,innerHeight,n),n&&(g("discovery").hidden=!0,ce&&he.touch("water")),te()}function ts(e,t,n,a,o,i){let s=ft.get("train"),r=[...a],u=i.journey*2;function h(y,x,b){i.pool&&x===40&&l.uniform4fv(y["school[0]"],i.pool.fish),l.bindVertexArray(s.vao);for(let[c,d,m,M,A]of s.details){if(c<x||c>b)continue;let S=c===42||c===43;if(S&&(a[0]-M[0])*Math.sign(M[0])>0)continue;let E=S?u-144*Math.round((u+(M[2]+M[5])*.5)/144):0;r[2]=a[2]-E,!(M[2]>r[2]+48||M[5]<r[2]-48||wt(M,r,o))&&(A&&!i.seated&&Ra(A,a,i)||(l.uniform1f(y.slide,E),l.uniform1i(y.part,c),l.drawElements(l.TRIANGLES,m,l.UNSIGNED_INT,d*4)))}l.bindVertexArray(null)}l.enable(l.DEPTH_TEST),h(t("coach"),40,42),oi(e,t,i),l.depthMask(!1),l.depthFunc(l.EQUAL),n("deep",6),l.depthFunc(l.LESS),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA);let f=t("coach");h(f,43,43),h(f,44,44),i.pool?(l.uniform4fv(t("plankton")["trace[0]"],i.pool.trail),l.drawArrays(l.TRIANGLES,0,(X.open?246:247)*6)):n("plankton",1284),ai(s,t,n,i)}function ns(e,t,n,a,o,i){let s=ft.get("heart"),r=t("engine");l.enable(l.DEPTH_TEST),l.bindVertexArray(s.vao);for(let[u,h,f,y]of s.details)wt(y,a,o)||(l.uniform1i(r.part,u),l.drawElements(l.TRIANGLES,f,l.UNSIGNED_INT,h*4));l.bindVertexArray(null),oi(e,t,i),l.depthMask(!1),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),n("embers",319*6),ai(s,t,n,i)}function oi(e,t,n){if(n.seated||n.pool||n.unseen)return;function a(o,i,s){let[,r,u]=i.find(([h])=>h===s);l.uniform1i(t(o).part,s),l.drawElements(l.TRIANGLES,u,l.UNSIGNED_INT,r*4)}l.bindVertexArray(e.vao),a("model",e.ranges,2),n.buddy&&a("wonder",e.details,29),l.bindVertexArray(null)}function ai(e,t,n,a){a.route&&(l.uniform4fv(t("guide")["route[0]"],a.route),l.drawArrays(l.TRIANGLES,0,66)),l.blendFunc(l.SRC_ALPHA,l.ONE),l.bindVertexArray(e.lamps),n("glow",e.counts[0]),l.bindVertexArray(null),l.disable(l.DEPTH_TEST),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),n("post",6)}let ii=[[19.84,De(19.78)+1.58,6.28],[-13.82,De(-13.37)+1.33,-5.51],[42.13,De(42.13)+1.23,.14],[-3.45,qt+1.98,.25],[4.25,qt+2.12,0],[11.95,qt+1.36,.05],null,[-3.15,Ce+1.36,0],[11.65,Ce+1.82,.26],[3.44,Ce+.12,-.31],[fn+.34,De(fn)+2.08,0],[Ln-.54,De(Ln)+1.62,Xn],[-13.18,7.12,20.43],[-23.89,De(-23.95)+2.11,7.03],[-31.51,16.21,-4.89],[26.35,16.07,6.98],[29.8,14.93,-6.02],[14.054,Ce+1.91,3.54],[-6.47,qt+1.14,-3.49],[7.71,qt+2.15,-3.58],[15.021,qt+1.392,-3.405],[-5.48,Ce+1.46,-2.59],[-2.38,1.24,7.5],[1.82,1.69,0],[0,1.409,-9.81],[-6.99,1.86,0],[6.89,1.55,0],[0,1.27,-4.422]];function os(e,t){if(!!e.car!=!!t.car||!!e.engine!=!!t.engine)return!1;if(e.engine)return t.id===27?e.z<-4.19:e.x*t.x>0&&Math.abs(e.x)>3.2;let n=t.id;if(e.car)return n===22?e.z>3.8:n===23?Math.abs(e.z)<5.42:e.z<-3.45;if(Ee(e)||qe(e)!==t.upper)return!1;if(n===12)return e.z>16&&e.z<24.1;if(e.z>=10.46)return!1;if(t.upper){let o=Ao(e.x,e.z);return n===17?o<0&&e.z>3.1:o===(n===21?0:n-7)}let a=Ht(e.x,e.z);return n>=3&&n<=5?a===n-3:n>=18&&n<=20?a===n-18&&e.z<-1.23:!(a!==-1||n>=13&&n<=16&&Math.sign(e.z)!==Math.sign(t.z))}function as(e,t){if(t<3||t===8||t===9||t===22||t===24)return null;let[n,,a]=ii[t],o=Math.atan2(n-e.x,e.z-a);return Math.abs(Ie(o,e.view))<.55?null:{p:e,from:e.view,angle:Ie(o,e.view),tilt:e.tilt,yaw:e.yaw,t:0}}function ri(e,t,n){let{p:a,from:o,angle:i,yaw:s,tilt:r}=e;e.t=n?1:Math.min(1,e.t+t/(.29+Math.abs(i)*.13));let u=O(e.t);return a.view=o+i*u,a.yaw=s+Ie(o+i,s)*u,a.tilt=r*(1-u),e.t<1}function is(e,t,n,a,o,i,s){let[r,u,h]=t,f=tt(Xe(u,r)),y=tt(lt(f,Zn)),x=lt(y,f),b=a*.5/Math.tan(h*Math.PI/360),c=null;for(let d of o){if(!d||i.has(d.id)||d.engine&&e.pressure?.[d.id-25]>.05||s>=0&&d.id!==s)continue;let m=d.x-e.x,M=d.z-e.z,A=m*m+M*M;if(A>41||!os(e,d))continue;let S=d.id===22&&Math.sin(e.view)>.4?[2.38,1.24,7.5]:ii[d.id],E=Xe(S,r),C=E[0]*f[0]+E[1]*f[1]+E[2]*f[2];if(C<1.8)continue;let T=Math.round(n*.5+b*(E[0]*y[0]+E[2]*y[2])/C),z=Math.round(a*.5-b*(E[0]*x[0]+E[1]*x[1]+E[2]*x[2])/C);if(z-=18,T<29||T>n-29||z<42||z>a-85)continue;if(z=Math.max(z,a<501?61:76),Math.abs(T-n*.5)<a*.066&&z>a*.406){if(d.id!==s)continue;z=Math.round(a*.406)}let k=A+Math.abs(T/n-.5)*7;(!c||k<c.score)&&(c={id:d.id,x:T,y:z,score:k})}return c}function rs(e){let t=null,n=null;function a(h){let f=I==="play"&&!J&&!re.active&&g("glints").checked?is(v,h,innerWidth,innerHeight,ht,Ge,U):null;if(!f){t&&(e.hidden=!0,t=null);return}let{id:y,x,y:b}=f,c=y===U;(!t||t.id!==y||t.close!==c)&&(e.setAttribute("aria-label",c?g("act").textContent:p("\u5F15\u8DEF\u5230","Walk to ")+ht[y].name),e.dataset.port=y,e.toggleAttribute("data-reach",c)),(!t||t.x!==x||t.y!==b)&&(e.style.transform="translate("+(x-24)+"px,"+(b-24)+"px)"),e.hidden=!1,t={id:y,x,y:b,close:c}}function o(){if(!(!Te()||!t||I!=="play"||J||re.active)){if(U===t.id)return Wn();U<0&&Mo(t.id)}}let i=(h,f)=>t&&Math.max(Math.abs(h-t.x),Math.abs(f-t.y))<=24;function s(h,f,y){n=Be.size===0&&i(f,y)?{id:h,x:f,y,stop:t.id}:null}function r(h,f,y){n?.id===h&&Math.hypot(n.x-f,n.y-y)>10&&(n=null)}function u(h){let f=n;n=null,f&&h.type==="pointerup"&&f.id===h.pointerId&&t?.id===f.stop&&i(h.clientX,h.clientY)&&o()}return{move:a,down:s,drag:r,release:u,activate:o,reset:()=>{n=null}}}function ss(e,t,n,a,o,i,s){let r=t.width,u=t.height,h=n?Math.max(1,Math.min(2,1440/Math.max(r,u))):1,f=Math.round(r*h),y=Math.round(u*h),x=Math.min(Math.min(f,y)/699,Math.max(f,y)/1188),b=n?Math.round(29*x):0,c=n?Math.round(111*x):0;e.width=f+b*2,e.height=y+b+c;let d=e.getContext("2d");if(!d||!r||!u)return!1;if(d.imageSmoothingQuality="high",!n)return d.drawImage(t,0,0),!0;let m=e.width,M=e.height,A=d.createLinearGradient(0,M,m,0);A.addColorStop(0,"#dac49e"),A.addColorStop(.4,"#f9efda"),A.addColorStop(.83,"#f1e2bc"),A.addColorStop(1,"#dec59a"),d.fillStyle=A,d.fillRect(0,0,m,M);let S=33719;function E(){return(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296}for(let w=0;w<15578;w++)d.fillStyle=w%2?"#fcf0c566":"#7448231a",d.fillRect(m*E(),M*E(),x*(.49+3*E()),x*(.73+E()));let C="#183c3e",T="#a73c20";d.drawImage(t,b,b,f,y),d.strokeStyle=C,d.lineWidth=x*1.74,d.strokeRect(b-3*x,b-3*x,f+6*x,y+6*x),d.lineWidth=x*.92,d.strokeRect(b-8*x,b-8*x,f+16*x,y+16*x);function z(w,P,N,_,j="normal",W=f,ne="left",q=C){d.fillStyle=q,d.textAlign=ne,d.font=j+" "+_*x+'px Georgia,"Noto Serif CJK TC","Songti TC",serif',d.fillText(w,P,N,W)}let k=b+y,H=b+f-174*x,V=Math.min(f*.61,H-b-171*x);z(a,b,k+59*x,32,"bold",V),z("THE  UNPUBLISHED     /     SEREN",b,k+86*x,15,"normal",V),z(s("\u672A \u520A \u865F","NIGHT POST"),H,k+58*x,19,"bold",148*x,"right"),z(s("\u822A \u5370","STAMP")+"   "+String(i).padStart(2,"0"),H,k+85*x,15,"normal",148*x,"right"),d.translate(m-b-51*x,k+29*x),d.rotate(-.198),d.scale(x,x),d.strokeStyle=T,d.lineWidth=2.4;for(let w of[49,54])d.beginPath(),d.arc(0,0,w,0,Math.PI*2),d.stroke();for(let w=0;w<3;w++){let P=-6+6*w;d.beginPath(),d.moveTo(-42,P),d.bezierCurveTo(-65,P+12,-76,P-12,-107,P),d.stroke()}return d.translate(-44,-44),d.scale(.88,.88),d.lineJoin="round",d.lineCap="round",d.lineWidth=3.02,d.stroke(new Path2D(so[o<0?2:o])),!0}function ls(){let e=!1,t=!1,n=null,a=!0,o=!1,i=0,s=0,r=1,u=null,h=0,f="",y=g("proof"),x=g("photoPrint"),b=g("savePhoto"),c=()=>(I==="play"||I==="sea"||I==="air")&&!J;function d(){h++,u&&URL.revokeObjectURL(u),u=null,b.removeAttribute("href"),b.setAttribute("aria-disabled","true")}function m(){d(),n&&(n.width=n.height=0),n=null,x.width=x.height=0}function M(){e||!Te()||I==="opening"||(re.pause(),ue.pause(),xn(),et=null,pt(),ea(),e=!0,o=!1,v.pool&&(s=i=0,r=1),vn(!0),f=J?Qt.pair?p("\u65C5\u4EBA\u8207\u8C93","Two travellers"):p("\u767D\u8272\u65C5\u4EBA","Little traveller"):I==="ship"?p("\u672A\u520A\u865F","The Unpublished"):I==="scope"?p("\u89C0\u6E2C\u5BA4","Observatory"):g("place").textContent,ge.toggleAttribute("data-finder",!0),g("finder").hidden=!1,g("angle").hidden=!c(),g("angle").setAttribute("aria-pressed","false"),g("angleName").textContent=p("\u62CD\u98A8\u666F","Scenery"),g("shutter").focus({preventScroll:!0}),te())}function A(){e&&(y.open&&y.close(),(n||u)&&m(),e=t=o=!1,g("shutter").disabled=!1,ge.removeAttribute("data-finder"),g("finder").hidden=!0,pt(),Me&&(vn(),g("camera").focus({preventScroll:!0})),te())}function S(){!e||t||!c()||(o=!o,s=v.view,i=.06,r=1,g("angle").setAttribute("aria-pressed",String(o)),g("angleName").textContent=o?v.air?p("\u62CD\u4FE1\u9D09","Mail crow"):p("\u62CD\u7CBE\u9748","Traveller"):p("\u62CD\u98A8\u666F","Scenery"),te())}function E(w,P,N=1){let _=2.86/Math.max(450,Math.min(innerWidth,innerHeight*1.3));if(v.pool){s=Y(s-w*_*r,-1.32,1.32),i=Y(i+P*_*r,-.65,.652),r=Y(r*N,.287,1.14),te();return}s-=w*_*r,i=Y(i+P*_*r,-1.36,1.36),r=Y(r*N,.34,1.31),te()}function C(w,P){return w.camera(P,s,i,r)}function T(w,P){let N=w.x-.023*Math.sin(s),_=w.z+.023*Math.cos(s),j=In(w)+1.118,W=(58+14*O((1.19-P)/.76))*r;return[[N,j,_],[N+Math.sin(s),j+Math.tan(i),_-Math.cos(s)],W]}function z(){!e||!Te()||t||(t=!0,g("shutter").disabled=!0,te())}function k(){g("paperError").hidden=!1,g("paperError").textContent=p("\u6C92\u6709\u8DB3\u5920\u7A7A\u9593\u6C96\u5370\uFF0C\u8ACB\u95DC\u9589\u5176\u4ED6\u5206\u9801\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","There isn\u2019t enough space for a print. Close another tab and try again.")}function H(){d(),g("plainPrint").setAttribute("aria-pressed",String(!a)),g("cardPrint").setAttribute("aria-pressed",String(a)),g("paperError").hidden=!0;let w=h;try{if(!n||!ss(x,n,a,f,F.mark,Ge.size,p))return k();x.setAttribute("aria-label",f+(a?p("\uFF0C\u591C\u822A\u660E\u4FE1\u7247",", night postcard"):p("\uFF0C\u539F\u666F",", photograph"))),b.download=a?"the-unpublished-postcard.png":"the-unpublished.png",x.toBlob(P=>{if(!(w!==h||Q.aborted)){if(!P)return k();u=URL.createObjectURL(P),b.href=u,b.removeAttribute("aria-disabled")}},"image/png")}catch{k()}}function V(){t=!1,g("shutter").disabled=!1,n=document.createElement("canvas"),n.width=se.width,n.height=se.height;let w=n.getContext("2d");try{w?w.drawImage(se,0,0):n=null}catch{n=null}ce&&he.touch("tick"),y.showModal(),an(),H()}return ee("camera",M),ee("finishPhoto",A),ee("angle",S),ee("shutter",z),ee("retake",()=>y.close()),ee("donePrint",A),ee("plainPrint",()=>{a=!1,H()}),ee("cardPrint",()=>{a=!0,H()}),le(y,"close",()=>{y.open||((n||u)&&m(),e&&g("shutter").focus({preventScroll:!0})),Sn()}),le(b,"click",w=>{u||w.preventDefault()}),Q.addEventListener("abort",m,{once:!0}),{start:M,end:A,switchAngle:S,shoot:z,landscape:T,aquarium:C,look:E,develop:V,get open(){return e},get proof(){return y.open},get pending(){return t},get first(){return o}}}let _s=109,si=[{x:31,z:65,bx:40,bz:86,pitch:.22},{x:72,z:7,bx:94,bz:8,pitch:.25},{x:16,z:-65,bx:20,bz:-87,pitch:.23},{x:-60,z:-19,bx:-81,bz:-27,pitch:.319}],Ft={x:21,z:35,bx:3,bz:0,pitch:.33};function wn(e,t,n){return e===0?Math.min(n-22,.8660254*t+.5*n-15):e===1?t-57:e===2?-22-n:-57-t}function jt(e,t){return Math.min(80-Math.hypot(e-4,t-3),Math.max(wn(0,e,t),wn(1,e,t),wn(2,e,t),wn(3,e,t)))}function cs(e,t){let n=[{x:60,z:25},{x:60,z:-25},{x:-60,z:-25}],a=null,o=1/0;for(let i=0;i<4;i++)if(wn(i,e.x,e.z)>=0){for(let s=0;s<4;s++)if(wn(s,t.x,t.z)>=0){let r=i<s?n.slice(i,s):n.slice(s,i).reverse();r.push(t);let u=0,h=e;for(let f of r)u+=ve(f,h),h=f;u<o&&(o=u,a=r)}}return a}function fs(){let e=Math.atan2(Ft.bx-Ft.x,Ft.z-Ft.bz);return{x:Ft.x,z:Ft.z,y:.65,yaw:e,view:e,tilt:Ft.pitch,step:0,gait:0,distance:8.52,launch:new Float32Array(4),speed:0,passenger:{pose:new Float32Array(4),gait:new Float32Array(4)},path:null,aim:0,previous:-1,wait:0}}function Fo(e){return si.findIndex(t=>ve(t,e)<9.2||Math.hypot(e.x-t.bx,e.z-t.bz)<Math.hypot(t.x-t.bx,t.z-t.bz)+3)}function hs(e,t){let n=Math.sin(e.view),a=-Math.cos(e.view);function o(h){let f=e.x-h*n,y=e.z-h*a;return jt(f,y)>-4.42||f<-49.2&&y<-12.33&&Math.hypot(f-4,y-3)<84}let i=e.distance;if(!o(i)){let h=i;i=3.6;for(let f=0;f<8;f++){let y=(h+i)/2;o(y)?i=y:h=y}}let s=2.74+.29*e.y,r=Y(s+(.365-e.tilt)*i,1.58,9.13);return[[e.x-i*n,r,e.z-i*a],[e.x,s+.46*(e.tilt-.21)*i,e.z],64+15*O((1.08-t)/.69)]}function li(e,t,n){let{x:a,z:o,yaw:i}=e,s=t*Math.PI/10,r=.32*Math.sin(.387*a+.285*o+4*s)+.22*Math.sin(-.48*a+.76*o+6*s)+.115*Math.sin(.855*a+1.157*o+8*s)+.104*Math.sin(1.48*a-.52*o+8*s);e.y=r+.614;let u=e.launch;if(u[0]=a,u[1]=r+.143,u[2]=o,u[3]=i-Math.PI/2,!n){e.buddy=null;return}e.buddy=e.passenger;let h=e.buddy.pose;h[0]=a-1.04*Math.sin(i)+.23*Math.cos(i),h[1]=e.y+.054,h[2]=o+1.04*Math.cos(i)+.23*Math.sin(i),h[3]=i+.5}function Qo(e,t,n,a,o){let i=s=>Math.atan2(Math.sin(t-s),Math.cos(t-s));e.yaw+=i(e.yaw)*(a?1:1-Math.exp(-n*6.72)),o&&(e.view+=i(e.view)*(a?1:1-Math.exp(-n*2.86)))}function us(e,t,n,a,o,i,s){(n||a||i)&&(e.path=null);let r=Math.max(1,Math.ceil(t*48)),u=t/r,h=!1,f=!1;for(let y=0;y<r;y++){let x=e.x,b=e.z;if(e.path){let d=e.path[0],m=ve(d,e),M=e.path.length===1;if(m>.025){let A=M?Y(m*1.48,2.8,13.8):13.8,S=Math.min(1,A*u/m);e.x+=(d.x-e.x)*S,e.z+=(d.z-e.z)*S,ve(e,d)<.025&&(e.x=d.x,e.z=d.z);let E=Math.atan2(d.x-x,b-d.z);Qo(e,E,u,s,!0),e.tilt+=(.152-e.tilt)*(s?1:1-Math.exp(-u*3.8))}else if(!M)e.path.shift();else{let A=Math.atan2(d.bx-d.x,d.z-d.bz);Qo(e,A,u,s,!0),e.tilt+=(d.pitch-e.tilt)*(s?1:1-Math.exp(-u*4.5)),Math.cos(e.view-A)>.999&&Math.abs(e.tilt-d.pitch)<.015&&(e.view=e.yaw=A,e.tilt=d.pitch,e.path=null,f=!0)}}else{e.view+=i*u*1.54;let d=Math.hypot(a,n);if(d>.01){let m=e.view+Math.atan2(a,n),M=(o?17:10.5)*Math.min(d,1),A=Math.sin(m)*M*u,S=-Math.cos(m)*M*u;if(Qo(e,m,u,s,!1),jt(x+A,b+S)>=0)e.x+=A,e.z+=S;else{let E=jt(x+.08,b)-jt(x-.08,b),C=jt(x,b+.08)-jt(x,b-.08),T=Math.hypot(E,C)||1,z=(-C*A+E*S)/T,k=x+(-C*z+E*.024)/T,H=b+(E*z+C*.024)/T;jt(k,H)>=0&&(e.x=k,e.z=H),h=!0}}}let c=Math.hypot(x-e.x,b-e.z);e.speed+=(Math.min(1,c/(u*10.5||1))-e.speed)*(s?1:1-Math.exp(-u*8)),e.step=(e.step+c*.89)%(2*Math.PI)}return f?"arrived":h?"edge":""}function ds(e){let t=[e("\u8D64\u6F6E\u9CE5\u5C45","Vermilion gate"),e("\u807D\u6F6E\u9418","Tide bell"),e("\u6C34\u6BCD\u821E\u5EF3","Moon jellies"),e("\u9BE8\u9AA8\u71C8\u5854","Whalebone light"),e("\u8239\u5074","Broadside")],n=[e("\u653E\u98DB\u8A31\u9858\u7D19","Release the wishes"),e("\u6572\u97FF\u5927\u9418","Sound the bell"),e("\u53EB\u9192\u6C34\u6BCD","Wake the bloom"),e("\u9EDE\u4EAE\u71C8\u5854","Light the tower")],a=[e("\u7B2C\u4E00\u5F35\u7D19\u4E0A\u5BEB\u8457\u300C\u7B49\u300D\u3002\u5176\u9918\u7684\u90FD\u98DB\u56DE\u4E86\u5929\u4E0A\u3002","The first slip says \u201CWait.\u201D The others return to the sky."),e("\u9418\u8072\u5F80\u6C34\u5E95\u6C89\u3002\u5F88\u4E45\u4EE5\u5F8C\uFF0C\u624D\u6709\u4EBA\u5728\u8239\u5E95\u6572\u4E86\u5169\u4E0B\u3002","The note sinks. A long time later, two knocks from under the hull."),e("\u7260\u5011\u4EE5\u70BA\u5929\u4EAE\u4E86\uFF0C\u4FBF\u628A\u6708\u4EAE\u5F80\u4E0A\u63A8\u4E86\u4E00\u9EDE\u3002","Mistaking it for daybreak, they push the moon a little higher."),e("\u71C8\u5854\u7684\u5149\u6383\u904E\u6D77\u9762\u3002\u9ED1\u6697\u5F80\u5F8C\u9000\u4E86\u4E00\u6B65\u3002","The beam sweeps the sea. The dark takes one step back.")],o=new Set,i=new Float32Array(4),s=new Float32Array(4),r=[],u=[],h=g("seaGauge").querySelectorAll("i"),f=si.concat(Ft),y=P=>document.createElementNS("http://www.w3.org/2000/svg",P),x,b,c,d;function m(){for(let[P,N]of f.entries()){let _=document.createElement("button");_.dataset.cove=P;let j=document.createElement("span");j.textContent=P===4?"\u2727":["I","II","III","IV"][P],_.append(j,document.createTextNode(t[P]));let W=y("g"),ne=y("circle"),q=y("text"),K=P===4?N.x+8:N.bx*.89,L=P===4?N.z+9:N.bz*.89;W.setAttribute("transform","translate("+K+" "+L+")"),ne.setAttribute("r",7),q.textContent=j.textContent,W.append(ne,q),g("soundMarks").append(W),g("seaPorts").append(_),r.push(W),u.push(_)}}function M(){r.length||m();let P=v;g("tenderPoint").setAttribute("transform","translate("+P.x+" "+P.z+") rotate("+P.view*180/Math.PI+")"),g("lightsCount").textContent=e("\u56DB\u65B9\u71C8\u3000","Beacons   ")+o.size+" / 4";for(let N=0;N<5;N++){let _=o.has(N);r[N].toggleAttribute("data-lit",_),u[N].toggleAttribute("data-lit",_),u[N].setAttribute("aria-label",t[N]+(_?e("\uFF0C\u5DF2\u9EDE\u4EAE",", lit"):""))}}function A(){let P=Fo(v);if(U=P<0?-1:25+P,!(P===x&&c===!!v.path&&v.aim===b&&o.size===d)){x=P,c=!!v.path,b=v.aim,d=o.size,g("place").textContent=P<0?e("\u63D0\u71C8\u8247","Tender"):t[P],g("seaGauge").setAttribute("aria-label",e("\u5916\u6E2F\u822A\u5716\uFF0C\u56DB\u65B9\u71C8 ","Harbour chart, lights ")+o.size+" / 4");for(let N=0;N<4;N++)h[N].toggleAttribute("data-lit",o.has(N));g("act").hidden=P<0,g("act").setAttribute("aria-haspopup","false"),P>=0&&(g("act").textContent=(me?"":"E\u3000")+(o.has(P)?e("\u518D\u807D\u56DE\u97F3","Hear the echo"):n[P])),g("hint").hidden=!0,g("alt").hidden=!1,g("alt").textContent=(me?"":"F\u3000")+(v.path?e("\u63A5\u624B\u99D5\u99DB","Take control"):e("\u9818\u822A\u81F3","Sail to ")+t[C(P)])}}function S(){x=void 0,s.fill(0),v.aim=E(-1),A(),ye(me?e("\u5DE6\u5074\u5212\u884C\uFF0C\u53F3\u5074\u8F49\u5411\u3002\u9EDE\u9818\u822A\u5C31\u80FD\u81EA\u52D5\u9760\u8FD1\u6D77\u71C8\u3002","Steer on the left, look on the right. Tap Sail to reach a light."):e("WASD \u5212\u884C\u3000\xB7\u3000F \u9818\u822A\u3000\xB7\u3000H \u822A\u5716\u3000\xB7\u3000V \u56DE\u8239","WASD to steer \xB7 F to sail \xB7 H chart \xB7 V return"))}function E(P){for(let N=1;N<=4;N++){let _=(P+N)%4;if(_!==P&&!o.has(_))return _}return P===4||P===-1?0:4}function C(P){return v.aim===P?E(P):v.aim}function T(P){I==="sea"&&(fe.open&&fe.close(),pt(),v.aim=P,v.path=cs(v,f[P]),v.distance=8.52,ce&&he.touch("tick"),g("discovery").hidden=!0,A(),te())}function z(){I!=="sea"||!v.path||(v.path=null,A(),te())}function k(){v.path?z():T(C(Fo(v)))}function H(){let P=Fo(v);if(P<0)return;z(),pt();let N=!o.has(P);o.add(P),$||(s[P]=.001),v.aim=E(P),ce&&he.touch(["paper","bell","water","gear"][P]),ye(N&&o.size===4?e("\u56DB\u65B9\u71C8\u5DF2\u9F4A\u3002\u8239\u4E0A\u6709\u4EBA\u653E\u8D77\u4E86\u5929\u71C8\u3002","All four answered. Someone aboard has released sky lanterns."):a[P]),V(0,$),A(),te()}function V(P,N){for(let _ of o)if(i[_]=N?1:Math.min(1,i[_]+P*.68),s[_]>0){let j=s[_]+P*.41;s[_]=N||j>=1?0:j}}function w(P,N,_,j,W){let ne=us(v,P,N,_,j,W,$);if(li(v,Yt,F.companion),v.wait=Math.max(0,v.wait-P),ne==="arrived"){let q=v.aim;v.aim=E(q),ye(t[q]+(q!==4&&!o.has(q)?e("\u3000\xB7\u3000\u6709\u4E00\u76DE\u71C8\u5728\u7B49\u4F60\u3002","   \xB7   A light awaits you."):""))}else ne==="edge"&&!v.wait&&(v.wait=7,ye(e("\u524D\u65B9\u6C34\u6DFA\u3002\u6CBF\u5CB8\u8F49\u5411\uFF0C\u6216\u8ACB\u9818\u822A\u3002","Shallows ahead. Turn along the shore or choose a course.")));A()}return{open:M,lit:o,amounts:i,ripples:s,start:S,choose:T,pilot:k,pause:z,answer:H,tick:V,sail:w}}function ps(e,t,n,a){let o=Math.min(devicePixelRatio||1,2.5),i=e.width=Math.max(1,Math.round(e.clientWidth*o)),s=e.height=Math.max(1,Math.round(e.clientHeight*o)),r=e.getContext("2d");if(!r)return;let u=Math.min(i/285,s/260),h=i/u,f=s/u,y=144-h/2,x=124-f/2;r.translate(-y*u,-x*u),r.scale(u,u),r.lineCap=r.lineJoin="round";let b=[["#21161d","#703332"],["#102529","#37635b"],["#0e1d27","#295470"],["#151d22","#356062"],["#12182b","#313b74"],["#1a1726","#574060"],["#0a1c24","#235258"],null,null,["#281a22","#704331"],["#0b202d","#155969"]],[c,d]=b[t]||b[6],m="#e2b773",M="#ffe3a2",A="#fff1c5",S="#e6be7942",E="#c6dbca",C="#a93f25",T=t*177+111,z=()=>(T=Math.imul(1664525,T)+1013904223>>>0)/4294967296;function k(L,R=m,D=1,G=null){let Z=new Path2D(L);G&&(r.fillStyle=G,r.fill(Z)),R&&(r.strokeStyle=R,r.lineWidth=D,r.stroke(Z))}function H(L,R,D,G,Z=m,xe=1){r.beginPath(),r.moveTo(L,R),r.lineTo(D,G),r.strokeStyle=Z,r.lineWidth=xe,r.stroke()}function V(L,R,D,G,Z){r.fillStyle=Z,r.fillRect(L,R,D,G)}function w(L,R,D,G=m,Z,xe=.9){r.beginPath(),r.arc(L,R,D,0,Math.PI*2),G&&(r.fillStyle=G,r.fill()),Z&&(r.strokeStyle=Z,r.lineWidth=xe,r.stroke())}function P(L,R,D,G=M){r.save(),r.translate(L,R),r.scale(D,D),k("M0-1.7Q.1-.15 1 0Q.12.1 0 1.7Q-.12.1-1 0Q-.1-.15 0-1.7Z",null,0,G),r.restore()}function N(L,R,D,G){let Z=r.createRadialGradient(L,R,0,L,R,D);Z.addColorStop(0,G),Z.addColorStop(1,"#e5b67100"),w(L,R,D,Z)}function _(L,R,D,G,Z=3.5,xe=S){for(let B=0;B<G;B+=Z)H(L+z()*D*.13,R+B,L+D-z()*D*.12,R+B,xe,.62)}function j(L,R,D,G,Z=M){r.save(),r.translate(R-G,D-G),r.scale(G*.02,G*.02),k(so[L],Z,2.56),r.restore()}function W(L,R,D){w(L,R,D+5,null,m,.62),w(L,R,D,null,m,1.36),w(L,R,D-11,null,S,1.5);for(let G=0;G<72;G++){let Z=G*Math.PI/36,xe=Math.sin(Z),B=Math.cos(Z),de=D-(G%6===0?12:G%3===0?8:5);H(L+xe*de,R+B*de,L+xe*(D-2),R+B*(D-2),G%6===0?M:m,.88)}}function ne(L,R,D){r.save(),r.translate(L,R),r.scale(D,D),N(0,0,4.8,"#f68a2cc2"),k("M-.72-1.22Q-1.29 0-.72 1.22H.72Q1.29 0 .72-1.22Z",M,.09,"#efa553");for(let G of[-1,-.6,-.2,.2,.6,1])H(-.81,G,.81,G,C,.056);V(-.7,1.21,1.4,.2,c),V(-.7,-1.34,1.4,.17,c),H(0,1.34,0,2.24,m,.13),r.restore()}function q(L,R,D,G){let Z=L;for(let xe=0;xe<G;xe++){let B=D/G*(.7+.6*z()),de=15+z()*30;V(Z,R-de,B,de,c),k("M"+Z+" "+(R-de)+"l"+B*.5+" "+-B*(.3+z())+"L"+(Z+B)+" "+(R-de)+"Z",m,.81,c);for(let ze=2;ze<B-2;ze+=4.4)for(let be=R-de+4;be<R-4;be+=6.45)z()<.53&&V(Z+ze,be,1.7,3,z()>.37?m:"#ce7749");H(Z,R-de,Z,R,S,.69),Z+=B}}let K=r.createRadialGradient(146,104,12,144,135,226);K.addColorStop(0,d),K.addColorStop(.86,c),V(y,x,h,f,K);for(let L=0;L<1800;L++)V(y+z()*h,x+z()*f,.5+z(),.61,"#dfd2a72b");for(let L=0;L<127;L++)w(y+z()*h,x+z()*f,.18+.53*z(),L%3===1?M:"#d4dba286");for(let L=y+5;L<h+y;L+=21+z()*35)P(L,30+z()*61,1.1+z()*1.83);for(let L=0;L<28;L++){let R=y+z()*h,D=x+z()*f;(R<33||R>255)&&_(R,D,16+z()*52,5+z()*10,2.2)}if(n){N(144,109,130,"#1d1927bb");for(let L of[68,70,93,100])w(144,104,L,null,S,.7);for(let L=0;L<34;L++){let R=L*Math.PI/17;P(144+101*Math.cos(R),104+101*Math.sin(R),L%2?1.35:2.4)}}else if(t===0){W(144,118,91),r.save(),r.translate(144,120),r.rotate(-.135),V(-91,-50,182,103,"#b68652"),V(-89,-48,178,97,"#f5daa1"),_(-87,-45,174,89,3,"#9d744032"),k("M-89 48L-14-11Q0-23 14-11L89 48",c,1.27),k("M-89-48L-11 5Q0 14 11 5L89-48Z",c,1.14,"#e7c489"),w(0,9,19,C,c,1.27),w(0,9,15,null,m,1.31),j(2,0,9,15);for(let L=0;L<7;L++)r.rotate(-.031),w(-70+L*19,35,12,null,"#843b29ad",.97);r.restore(),P(212,58,6)}else if(t===1){ne(88,67,15),H(88,46,88,-18),k("M42 184H254M63 190H228M82 197H211",M,.91),k("M62 138Q63 182 90 182Q117 182 120 138Z",m,1.4,c),k("M118 144Q145 139 124 161L113 166M71 168H111M73 172H108",M,1.45),r.beginPath(),r.ellipse(91,138,29,5,0,0,Math.PI*2),r.fillStyle=d,r.fill(),r.stroke(),k("M88 128C64 111 116 111 93 91M98 130Q93 119 113 111Q134 104 117 90",E,.97),k("M151 180Q170 167 158 138Q141 130 143 115L141 85L160 99Q174 96 184 99L207 83L205 115Q205 134 190 138Q208 151 205 176C237 182 242 126 223 138Q216 150 227 153",m,2,c);for(let L of[160,186])w(L,117,5,"#a2e6c7"),V(L-.8,112,1.6,10,c);k("M167 126Q170 130 173 126Q176 130 179 126M131 122L152 125M133 128H151M194 124L218 120M194 128H222",m,1.11),k("M159 140Q174 145 190 140M167 163V181M180 163V181",M,1.4),w(174,146,4,M)}else if(t===3){N(148,112,112,"#e4a05c65"),k("M83 186V91A61 61 0 0 1 205 91V186Z",m,2,d),k("M91 180V91A53 53 0 0 1 197 91V180Z",m,.86,c),w(169,73,17,A),w(164,67,16,c),q(91,163,105,10),_(92,165,103,13,2),k("M144 31V181M88 91H201M88 130H201M144 91L99 53M144 91L188 54",m,2.06),k("M84 187L54 203H231L204 187M74 211H212",m,1.5,c);for(let L=0;L<2;L++)r.save(),r.translate(L?205:83,89),r.scale(L?1:-1,1),k("M0 0L38-16V109L0 98Z",m,1.5,c),k("M5 5L32-6V100L5 94ZM9 10L29 3V90L9 87Z",m,.9),P(19,47,5),r.restore();j(2,123,100,24)}else if(t===4||t===9){let L=t===9;W(144,120,96);for(let R of[-1,1])k(R<0?"M34 120H254":"M144 12V227",S,.92);for(let R=0;R<5;R++)r.save(),r.translate(144,120),r.rotate(.62*R),r.beginPath(),r.ellipse(0,0,78,33,0,0,Math.PI*2),r.strokeStyle=L?S:m,r.lineWidth=.66,r.stroke(),L||w(78,0,R%2?3:5,M),r.restore();if(L){for(let R=0;R<8;R++){r.save(),r.translate(144,120),r.rotate(R*Math.PI/4);let D=R%2?-40:-80;k("M0 "+D+"L-9 0H9Z",m,.77,c),k("M0 "+D+"L-9 0H0Z",null,0,M),r.restore()}w(144,120,13,c,m),P(144,120,7)}else{w(144,120,20,M),w(150,114,18,d),P(145,118,10),k("M87 157L115 103L184 86L199 142L139 177L87 157",E,.91);for(let[R,D]of[[87,157],[115,103],[184,86],[199,142],[139,177]])P(R,D,4)}}else if(t===5){for(let L of[54,61,85])w(144,103,L,null,S,.94);for(let L=0;L<31;L++){let R=45+z()*200;H(R,162+z()*28,R,97+z()*52,S,.72)}k("M44 146Q103 139 144 164Q180 139 244 146L257 194Q204 183 144 206Q101 184 31 194Z",m,1.66,c);for(let L of[-1,1]){r.save(),r.translate(144,166),r.scale(L,1);for(let R=0;R<5;R++)r.translate(0,-2.52),k("M0 5Q33-24 86-24L101 19Q46 7 0 37Z",m,.95,R===4?d:c);for(let R=0;R<8;R++)k("M8 "+(R*4+2)+"q32-17 72-17",m,.65);r.restore()}j(2,144,81,59);for(let[L,R]of[[97,49],[182,34],[61,89],[204,92]])P(L,R,4)}else{let L=t===10,R=L?144:175;for(let D of[52,59,64,79])w(R,89,D,null,m,.57);w(R,89,46,M),L||w(R-2,86,44,c);for(let D=0;D<17;D++){let G=z()*273-25,Z=55+z()*90;_(G,Z,11+z()*45,z()*11,2.3)}if(L){for(let[D,G]of[[52,88],[84,54],[214,77],[239,112]])ne(D,G,7);k("M39 150Q144 172 248 150L209 188H80Z",m,1.6,c),k("M55 163Q144 175 234 163M62 171Q144 182 221 171M104 170L66 197M184 170L222 197",M,1),k("M82 156V113H111M103 114V120",m,2),ne(102,130,6),w(146,131,14,M,c),k("M138 119L146 91L153 119Z M140 144L133 159H159L153 144",c,.9,M),a&&j(1,185,146,21)}else{q(65,172,163,11),k("M104 165V76M87 78H123M101 79Q76 97 80 118L104 115ZM177 139V105L201 118L177 116Z",m,1.4,c),k("M103 88Q165 131 213 133M103 78Q99 136 55 157M103 131L142 121",M,.79),k("M137 163V120L132 115H138L146 84L155 115H161L156 121V163Z",m,1.05,c),w(146.5,128,6,m),H(146.5,128,146.5,124,c,1);for(let D=0;D<3;D++)V(141+D*4.8,139,2.2,12,M);k("M37 152Q77 173 245 158L228 187L189 195H87L54 177Z",m,1.44,c),k("M45 159Q68 174 239 165M55 169Q103 185 233 177M61 179Q95 194 221 188",m,.86);for(let D=0;D<25;D++)w(82+D*5.99,174-1.2*Math.cos(D*.25),1,M);k("M104 77L86 71L91 76L86 80Z",null,0,"#d25736")}for(let D=0;D<11;D++)for(let G=25+z()*60;G<236;){let Z=7+z()*31;H(G,195+2.84*D,G+Z,195+2.84*D,D%3?S:m,.77),G+=Z+5+z()*32}P(73,56,4)}for(let L=0;L<4400;L++)V(y+h*z(),x+f*z(),.42+z()*1.17,.6+z()*.61,L%2?"#fff3b315":"#120f121c");for(let L of[-1,1])for(let R of[-1,1]){let D=144+L*(h/2-19),G=124+R*(f/2-19);P(D,G,3.1),H(D-L*7,G,D-L*32,G,m,.54),H(D,G-R*8,D,G-R*27,m,.54)}}function gs(e){let t={0:[11,e("\u6536\u4EF6\u5730\u5740\u88AB\u522E\u6389\u4E86\u3002\u659C\u8457\u770B\uFF0C\u9084\u8A8D\u5F97\u51FA\u4E00\u500B\u300C\u3007\u300D\u3002","The address was scraped away. In raking light one mark remains. A zero.")],1:[1,e("\u9019\u5F35\u7D19\u7684\u56DB\u89D2\u90FD\u6709\u9F52\u5370\u3002\u4ECA\u665A\uFF0C\u8336\u5C4B\u6709\u4F4D\u5BA2\u4EBA\u60F3\u8DDF\u4F60\u8D70\u3002","There are tooth marks on every corner. Someone at the tea house wants to come along.")],2:[15,e("\u8981\u8B93\u4E00\u500B\u665A\u4E0A\u518D\u904E\u4E00\u6B21\uFF0C\u8ACB\u627E\u90A3\u4F4D\u5012\u8457\u8D70\u8DEF\u7684\u9418\u9336\u5320\u3002","For a second helping of tonight, find the clockmender who walks backwards.")],3:[18,e("\u7A97\u6846\u7684\u5F62\u72C0\uFF0C\u548C\u5370\u5237\u6A5F\u5F8C\u9762\u90A3\u500B\u62BD\u5C5C\u4E00\u6A21\u4E00\u6A23\u3002","The window frame fits a drawer behind the press, down to the last notch.")],4:[19,e("\u6709\u4E03\u9846\u661F\u6C92\u8DDF\u4E0A\u3002\u661F\u8C61\u5100\u53F3\u5F8C\u65B9\uFF0C\u9084\u7559\u8457\u7260\u5011\u7684\u5EA7\u4F4D\u3002","Seven stars have fallen behind. Their seats are just beyond the orrery, on the right.")],5:[20,e("\u501F\u66F8\u5361\u80CC\u9762\u5BEB\u8457\u300C\u9084\u66F8\u6642\uFF0C\u8ACB\u628A\u66F8\u5012\u904E\u4F86\u653E\u300D\u3002","A note on the back of the card. \u201CPlease shelve this book upside down.\u201D")],6:[7,e("\u9084\u7F3A\u4E00\u9801\u5F8C\u8A18\u3002\u99D5\u99DB\u5BA4\u653E\u4E0B\u7684\u5C0F\u8247\uFF0C\u80FD\u8F09\u4F60\u53BB\u627E\u56DB\u76DE\u71C8\u3002","One leaf is missing. The tender at the wheel can take you out to the four lights.")],9:[10,e("\u5148\u807D\u4E00\u8072\u8239\u9996\u7684\u9234\uFF0C\u518D\u770B\u4E00\u73ED\u8239\u5C3E\u7684\u8ECA\u3002\u5225\u5FD8\u4E86\u56DE\u4F86\u770B\u7F85\u76E4\u3002","Ring the bow bell and call a train at the stern. Then visit the compass again.")],10:[12,e("\u6CBF\u77F3\u677F\u8DEF\u5F80\u56DE\u8D70\u3002\u6D77\u88E1\u6700\u5927\u7684\u90A3\u76DE\u71C8\uFF0C\u9084\u5728\u7B49\u4F60\u653E\u7260\u56DE\u5BB6\u3002","Follow the stone pier back. The biggest lantern in the sea is still waiting to be set free.")]},n=[e("\u5F8C\u8A18\u30FB\u56DB\u65B9\u71C8","Afterword \xB7 Four Lights"),e(`\u9760\u5CB8\u524D\uFF0C\u6211\u6578\u4E86\u5169\u904D\u3002\u56DB\u76DE\u6D77\u71C8\uFF0C\u4E94\u500B\u5012\u5F71\u3002

\u591A\u51FA\u4F86\u7684\u90A3\u4E00\u500B\uFF0C\u9694\u8457\u6D77\u9762\u5411\u6211\u63EE\u4E86\u63EE\u624B\u3002

\u6211\u4E5F\u63EE\u4E86\u63EE\u624B\uFF0C\u624D\u767C\u73FE\u81EA\u5DF1\u4E00\u76F4\u7AD9\u5728\u6C34\u7684\u53E6\u4E00\u908A\u3002`,`Just before we docked, I counted twice. Four lights, five reflections.

The extra one waved up at me through the water.

I waved back. Only then did I realise which side of the water I was on.`)],a=g("plate"),o=g("etching"),i=g("leafNav"),s=g("illustration"),r=-1,u=[],h=!1,f=-1,y=null,x=null,b="";function c(){T.toggleAttribute("data-more",r!==-1&&T.scrollHeight-T.scrollTop>T.clientHeight+1)}function d(){if(r===-1||!fe.open)return;c();let k=[r,h,o.clientWidth,o.clientHeight,devicePixelRatio].join("/");b!==k&&(b=k,ps(o,r,h,F.companion))}function m(){r=-1,b="",x=null,y?.cancel(),y=null,o.width=o.height=0}function M(k){h=k;let H=r===1&&F.companion?[12,e("\u9019\u56DE\u8173\u5370\u6210\u4E86\u5169\u6392\uFF0C\u4E00\u8DEF\u5370\u5230\u9577\u5824\u3002\u9ED1\u8C93\u60F3\u53BB\u770B\u9BE8\u3002","Two sets of prints lead to the pier. The cat would like to see a whale.")]:r===6&&ue.lit.size===4?[8,e("\u56DB\u76DE\u71C8\u7684\u5149\u7A7F\u904E\u93E1\u7247\uFF0C\u5F8C\u8A18\u88E1\u7684\u5B57\u624D\u7D42\u65BC\u4E7E\u4E86\u3002","Four lights through one lens. At last the ink on the afterword has dried.")]:t[r];f=H[0],g("asideNote").textContent=H[1],g("asideNote").hidden=g("pursue").hidden=!h,g("pursue").textContent=(v.engine?e("\u4E0A\u6A13\u524D\u5F80","Go up and visit "):v.car?e("\u4E0B\u8ECA\u524D\u5F80","Leave for "):e("\u5F15\u8DEF\u81F3","Guide me to "))+ht[f].name,g("flipLabel").textContent=h?e("\u770B\u6B63\u9762","Show front"):e("\u7FFB\u5230\u80CC\u9762","Turn over"),a.setAttribute("aria-pressed",String(h)),s.toggleAttribute("data-back",h),d()}function A(k){r=k;let H=r!==-1;fe.toggleAttribute("data-folio",H),s.hidden=!H;let V=Re.found.size===3&&r>=Pt&&r<=_n;u=V?[_n,Pt,Pt+1,Pt+2]:[],V&&ue.lit.size===4&&u.push(10),i.hidden=!V,H&&(V&&S(),M(!1))}function S(){let k=u.indexOf(r)+1+" / "+u.length;g("folioIndex").textContent=k,g("folioTitle").textContent=g("heading").textContent+"  "+k}function E(k,H){ce&&he.touch("paper"),y?.cancel(),$||(y=k.animate?.([{opacity:.65,transform:"perspective(850px) rotateY("+H*16+"deg)"},{opacity:1,transform:"none"}],{duration:286,easing:"ease-out"}))}function C(k){if(!fe.open||i.hidden||r<0)return;r=u[(u.indexOf(r)+k+u.length)%u.length];let H=r===10?n:je[r].slice(3);g("mark").textContent=r===10?"P. S.":r===_n?"N\xBA  00":Re.rooms[r-Pt][0],g("heading").textContent=H[0],g("text").textContent=H[1],g("leaves").scrollTop=0,S(),M(!1),E(s,k)}ee("plate",()=>{M(!h),E(a,h?-1:1)}),ee("previousLeaf",()=>C(-1)),ee("nextLeaf",()=>C(1)),ee("pursue",()=>{fe.close(),we&&kt(),Mo(f)}),le(fe,"keydown",k=>{i.hidden||r<0||k.metaKey||k.ctrlKey||k.altKey||(k.key==="ArrowLeft"||k.key==="ArrowRight")&&(k.preventDefault(),k.repeat||C(k.key==="ArrowLeft"?-1:1))});let T=g("leaves");le(T,"touchstart",k=>{if(x=null,r<0||i.hidden||k.touches.length!==1)return;let H=k.touches[0];x={x:H.clientX,y:H.clientY,id:H.identifier}},{passive:!0}),le(T,"touchend",k=>{let H=x,V=k.changedTouches[0];if(x=null,!H||H.id!==V.identifier||document.getSelection()?.type==="Range")return;let w=V.clientX-H.x,P=V.clientY-H.y;Math.abs(w)>48&&Math.abs(w)>2*Math.abs(P)&&C(w>0?-1:1)},{passive:!0}),le(T,"touchcancel",()=>{x=null},{passive:!0}),le(T,"scroll",c,{passive:!0});let z=new ResizeObserver(d);return z.observe(T),z.observe(a),Q.addEventListener("abort",()=>{z.disconnect(),m()},{once:!0}),{set:A,draw:d,release:m}}let go="seren-voyage-bookmark";function ci(e,t,n,a,o,i){let{x:s,y:r,z:u,yaw:h,view:f,tilt:y,distance:x}=e,{mark:b,hour:c,frequency:d,station:m,tincture:M,stars:A,posted:S,companion:E}=a,C=[...t].filter(T=>T===7?o.lit:T===10?i.bell:T===11?i.train:T>=12&&a.lit(T));return JSON.stringify({version:1,pose:[s,r,u,h,f,y,x],stamps:[...t],lights:[...n],active:C,mark:b,hour:c,frequency:d,station:m,tincture:M,stars:A,posted:S,companion:E,engine:a.engine})}function fi(e){if(typeof e!="string"||e.length>2048)return null;let t;try{t=JSON.parse(e)}catch{return null}if(t?.version!==1)return null;let{pose:n,stamps:a,lights:o,engine:i=0,active:s,mark:r,hour:u,frequency:h,station:f,tincture:y,stars:x,posted:b,companion:c}=t,d=(V,w,P)=>Number.isInteger(V)&&w<=V&&V<=P,m=(V,w)=>Array.isArray(V)&&V.length<=w+1&&V.every(P=>d(P,0,w))&&new Set(V).size===V.length;if(!d(i,0,7)||!m(a,24)||a.includes(6)||!m(o,3)||!m(s,24)||!s.every(V=>a.includes(V)&&(V===7||V>=10&&V!==22))||!d(r,-1,2)||!d(u,0,11)||!d(h,80,110)||!d(f,0,3)||!d(y,0,3)||!d(x,0,(1<<ha.length)-1)||!d(b,0,3)||typeof c!="boolean"||!Array.isArray(n)||n.length!==7||!n.every(Number.isFinite))return null;let[M,A,S,E,C,T,z]=n;if(Math.max(Math.abs(M),Math.abs(S),Math.abs(A))>99||Math.abs(T)>1||z<2||z>10)return null;let k=xt(M,S,A);return{position:k!=null&&Math.abs(A-k)<.22?{...to(),x:M,y:k,z:S,yaw:E%(2*Math.PI),view:C%(2*Math.PI),tilt:T,distance:z}:to(),stamps:a,lights:o,active:s,engine:i,mark:r,hour:u,frequency:h,station:f,tincture:y,stars:x,posted:b,companion:c}}function vs(e,t){let n=Da(t),a=Ua(t),o=_a(t),i=Fa(t),{active:s,mark:r,hour:u,frequency:h,station:f,tincture:y,stars:x,posted:b,companion:c}=e;Object.assign(a,{mark:r,hour:u,frequency:h,station:f,tincture:y,stars:x,posted:b,companion:c,engine:e.engine}),a.tick(0,!0);let d={15:1-u/12,16:y/3,18:(r+1)/3,21:f/3};for(let m of e.stamps)m<2&&i.read(m,!0),m>=3&&m<=5&&n.found.add(m-3),(m===10||m===11)&&(i.act(m-10,!0),s.includes(m)||i.act(m-10,!0)),s.includes(m)&&(m===7&&o.steer(),m>=12&&a.change(m,d[m]??1,!0));return n.tick(3,!1),o.tick(3,!0,!1),{record:n,night:a,watch:o,letters:i}}function ms(){let e="seren-voyage-step",t,n;try{n=sessionStorage,performance.getEntriesByType("navigation")[0]?.type==="reload"?t=n.getItem(e):n.removeItem(e)}catch{return null}let a=fi(t);a||(t=null);let o;function i(){if(clearTimeout(o),o=0,!n||!Me||I==="opening"||Q.aborted)return;let r=ci(we||v,Ge,ue.lit,F,ke,Pe);if(t!==r)try{n.setItem(e,r),t=r}catch{n=null}}function s(){!o&&n&&Me&&(o=setTimeout(i,1500))}return le(window,"pagehide",i,{capture:!0}),le(document,"visibilitychange",()=>{document.hidden&&i()}),Q.addEventListener("abort",()=>clearTimeout(o),{once:!0}),{saved:a,save:i,schedule:s,get available(){return!!t}}}function hi(e){let t=vs(e,p);re.sleep(),zt.reset(),Ge.clear(),ue.lit.clear(),ue.amounts.fill(0),ue.ripples.fill(0);for(let n of e.stamps)Ge.add(n);for(let n of e.lights)ue.lit.add(n);ue.tick(0,!0),Re=t.record,F=t.night,ke=t.watch,Pe=t.letters,v=e.position,F.companion&&(v.buddy=zt.followTrail(v,0,!0)),we=null,I="play",J=!1,at=_e.openingSeconds,yo=v.z>10.47,Ia()}function ys(e){let t=g("ribbonInfo"),n=g("ribbonTools"),a=g("ribbonCheck"),o=g("ribbonSave"),i=g("ribbonLoad"),s=g("ribbonRemove"),r=g("ribbonConfirm"),u=g("ribbonCancel"),h=e("\u9019\u500B\u700F\u89BD\u5668\u7121\u6CD5\u5B58\u53D6\u66F8\u7C64\u3002\u9019\u6B21\u4ECD\u53EF\u7E7C\u7E8C\u63A2\u7D22\u3002","This browser can\u2019t access bookmarks. You can still explore."),f=e("\u53E6\u4E00\u500B\u5206\u9801\u6539\u52D5\u4E86\u66F8\u7C64\u3002\u8ACB\u91CD\u65B0\u78BA\u8A8D\u3002","Another tab changed the bookmark. Please check it again."),y=null,x=null,b=null,c=null;function d(){c?.abort(),c=null}let m=g("ribbonToggle"),M=g("ribbon");function A(){d(),M.hidden=!0,m.setAttribute("aria-expanded","false")}ee("ribbonToggle",()=>{if(!M.hidden)return A();m.setAttribute("aria-expanded","true"),M.hidden=!1,S(),M.scrollIntoView({block:"nearest"})});function S(z=""){d(),a.hidden=!0,n.hidden=!1,r.hidden=!1,b=null;try{y=localStorage.getItem(go)}catch{n.hidden=!0,t.textContent=h;return}x=fi(y),o.textContent=y===null?e("\u593E\u4E0A\u66F8\u7C64","Place bookmark"):e("\u66F4\u65B0\u66F8\u7C64","Update"),i.hidden=!x,s.hidden=y===null;let k;if(!x)k=y===null?e("\u53EA\u5728\u6B64\u700F\u89BD\u5668\u624B\u52D5\u4FDD\u5B58\u4F4D\u7F6E\u8207\u9032\u5EA6\u3002","Save your place and progress in this browser only."):e("\u9019\u5F35\u820A\u66F8\u7C64\u7121\u6CD5\u8B80\u53D6\u3002\u53EF\u4EE5\u91CD\u65B0\u593E\u4E00\u5F35\u3002","Unreadable bookmark. You can replace it.");else{let H=x.position;k=(qe(H)?e("\u4E0A\u5C64","Upper deck"):Ee(H)?e("\u8237\u68AF","Stairs"):H.z<10.47?e("\u4E3B\u7532\u677F","Main deck"):jo(yt(H.x,H.z)))+" \xB7 "+e("\u822A\u5370 ","Stamps ")+x.stamps.length+"/24 \xB7 "+e("\u6D77\u71C8 ","Lights ")+x.lights.length+"/4"+e("\u3000\u50C5\u6B64\u700F\u89BD\u5668"," \xB7 This browser only")}we&&(k+=e("\u3002\u7E8C\u822A\u6642\u5F9E\u767B\u4E58\u8655\u51FA\u767C\u3002",". Resume at the boarding point.")),t.textContent=z?z+"\u3000"+k:k,z&&M.scrollIntoView({block:"nearest"})}function E(z){b=z,n.hidden=!0,a.hidden=!1;let k=z===o?[e("\u8981\u4EE5\u9019\u6B21\u822A\u7A0B\u8986\u84CB\u539F\u4F86\u7684\u66F8\u7C64\u55CE\uFF1F","Replace the bookmark with this voyage?"),e("\u8986\u84CB\u66F8\u7C64","Replace")]:z===i?[e("\u7E8C\u822A\u6703\u53D6\u4EE3\u9019\u6B21\u5C1A\u672A\u4FDD\u5B58\u7684\u9032\u5EA6\u3002","Resuming replaces any unsaved progress."),i.textContent]:[e("\u8981\u5F9E\u9019\u500B\u700F\u89BD\u5668\u79FB\u9664\u66F8\u7C64\u55CE\uFF1F\u9019\u8D9F\u822A\u7A0B\u6703\u4FDD\u7559\u3002","Remove the bookmark from this browser? Your current voyage will continue."),e("\u79FB\u9664\u66F8\u7C64","Remove")];t.textContent=k[0],r.textContent=k[1],u.focus({preventScroll:!0})}function C(z){if(!c){try{if(localStorage.getItem(go)!==y)return S(f);if(z===i)return T(x);z===o?localStorage.setItem(go,ci(we||v,Ge,ue.lit,F,ke,Pe)):localStorage.removeItem(go)}catch{S(h);return}ce&&he.touch("paper"),S(z===o?e("\u5DF2\u593E\u4E0A\u66F8\u7C64\u3002","Bookmarked."):e("\u5DF2\u79FB\u9664\u66F8\u7C64\u3002","Bookmark removed.")),o.focus({preventScroll:!0})}}async function T(z){let k=c=new AbortController;n.hidden=!0,a.hidden=!1,r.hidden=!0,u.focus({preventScroll:!0}),t.textContent=e("\u6B63\u6CBF\u8457\u66F8\u7C64\u56DE\u53BB\u2026\u2026","Following the bookmark\u2026");let H=()=>k.abort();Q.addEventListener("abort",H,{once:!0});try{z.lights.length&&await ro(k.signal,"harbour")}catch{k.signal.aborted||S(e("\u5916\u6E2F\u66AB\u6642\u7121\u6CD5\u8F09\u5165\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002","The harbour didn\u2019t load. Please try again later."));return}finally{Q.removeEventListener("abort",H),c===k&&(c=null)}k.signal.aborted||!fe.open||!Me||g("stub").hidden||(hi(z),fe.close(),Mt(),Ye(),ce&&he.touch("paper"),ye(e("\u593E\u8457\u66F8\u7C64\u7684\u90A3\u4E00\u591C\uFF0C\u9084\u6C92\u904E\u5B8C\u3002","The bookmarked night isn\u2019t over yet.")))}return ee("ribbonSave",()=>y===null?C(o):E(o)),ee("ribbonLoad",()=>Ge.size||ue.lit.size||F.stars?E(i):C(i)),ee("ribbonRemove",()=>E(s)),ee("ribbonConfirm",()=>{b&&C(b)}),ee("ribbonCancel",()=>{let z=b??i;S(),z.focus({preventScroll:!0})}),{close:A}}function xs(e){let t=[e("\u63EE\u63EE\u624B","Wave"),e("\u97A0\u500B\u8EAC","Bow"),e("\u559A\u4F86\u7D19\u86FE","Call a moth"),e("\u7AD9\u597D","Stand still")],n=new Float32Array(4),a=new Float32Array(32),o={pose:new Float32Array(4),gait:new Float32Array(4)},i=0,s=!1,r=0;function u(){i=0,s=!1,n.fill(0),r=v.yaw,Qn=Fn=0,Un=2.52}function h(){let d=g("poseSpirit"),m=g("pair");d.hidden=!J,m.hidden=!J||!F.companion,J&&(g("hint").hidden=!0,d.textContent=(me?"":"E\u3000")+t[i],m.textContent=(me?"":"F\u3000")+(s?e("\u7368\u7167","Solo"):e("\u8207\u8C93\u5408\u7167","With the cat")),m.setAttribute("aria-pressed",String(s)))}function f(d,m){let M=m?1:1-Math.exp(-13*d);for(let A=0;A<3;A++){let S=+(A+1===i);n[A]+=(S-n[A])*M,Math.abs(n[A]-S)<.002&&(n[A]=S)}n[3]=!m&&i!==2&&!X.open?ui(Yt):0}function y(){!Te()||!J||X.open||(i=(i+1)%4,ce&&he.touch(i===3?"paper":"tick"),f(0,$),h(),te())}function x(){if(!(!Te()||!J||!F.companion||X.open)){if(s=!s,r=v.yaw,s){let d=bs(v,v.engine?Vn:v.car?Hn:xt);o.pose.set([d.x,In(d),d.z,d.angle-.127*d.side]),o.gait.set([0,0,0,.45]),r=d.angle}Fn=Qn=0,Un=2.52,h(),Mt(),te()}}function b(d,m){let M=r+Fn,A=Un,S=o.pose,E=s?(d.x+S[0])*.5:d.x,C=s?(d.z+S[2])*.5:d.z,T=In(d),z=innerHeight<470?.417:.363,k=Math.atan(Math.min(.84,Math.max(z,(s?.72:.435)/(2.52*m))))*360/Math.PI;return[[E+A*Math.sin(M),T+.974+Qn,C-A*Math.cos(M)],[E,T+.535,C],k]}function c(d){return X.open&&f(0,!0),{...d,gait:0,yaw:r,gestures:n,buddy:s?o:null,route:n[2]?a:null}}return ee("poseSpirit",y),ee("pair",x),{reset:u,controls:h,step:f,pose:y,together:x,camera:b,portrait:c,get pair(){return s}}}function bs(e,t){let n=null;for(let r of[0,.37,-.37,.73,-.73,1.13,-1.13,Math.PI/2]){let u=e.yaw+r;for(let h of[1,-1]){let f=e.x+.585*h*Math.cos(u),y=e.z+.585*h*Math.sin(u),x=t(f,y,e.y);if(x==null||Math.abs(e.y-x)>.135)continue;let b={x:f,y:x,z:y,angle:u,side:h};if(n??=b,[[.13,0],[-.13,0],[0,.13],[0,-.13],[(e.x-f)*.5,(e.z-y)*.5]].every(([c,d])=>{let m=t(f+c,y+d,x);return m!=null&&Math.abs(x-m)<.19}))return b}}if(n)return n;let[a,o,i]=e.buddy?.pose??[e.x,e.y,e.z],s=Math.cos(e.yaw)*(a-e.x)+Math.sin(e.yaw)*(i-e.z)<0?-1:1;return{x:a,y:o,z:i,side:s,angle:Math.atan2(s*(i-e.z),s*(a-e.x))}}function ui(e){let t=e%5;return O(1-Math.abs(t-3.69)*9.4)}function ws(){let e,t,n,a=!1;function o(){e?.controller.abort(),e=null,clearTimeout(t),clearTimeout(n),n=0,ge.removeAttribute("data-repair"),g("retry").hidden=!1}function i(y){if(y.target===se&&(y.preventDefault(),!(e&&!e.building))){if(!He||ae||it||!Me){e&&o(),$n(new Error("WebGL context lost"));return}s(!1)}}function s(y){rt?.save(),o(),Me=Kt=!1,an(),re.pause(),ue.pause(),xn(),bn(),Go.close(),fe.open&&fe.close(),X.proof||X.end(),he.release(),dt?.pause(),At?.pause(),vt=Ct=gn=null,ft.clear(),oo=!0,e={controller:new AbortController,building:!1,parked:y},y||r()}function r(){ge.setAttribute("data-repair",""),g("curtain").hidden=!1,g("loading").textContent=p("\u6B63\u5728\u6062\u5FA9\u756B\u9762\uFF0C\u4F4D\u7F6E\u5DF2\u4FDD\u7559\u3002","Restoring the view. Your place is saved."),g("retry").hidden=!0,t=setTimeout(()=>{g("retry").hidden=!1,rt?.available&&(g("retry").textContent=p("\u91CD\u65B0\u8F09\u5165\u4E26\u7E8C\u822A","Reload and resume")),g("loading").textContent=p("\u756B\u9762\u4ECD\u5728\u6062\u5FA9\u4E2D\u3002\u4F60\u53EF\u4EE5\u7A0D\u5019\uFF0C\u6216\u91CD\u65B0\u8F09\u5165\u3002","Still restoring the view. You can wait or reload.")},1e4),h()}function u(){if(n=0,!(!e||e.parked||e.building||document.hidden||!l.isContextLost())){a=!0;try{Xi()&&h()}catch{}}}async function h(){if(!e||e.parked||e.building||document.hidden)return;if(l.isContextLost()){!a&&!n&&(n=setTimeout(u,4e3));return}e.building=!0;let y=e.controller.signal;try{await Va(y),y.throwIfAborted();let x=Ka(v);if(x)try{await ro(y,x)}catch(b){if(y.aborted||l.isContextLost())throw b;kt(),ye(p("\u66AB\u6642\u7121\u6CD5\u56DE\u5230\u65C5\u7A0B\u4E2D\uFF0C\u5DF2\u8FD4\u56DE\u51FA\u767C\u8655\u3002","This excursion is unavailable. Back at the boarding point."))}if(ue.lit.size&&x!=="harbour"&&await di(y),y.throwIfAborted(),l.isContextLost())return;o(),bt?.reset(),vn(X.open),no=!0,Me=Kt=!0,g("curtain").hidden=!0,Sn()}catch(x){if(y.aborted||l.isContextLost())return;o(),$n(x)}}function f(){if(!(!Me||!Kt||it||!Ct||l.isContextLost()))return vt&&l.deleteSync(vt),Ct.release(),se.width=se.height=1,s(!0),()=>{e?.parked&&(e.parked=!1,r())}}if(le(ge,"webglcontextlost",i,{capture:!0}),He&&!ae)return le(ge,"webglcontextrestored",h,{capture:!0}),le(document,"visibilitychange",h),le(g("retry"),"click",y=>{y.button||y.metaKey||y.ctrlKey||y.altKey||y.shiftKey||(y.preventDefault(),location.reload())}),Q.addEventListener("abort",o,{once:!0}),f}async function di(e){try{await ro(e,"harbour")}catch(t){if(e.aborted||l.isContextLost())throw t}}let g=e=>Aa(e),ge=g("scene").closest("main");ae&&(ge.inert=!0,g("curtain").hidden=!0);let le=(e,t,n,a={})=>e.addEventListener(t,n,{...a,signal:Q}),Me=!1,vo=!1,p=(e,t)=>document.documentElement.lang.startsWith("en")?t:e,pi=Jr(p),fe=g("panel"),me=dn,Zt=new Set,Be=new Map,Re=Da(p),ke=_a(p),Pe=Fa(p),Uo=[...sr(p),...wr(p)],Ge=new Set,ht=[...Uo,...qr(p)],mo=Tr(p),re=dr(ht,p,g,Ge,()=>({night:F,train:Pe.train,lights:ue.lit.size})),Mn=rs(g("glint")),F=Ua(p),zt=br(),he=ir(),X=ls(),Qt=xs(p),ue=ds(p),gi=p("\u5728\u5DE6\u5074\u8F15\u63A8\u6162\u8D70\uFF0C\u6301\u7E8C\u5F80\u4E0A\u63A8\u5C31\u80FD\u767B\u8239\u3002\u5728\u53F3\u5074\u62D6\u66F3\u8F49\u5411\uFF0C\u5169\u6307\u958B\u5408\u53EF\u7E2E\u653E\u3002\u9760\u8FD1\u7269\u4EF6\u6642\uFF0C\u9EDE\u4E0B\u65B9\u7684\u63D0\u793A\u3002","Push gently on the left to walk slowly, or hold straight up to board. Drag on the right to turn or pinch there to zoom. Tap a prompt to interact.");me&&(g("controls").textContent=gi);let je=[[20.35,5.55,p("\u6253\u958B\u4FE1\u7BB1","Open the letter box"),p("\u7B2C\u4E03\u5C01\u9000\u4FE1","Returned for the Seventh Time"),p(`\u4FE1\u5C01\u4E0A\u53EA\u5BEB\u4E86\u300C\u7D66\u660E\u5929\u7684\u6211\u300D\u3002

\u90F5\u6233\u84CB\u4E86\u6574\u6574\u4E03\u6B21\u3002\u6BCF\u4E00\u6B21\uFF0C\u6536\u4FE1\u4EBA\u90FD\u5DF2\u7D93\u642C\u53BB\u4E86\u5F8C\u5929\u3002`,`The envelope says only \u201CTo my future self, tomorrow.\u201D

Seven postmarks. Each time, the addressee had already moved on to the day after tomorrow.`)],[-14.5,-5.6,p("\u7FFB\u958B\u624B\u7A3F","Read the manuscript"),p("\u71C8\u4E0B\u7684\u7A7A\u767D","A Blank Page by Lamplight"),p(`\u7D19\u4E0A\u6709\u4E00\u9053\u5F88\u6DFA\u7684\u647A\u75D5\u3002\u628A\u5B83\u6CBF\u8457\u5149\u5C0D\u647A\uFF0C\u5169\u908A\u7684\u58A8\u9EDE\u525B\u597D\u5408\u6210\u4E00\u8258\u8239\u3002

\u80CC\u9762\u7684\u5C0F\u5B57\u5BEB\u8457\u300C\u4ECA\u5929\u5148\u756B\u5230\u9019\u88E1\u3002\u300D`,`There\u2019s a faint crease in the paper. Hold it up to the light and fold it along that line. The ink on either side comes together in the shape of a ship.

On the back, in tiny letters, \u201CThat\u2019s enough drawing for today.\u201D`)],[42.1,0,p("\u8B80\u822A\u6D77\u8A8C","Read the logbook"),p("\u7121\u540D\u7684\u9760\u5CB8\u65E5","An Undated Entry"),p(`\u591C\u88E1\uFF0C\u7532\u677F\u4E0A\u53C8\u591A\u4E86\u4E00\u68DF\u623F\u5B50\u3002

\u6709\u4EBA\u5728\u5CB8\u4E0A\u64F1\u4E0B\u4E86\u4E00\u500B\u5FF5\u982D\u3002\u7B49\u5B83\u7684\u7A97\u71C8\u4EAE\u8D77\uFF0C\u6211\u5011\u5C31\u8D77\u822A\u3002`,`Another house appeared on deck overnight.

Someone ashore set an idea aside. When the light in its window comes on, we\u2019ll sail.`)]],Pt=je.length;for(let[e,[,t,,n,a]]of Re.rooms.entries())je.push([Je[e].x,0,t,n,a]);let _n=je.length;je.push([0,0,"",...Re.issue]);let ut=je.length;je.push([0,0,ke.prompts[0]],[0,0,ke.prompts[1]],ke.plaque);let kn=je.length,Bo=gs(p),Go=ys(p),v=to(),I="floor",Yt=0,at=-1,U=-1,Kt=!1,it=!1,yo=!0,Xt=0,ce=!1,dt=null,At=null,J=!1,Fn=0,Qn=0,Un=2.52,et=null,xo=.667,Jt=-.128,zn=130,bo=!1,Ze=null,Et=0,Nt=0,Wo=0,Oo=0,en=null;function Pn(e,t=6200){clearTimeout(Wo),g("hint").textContent=e,g("hint").style.opacity=1,Wo=setTimeout(()=>g("hint").style.opacity=0,t)}function $o(){Ze=null,Et=Nt=0,g("thumb").style.transform="",g("stick").removeAttribute("data-active"),g("stick").style.left=g("stick").style.top=""}function pt(){Zt.clear(),Mn.reset(),en=null;for(let e of Be.keys())se.hasPointerCapture(e)&&se.releasePointerCapture(e);Be.clear(),$o()}function Bn(e,t){let n=g(e);n.setAttribute("aria-haspopup",t?"dialog":"false"),t?n.setAttribute("aria-controls",t):n.removeAttribute("aria-controls")}function Ye(e=!1){et=null,g("itinerary").hidden=!re.active||J||I!=="play",g("discovery").hidden=!0,g("issue").hidden=Re.found.size!==3||J||I!=="play",e||pt();let t=I==="scope",n=I==="window",a=I==="sea",o=I==="tank",i=I==="air",s=I==="crossing";if(ge.toggleAttribute("data-crossing",s),ge.toggleAttribute("data-air",i),ge.toggleAttribute("data-tank",o),ge.toggleAttribute("data-scope",t),ge.toggleAttribute("data-car",!!v.car),ge.toggleAttribute("data-engine",!!v.engine),ge.toggleAttribute("data-tender",a),g("seaGauge").hidden=!a,g("portrait").hidden=t||n||a||o||i||s,g("nextView").hidden=!n&&!s,g("orbit").hidden=t||!!we,g("leaveCar").hidden=!we,g("salute").hidden=!s,we){let h=g("leaveCar"),f=Xa();h.title=f.leave,h.setAttribute("aria-label",f.leave),h.querySelector("span").textContent=f.short,g("platform").textContent=f.chart||f.leave}g("portrait").disabled=I==="opening",g("camera").disabled=I==="opening",g("portrait").title=J?p("\u8FD4\u56DE","Back"):p("\u8FD1\u770B\u7CBE\u9748","View the spirit"),g("portrait").setAttribute("aria-label",g("portrait").title),g("portrait").setAttribute("aria-pressed",String(J)),g("place").hidden=J||I!=="play"&&!n&&!a&&!o&&!i&&!s,g("orbitText").textContent=I==="ship"?p("\u53BB\u63A2\u7D22","Explore"):p("\u770B\u5168\u8239","View ship");let r=I==="play"&&!J&&!we&&F.engine===7;g("orbit").toggleAttribute("data-ready",r),g("orbit").title=r?p("\u770B\u5168\u8239\uFF0C\u6E96\u5099\u555F\u822A","View ship to set sail"):g("orbitText").textContent,g("orbit").setAttribute("aria-label",g("orbit").title),g("orbit").setAttribute("aria-pressed",String(!J&&I==="ship")),g("stick").hidden=J||!(me&&(I==="play"||a||i)),g("act").hidden=g("alt").hidden=!0,g("hint").hidden=!1,U=-1,Bn("act"),Bn("alt");let u=me?p("\u62D6\u66F3\u8F49\u52D5\u3000\u96D9\u6307\u7E2E\u653E","Drag to turn \xB7 Pinch to zoom"):p("\u62D6\u66F3\u8F49\u52D5\u3000\u6EFE\u8F2A\u7E2E\u653E","Drag to turn \xB7 Scroll to zoom");Pn(J?p("\u62D6\u66F3\u8F49\u52D5\u8996\u89D2\u3000\u518D\u9EDE\u5C16\u5E3D\u8FD4\u56DE","Drag to turn \xB7 Tap the hat to return"):I==="ship"?u:I==="opening"?"":me?p("\u5DE6\u5074\u8D70\u52D5\u3000\u53F3\u5074\u8F49\u5411\u3000\u9EDE\u7F85\u76E4\u5F15\u8DEF","Walk on the left \xB7 Look on the right \xB7 Compass for routes"):p("W A S D  \u8D70\u52D5\u3000\xB7\u3000\u62D6\u66F3\u8F49\u5411\u3000\xB7\u3000Shift \u5FEB\u8D70\u3000\xB7\u3000H \u822A\u5716","WASD to walk \xB7 Drag to look \xB7 Shift to hurry \xB7 H for chart")),Qt.controls(),I==="play"&&!J&&Mi(),a&&ue.start(),i&&(g("hint").hidden=!0,g("place").textContent=p("\u7A7A\u90F5\u4FE1\u9D09","Air mail"),ge.toggleAttribute("data-inside",!1),ge.toggleAttribute("data-stop",!0),yn()),s&&(g("hint").hidden=!0,ge.toggleAttribute("data-inside",!1),ge.toggleAttribute("data-stop",!0),uo()),I==="ship"&&!J&&F.engine===7&&(g("hint").hidden=!0,g("act").hidden=!1,Bn("act","turnstile"),g("act").textContent=(me?"":"E\u3000")+p("\u99DB\u5411\u7121\u5B57\u6D77","Set sail")),(t||n||o)&&(U=o?23:n?22:ut+1,g("act").hidden=!1,g("hint").hidden=!0,gt()),te()}function vi(){!Me||!ce||document.hidden||it||dt.play().catch(()=>{!Me||!ce||document.hidden||it||(mi(!1),Pn(p("\u74B0\u5883\u97F3\u66AB\u6642\u7121\u6CD5\u64AD\u653E\u3002","Ambient sound is unavailable.")))})}function mi(e){ce=e,e?(dt||(dt=new Audio(St.sea),dt.volume=.59,dt.loop=!0),vi(),he.touch("ready")):(dt?.pause(),At?.pause(),he.release()),g("sound").setAttribute("aria-pressed",String(e)),g("audioIcon").setAttribute("d",e?"M16 9q3 3 0 6M19 6q6 6 0 12":"m16 10 5 5m0-5-5 5")}function yi(){at=$?_e.openingSeconds:0,I=$?"play":"opening",Xt=performance.now(),Ye(!0),ce&&!$&&!document.hidden&&(At||(At=new Audio(St.hatch)),At.volume=.8,At.currentTime=0,At.play().catch(()=>{}))}function Gn(){at=_e.openingSeconds,I="play",Ye(!0)}function xi(){I!=="opening"&&(re.pause(),J=!J,Qt.reset(),Ye())}function wo(){if(we)return kt();re.pause(),J=!1,I==="ship"?(I="play",at=_e.openingSeconds):(I="ship",xo=.667,Jt=-.128,zn=130,bo=!1),Ye()}function jo({s:e,d:t}){return e<Cn?p("\u77F3\u968E","Stone steps"):e<nt-4.5?p("\u77F3\u677F\u9577\u5824","Stone pier"):t<.5?p("\u7F85\u76E4\u5EE3\u5834","Compass rose"):p("\u767B\u8239\u68AF","Gangway")}function Ms(){if(v.air||v.crossing){g("where").textContent=v.crossing?p("\u7121\u5B57\u6D77\u3000\xB7\u3000\u9078\u4E00\u8655\u9760\u5CB8\u5F15\u8DEF","Pick a stop to dock and walk"):p("\u7A7A\u90F5\u4FE1\u9D09\u3000\xB7\u3000\u9078\u4E00\u8655\u964D\u843D\u5F15\u8DEF","Air mail   \xB7   Pick a stop to land and walk"),g("chartPoint").setAttribute("transform","translate("+we.x+" "+we.z+")");return}if(v.engine){let h=v;g("where").textContent=Io(),g("chartPoint").setAttribute("transform","translate("+h.z*1.86+" "+-h.x*1.86+") rotate("+(h.view*180/Math.PI-90)+")");return}if(v.car){let h=v;g("where").textContent=p("\u591C\u8ECA\u3000\xB7\u3000\u7B2C\u4E03\u7BC0\u8ECA\u5EC2","Night train   \xB7   Car VII");let f=h.seated?h.side*Math.PI/2+h.look:h.view;g("chartPoint").setAttribute("transform",`translate(${h.z*4} ${-h.x*4}) rotate(${f*180/Math.PI-90})`);return}let e=qe(v),t=Ee(v),n=v.z<=10.47&&v.y>13;g("chart").toggleAttribute("data-upper",e);let o=e?p("\u4E0A\u5C64\u7532\u677F","Upper deck"):t?p("\u8237\u68AF","Stairs"):n?p("\u4E3B\u7532\u677F","Main deck"):p("\u767B\u8239\u524D","Approach"),i=n?g("place").textContent:jo(yt(v.x,v.z));g("where").textContent=i&&i!==o?o+"\u3000\xB7\u3000"+i:o;let s=n?v.x:-1.42,r=n?v.z:14.2,u=n?v.view:eo;g("chartPoint").setAttribute("transform",`translate(${s} ${r}) rotate(${u*180/Math.PI})`)}function bi(e){let t=e==="routes";for(let n of g("guideTabs").children)n.setAttribute("aria-pressed",String(n.id===e));g("glintOption").hidden=g("text").hidden=e!=="manual",g("destinations").hidden=g("guideFoot").hidden=!t||I==="sea",g("channel").hidden=!t||I!=="sea",g("stub").hidden=e!=="souvenir",t&&(I==="sea"?ue.open():re.open(v.air||v.crossing?we:v)),Go.close(),e==="souvenir"&&ks(),e==="manual"&&gr(),fe.setAttribute("aria-describedby",t?I==="sea"?"lightsCount":"where":e==="manual"?"currentTopic":"receipt"),g("leaves").scrollTop=0}function ks(){let e=Uo.filter(Boolean).map(h=>Ge.has(h.id)),t=g("ticket"),n=p("\u672A\u520A\u865F\u591C\u822A\u8239\u7968","Night passage on The Unpublished"),a=ue.lit.size?p("\u3000\xB7\u3000\u56DB\u65B9\u71C8 ","   \xB7   Beacons ")+ue.lit.size+" / 4":"",o=F.engine===7;t.setAttribute("aria-label",n+a+(o?p("\u3000\xB7\u3000\u9BE8\u5FC3\u5370\u8A18","   \xB7   Whale heart seal"):""));let i=yr(t,e,F.mark,F.companion,F.posted,p,ue.lit,o);g("saveTicket").hidden=t.hidden=!i;let s=p("\u672C\u6B21\u822A\u5370 ","Stamps this voyage ")+e.filter(Boolean).length+" / "+e.length+a,r=mr(Uo,Ge,I==="sea"||v.engine||v.air||v.crossing?we:v,we),u=!r;if(g("nextPunch").hidden=u,r){let h=U===r.id&&I==="play"&&!J,f=v.crossing?p("\u9760\u5CB8\u5F8C\u524D\u5F80","Dock and visit "):v.air?p("\u964D\u843D\u5F8C\u524D\u5F80","Land and visit "):v.engine?p("\u4E0A\u6A13\u524D\u5F80","Go up and visit "):I==="sea"?p("\u56DE\u8239\u5F8C\u524D\u5F80","Return and visit "):v.car&&!r.car?p("\u4E0B\u8ECA\u8D70\u5230","Leave the train for "):h?p("\u5C31\u5728\u773C\u524D\u3000","Here now \xB7 "):p("\u7D19\u86FE\u5E36\u6211\u53BB","Guide me to "),y=U===11&&Pe.train?g("alt"):g("act");g("punchName").textContent=f+(h?y.textContent.replace(/^[EF]　/,""):r.name),g("nextPunch").dataset.port=r.id}g("receipt").textContent=s+"\u3000\xB7\u3000"+(u?p("\u6700\u5F8C\u4E00\u679A\u822A\u5370\u843D\u4E0B\uFF0C\u55AE\u7A0B\u7968\u8B8A\u6210\u4E86\u56DE\u7A0B\u7968\u3002\u9019\u6B21\uFF0C\u63DB\u5C0F\u5C4B\u7B49\u4F60\u9760\u5CB8\u3002","One last punch and your ticket is good for the journey home. The cabin waits at the water\u2019s edge."):r.id===11&&Ge.has(11)?p("\u5728\u7B2C\u3007\u6708\u53F0\u53EB\u8ECA\uFF0C\u767B\u4E0A\u591C\u8ECA\u627E\u5176\u9918\u7684\u822A\u5370\u3002","Call and board the night train at Platform 0 for the remaining stamps."):F.mark<0?p("\u5370\u5237\u5BA4\u88E1\u6709\u4E09\u679A\u925B\u5B57\uFF0C\u80FD\u66FF\u8239\u7968\u843D\u6B3E\u3002","Look in the print room for three woodcuts to sign this ticket."):F.companion?p("\u9ED1\u8C93\u4E5F\u6709\u5EA7\u4F4D\u3002","The cat has a seat too."):p("\u6BCF\u5230\u4E00\u8655\u4E92\u52D5\uFF0C\u5C31\u5728\u7968\u4E0A\u7559\u4E00\u9053\u5370\u3002","Each stop you interact with leaves a punch on the ticket."))}ee("nextPunch",()=>{let e=+g("nextPunch").dataset.port,t=e===U&&I==="play"&&!J;if(fe.close(),t)return e===11&&Pe.train?Xo():Wn();we&&!ht[e].car&&kt(),(e!==U||J||I!=="play")&&Mo(e)}),ee("saveTicket",()=>{let e=document.createElement("a");e.download="the-unpublished-ticket.png",e.href=g("ticket").toDataURL("image/png"),e.click()});function tn(e,t=!1){let n=e<0;n||rt?.schedule(),g("workbench").hidden=!t,fe.toggleAttribute("data-workshop",t),fe.setAttribute("aria-describedby",n?I==="sea"?"lightsCount":"where":t?"legend":"text"),g("guideTabs").hidden=!n,g("glintOption").hidden=!0,g("destinations").hidden=g("guideFoot").hidden=g("channel").hidden=g("stub").hidden=!0,g("text").hidden=t,fe.toggleAttribute("data-guide",n),g("chart").hidden=!n||I==="sea",n&&I!=="sea"&&Ms(),ce&&!n&&he.touch("paper");let a=e===ut+2&&Pe.answered;pt();let o=e===0&&F.posted;g("mark").textContent=t?"ATELIER   /   "+e:n?"THE UNPUBLISHED":e===_n?"N\xBA  00":e>=ut?ke.names[e-ut]:e>=Pt?Re.rooms[e-Pt][0]:"LOG  \xB7  0"+(e+1),g("heading").textContent=t?ht[e].name:n?p("\u822A\u884C\u6307\u5357","Voyage guide"):a?Pe.answer[1]:o?p("\u7B2C\u516B\u5C01\u4FE1","The Eighth Letter"):je[e][3],g("text").textContent=t||n?"":o?mo[F.posted-1].reply+p(`

\u2500\u2500 \u539F\u4F86\u7684\u9000\u4FE1 \u2500\u2500
`,`

\u2014 The returned letter \u2014
`)+je[0][4]:a?Pe.answer[2]+p(`

\u2500\u2500 \u7F85\u76E4\u523B\u5B57 \u2500\u2500
`,`

\u2014 On the compass \u2014
`)+ke.plaque[4]:je[e][4],n&&bi("routes"),t&&xr(e),g("restart").hidden=g("board").hidden=g("stairs").hidden=!n||!!we,g("platform").hidden=!n||!we,g("close").textContent=n?p("\u7E7C\u7E8C","Resume"):t?p(v.car?"\u56DE\u5230\u8ECA\u5EC2":"\u56DE\u5230\u8239\u4E0A","Step back"):p("\u6536\u597D","Put it back"),Bo.set(!n&&!t?e:-1),fe.showModal(),Bo.draw(),g("leaves").scrollTop=0,an()}function Zo(e,t=!1){if(re.sleep(),zt.reset(),fe.close(),J=!1,v=to(),yo=!e,e){let n=t?oe.z:9.35,a=t?Math.PI/2:0;Object.assign(v,{x:Fe,y:xt(Fe,n),z:n,view:a,yaw:a}),I="play",at=_e.openingSeconds,Ye()}else ae?Gn():yi()}function ee(e,t){le(g(e),"click",n=>{(Me||X.proof&&n.currentTarget.closest("#proof"))&&t(n)})}ee("portrait",xi),ee("orbit",wo),ee("leaveCar",kt),ee("salute",Za),ee("platform",kt),ee("stay",bn),le(g("turnstile"),"cancel",bn),ee("sound",()=>mi(!ce)),ee("help",()=>tn(-1)),ee("seaGauge",()=>tn(-1)),ee("seaPorts",e=>{let t=e.target.closest("[data-cove]");t&&ue.choose(+t.dataset.cove)}),ee("close",()=>fe.close()),ee("board",()=>Zo(!0)),ee("stairs",()=>Zo(!0,!0)),ee("restart",()=>Zo(!1));for(let e of["routes","manual","souvenir"])ee(e,()=>bi(e));for(let[e,t]of[...g("floors").children].entries())le(t,"click",()=>re.shelf(e));function Yo(){ye(p("\u9019\u88E1\u592A\u7A84\u4E86\u3002\u5F80\u8D70\u9053\u4E2D\u592E\u8D70\u4E00\u6B65\uFF0C\u518D\u53EB\u7D19\u86FE\u3002","Step into the aisle and call the paper moth again."))}ee("stops",e=>{let t=e.target.closest("[data-port]");t&&(fe.close(),Mo(+t.dataset.port))});function Mo(e){(v.air||v.crossing)&&kt(),I==="scope"&&ke.reset(),v.car&&(v.seated=!1,v.pool=null),J=!1,I="play",at=_e.openingSeconds;let t=re.track(ht[e],v);Ye(),t?Pn(re.auto?p("\u81EA\u5DF1\u8D70\u52D5\u6216\u8F49\u5411\u5C31\u80FD\u63A5\u624B","Move or turn to take over"):p("\u6CBF\u8457\u7D19\u86FE\u8D70\uFF0C\u6216\u9EDE\u4E0A\u65B9\u300C\u8DDF\u96A8\u300D","Follow the moth or tap Follow"),3300):Yo()}ee("glint",e=>{e.detail||Mn.activate()}),ee("endRoute",()=>{re.sleep(),te()}),ee("follow",()=>{re.toggle(v)?re.auto&&pt():Yo(),te()}),ee("act",Wn),ee("alt",Xo),ee("nextView",ei),ee("issue",()=>tn(_n));for(let e of[g("choices"),g("actions"),g("itinerary")])le(e,"touchstart",t=>{en=null;let n=t.target.closest("button");if(!n||!Ze||!Te()||t.touches.length!==2)return;let{clientX:a,clientY:o,identifier:i}=t.changedTouches[0];en={button:n,x:a,y:o,identifier:i,nearby:U}},{passive:!0}),le(e,"touchend",t=>{if(!en)return;let n=en;en=null;let a=t.changedTouches[0];a.identifier===n.identifier&&(t.cancelable&&t.preventDefault(),!(!Te()||n.button.hidden||n.button.disabled)&&(e===g("choices")&&U!==n.nearby||Math.hypot(a.clientX-n.x,a.clientY-n.y)<14&&n.button.click()))},{passive:!1}),le(e,"touchcancel",()=>{en=null});let Ko;function wi(){I=I==="scope"?"play":"scope",ke.reset(),ke.tick(0,$,I==="scope"),Ye()}function ye(e){g("discovery").hidden=!1,g("discovery").textContent=e,clearTimeout(Ko),Ko=setTimeout(()=>g("discovery").hidden=!0,4900)}function Xo(){if(!(!Te()||g("alt").hidden)){if(re.pause(),I==="sea")return ue.pilot();if(I==="crossing")return $r();if(v.engine&&F.engine===7){kt(),wo();return}if(I==="air")return Qr();if(U===0)return Dn("sky");if(U===23){if(!v.pool)return _o();v.pool.color(),ce&&he.touch("water"),ye([p("\u7425\u73C0","Amber"),p("\u6DFA\u6D77","Lagoon"),p("\u8594\u8587","Wild rose")][v.pool.lure[3]]),te();return}if(U===20&&F.lit(20))return Dn("heart");if(U===7||U===8)return Dn("harbour");if(U===11)return Dn("train");if(I==="window"){Ja(-v.side),ce&&he.touch("paper");return}U===1&&(F.companion=!F.companion,zt.reset(),v.buddy=F.companion?zt.followTrail(v,0,$):null,Pe.read(1,$),Ge.add(1),ye(F.companion?p("\u7260\u5148\u8DDF\u4F60\u8D70\u4E00\u6BB5\u3002","The cat decides to come along."):p("\u7260\u5728\u8336\u58FA\u908A\u7D66\u4F60\u7559\u4E86\u500B\u4F4D\u5B50\u3002","The cat saves you a seat by the teapot.")),ce&&he.touch("paper"),gt(),te())}}function Wn(){if(!Te())return;if(I==="ship"&&!J&&F.engine===7)return Dn("crossing");if(I==="crossing")return jr();if(I==="air")return Ur();if(U<0)return;if(I==="sea")return ue.answer();if(I==="tank")return _o();if(v.engine&&U===lo)return kt();if(re.stop?.id===U?re.sleep():re.pause(),I==="play"&&!On()&&!Be.size&&g("glints").checked&&(et=as(v,U),et&&$&&(ri(et,0,!0),et=null)),v.engine)return Vr(U);if(F.tools.has(U))return tn(U,!0);if(Ge.add(U),U===22)return ti();if(U>=12){ce&&he.touch(U===12||U===23?"water":U===17?"bell":U===14?"gear":"paper");let n=F.turn(U,$);ye(U===20&&F.lit(20)?p("\u7D19\u86FE\u98DB\u8D77\uFF0C\u66F8\u67B6\u6DF1\u8655\u50B3\u4F86\u5347\u964D\u6A5F\u7684\u9234\u8072\u3002","Paper moths rise. A lift bell rings behind the books."):n),gt(),te();return}if(U>=kn){ce&&he.touch(U===kn?"bell":"ticket"),ye(Pe.act(U-kn,$)),gt(),te();return}if(U===ut){ce&&he.touch("gear"),ye(ke.steer()),ke.tick(0,$,!1),gt(),te();return}if(U===ut+1)return wi();if(U===ut+2)return tn(U);let e=U-Pt;if(e<0&&Pe.read(U,$),e<0||Re.found.has(e))return tn(U);ce&&he.touch(["press","gear","paper"][e]),Re.found.add(e),Re.tick(0,$);let t=Re.found.size;g("issue").hidden=t!==3,ye(Re.rooms[e][2]+"  \xB7  "+(t===3?p("\u7B2C\u3007\u671F\u5DF2\u88DD\u8A02","Issue No. 0 is bound"):t+" / 3")),gt(),te()}function gt(){let e=U-Pt,t=Re.found.has(e),n=I==="scope"?p("\u653E\u4E0B\u671B\u9060\u93E1","Step back"):I==="window"?p("\u8D77\u8EAB","Stand up"):I==="tank"?p("\u96E2\u958B\u6C34\u69FD","Step back"):v.engine?Hr(U):U===0&&F.posted?p("\u6536\u4E0B\u56DE\u4FE1","Read the reply"):U===ut+2&&Pe.answered?Pe.answer[0]:U>=12?F.prompt(U):U>=kn?Pe.prompt(U-kn):U===ut&&ke.lit?p("\u56DE\u6B63\u8235\u8F2A","Reset the wheel"):t?p("\u95B1\u8B80\u9019\u4E00\u9801","Read this page"):je[U][2],a=v.engine&&F.engine===7?p("\u770B\u5168\u8239\uFF0C\u6E96\u5099\u555F\u822A","View ship to set sail"):U===0?p("\u501F\u4FE1\u9D09\u7684\u7FC5\u8180","Fly the mail crow"):U===1?F.companion?p("\u9001\u7260\u56DE\u8336\u5C4B","Let the cat rest"):p("\u9080\u9ED1\u8C93\u540C\u884C","Invite the cat"):U===23?v.pool?p("\u63DB\u58A8\u8272","Change ink"):p("\u756B\u5149\u9935\u9B5A","Draw with light"):U===7||U===8?p("\u642D\u63D0\u71C8\u8247","Board tender"):U===20&&F.lit(20)?p("\u642D\u5347\u964D\u6A5F","Take the lift"):U===11&&Pe.train?p("\u767B\u4E0A\u591C\u8ECA","Board train"):I==="window"?p("\u63DB\u5230\u5C0D\u9762","Switch sides"):"";g("alt").hidden=!a,g("alt").textContent=a?(me?"":"F\u3000")+a:"",Bn("act",e<0||t||U===ut+2||F.tools.has(U)?"panel":null),Bn("alt",a&&[0,7,8,11,20].includes(U)?"turnstile":null),g("act").textContent=(me?"":"E\u3000")+n}ae&&le(g("returnCabin"),"click",e=>{e.preventDefault(),Me&&Ke()}),le(fe,"click",e=>{let t=fe.getBoundingClientRect();e.target===fe&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&fe.close()}),le(fe,"close",()=>{fe.open||(Bo.release(),Go.close(),g("apparatus").replaceChildren(),g("auxiliary").replaceChildren()),Sn()});function Mi(){let e=v;if(e.engine)return Rr();if(e.car)return es();let t=e.z<=10.47&&e.y>13,n=qe(e),a=Ee(e),o=n||a?-1:Ht(e.x,e.z),i=n?Ao(e.x,e.z):-1,s=t?Gi(e.x,e.z):-1,r=t?Bi(e.x,e.z):-1,u=vr(e,ht),h=p("\u8237\u68AF","Stairs"),f=u>=0?ht[u].name:a?h:n?i>=0?ke.names[i]:p("\u4E0A\u5C64\u7532\u677F","Upper deck"):o>=0?Re.rooms[o][0]:s===0?p("\u8239\u9996\u7960","Bow shrine"):s===1?p("\u7B2C\u3007\u6708\u53F0","Platform 0"):r===0?p("\u9000\u4FE1\u8655","Dead letters"):r===1?p("\u5BB5\u5F85\u8336\u5C4B","Night tea"):t?e.x<-39?p("\u8239\u9996","Bow"):e.x>39?p("\u8239\u5C3E","Stern"):Math.abs(e.z)<6.9?p("\u62F1\u5ECA","Arcade"):e.z>0?p("\u5DE6\u8237\u7532\u677F","Port deck"):p("\u53F3\u8237\u7532\u677F","Starboard deck"):jo(yt(e.x,e.z));if(g("place").textContent!==f){let b=n&&g("place").textContent===h;g("place").textContent=f,ge.toggleAttribute("data-inside",o>=0||n||a),ge.toggleAttribute("data-stop",s>=0||r>=0||u>=0),b&&Pn(p("\u4E0A\u6A13\u5F8C\u5DE6\u8F49\uFF0C\u6CBF\u8457\u5916\u5ECA\u627E\u6708\u4EAE\u9418\u3002","Turn left at the top and look for the moon clock."),4200),o>=0&&Pn(p("\u7A7F\u904E\u62F1\u9580\uFF0C\u63A2\u7D22\u9694\u58C1\u8239\u8259","Side arches lead to the next room"),3100)}t&&yo&&(yo=!1,Pn(p("\u85CD\u9580\u901A\u5F80\u661F\u5716\u5BA4\uFF0C\u53F3\u908A\u7684\u6A13\u68AF\u901A\u5F80\u4E0A\u5C64\u3002","Blue doors to the chart room \xB7 Stairs on the right")));let y=i>=0&&Math.hypot(e.x-(pa[i]?.x??Fe),e.z)<(i===2?2.02:2.38),x=u>=0?u:y?ut+i:a||n?-1:o>=0?da(o,e.x,e.z)<1.65?Pt+o:-1:s>=0?kn+s:r>=0?r:t&&Math.hypot(je[2][0]-e.x,je[2][1]-e.z)<2.88?2:-1;Jo(x)}function Jo(e){e!==U&&(U=e,g("act").hidden=e<0,g("alt").hidden=!0,g("hint").hidden=e>=0,e>=0&&(g("hint").style.opacity=0,gt()))}function ki(e,t,n){if(et=null,!v.air&&(X.first||X.open&&v.pool))return X.look(e,t);let a=3.35/Math.max(480,Math.min(innerWidth,innerHeight*1.37));I==="crossing"?ja(v,-e*a,t*a*(v.lens?1:.42)):I==="air"?(xn(),v.view-=e*a,v.rise=Y(v.rise+t*a*.237,0,1)):I==="sea"?(ue.pause(),v.view-=e*(n?za(innerWidth,innerHeight):a),v.tilt=Y(v.tilt+t*a*.36,-.38,.91)):I==="scope"?ke.point(e*a*.17,t*a*4.2):I==="window"?Do(e*a*.62,t*a*.49):J?(Fn-=e*a,Qn=Y(Qn+t*a,-.8,2.85)):I==="ship"?(bo=!0,xo-=e*a,Jt=Y(Jt+t*a*.49,Math.asin(-18.2/zn),1.29)):I==="play"&&(re.pause(),v.view-=e*(n?za(innerWidth,innerHeight):a),v.tilt=Y(v.tilt-t*a*.49,-.49,.82)),te()}function nn(e){if(et=null,!v.air&&(X.first||X.open&&v.pool))return X.look(0,0,e);I!=="tank"&&(I==="crossing"?v.distance=Y(v.distance*e,.52,1.29):I==="air"?v.distance=Y(v.distance*e,.58,1.27):I==="sea"?v.distance=Y(v.distance*e,4.1,10.3):I==="scope"?ke.point(0,0,e):I==="window"?Do(0,0,e):J?Un=Y(Un*e,2.22,4.3):I==="ship"?(zn=Y(zn*e,42,195),Jt=Math.max(Jt,Math.asin(-18.2/zn))):v.distance=Y(v.distance*e,2.85,7.5),te())}function zi(e){if(!Te()||e.button!==0)return;et=null;let t=e.pointerId,n=e.clientX,a=e.clientY;if(I==="tank"&&!X.open&&Be.size)return;I==="air"&&Ze&&$o();let o=!(I==="air"&&Be.size)&&!X.open&&!J&&e.pointerType!=="mouse"&&(I==="play"||I==="opening"||I==="sea"||I==="air")&&n<innerWidth*.47&&!Ze;if(!(!o&&Be.size-(Ze?1:0)>=2)){if(Oo=innerWidth,X.open||Mn.down(t,n,a),se.setPointerCapture(t),Be.set(t,[n,a]),I==="tank"&&!X.open)return ni(n,a,!0);if(o){xn(),ue.pause(),re.pause(),Ze={id:t,x:n,y:a};let i=g("stick");i.hidden=!1,i.setAttribute("data-active",""),i.style.left=n+"px",i.style.top=a+"px"}}}le(ge,"pointerdown",e=>{e.target===se&&zi(e)}),le(g("glint"),"pointerdown",zi),le(ge,"pointermove",e=>{let t=e.pointerId,n=e.clientX,a=e.clientY;if(!Be.has(t))return;Mn.drag(t,n,a);let[o,i]=Be.get(t);if(Be.set(t,[n,a]),I==="tank"&&!X.open)return ni(n,a,!1);if(Ze?.id===t){let[s,r]=Yi(n-Ze.x,a-Ze.y);if(s===Et&&r===Nt)return;Et=s,Nt=r,g("thumb").style.transform="translate("+Et*62+"%,"+-Nt*62+"%)",te();return}for(let[s,[r,u]]of Be)if(!(s===t||Ze?.id===s)){nn(Y(Math.hypot(r-o,u-i)/Math.max(1,Math.hypot(r-n,u)),.8,1.25));return}ki(n-o,a-i,e.pointerType==="touch")});function zs(e){Be.delete(e.pointerId)&&(Ze?.id===e.pointerId&&$o(),Mn.release(e),te())}for(let e of["pointerup","pointercancel","lostpointercapture"])le(ge,e,zs);le(ge,"wheel",e=>{e.target!==se||!Te()||e.ctrlKey||(e.preventDefault(),nn(Math.exp(Y(e.deltaY*.001,-.25,.25))))},{passive:!1});let Ae=(e,t)=>+(Zt.has(e)||Zt.has(t)),ko=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyR","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];le(window,"keydown",e=>{if(ae&&!Me||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;let t=e.code;if(!Me&&!X.proof){t==="Escape"&&!e.repeat&&g("returnCabin").click();return}if(t==="Escape"){if(e.preventDefault(),ae&&e.stopPropagation(),e.repeat)return;X.proof?g("proof").close():X.open?X.end():$t?bn():fe.open?fe.close():I==="scope"?wi():I==="window"?ti():I==="tank"?_o():J?xi():I==="ship"?wo():re.active?(re.sleep(),te()):we?kt():ae?Ke():g("returnCabin").click();return}if(Te()){if(t==="KeyP"&&!e.repeat){X.open?X.end():X.start();return}if(X.open&&!ko.includes(t)){if(e.repeat)return;t==="KeyE"?X.shoot():t==="KeyF"&&X.switchAngle();return}if(t==="Enter"||t==="Space"){if(e.composedPath()[0]?.closest?.("a,button"))return;e.preventDefault(),I==="opening"?Gn():!g("act").hidden&&!e.repeat&&Wn();return}J&&t==="KeyE"&&!e.repeat?Qt.pose():J&&t==="KeyF"&&!e.repeat?Qt.together():t==="KeyE"&&!g("act").hidden&&!e.repeat?Wn():t==="KeyF"&&!e.repeat&&!g("alt").hidden?Xo():t==="KeyN"&&!e.repeat&&(I==="window"||I==="crossing")?ei():t==="KeyV"&&!e.repeat?wo():t==="KeyH"&&!e.repeat?tn(-1):t==="KeyG"&&!e.repeat&&I==="crossing"?Za():t==="KeyG"&&!e.repeat&&re.active&&I==="play"&&!J?g("follow").click():(ko.includes(t)||t==="ShiftLeft"||t==="ShiftRight")&&(e.preventDefault(),ko.includes(t)&&(et=null,re.pause()),Zt.add(t),te())}},{capture:ae}),le(window,"keyup",e=>{Me&&Zt.delete(e.code)&&te()}),le(window,"blur",()=>{re.pause(),ue.pause(),xn(),pt()}),le(window,"resize",()=>{Be.size&&Oo!==innerWidth&&pt(),bt?.reset(),Ct&&!it&&(vn(X.open),te())});function Ps(){let e=xo+(bo||$?0:.042*Math.sin(Yt*Math.PI/10)),t=se.width/se.height,n=.275*Math.max(1,1.44/t),a=zn*Math.max(1,n/.77),o=Math.atan(Math.min(.77,n))*360/Math.PI,i=[-5-15*Math.sin(e)**2,20.05,0],s=a*Math.cos(Jt);return[[i[0]-s*Math.sin(e),Math.max(1.7,20.05+a*Math.sin(Jt)),s*Math.cos(e)],i,o]}function Pi(e){if(!Te())return;Be.size&&Oo!==innerWidth&&pt();let t=Xt?Y((e-Xt)/1e3,0,2):0;if(Xt=e,t<=0)return;if(X.open){let s=Ae("KeyD","ArrowRight")-Ae("KeyA","ArrowLeft"),r=Ae("KeyW","ArrowUp")-Ae("KeyS","ArrowDown"),u=Ae("KeyR")-Ae("KeyQ");(s||r)&&ki(-s*t*285,r*t*222,!1),u&&nn(Math.exp(-u*t*.78));return}$||(Yt=(Yt+t)%20),ke.tick(t,$,I==="scope"),Re.tick(t,$),Pe.tick(t,$),F.tick(t,$),ue.tick(t,$);let n=at,a=v.step;I==="opening"&&(at+=t,(at>=_e.openingSeconds||$)&&Gn());let o=Ae("KeyW","ArrowUp")-Ae("KeyS","ArrowDown"),i=Ae("KeyD","ArrowRight")-Ae("KeyA","ArrowLeft");if(I==="crossing")Zr(t,i,o,Ae("KeyR")-Ae("KeyQ"));else if(I==="air"){Fr(Ze?Math.min(t,.125):t,Et+i,Nt+o,Ae("ShiftLeft","ShiftRight"));let s=Ae("KeyR")-Ae("KeyQ");s&&nn(Math.exp(-s*t*.78))}else if(I==="sea")ue.sail(Ze?Math.min(t,.125):t,Nt+o,Et+i,Ae("ShiftLeft","ShiftRight"),Ae("KeyR")-Ae("KeyQ"));else if(I==="scope")ke.point(-t*.2*i,t*5*o);else if(I==="window")Do(-t*.91*i,t*.68*o);else if(I==="tank")v.pool.step(t,$,innerWidth/innerHeight,i,o);else if(J)Qt.step(t,$),v.gait*=Math.exp(-10*t),Fn+=t*1.6*i,o&&nn(Math.exp(-o*t*.62));else if(I==="play"){et&&!ri(et,t,$)&&(et=null);let s=Ze?Math.min(t,.125):t,r=re.auto;if(r||ji(v,n,s,Nt+o,Et+i,Ae("ShiftLeft","ShiftRight"),Ae("KeyR")-Ae("KeyQ")),r||Nt||Et||o||i){let u=re.tick(v,s);Mi(),u==="stopped"&&Yo()}}else I==="ship"&&(i&&(bo=!0),xo+=t*.68*i,o&&nn(Math.exp(-o*t*.62)));if(ce&&a!==v.step&&he.travel(v,a),v.car&&!$){let s=v.seated?Math.min(v.pause,t):0;v.pause-=s,v.journey=(v.journey+t-s)%72,v.seated&&Vo()}F.companion&&!v.launch&&!v.air&&!v.crossing&&(v.buddy=zt.followTrail(v,t,$,v.engine?Vn:v.car?Hn:xt))}let vt=null,An=0,on=0;function Te(){return Me&&Kt&&!it&&!Q.aborted&&!document.hidden&&!fe.open&&!$t&&!X.proof}function On(){return re.auto||!!v.path||Math.abs(Et)+Math.abs(Nt)>.001||ko.some(e=>Zt.has(e))}function te(e=!0){e&&rt?.schedule(),Te()&&(e&&bt?.wake(performance.now()),pn&&(On()?on||(on=setInterval(()=>Pi(performance.now()),1e3/60)):on&&(clearInterval(on),on=0)),!An&&(Xt||(Xt=performance.now()),An=requestAnimationFrame(As)))}function As(e){if(An=0,!!Te())try{if(vt){if(l.clientWaitSync(vt,0,0)===l.TIMEOUT_EXPIRED){te(!1);return}l.deleteSync(vt),vt=null}if(bt){let r=bt.scale;if(!bt.due(e,I==="opening"||On())){te(!1);return}bt.scale!==r&&vn(X.open)}Pi(performance.now()),On()&&rt?.schedule();let t=!J&&(I==="ship"||v.crossing),n=se.width/se.height,a=Qe&&I==="opening"?at/_e.openingSeconds:1,o=a<1?Pa(v,n,a):v.crossing?Or(v,n):v.air?_r(v,n):v.pool?X.open?X.aquarium(v.pool,n):v.pool.camera(n):X.first?X.landscape(v,n):I==="sea"?hs(v,n):I==="scope"?ke.sight(n):J?Qt.camera(v,n):t?Ps():ka(v,n);v.reply=Pe.reply,v.tales=Pe.values,v.night=F.values,v.pressure=F.pressure,X.open||Mn.move(o),v.lights=ue.amounts,v.ripples=ue.ripples,v.service=Pe.service($),v.devices=Re.devices,v.instruments=ke.angles,v.route=I==="play"&&!J&&!X.open?re.glints(v):null;let i=J?Qt.portrait(v):X.first?{...v,unseen:!0,buddy:null}:$?{...v,gait:0}:v;Ct(Yt,o,i,!t,t||J?6:Zi(at),a);let s=no;no=!1,X.pending&&X.develop(),(pn||He)&&(vt=l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0),l.flush()),s||!$&&!X.open||On()?te(!1):An||ea()}catch(t){$n(t)}}function ea(){bt?.reset(),cancelAnimationFrame(An),clearInterval(on),An=0,on=0,Xt=0}function an(){ea(),pt(),(document.hidden||it)&&(re.pause(),ue.pause(),xn(),dt?.pause(),At?.pause(),he.release())}function Sn(){Te()&&(dt?.paused&&vi(),te())}le(document,"visibilitychange",()=>document.hidden?an():Sn()),le(window,"pagehide",an),le(window,"pageshow",Sn);function Ai(){$=Oe(),$&&po?.cancel(),v.crossing&&(Ho(v,0,$),uo()),v.air&&($&&(v.circle=!1),Ro(v,0,0,0,!1,$),yn()),Re.tick(0,$),Pe.tick(0,$),F.tick(0,$),ue.tick(0,$),ke.tick(0,$,I==="scope"),ae&&(Ne.host.dataset.motion=$?"off":"on"),Me&&($&&I==="opening"&&Gn(),te())}let rt=He&&!ae?ms():null,Si=new MutationObserver(Ai);Si.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Ai();function $n(e){if(!(it||Q.aborted)){if(rt?.save(),it=!0,Kt=!1,ta(),ae){pe(e);return}if(console.error(e),g("curtain").hidden=!1,g("actions").hidden=g("stick").hidden=g("act").hidden=g("hint").hidden=!0,rt?.available){g("loading").textContent=p("\u756B\u9762\u4E2D\u65B7\u4E86\u3002\u4F60\u53EF\u4EE5\u5F9E\u4E0A\u6B21\u505C\u7559\u8655\u6216\u767B\u4E58\u8655\u7E7C\u7E8C\u3002","The view was interrupted. Resume at your last stop or boarding point."),g("retry").textContent=p("\u91CD\u65B0\u8F09\u5165\u4E26\u7E8C\u822A","Reload and resume");return}g("loading").textContent=!l||l.isContextLost()?p("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762\u3002\u8ACB\u78BA\u8A8D\u700F\u89BD\u5668\u652F\u63F4 WebGL 2 \u4E26\u555F\u7528\u786C\u9AD4\u52A0\u901F\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","The 3D view is unavailable. Check that your browser supports WebGL 2 and hardware acceleration, then try again."):p("\u672A\u520A\u865F\u8F09\u5165\u5931\u6557\u3002\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u9023\u7DDA\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","The ship couldn\u2019t load. Check your connection and try again.")}}let Ss=ws(),Fs;function Ti(e){if(!(vo||it||Me))try{Ct(0,Pa(v,se.width/se.height,e),v,!0,6,e)}catch(t){throw $n(t),t}}function qi(e=[]){if(!(vo||it||Me))if(Me=!0,Kt=!0,g("curtain").hidden=!0,g("actions").hidden=!1,ae){ge.inert=!1;for(let t of e)Zt.add(t);Gn()}else rt?.saved?(hi(rt.saved),Ye(),ye(p("\u5DF2\u63A5\u7E8C\u4E0A\u6B21\u7684\u822A\u7A0B\u3002","Resumed your voyage."))):location.hash==="#ship"||location.hash==="#play"?(I=location.hash.slice(1),at=_e.openingSeconds,Ye()):yi()}function ta(){Me=!1,Kt=!1,X.end(),bn(),po?.cancel(),ae&&(ge.inert=!0),clearTimeout(Wo),clearTimeout(Ko),an(),fe.open&&fe.close(),ce=!1,he.release(),dt?.pause(),At?.pause()}function Li(){if(!vo){vo=!0,ta(),Si.disconnect();for(let e of[dt,At])e&&(e.removeAttribute("src"),e.load());l&&!l.isContextLost()&&(vt&&l.deleteSync(vt),l.getExtension("WEBGL_lose_context")?.loseContext()),vt=null,Ct=null}}Q.aborted?Li():Q.addEventListener("abort",Li,{once:!0});try{if(Q.throwIfAborted(),rt?.saved&&(oo=!0),await Promise.all([Va(),Hi]),rt?.saved?.lights.length&&await di(Q),Q.throwIfAborted(),it)throw new Error("WebGL context lost");return ae?Ti(0):qi(),{draw:Ti,begin:qi,stop:ta,park:Ss}}catch(e){if($n(e),ae)throw e}}export{$s as start};
