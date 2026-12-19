# Single Page Webseite for the "freiburg.run Club"

Target Url: https://club.freiburg.run

Content:
* Details for the three community runs:
  * "Late Night Run Club"
  * "freiburg.run Community Run"
  * "Güterbahnhof Run"
  * With route map, meeting point, route details, ...
  * Some nice pictures of the runs
* Details about target audience
* Contact info: WhatsApp, Instagram, Strava, ...
* (in the future): Merch shop

Tech:
* Static website
* CSS framework: https://blades.dev/
* Maps: Leaflet + OSM
* Weather forecast for runs: https://open-meteo.com/

Apache caching is configured in `www/.htaccess` and requires `mod_headers` and
`.htaccess` overrides to be enabled. HTML, CSS, and JavaScript are not cached;
JPEG images are cached for one week. The local Python server does not apply
`.htaccess` rules.

Current page (that sbhould be replaced by the new single page website): https://freiburg.run/community-run/


Examples of other cool pages:
* https://poweredbypasta.de/
* https://runnersclub-bs.de/
* https://rosiruns.de/ 
+ https://sundaymiles-erding.de/

## Event notes

Edit `www/notes.json` to add dated notes to the run cards. The top-level keys
are the run IDs `night`, `community`, and `gueterbahnhof`; each key contains an
array of notes with an ISO date and plain text:

```json
{
  "night": [
    {
      "date": "2026-08-03",
      "text": "Der Late Night Run Club am 3. August entfällt."
    }
  ],
  "community": [],
  "gueterbahnhof": []
}
```

Notes dated today or later are shown on the corresponding card. Past notes are
hidden. The file is included by both `make serve` and `make upload`.
