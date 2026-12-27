import { useId } from "react";

const SPOKES = [0, 72, 144, 216, 288] as const;

/**
 * The blue and white minibus taxi, 200 by 100, facing right. Draw it inside an <svg>.
 * `data-body` leans and `data-wheel` turns: see minibus-motion.ts.
 */
export function Minibus() {
    const beam = useId();

    return (
        <g>
            <linearGradient id={beam}>
                <stop offset="0" stopColor="#ffe9a8" />
                <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
            </linearGradient>
            <g data-body>
                <path
                    data-beam
                    d="M190 62 L380 36 L380 100 L190 72 Z"
                    fill={`url(#${beam})`}
                    opacity="0"
                />
                <path
                    d="M8 84 V24 Q8 10 22 10 H142 Q152 10 158 18 L178 46 Q194 50 194 64 V84 Z"
                    fill="#ffffff"
                />
                <path d="M8 50 H181 Q194 52 194 64 V84 H8 Z" fill="#2563d9" />
                <g fill="#1a1433">
                    <rect x="18" y="20" width="32" height="24" rx="4" />
                    <rect x="56" y="20" width="32" height="24" rx="4" />
                    <rect x="94" y="20" width="32" height="24" rx="4" />
                    <path d="M133 20 H143 Q148 20 151 24 L165 44 H133 Z" />
                    {/* Wheel arches */}
                    <path d="M27 84 A19 19 0 0 1 65 84 Z" />
                    <path d="M133 84 A19 19 0 0 1 171 84 Z" />
                </g>
                <g data-cabin fill="#ffd36b" opacity="0">
                    <rect x="18" y="20" width="32" height="24" rx="4" />
                    <rect x="56" y="20" width="32" height="24" rx="4" />
                    <rect x="94" y="20" width="32" height="24" rx="4" />
                </g>
                <path d="M91 50 V84" stroke="#1a4bb0" strokeWidth="2" />
                <rect
                    x="184"
                    y="60"
                    width="10"
                    height="9"
                    rx="3"
                    fill="#ffe9a8"
                />
                <rect
                    x="8"
                    y="58"
                    width="5"
                    height="12"
                    rx="2"
                    fill="#f0525f"
                />
            </g>
            {[46, 152].map((x) => (
                <g key={x} transform={`translate(${x} 84)`}>
                    <g data-wheel>
                        <circle r="16" fill="#110c26" />
                        <circle r="9" fill="#cfc8e3" />
                        {SPOKES.map((angle) => (
                            <path
                                key={angle}
                                d="M0 -3 V-8"
                                transform={`rotate(${angle})`}
                                stroke="#4b4168"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                        ))}
                    </g>
                </g>
            ))}
        </g>
    );
}

/** The same minibus from above, 104 by 40, centred on 0,0 and facing right. For roads drawn like a map. */
export function MinibusTop() {
    const beam = useId();

    return (
        <g>
            <linearGradient id={beam}>
                <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.7" />
                <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
            </linearGradient>
            <path
                d="M48 -16 L112 -25 V-1 L48 -8 Z M48 16 L112 25 V1 L48 8 Z"
                fill={`url(#${beam})`}
            />
            {/* Mirrors */}
            <path
                d="M30 -23 h6 v46 h-6 Z"
                fill="#110c26"
                stroke="#110c26"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <rect
                x="-52"
                y="-20"
                width="104"
                height="40"
                rx="9"
                fill="#2563d9"
            />
            <rect
                x="-48"
                y="-16"
                width="76"
                height="32"
                rx="5"
                fill="#ffffff"
            />
            {/* Windscreen and back window */}
            <path
                d="M28 -15 L38 -17 Q42 0 38 17 L28 15 Q31 0 28 -15 Z"
                fill="#1a1433"
            />
            <rect x="-50" y="-12" width="4" height="24" rx="2" fill="#1a1433" />
            {/* Roof rack */}
            <path
                d="M-38 -10 H16 M-38 10 H16 M-32 -10 V10 M-18 -10 V10 M-4 -10 V10 M10 -10 V10"
                fill="none"
                stroke="#a9a1c4"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <rect
                x="-30"
                y="-8"
                width="17"
                height="13"
                rx="2.5"
                fill="#ffb224"
            />
            <rect
                x="-11"
                y="-5"
                width="13"
                height="12"
                rx="2.5"
                fill="#0f7259"
            />
            <path
                d="M48 -16 V-10 M48 10 V16"
                stroke="#ffe9a8"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <path
                d="M-50 -17 V-14 M-50 14 V17"
                stroke="#f0525f"
                strokeWidth="3"
                strokeLinecap="round"
            />
        </g>
    );
}
