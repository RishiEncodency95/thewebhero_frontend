import type { StaticImageData } from 'next/image';
import defaultLogoIcon from '../../public/logoicon.webp';

// The original CMS upload is byte-for-byte identical to public/logoicon.png.
const DEFAULT_CMS_LOGO_ICON = 'https://res.cloudinary.com/srwljslz/image/upload/v1793726943/thewebhero/brand/kmjrojlvkzvxjv9kfxm8.png';

export function homeLogoImage(url?: string): string | StaticImageData {
    const source = url?.trim();
    return !source || source === DEFAULT_CMS_LOGO_ICON || source === '/logoicon.png' || source === '/logoicon.webp'
        ? defaultLogoIcon
        : source;
}

/**
 * Picture chosen in the admin, or the built-in one when the field is empty.
 * The admin picture reuses the built-in picture's width/height so the layout
 * reserves the same space (no shift); CSS sizes it from there.
 */
export function cmsImage(url: string | null | undefined, fallback: StaticImageData): StaticImageData {
    const ok = typeof url === 'string' && /^(https?:\/\/|\/)/.test(url.trim());
    return ok ? { src: url.trim(), width: fallback.width, height: fallback.height } : fallback;
}
