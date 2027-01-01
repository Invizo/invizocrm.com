// Every statement about other products and formats of others, with the page it comes from and the day it was read.
// A page uses one with say("key"). The generator lists the sources on that page and warns when they are older than 90 days.
// Read a source again before you change its date.

const SOURCES = {
  atomicPage: ["Atomic CRM for real estate agencies, Marmelab", "https://marmelab.com/atomic-crm/industries/real-estate/", "2027-01-01"],
  atomicCode: ["marmelab/atomic-crm on GitHub", "https://github.com/marmelab/atomic-crm", "2027-01-01"],
  insulaCode: ["InsulaCRM/InsulaCRM on GitHub", "https://github.com/InsulaCRM/InsulaCRM", "2027-01-01"],
  espoPage: ["Real Estate extension, EspoCRM", "https://www.espocrm.com/extensions/real-estate/", "2027-01-01"],
  espoCode: ["espocrm/ext-real-estate on GitHub", "https://github.com/espocrm/ext-real-estate", "2027-01-01"],
  prolinkCode: ["prolinkinfo/RealEstateCRM on GitHub", "https://github.com/prolinkinfo/RealEstateCRM", "2027-01-01"],
  hiveCode: ["Property Hive on GitHub", "https://github.com/propertyhive/WP-Property-Hive", "2027-01-01"],
  hivePrices: ["Property Hive, plans and prices", "https://property-hive.software/wordpress-plugin/pricing/", "2027-01-01"],
  rightmoveFeed: ["Rightmove, automated data feed", "https://www.rightmove.co.uk/adf.html", "2027-01-01"],
  estatesIt: ["Estates IT, Rightmove data feed format, version 7.0 (PDF)", "https://videos.estatesit.com/CMS/Estates-IT-RM-Data-Feed-Format-Specification-V7.0.pdf", "2027-01-01"],
  webdadi: ["Webdadi, BLM import guide", "https://webdadi.atlassian.net/wiki/spaces/PKB/pages/857997313", "2027-01-01"],
  openimmo: ["OpenImmo e.V.", "https://www.openimmo.de/", "2027-01-01"],
  kyeroSpec: ["Kyero import specification, version 3.9.1", "http://feeds.kyero.com/assets/kyero_v3_import_spec.txt", "2027-01-01"],
  kyeroHelp: ["Kyero, XML import", "https://help.kyero.com/estate-agents/xml-import-specification", "2027-01-01"],
  hetzner: ["Hetzner, cloud prices", "https://www.hetzner.com/cloud/cost-optimized", "2027-01-01"],
  digitalocean: ["DigitalOcean, droplet prices", "https://www.digitalocean.com/pricing/droplets", "2027-01-01"],
};

const SAYINGS = {
  "hetzner.4gb": ["€5.99", "hetzner"],
  "hetzner.8gb": ["€8.99", "hetzner"],
  "digitalocean.4gb": ["$24", "digitalocean"],
  "digitalocean.8gb": ["$48", "digitalocean"],

  "atomic.licence": ["MIT", "atomicCode"],
  "atomic.built": ["React and Supabase", "atomicCode"],
  "atomic.release": ["2.2.0, 23 December 2026", "atomicCode"],
  "atomic.tools": ["Make, Node 24 and Docker", "atomicCode"],
  "atomic.template": ["a template with properties, mandates, portal leads, matching, visits and offers", "atomicPage"],
  "atomic.portals": ["An extension to build", "atomicPage"],
  "atomic.lettings": ["An extension to build", "atomicPage"],
  "atomic.valuations": ["An extension to build", "atomicPage"],
  "atomic.messages": ["An extension to build, with email and SMS", "atomicPage"],
  "atomic.commission": ["An extension to build", "atomicPage"],
  "atomic.signature": ["An extension to build", "atomicPage"],
  "atomic.leads": ["Included, by email", "atomicPage"],
  "atomic.matching": ["Included, both ways, with reasons", "atomicPage"],
  "atomic.offers": ["Included, with a deal board", "atomicPage"],
  "atomic.mandates": ["Included, with a numbered register", "atomicPage"],
  "atomic.mcp": ["Included", "atomicPage"],
  "atomic.install": ["Can be installed from the browser", "atomicPage"],
  "atomic.signin": ["SAML 2.0", "atomicPage"],
  "atomic.supabase": ["about $25 a month", "atomicPage"],
  "atomic.setup": ["sells a Setup Week and hosts it for you if you want", "atomicPage"],
  "atomic.demo": ["a French agency", "atomicPage"],

  "insula.licence": ["MIT", "insulaCode"],
  "insula.built": ["Laravel and MySQL", "insulaCode"],
  "insula.release": ["1.1.0, 29 August 2026", "insulaCode"],
  "insula.made": ["wholesaling teams, investors and agencies", "insulaCode"],
  "insula.wholesale": ["Prospecting, Dispositions, Assigned, Closing", "insulaCode"],
  "insula.agent": ["Listing Agreement, Active Listing, Showing, Closing", "insulaCode"],
  "insula.switch": ["the switch does not move your data to the other stages", "insulaCode"],
  "insula.tools": ["Yes: after-repair value, highest offer, list stacking", "insulaCode"],
  "insula.dnc": ["Yes, with calling hours by ZIP code", "insulaCode"],
  "insula.listings": ["Listings, showings and open houses, in the agent mode", "insulaCode"],
  "insula.ai": ["Drafts, lead scores and summaries for the team, with your own key", "insulaCode"],
  "insula.form": ["A web form for leads", "insulaCode"],
  "insula.sms": ["An interface for plugins. The built-in provider only writes to a log", "insulaCode"],
  "insula.sso": ["Through plugins, none is built in", "insulaCode"],
  "insula.languages": ["Seven languages", "insulaCode"],
  "insula.plugins": ["Yes", "insulaCode"],
  "insula.export": ["exports leads, buyers and deals as CSV from each list", "insulaCode"],

  "espo.licence": ["AGPL", "espoPage"],
  "espo.built": ["An extension for EspoCRM", "espoPage"],
  "espo.release": ["1.8.8, 31 December 2026", "espoCode"],
  "espo.has": ["Properties and Requests, matched both ways", "espoPage"],
  "espo.rent": ["Rent is a type of request, with its own markup. Landlords and tenants can be contacts of a property", "espoPage"],
  "espo.map": ["A map, and places as a tree", "espoPage"],
  "espo.mail": ["Sent by the system when you turn it on", "espoPage"],
  "espo.amount": ["worked out from a markup", "espoPage"],
  "espo.api": ["Not named. Its REST API can add homes", "espoPage"],
  "espo.fields": ["new fields can take part in matching", "espoPage"],

  "hive.licence": ["GPL, version 3", "hiveCode"],
  "hive.built": ["A WordPress plugin", "hiveCode"],
  "hive.release": ["2.5.2", "hiveCode"],
  "hive.import": ["Yes, with a paid plan from £199 a year", "hivePrices"],
  "hive.export": ["£299 a year for one site", "hivePrices"],
  "hive.portals": ["Rightmove, Zoopla and OnTheMarket", "hiveCode"],
  "hive.free": ["search, property pages, enquiry forms and a CRM for agencies", "hiveCode"],

  "prolink.licence": ["MIT in the readme, no licence file", "prolinkCode"],
  "prolink.built": ["MongoDB, Express, React, Node", "prolinkCode"],
  "prolink.release": ["No release. Last change 31 January 2025", "prolinkCode"],

  "rightmove.api": ["real-time interface", "rightmoveFeed"],
  "rightmove.newhomes": ["new homes come as files over SFTP", "rightmoveFeed"],
  "blm.old": ["an older Rightmove format", "webdadi"],
  "blm.spec": ["version 7.0 of August 2019", "estatesIt"],

  "openimmo.countries": ["more than ten countries", "openimmo"],
  "openimmo.zip": ["a ZIP file with the pictures, sent by FTP", "openimmo"],
  "openimmo.next": ["JSON over a REST interface, and not compatible with the XML version", "openimmo"],

  "kyero.version": ["3.9.1 of 20 January 2026", "kyeroSpec"],
  "kyero.images": ["up to 50", "kyeroSpec"],
  "kyero.date": ["once a week", "kyeroSpec"],
  "kyero.country": ["Spain", "kyeroSpec"],
};

const DAY = 86_400_000;
/** One page's view of the statements: say() gives the words and remembers the source, list() writes the sources down. */
export const statements = (today = new Date()) => {
  const used = new Set();
  let listed = false;
  const check = (key, source) => {
    const [name, url, read] = SOURCES[source] ?? [];
    if (!name || !/^https?:\/\//.test(url ?? "") || !/^\d{4}-\d\d-\d\d$/.test(read ?? "")) throw new Error(`landing/rivals.mjs: ${key} has no source with an address and a date.`);
    const age = Math.floor((today - new Date(read)) / DAY);
    if (age > 90) console.warn(`landing/rivals.mjs: ${name} was read ${age} days ago. Read it again.`);
  };
  return {
    say: (key) => {
      if (!SAYINGS[key]) throw new Error(`landing/rivals.mjs has no ${key}.`);
      const [words, source] = SAYINGS[key];
      check(key, source);
      used.add(source);
      return words;
    },
    /** A link to a source, for the middle of a sentence. */
    cite: (source, words) => {
      check(source, source);
      used.add(source);
      return `<a href="${SOURCES[source][1]}">${words}</a>`;
    },
    list: () => {
      listed = true;
      const days = [...new Set([...used].map((source) => SOURCES[source][2]))];
      const day = (read) => new Date(read).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      return `<p class="sources"><strong>Sources${days.length === 1 ? `, read on ${day(days[0])}` : ""}:</strong> ${[...used]
        .map((source) => `<a href="${SOURCES[source][1]}">${SOURCES[source][0]}</a>${days.length > 1 ? ` (${day(SOURCES[source][2])})` : ""}`)
        .join(", ")}</p>`;
    },
    done: (path) => {
      if (used.size && !listed) throw new Error(`${path} uses statements about others and does not list their sources.`);
    },
  };
};
