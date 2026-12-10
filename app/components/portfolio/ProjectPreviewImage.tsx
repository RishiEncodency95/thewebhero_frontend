'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Loader2 } from 'lucide-react';

interface ProjectPreviewImageProps {
    src: string | StaticImageData;
    alt: string;
    sizes: string;
    className: string;
}

export default function ProjectPreviewImage({ src, alt, sizes, className }: ProjectPreviewImageProps) {
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

    return (
        <>
            {status !== 'error' && (
                <Image
                    src={src}
                    alt={alt}
                    sizes={sizes}
                    fill
                    loading="eager"
                    className={className}
                    onLoad={() => setStatus('ready')}
                    onError={() => setStatus('error')}
                />
            )}
            {status !== 'ready' && (
                <div role="status" className="pointer-events-none absolute inset-0 z-10 grid place-items-center text-sm font-medium text-white">
                    {status === 'loading' ? (
                        <>
                            <Loader2 aria-hidden="true" className="h-7 w-7 motion-safe:animate-spin" />
                            <span className="sr-only">Loading image</span>
                        </>
                    ) : 'Image could not be loaded.'}
                </div>
            )}
        </>
    );
}
