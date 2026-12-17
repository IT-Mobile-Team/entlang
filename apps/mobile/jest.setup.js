const { jest } = require('@jest/globals');

// Metro processes this stylesheet in the app; Jest only tests rendering and behavior.
jest.mock('./global.css', () => ({}));

// Without Metro, Uniwind has no theme. Components fall back to their defaults.
jest.mock('uniwind', () => ({
  useCSSVariable: (name) =>
    Array.isArray(name) ? name.map(() => undefined) : undefined,
}));

// MapLibre is a native view that Jest can't render. Screens still render their
// cards over the map; verify the map itself in a development build.
jest.mock('@maplibre/maplibre-react-native', () => ({
  Map: ({ children }) => children ?? null,
  Camera: () => null,
}));
