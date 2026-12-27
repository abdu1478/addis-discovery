import { cn } from "@/lib/cn";
import { Minibus } from "./Minibus";

/** x, y (top), width. Every building stands on the street at y = 800. */
const backBuildings = [
    [0, 610, 90],
    [96, 570, 70],
    [172, 640, 110],
    [288, 590, 64],
    [358, 630, 96],
    [460, 560, 72],
    [538, 620, 90],
    [720, 600, 80],
    [806, 560, 66],
    [878, 625, 90],
    [1090, 590, 78],
    [1262, 575, 84],
    [1352, 630, 100],
    [1458, 585, 70],
    [1534, 615, 80],
] as const;

const frontBuildings = [
    [40, 660, 92],
    [208, 610, 84],
    [380, 680, 104],
    [770, 650, 88],
    [880, 690, 78],
    [1270, 660, 96],
    [1392, 600, 78],
    [1496, 680, 104],
] as const;

const stars = [
    [90, 120],
    [210, 60],
    [330, 170],
    [420, 90],
    [560, 140],
    [640, 50],
    [730, 190],
    [830, 90],
    [930, 150],
    [1040, 60],
    [1130, 180],
    [1230, 100],
    [1330, 210],
    [1420, 70],
    [1530, 150],
    [150, 260],
    [480, 270],
    [780, 290],
    [1180, 290],
    [1480, 280],
] as const;

/** Which windows of a 3 by 4 block come on together, for each of the three groups. */
const litWindows = [
    [0, 5, 7, 10],
    [2, 3, 8],
    [4, 11],
] as const;
const allWindows = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

/** A repeating block of windows. Far lighter to send than drawing each window. */
function WindowPattern({
    id,
    windows,
}: {
    id: string;
    windows: readonly number[];
}) {
    return (
        <pattern id={id} width="54" height="96" patternUnits="userSpaceOnUse">
            {windows.map((i) => (
                <rect
                    key={i}
                    x={5 + (i % 3) * 18}
                    y={6 + Math.floor(i / 3) * 24}
                    width="9"
                    height="12"
                    rx="1.5"
                />
            ))}
        </pattern>
    );
}

/** The front walls again, inset so no window is cut off, filled with a window pattern. */
function Windows({ fill }: { fill: string }) {
    return frontBuildings.map(([x, top, width]) => {
        const columns = Math.floor((width - 12) / 18);
        const rows = Math.floor((790 - top) / 24);
        return (
            <rect
                key={x}
                transform={`translate(${x + 6} ${top + 8})`}
                width={columns * 18}
                height={rows * 24}
                fill={`url(#${fill})`}
            />
        );
    });
}

function Jacaranda({ x, scale = 1 }: { x: number; scale?: number }) {
    return (
        <g transform={`translate(${x} 812) scale(${scale})`}>
            <path
                d="M-7 0 Q-4 -60 -26 -96 L-18 -100 Q-2 -78 0 -70 Q6 -92 24 -108 L30 -102 Q8 -70 8 0 Z"
                fill="#2b2545"
            />
            <g data-bloom-dark fill="#8159f2">
                <circle cx="-38" cy="-118" r="42" />
                <circle cx="40" cy="-122" r="46" />
                <circle cx="0" cy="-158" r="50" />
            </g>
            <g data-bloom-light fill="#bda9ff">
                <circle cx="-48" cy="-130" r="22" />
                <circle cx="-6" cy="-176" r="26" />
                <circle cx="46" cy="-142" r="22" />
            </g>
        </g>
    );
}

interface AddisSkylineProps {
    /** Unique on the page. Names the window patterns. */
    id: string;
    className?: string;
}

/**
 * Addis Ababa from the south: the Entoto hills, Medhane Alem, the bank tower and the light rail.
 * Decorative. Parts carry data attributes so a scene can move and recolor them.
 */
export function AddisSkyline({ id, className }: AddisSkylineProps) {
    return (
        <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            focusable="false"
            className={cn("absolute inset-0 size-full", className)}
        >
            <defs>
                <g fill="#ffffff">
                    <WindowPattern id={`${id}-all`} windows={allWindows} />
                </g>
                <g fill="#ffd36b">
                    {litWindows.map((windows, group) => (
                        <WindowPattern
                            key={group}
                            id={`${id}-${group}`}
                            windows={windows}
                        />
                    ))}
                </g>
            </defs>

            <g data-stars fill="#ffffff" opacity="0">
                {stars.map(([x, y], i) => (
                    <circle key={x} cx={x} cy={y} r={i % 3 === 0 ? 2.6 : 1.7} />
                ))}
            </g>

            <circle data-sun cx="1172" cy="330" r="78" fill="#fff6d6" />

            <g data-depth="0.25">
                <path
                    data-hills-far
                    d="M-60 600 C90 500 210 470 330 492 C450 512 520 430 660 438 C800 446 860 510 980 486 C1120 458 1210 400 1340 446 C1450 484 1560 470 1660 520 V900 H-60 Z"
                    fill="#a99be8"
                />
            </g>
            <g data-depth="0.45">
                <path
                    data-hills-near
                    d="M-60 660 C120 560 300 590 470 566 C640 540 760 600 930 572 C1110 544 1260 548 1400 590 C1500 618 1590 590 1660 610 V900 H-60 Z"
                    fill="#6fa58f"
                />
            </g>

            <g data-depth="0.7">
                <g data-back fill="#8f82c9">
                    {backBuildings.map(([x, y, width]) => (
                        <rect
                            key={x}
                            x={x}
                            y={y}
                            width={width}
                            height={820 - y}
                        />
                    ))}
                    <rect x="494" y="500" width="4" height="62" />
                    <rect x="838" y="496" width="4" height="66" />
                </g>
            </g>

            <g data-depth="1">
                {/* The bank tower */}
                <path
                    data-front
                    d="M972 800 L968 420 L1002 318 L1040 292 V800 Z"
                    fill="#56499a"
                />
                <path
                    data-front-shade
                    d="M1040 292 L1078 352 L1072 800 H1040 Z"
                    fill="#43377f"
                />
                <g
                    data-tower-lines
                    stroke="#ffd36b"
                    strokeWidth="3"
                    opacity="0"
                >
                    <path
                        d="M986 440 V790 M1004 400 V790 M1022 370 V790"
                        fill="none"
                        strokeDasharray="8 14"
                    />
                    <path
                        d="M1052 380 V790 M1064 400 V790"
                        fill="none"
                        strokeDasharray="8 22"
                    />
                </g>
                {/* The round hall and tower of the African Union */}
                <g data-front fill="#56499a">
                    <path d="M1188 800 V440 Q1218 420 1248 440 V800 Z" />
                    <path d="M1070 800 Q1076 722 1140 716 Q1204 722 1210 800 Z" />
                </g>
                {/* Medhane Alem */}
                <g data-front fill="#56499a">
                    <rect x="556" y="700" width="176" height="104" />
                    <rect x="608" y="650" width="72" height="60" />
                    <path d="M602 654 Q602 600 644 594 Q686 600 686 654 Z" />
                    <path d="M558 704 Q558 672 580 668 Q602 672 602 704 Z" />
                    <path d="M686 704 Q686 672 708 668 Q730 672 730 704 Z" />
                    <path d="M641 562 h6 v10 h9 v6 h-9 v20 h-6 v-20 h-9 v-6 h9 Z" />
                    <path d="M578 648 h4 v7 h6 v4 h-6 v12 h-4 v-12 h-6 v-4 h6 Z" />
                    <path d="M706 648 h4 v7 h6 v4 h-6 v12 h-4 v-12 h-6 v-4 h6 Z" />
                </g>
                <g data-lights="1" fill="#ffd36b" opacity="0">
                    {[572, 600, 628, 656, 684, 708].map((x) => (
                        <path key={x} d={`M${x} 790 v-44 q6 -10 12 0 v44 Z`} />
                    ))}
                    <path d="M638 700 v-26 q6 -10 12 0 v26 Z" />
                </g>
                <g data-front fill="#56499a">
                    {frontBuildings.map(([x, y, width]) => (
                        <rect
                            key={x}
                            x={x}
                            y={y}
                            width={width}
                            height={810 - y}
                        />
                    ))}
                </g>
                <g data-windows opacity="0.28">
                    <Windows fill={`${id}-all`} />
                </g>
                {[0, 1, 2].map((group) => (
                    <g
                        key={group}
                        data-lights={group}
                        fill="#ffd36b"
                        opacity="0"
                    >
                        <Windows fill={`${id}-${group}`} />
                    </g>
                ))}
            </g>

            {/* The light rail, on its viaduct */}
            <g data-viaduct fill="#cfc8e3">
                <rect x="-60" y="752" width="1720" height="9" />
                {Array.from({ length: 11 }, (_, i) => (
                    <rect
                        key={i}
                        x={40 + i * 150}
                        y="758"
                        width="12"
                        height="60"
                    />
                ))}
            </g>
            <g data-train transform="translate(1180 0)">
                {[0, 104].map((x) => (
                    <g key={x} transform={`translate(${x} 716)`}>
                        <rect width="100" height="35" rx="9" fill="#ffffff" />
                        <rect y="20" width="100" height="9" fill="#14ae8b" />
                        {[10, 32, 54, 76].map((window) => (
                            <rect
                                key={window}
                                x={window}
                                y="6"
                                width="15"
                                height="11"
                                rx="2"
                                fill="#1a1433"
                            />
                        ))}
                    </g>
                ))}
            </g>

            <rect
                data-street
                x="-60"
                y="812"
                width="1720"
                height="100"
                fill="#3a3162"
            />
            <path
                d="M-60 868 H1660"
                stroke="#ffffff"
                strokeOpacity="0.35"
                strokeWidth="4"
                strokeDasharray="42 34"
            />
            <Jacaranda x={150} scale={1.25} />
            <Jacaranda x={852} scale={0.8} />
            <Jacaranda x={1452} scale={1.35} />
            <g data-bus transform="translate(300 762)">
                <Minibus />
            </g>
        </svg>
    );
}
