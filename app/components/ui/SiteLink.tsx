import Link from 'next/link';
import type { ComponentProps } from 'react';

/** Site links open in a new tab, which cannot reuse the current tab's route cache. */
export default function SiteLink({ prefetch = false, ...props }: ComponentProps<typeof Link>) {
    return <Link {...props} prefetch={prefetch} />;
}
