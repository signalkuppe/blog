export const siteTitle = "Signalkuppe";

export const prodSiteUrl = "https://www.signalkuppe.com";

export const siteSlogan = "Parole oltre i 4000m";

export const defaultOgImage = "/images/og-image.jpg";

export const pageTitleSeparator = "-";

export const paypalDonateUrl =
  "https://www.paypal.com/donate/?hosted_button_id=77MXKAB84XP8L";

// localStorage key for the visitor's light/dark override (read pre-paint in
// Layout.astro, written by the Footer theme select).
export const THEME_STORAGE_KEY = "theme";

// localStorage key for the visitor's button-sounds choice ("on" / "off"),
// toggled from the header (see ButtonSounds.astro).
export const SOUND_STORAGE_KEY = "sounds";

export const WEATHER_CONSTANTS = {
  TEMPERATURE_UNIT: "°C",
  HUMIDITY_UNIT: "%",
  WIND_UNIT: "km/h",
  PRESSURE_UNIT: "hPa",
  RAIN_UNIT: "mm",
  RAIN_RATE_UNIT: "mm/h",
  SOLAR_RADIATION_UNIT: "W/m²",
  MIN_LABEL: "Minima",
  MIN_LABEL_ABBR: "Min",
  MAX_LABEL: "Massima",
  MAX_LABEL_ABBR: "Max",
};

export const categories = [
  {
    title: "Alpinismo",
    slug: "alpinismo",
    icon: "Mountain",
  },
  {
    title: "Escursionismo",
    slug: "escursionismo",
    icon: "Hiking",
  },
  {
    title: "Trail",
    slug: "trail",
    icon: "Running",
  },
  {
    title: "Trekking",
    slug: "trekking",
    icon: "Backpack",
  },
  {
    title: "Scialpinismo",
    slug: "scialpinismo",
    icon: "Skiing",
  },
  {
    title: "Viaggi",
    slug: "viaggi",
    icon: "Globe",
  },
];

export const thunderforestApiKey = "f890f7037bd243ee9602a36c56fc6dc2";

/* Basemap: Mapbox Outdoors (same style as the weathermaps project) as
   512px raster tiles for Leaflet, @2x on retina screens. The public pk.
   token comes from PUBLIC_MAPBOX_TOKEN (.env, never committed: the repo
   is public); without it the maps fall back to Thunderforest Outdoors. */
const mapboxToken = import.meta.env.PUBLIC_MAPBOX_TOKEN;

export const mapTiles = mapboxToken
  ? {
      url: `https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/tiles/512/{z}/{x}/{y}{r}?access_token=${mapboxToken}`,
      options: { tileSize: 512, zoomOffset: -1, minZoom: 1, maxZoom: 20 },
    }
  : {
      url: `https://tile.thunderforest.com/outdoors/{z}/{x}/{y}.png?apikey=${thunderforestApiKey}`,
      options: {},
    };

export const newsletterUrl =
  "https://signalkuppe.us17.list-manage.com/subscribe?u=c87438aa22d9c1bffb8b5e482&id=b177d839f1";

export const githubUrl = "https://github.com/signalkuppe";

export const instagramUrl = "https://www.instagram.com/signalkuppe/";

export const stravaUrl = "https://www.strava.com/athletes/9211798";
