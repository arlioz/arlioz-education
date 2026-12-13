/** Image dimensions are the intrinsic sizes of the files in /public/images. */
export const media = {
  logo: { src: '/images/logo-arlioz.webp', width: 900, height: 1000 },
  // Optimised images are cached for a year under their URL: when a photo changes,
  // give the file a new name (-v2, -v3…) or visitors keep the old one.
  team: {
    guy: { src: '/images/team/guy-v2.webp', width: 1122, height: 1122 },
  },
} as const;

/**
 * Logos drawn by `components/ui/BrandLogo.tsx`: single-tone masks (alpha only, 120 px
 * high) shown in the text colour; `w`/`h` give the ratio. `withName` writes the name next
 * to a symbol-only logo; no `src` means a text wordmark. Files from arlioz-website.
 */
export interface TrustLogo {
  name: string;
  src?: string;
  w?: number;
  h?: number;
  withName?: boolean;
}

/** Schools where Guy has taught (Teacher section). */
export const schoolLogos: TrustLogo[] = [
  { name: 'HELHa', src: '/images/logos/helha.webp', w: 340, h: 120 },
  { name: 'EICPN', src: '/images/logos/eicpn.webp', w: 138, h: 120 },
];
