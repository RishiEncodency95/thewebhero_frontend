import styles from './ProcessMotion.module.css';

export default function ProcessConnector({ animated }: { animated: boolean }) {
    return (
        <div className={`${styles.track} pointer-events-none absolute top-6 hidden h-2 lg:block`} aria-hidden="true">
            <svg className="h-full w-full" viewBox="0 0 100 8" preserveAspectRatio="none" fill="none">
                <path d="M0 4H100" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
                {animated && (
                    <path d="M0 4H100" className={`${styles.trackPulse} text-violet-600`} pathLength="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                )}
            </svg>
        </div>
    );
}
