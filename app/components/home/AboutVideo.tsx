'use client';

import { useCallback, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';

const AboutVideoPlayer = dynamic(() => import('./AboutVideoPlayer'), { ssr: false });

/** The clickable video card (rendered on the server as children) plus its popup player. */
export default function AboutVideo({ videoUrl, className, children }: { videoUrl?: string; className: string; children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    return (
        <>
            <div onClick={() => videoUrl && setOpen(true)} className={className}>
                {children}
            </div>
            {/* Rendered on <body>: inside the section, content-visibility/transform would clip a fixed overlay. */}
            {open && videoUrl && createPortal(<AboutVideoPlayer src={videoUrl} onClose={close} />, document.body)}
        </>
    );
}
