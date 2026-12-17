import {
  Camera,
  Map as MapLibreMap,
  type CameraRef,
  type MapProps,
} from '@maplibre/maplibre-react-native';
import type { ReactNode, Ref } from 'react';
import { StyleSheet } from 'react-native';
import { useCSSVariable } from 'uniwind';

import { defaultViewState, entlangMapStyle } from './map-style';

type EntlangMapProps = {
  /** Sources, layers and markers drawn on the map, e.g. a route line. */
  children?: ReactNode;
  /** Keeps the required OpenStreetMap attribution clear of overlays. */
  attributionPosition?: MapProps['attributionPosition'];
  /** Moves the map, e.g. `fitBounds` to show a route. A map has one camera. */
  cameraRef?: Ref<CameraRef>;
};

/**
 * Full-size map in the Entlang style, starting at the default view.
 * Screens place their cards on top and add route layers as children.
 */
export function EntlangMap({
  children,
  attributionPosition,
  cameraRef,
}: EntlangMapProps) {
  const tint = useCSSVariable('--color-entlang-forest');

  return (
    <MapLibreMap
      style={styles.map}
      mapStyle={entlangMapStyle}
      logo={false}
      compass={false}
      touchPitch={false}
      touchRotate={false}
      attributionPosition={attributionPosition}
      tintColor={typeof tint === 'string' ? tint : undefined}
    >
      <Camera ref={cameraRef} initialViewState={defaultViewState} />
      {children}
    </MapLibreMap>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
});
