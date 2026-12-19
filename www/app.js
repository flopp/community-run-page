const weatherLocation = [47.9918, 7.87989];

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
    { 
      id: "night-map",
      track: nightTrack,
      color: "#264b37",
      start: [47.991570, 7.879941],
      start_desc: "Sandfangbrücke an der Dreisam"
    },
    { 
      id: "community-map",
      track: communityTrack,
      color: "#bd673d",
      start: [47.991570, 7.879941],
      start_desc: "Sandfangbrücke an der Dreisam"
    },
    {
      id: "gueterbahnhof-map",
      color: "#bd673d",
      start: [48.013116, 7.847621],
      start_desc: "Eugen-Martin-Straße 14 (gegenüber Siemens)"
    },
  ].forEach(({ id, track, color, start, start_desc }) => {
    const routeMap = L.map(id).setView(start, 14);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(routeMap);

    const marker = L.circleMarker(start, {
      radius: 5,
      color: "#fffefa",
      weight: 2,
      fillColor: color,
      fillOpacity: 1,
    }).addTo(routeMap);

    marker.bindPopup("<strong>Treffpunkt</strong><br>" + start_desc);
    
    if (track) {
      const route = decodeTrack(track);
      const line = L.polyline(route, { color, weight: 4 }).addTo(routeMap);
      routeMap.fitBounds(line.getBounds().extend(start || route[0]), { padding: [10, 10] });
    }
  });
} else {
  document.querySelectorAll(".run-map").forEach((routeMap) => {
    routeMap.textContent = "Die interaktive Streckenkarte konnte nicht geladen werden.";
  });
}

const runs = [
  { id: "night", name: "Late Night Run Club", weekday: 1, hour: 20, minute: 30 },
  { id: "community", name: "freiburg.run Community Run", weekday: 4, hour: 19, minute: 0 },
  { id: "gueterbahnhof", name: "Güterbahnhof Lauftreff", weekday: 5, hour: 19, minute: 0 },
];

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

function getNextRunOccurrence(run) {
  const now = getBerlinDateParts(new Date());
  const today = weekdayNumbers[now.weekday];

  let daysAhead = (run.weekday - today + 7) % 7;
  const hasPassedToday =
    daysAhead === 0 &&
    (Number(now.hour) > run.hour ||
      (Number(now.hour) === run.hour && Number(now.minute) >= run.minute));

  if (hasPassedToday) daysAhead = 7;

  const date = new Date(Date.UTC(Number(now.year), Number(now.month) - 1, Number(now.day)));
  date.setUTCDate(date.getUTCDate() + daysAhead);

  // Formatted: "Montag, 01.01.2024, 19:00 Uhr"
  const weekdays = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const weekday = weekdays[date.getUTCDay()];
  const dateFormatted = `${weekday}, ${String(date.getUTCDate()).padStart(2, "0")}.${String(date.getUTCMonth() + 1).padStart(2, "0")}.${date.getUTCFullYear()}, ${String(run.hour).padStart(2, "0")}:${String(run.minute).padStart(2, "0")} Uhr`;
  return { dateFormatted: dateFormatted, date: date.toISOString().slice(0, 10) };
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

function setWeatherText(run, date, text) {
  const element = document.querySelector(`#weather-${run.id}`);
  if (element) {
    const label = element.querySelector(".weather-label");
    const data = element.querySelector(".weather-data");
    if (label) label.textContent = `Wettervorhersage für ${date}`;
    if (data) data.textContent = text;
  }
}

async function loadWeather() {
  const params = new URLSearchParams({
    latitude: String(weatherLocation[0]),
    longitude: String(weatherLocation[1]),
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

    runs.forEach((run) => {
      const next = getNextRunOccurrence(run);
      const forecastIndex = forecast.hourly.time.indexOf(
        `${next.date}T${String(run.hour).padStart(2, "0")}:00`,
      );

      if (forecastIndex === -1) {
        setWeatherText(run, next.dateFormatted, "Keine Wettervorhersage verfügbar");
        return;
      }

      const temperature = Math.round(forecast.hourly.temperature_2m[forecastIndex]);
      const precipitation = forecast.hourly.precipitation_probability[forecastIndex];
      const condition = describeWeather(forecast.hourly.weather_code[forecastIndex]);
      const rain =
        precipitation === null ? "Regenrisiko unbekannt" : `${precipitation} % Regenrisiko`;

      setWeatherText(run, next.dateFormatted, `${condition} · ${temperature} °C · ${rain}`);
    });
  } catch (error) {
    console.error("Die Wettervorhersage konnte nicht geladen werden.", error);
    runs.forEach((run) => {
      setWeatherText(run, "den nächsten Termin", "Wettervorhersage gerade nicht verfügbar");
    });
  }
}

loadWeather();

function isValidNoteDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function formatNoteDate(value) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function getBerlinToday() {
  const now = getBerlinDateParts(new Date());
  return `${now.year}-${now.month}-${now.day}`;
}

function renderNotes(run, notes, today) {
  const card = document.querySelector(`.run-card[data-run="${run.id}"]`);
  const container = card ? card.querySelector(".run-notes") : null;
  if (!container) return;

  container.replaceChildren();
  const currentNotes = notes
    .filter((note) => note.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (currentNotes.length === 0) {
    container.hidden = true;
    return;
  }

  const heading = document.createElement("strong");
  heading.textContent = "Aktuelle Hinweise";
  const list = document.createElement("ul");

  currentNotes.forEach((note) => {
    const item = document.createElement("li");
    const date = document.createElement("time");
    date.dateTime = note.date;
    date.textContent = formatNoteDate(note.date);
    item.append(date, document.createTextNode(`: ${note.text}`));
    list.append(item);
  });

  container.append(heading, list);
  container.hidden = false;
}

async function loadNotes() {
  const today = getBerlinToday();

  try {
    const response = await fetch("notes.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`notes.json returned ${response.status}`);
    }

    const notesByRun = await response.json();
    if (
      !notesByRun ||
      typeof notesByRun !== "object" ||
      Array.isArray(notesByRun)
    ) {
      throw new Error("notes.json must contain an object");
    }

    runs.forEach((run) => {
      const notes = notesByRun[run.id] ?? [];
      if (!Array.isArray(notes)) {
        console.error(`Notes for ${run.id} must be an array.`);
        renderNotes(run, [], today);
        return;
      }

      const validNotes = notes.filter((note, index) => {
        const valid =
          note &&
          typeof note === "object" &&
          !Array.isArray(note) &&
          typeof note.date === "string" &&
          isValidNoteDate(note.date) &&
          typeof note.text === "string" &&
          note.text.trim().length > 0;

        if (!valid) {
          console.error(`Invalid note ${index} for ${run.id}.`);
        }
        return valid;
      });

      renderNotes(
        run,
        validNotes.map((note) => ({
          date: note.date,
          text: note.text.trim(),
        })),
        today,
      );
    });
  } catch (error) {
    console.error("Die Hinweise konnten nicht geladen werden.", error);
    runs.forEach((run) => renderNotes(run, [], today));
  }
}

loadNotes();

document.querySelectorAll(".unfold-button").forEach((button) => {
  const content = document.getElementById(button.getAttribute("aria-controls"));

  if (!content) {
    console.error("Der Inhalt für den Aufklapp-Button konnte nicht gefunden werden.");
    return;
  }

  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.textContent = expanded ? "Mehr anzeigen" : "Weniger anzeigen";
    content.classList.toggle("is-expanded", !expanded);
  });
});

// COUNTER
const visitorHistory = document.querySelector("#visitor-count-history");
if (visitorHistory) {
  const counterReadOnlyStorageKey = "counter-read-only";
  let counterReadOnly = false;
  try {
    counterReadOnly = window.localStorage.getItem(counterReadOnlyStorageKey) === "true";
  } catch (error) {
    console.warn("Besucherzähler konnte den lokalen Speicher nicht lesen.", error);
  }

  if (window.location.hash === "#count") {
    alert("ACTIVATE visitor counter.");
    counterReadOnly = false;
  } else if (window.location.hash === "#nocount") {
    alert("DEACTIVATE visitor counter.");
    counterReadOnly = true;
  }
  try {
    window.localStorage.setItem(counterReadOnlyStorageKey, String(counterReadOnly));
  } catch (error) {
    console.warn("Besucherzähler konnte den lokalen Speicher nicht schreiben.", error);
  }


  const counterUrl = counterReadOnly ? "counter.php?readOnly=1" : "counter.php";
  fetch(counterUrl, { cache: "no-store" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Besucherzähler konnte nicht geladen werden (HTTP ${response.status}).`);
      }
      return response.json();
    })
    .then((counts) => {
      if (!Array.isArray(counts.dailyCounts) ||
        counts.dailyCounts.some((day) =>
          !day || !Number.isSafeInteger(day.count) || day.count < 0
        )) {
        throw new Error("Der Besucherzähler hat eine ungültige Antwort geliefert.");
      }

      visitorHistory.textContent = counts.dailyCounts.map(({ count }) => count).join(" ");
    })
    .catch((error) => {
      console.error(error);
      visitorHistory.textContent = "nicht verfügbar";
    });
}