import { PALETTES } from './palettes.js';
import {
  headShapes,
  ears,
  hair,
  eyebrows,
  eyes,
  noses,
  mouths,
  facialHair,
  accessories,
  outfits,
} from './portraitParts.js';
import { backgrounds } from './backgrounds.js';
import { poses } from './poses.js';
import { props } from './props.js';
import { filters, stamps } from './styles.js';

export const cartoonArtPack = {
  meta: {
    id: 'default_cartoon_v1',
    name: 'Satirical Editorial Cartoon Pack',
    version: '1.0.0',
  },
  palettes: PALETTES,
  headShapes,
  ears,
  hair,
  eyebrows,
  eyes,
  noses,
  mouths,
  facialHair,
  accessories,
  outfits,
  backgrounds,
  poses,
  props,
  filters,
  stamps,
};
