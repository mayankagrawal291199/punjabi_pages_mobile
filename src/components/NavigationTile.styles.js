import {StyleSheet} from 'react-native';

const borderRatio = 0.02;
const screenWidthRatio = 0.25;
const imageSizeRatio = 0.2;

export const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  outerTile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerTile: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#f5f5f5',
  },
  overlayView: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 8,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  tileText: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '500',
  },
  debugText: {
    fontSize: 8,
    color: 'red',
    textAlign: 'center',
    marginTop: 2,
  },
});

export {borderRatio, screenWidthRatio, imageSizeRatio};
