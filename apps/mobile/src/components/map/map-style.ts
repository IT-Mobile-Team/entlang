import type {
  InitialViewState,
  LayerSpecification,
  StyleSpecification,
} from '@maplibre/maplibre-react-native';

// OpenFreeMap's Positron style (https://tiles.openfreemap.org/styles/positron),
// stored here so we can recolor it. Tiles, fonts and icons still load from
// tiles.openfreemap.org; to use another tile server, change the URLs in
// openfreemap-positron.json.
import positron from './openfreemap-positron.json';

// Native map styles can't read the CSS theme, so the hex values repeat the
// Entlang colors from global.css where one fits.
const colors = {
  land: '#e9efec', // entlang-platinum
  green: '#c6e4cd',
  water: '#c9e4e6', // entlang-water
  building: '#dfe6e2',
  road: '#ffffff',
  roadCasing: '#d6dfdb',
  rail: '#d0d8d4',
  label: '#6e7572', // entlang-text-muted
  placeLabel: '#2c4f52', // entlang-forest
  halo: '#ffffff',
};

const roadLabel = {
  'text-color': colors.label,
  'text-halo-color': colors.halo,
};
const placeLabel = {
  'text-color': colors.placeLabel,
  'text-halo-color': colors.halo,
};

// Positron draws residential areas over parks, and road number shields add
// noise next to the app's own cards, so these layers are left out.
const hiddenLayers = new Set([
  'landuse_residential',
  'highway-shield-non-us',
  'highway-shield-us-interstate',
  'road_shield_us',
]);

// Paint properties that replace Positron's grays, by layer id.
const paintOverrides: Record<string, Record<string, unknown>> = {
  background: { 'background-color': colors.land },
  park: { 'fill-color': colors.green },
  landcover_wood: { 'fill-color': colors.green },
  water: { 'fill-color': colors.water },
  waterway: { 'line-color': colors.water },
  building: {
    'fill-color': colors.building,
    'fill-outline-color': colors.roadCasing,
  },
  highway_path: { 'line-color': colors.road, 'line-opacity': 1 },
  highway_minor: { 'line-color': colors.road, 'line-opacity': 1 },
  highway_major_casing: { 'line-color': colors.roadCasing },
  highway_major_inner: { 'line-color': colors.road },
  highway_motorway_casing: { 'line-color': colors.roadCasing },
  highway_motorway_bridge_casing: { 'line-color': colors.roadCasing },
  tunnel_motorway_casing: { 'line-color': colors.roadCasing },
  railway: { 'line-color': colors.rail },
  railway_transit: { 'line-color': colors.rail },
  railway_service: { 'line-color': colors.rail },
  'highway-name-path': roadLabel,
  'highway-name-minor': roadLabel,
  'highway-name-major': roadLabel,
  waterway_line_label: roadLabel,
  water_name_line_label: roadLabel,
  water_name_point_label: roadLabel,
  label_other: placeLabel,
  label_village: placeLabel,
  label_town: placeLabel,
  label_city: placeLabel,
  label_city_capital: placeLabel,
  label_state: placeLabel,
  label_country_1: placeLabel,
  label_country_2: placeLabel,
  label_country_3: placeLabel,
};

// Positron only colors large parks. This adds city parks, meadows and lawns
// (OpenMapTiles landcover class "grass"), drawn right after Positron's parks.
const grassLayer: LayerSpecification = {
  id: 'entlang_landcover_grass',
  type: 'fill',
  source: 'openmaptiles',
  'source-layer': 'landcover',
  filter: ['==', ['get', 'class'], 'grass'],
  paint: { 'fill-color': colors.green },
};

const baseStyle = positron as StyleSpecification;

/** The light Entlang map style: OpenFreeMap Positron in the app's colors. */
export const entlangMapStyle: StyleSpecification = {
  ...baseStyle,
  layers: baseStyle.layers
    .filter((layer) => !hiddenLayers.has(layer.id))
    .flatMap((layer) => {
      const paint = paintOverrides[layer.id];
      const styled = paint
        ? ({
            ...layer,
            paint: { ...layer.paint, ...paint },
          } as LayerSpecification)
        : layer;
      return layer.id === 'park' ? [styled, grassLayer] : [styled];
    }),
};

/** Map view when no location is known: St. Pölten city center. */
export const defaultViewState: InitialViewState = {
  center: [15.6256, 48.2049],
  zoom: 14,
};
