/** The blue and white minibus taxi, 200 by 100, facing right. Draw it inside an <svg>. */
export function Minibus() {
    return (
        <g>
            <path
                data-beam
                d="M192 62 L330 44 L330 98 L192 74 Z"
                fill="#ffe9a8"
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
            </g>
            <g data-cabin fill="#ffd36b" opacity="0">
                <rect x="18" y="20" width="32" height="24" rx="4" />
                <rect x="56" y="20" width="32" height="24" rx="4" />
                <rect x="94" y="20" width="32" height="24" rx="4" />
            </g>
            <path d="M91 50 V84" stroke="#1a4bb0" strokeWidth="2" />
            <rect x="184" y="60" width="10" height="9" rx="3" fill="#ffe9a8" />
            <rect x="8" y="58" width="5" height="12" rx="2" fill="#f0525f" />
            {[46, 152].map((x) => (
                <g key={x}>
                    <circle cx={x} cy="84" r="16" fill="#110c26" />
                    <circle cx={x} cy="84" r="7" fill="#cfc8e3" />
                </g>
            ))}
        </g>
    );
}
