"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** The sun's chalk, a little brighter so it still reads next to a button. */
const INK = "rgba(250,250,250,0.55)";

/** Each stroke drawn twice; swapping them redraws it on twos, like the sun. */
const ARROW = [
    "M6 8C30 -2 58 6 52 24 47 38 28 32 34 20 42 6 74 14 96 38",
    "M7 9C31 0 57 5 51 25 46 37 29 33 35 19 43 7 73 16 95 37",
];
const ARROWHEAD = ["M79 38L97 39 93 21", "M80 40L96 38 94 22"];
const RING = [
    "M150 10C96 -1 22 4 9 30 -2 56 62 70 118 67 176 64 208 48 200 28 190 6 120 2 74 9",
    "M148 8C98 1 20 6 10 32 1 55 64 68 120 68 174 66 206 46 199 27 188 8 122 0 72 11",
];

const onTwos = (t: number) => (t < 0.5 ? 0 : 1);
const never = () => () => {};

/**
 * The page's pen has a favourite. It points at Download, and when someone
 * reaches for the browser version instead it circles Download. Windows only:
 * nobody else can run what it's pointing at.
 */
export default function PenNudge({ insisting }: { insisting: boolean }) {
    const reduceMotion = useReducedMotion();
    const onWindows = useSyncExternalStore(
        never,
        () => /Windows/.test(navigator.userAgent),
        () => false,
    );
    if (!onWindows) return null;

    const stroke = {
        stroke: INK,
        strokeWidth: 2.25,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        vectorEffect: "non-scaling-stroke",
    } as const;
    const redraw = (frames: string[]) => (reduceMotion ? {} : { d: [...frames, frames[0]] });
    const wobble = { duration: 0.6, ease: onTwos, repeat: Infinity } as const;
    const draw = (duration: number, delay = 0) =>
        reduceMotion ? { duration: 0 } : { duration, delay, ease: [0.35, 0.75, 0.3, 1] as const };

    return (
        <span aria-hidden className="pointer-events-none absolute inset-0 z-10">
            <svg
                className="absolute hidden sm:block"
                style={{ right: "calc(100% + 10px)", top: -22, width: 104, height: 46, overflow: "visible" }}
                viewBox="0 0 104 46"
                fill="none"
            >
                {[ARROW, ARROWHEAD].map((frames, index) => (
                    <motion.path
                        key={frames[0]}
                        {...stroke}
                        d={frames[0]}
                        initial={{ pathLength: 0, opacity: 0, d: frames[0] }}
                        animate={{ pathLength: 1, opacity: 1, ...redraw(frames) }}
                        transition={{
                            pathLength: draw(index ? 0.2 : 0.7, index ? 1.6 : 0.95),
                            opacity: { duration: 0, delay: reduceMotion ? 0 : index ? 1.6 : 0.95 },
                            d: wobble,
                        }}
                    />
                ))}
            </svg>
            <svg
                className="absolute"
                style={{ left: -16, top: -13, width: "calc(100% + 32px)", height: "calc(100% + 26px)", overflow: "visible" }}
                viewBox="0 0 210 72"
                preserveAspectRatio="none"
                fill="none"
            >
                <motion.path
                    {...stroke}
                    d={RING[0]}
                    initial={{ pathLength: 0, opacity: 0, d: RING[0] }}
                    animate={{ pathLength: insisting ? 1 : 0, opacity: insisting ? 1 : 0, ...redraw(RING) }}
                    transition={{
                        pathLength: draw(insisting ? 0.45 : 0.2),
                        opacity: { duration: insisting ? 0 : 0.2 },
                        d: wobble,
                    }}
                />
            </svg>
        </span>
    );
}
