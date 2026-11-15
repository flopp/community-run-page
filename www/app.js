const meetingPoint = [47.9918, 7.87989];
const mapStatus = document.querySelector("#map-status");

const communityTrack = [
  "sk|cHm`bo@NILAHCDb@Fh@BNBLf@pAn@~Ad@lALv@Rt@Bx@@bAAx@?dD@vCA|@?Z@J?BJAr@KTEbAQDAd@LTHXTrBt",
  "@f@NF@fA`@XLBFVRNN`@^DHBJ@NGjA?@?ALJh@j@p@xAVVRRh@X@IVw@CKLN@?x@^BBNFP_BBYXwCD_@JFHFTDJ@R@",
  "R@B?PAHCFCJJx@Kd@a@v@gAx@yAfA}@VUN]fAw@FWBG^J\\Hp@?p@E@?n@K`@OGa@_@{@c@w@Mg@?eAHc@@CCgA?cBK",
  "iBj@iBDOp@cCRs@nAkEd@a@YI`@_@@Y@c@BaAN?@oBBKCJFeB?wA?kBPwAToACUEK`@kAZiATcAZaBNqA@]h@kKX{G",
  "Bm@Bc@Fm@RqA@K@w@G{AEoAAcAEaEA{@?SB_@BWBSZwABW@UIWPO[c@^w@]e@{ByC[k@E@KE_@Q_@QFUQF[Kc@IMEE",
  "CKC_@KxAiKD]hC}Ql@oEVwBXyCRgDH{AA[I@E@i@h@wAvA_@Gi@vFAPC?CAKECaA@SNwAAKc@a@GKc@i@iAwAzEeRn",
  "@kCf@mBp@yBMIg@_@AAGEIJS`AGTIRQb@M`@Ih@Ef@wChLyC~K_@tAKZGPAH]bAi@rAqAtC}AnC[h@o@jAy@tAq@jA",
  "cBlC_@j@s@z@aA|@_Ap@SLcBdAIJEBWAG?UZoB|AGFKD?QOHYh@UZWVOJeAp@QPILMXE^KhAEZMb@s@pA{@tCIZe@~",
  "AiAhD]rAD\\?LEP[l@ENKVQt@Kv@KdBO|DEVo@`AMTIXOn@Ev@?`@?VDtAAt@U`Bi@pBE`@CdAAtCCl@CXQbAE`@ALE",
  "r@AhA@h@?j@Gp@QtC@x@Dr@?d@GvAAlAA~@DbBN~B?^AP?FEd@Bf@@^?@@B?D?ZFCFC",
].join("");

const nightTrack = [
  "sl|cHcabo@EkADe@@w@OaCEcBBmCFuAIsCXgE@aDDaA\\}BFiGFa@h@sBR_BBw@GkBF{AXgAJUp@aADYL{DE]Mi@Ck@",
  "Qk@Ua@cAhB{@bAQNSHuAfAe@h@[r@SZ}@d@ELKIk@n@]RA@G`@DfAJ|@`@hBb@tAh@lFL~CSx@a@NeA?k@Ti@|EW`@",
  "k@PoABeAKS?KLQv@Sl@YRm@P]BaCIoAJ@\\Lr@b@jB@XCX}@nCCR@VFPJHp@PTVHb@Dp@GvADNlBh@^z@Bp@KnB[lCJ",
  "h@VZbB|@n@p@BX?b@Ch@e@z@_@\\_Bd@a@\\Uj@Eh@F`A^rBi@iAMcAC_AFaAN[\\g@Xy@Dm@G{@]k@{Au@Qa@@wCc@{A",
  "e@w@eAI_@]Ia@GcDa@_Ao@i@Oa@Ce@PoEUoAYu@eB}AQe@AAEu@AkAJ{ANi@V]b@Un@c@j@u@\\wABc@Ii@MUc@Qw@C",
  "kBwAs@y@I]@_@^kABw@Is@m@gBu@{@Sg@IuAOc@Yg@e@WyAKiAAOG_@oAW]SU_Aw@_Ao@OUk@k@I_@FSPQtAs@rAy@",
  "Za@T}@I{AYeDWgBgAeDi@sDQUYG_@F_@CGQCc@?_@C_@EOc@_@EKAWFUf@i@f@[jC@TKJYBa@Eg@WiA?UBK@ANGTBr",
  "@t@\\Jf@CtBLPL|AdDF`@@v@\\z@`AhB`AfBTHb@@LLB^CfCJz@T|@`@hA^d@^R~@Vj@Vb@f@`@r@hAjAlA`ATBPC|@{",
  "ATMz@Kp@c@J?HDBNANKLmAf@[\\M\\Gf@Mj@[d@[Ha@?g@E]Ie@Qc@Um@w@G@EF?NJPjCjBp@TvAZ`@@^GPQf@sAPGT@",
  "vAb@v@Fl@Rn@FPELM^y@LKHCF@DHATGN]`@k@|@OHS@_AEgA?s@DOFc@`@g@j@u@h@WHu@BKDIP@NJL`@Ln@HZC`AQ",
  "VALB`@L|BjANPt@lBv@jB^fALr@H|ALp@Vr@x@bBHR?ANzBH`CAbCG`BYnAo@bB?ZYdB@Ta@zD?dB~AJ|AJ^DA|@Db",
  "BN`CAv@Ed@DrA",
].join("");

if (typeof L !== "undefined") {
  const map = L.map("meet-map", {
    scrollWheelZoom: false,
  }).setView(meetingPoint, 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(map);

  L.marker(meetingPoint)
    .addTo(map)
    .bindPopup("<strong>Sandfangbrücke</strong><br>Unser gemeinsamer Startpunkt");

  function decodeTrack(encoded) {
    const deltas = [];
    let index = 0;

    while (index < encoded.length) {
      let value = 0;
      let shift = 0;
      let byte;

      do {
        byte = encoded.charCodeAt(index++) - 63;
        value |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20 && index < encoded.length);

      deltas.push(value & 1 ? ~(value >> 1) : value >> 1);
    }

    const points = [];
    let latitude = 0;
    let longitude = 0;

    for (let pointIndex = 0; pointIndex < deltas.length; pointIndex += 2) {
      latitude += deltas[pointIndex];
      longitude += deltas[pointIndex + 1];
      points.push([latitude / 1e5, longitude / 1e5]);
    }

    return points;
  }

  [
    { id: "night-route-map", track: nightTrack, color: "#264b37" },
    { id: "community-route-map", track: communityTrack, color: "#bd673d" },
  ].forEach(({ id, track, color }) => {
    const route = decodeTrack(track);
    const routeMap = L.map(id, { scrollWheelZoom: false }).setView(route[0], 14);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(routeMap);

    const line = L.polyline(route, { color, weight: 4 }).addTo(routeMap);
    L.circleMarker(route[0], {
      radius: 5,
      color: "#fffefa",
      weight: 2,
      fillColor: color,
      fillOpacity: 1,
    }).addTo(routeMap);
    routeMap.fitBounds(line.getBounds(), { padding: [14, 14] });
  });
} else {
  mapStatus.textContent =
    "Die interaktive Karte konnte nicht geladen werden. Nutze den Link zum Treffpunkt in Google Maps.";
  document.querySelectorAll(".run-map").forEach((routeMap) => {
    routeMap.textContent = "Die interaktive Streckenkarte konnte nicht geladen werden.";
  });
}

const weatherStatus = document.querySelector("#weather-status");
const weatherData = document.querySelector("#weather-data");

const weekdayNumbers = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 0,
};

function getBerlinDateParts(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  return Object.fromEntries(parts.map(({ type, value }) => [type, value]));
}

function getNextRun() {
  const now = getBerlinDateParts(new Date());
  const today = weekdayNumbers[now.weekday];
  const runs = [
    { weekday: 1, hour: 20, minute: 30 },
    { weekday: 4, hour: 19, minute: 0 },
  ];

  const nextRuns = runs
    .map((run) => {
      let daysAhead = (run.weekday - today + 7) % 7;
      const hasPassedToday =
        daysAhead === 0 &&
        (Number(now.hour) > run.hour ||
          (Number(now.hour) === run.hour && Number(now.minute) >= run.minute));

      if (hasPassedToday) daysAhead = 7;

      const date = new Date(Date.UTC(Number(now.year), Number(now.month) - 1, Number(now.day)));
      date.setUTCDate(date.getUTCDate() + daysAhead);

      return {
        ...run,
        date: date.toISOString().slice(0, 10),
        daysAhead,
      };
    })
    .sort((a, b) => a.daysAhead - b.daysAhead || a.hour - b.hour);

  return nextRuns[0];
}

function describeWeather(code) {
  if (code === 0) return "Klar";
  if (code === 1) return "Überwiegend klar";
  if (code === 2) return "Teilweise bewölkt";
  if (code === 3) return "Bewölkt";
  if (code === 45 || code === 48) return "Neblig";
  if (code >= 51 && code <= 57) return "Nieselregen";
  if (code >= 61 && code <= 67) return "Regen";
  if (code >= 71 && code <= 77) return "Schnee";
  if (code >= 80 && code <= 82) return "Regenschauer";
  if (code === 85 || code === 86) return "Schneeschauer";
  if (code >= 95) return "Gewitter";
  return "Wetter wechselhaft";
}

async function loadWeather() {
  const run = getNextRun();
  const params = new URLSearchParams({
    latitude: String(meetingPoint[0]),
    longitude: String(meetingPoint[1]),
    hourly: "temperature_2m,precipitation_probability,weather_code",
    forecast_days: "7",
    timezone: "Europe/Berlin",
  });

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!response.ok) {
      throw new Error(`Open-Meteo returned ${response.status}`);
    }

    const forecast = await response.json();
    const forecastIndex = forecast.hourly.time.indexOf(
      `${run.date}T${String(run.hour).padStart(2, "0")}:00`,
    );

    if (forecastIndex === -1) {
      throw new Error("Forecast for the next run is not available");
    }

    const dateLabel = new Intl.DateTimeFormat("de-DE", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(new Date(`${run.date}T12:00:00Z`));
    const temperature = Math.round(forecast.hourly.temperature_2m[forecastIndex]);
    const precipitation = forecast.hourly.precipitation_probability[forecastIndex];
    const condition = describeWeather(forecast.hourly.weather_code[forecastIndex]);
    const timeLabel = `${String(run.hour).padStart(2, "0")}:${String(run.minute).padStart(2, "0")}`;

    document.querySelector("#weather-day").textContent = `${dateLabel}, ${timeLabel}`;
    document.querySelector("#weather-temp").textContent = `${temperature} °C · ${condition}`;
    document.querySelector("#weather-rain").textContent =
      precipitation === null ? "Keine Angabe" : `${precipitation} %`;
    weatherStatus.textContent = "Vorhersage zum Start des nächsten Community-Runs.";
    weatherData.hidden = false;
  } catch (error) {
    console.error("Die Wettervorhersage konnte nicht geladen werden.", error);
    weatherStatus.textContent =
      "Die Vorhersage ist gerade nicht verfügbar. Bitte versuch es später noch einmal.";
  }
}

loadWeather();
