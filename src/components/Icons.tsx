import type { SVGProps } from "react";

const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" } as const;
type P = SVGProps<SVGSVGElement> & { size?: number };
const svg = (size: number, rest: SVGProps<SVGSVGElement>) => ({ width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, ...base, ...rest });

export const IconSearch = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>;
export const IconClose = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><path d="M5 5l14 14M19 5L5 19" /></svg>;
export const IconMenu = ({ size = 22, ...r }: P) => <svg {...svg(size, r)}><path d="M3 8h18M3 16h18" /></svg>;
export const IconArrow = ({ size = 18, ...r }: P) => <svg {...svg(size, r)}><path d="M4 12h15M14 6l6 6-6 6" /></svg>;
export const IconPhone = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" /></svg>;
export const IconMail = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></svg>;
export const IconPin = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
export const IconClock = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
export const IconChat = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><path d="M4 20l1.4-4.2A8 8 0 1112 20a8 8 0 01-3.8-1L4 20z" /></svg>;
export const IconAlert = ({ size = 16, ...r }: P) => <svg {...svg(size, r)}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></svg>;
export const IconCheck = ({ size = 20, ...r }: P) => <svg {...svg(size, r)}><path d="M4 12.5l5 5L20 6.5" /></svg>;

/** Line icons for "Why choose Cinexphere". */
export const IconListen = (r: P) => <svg {...svg(r.size ?? 32, r)}><path d="M6 15v-3a6 6 0 0112 0v3" /><rect x="4" y="14" width="4" height="6" rx="1" /><rect x="16" y="14" width="4" height="6" rx="1" /></svg>;
export const IconSeal = (r: P) => <svg {...svg(r.size ?? 32, r)}><circle cx="12" cy="10" r="6" /><path d="M9.5 10l1.8 1.8L15 8.2M8.5 15l-1.5 6 5-2.5 5 2.5-1.5-6" /></svg>;
export const IconTools = (r: P) => <svg {...svg(r.size ?? 32, r)}><path d="M14.5 6.5a4 4 0 005 5l-8.5 8.5a2.1 2.1 0 01-3-3l8.5-8.5a4 4 0 00-2-2z" /><path d="M4 4l4 4M3 7l4-4" /></svg>;
export const IconWave = (r: P) => <svg {...svg(r.size ?? 32, r)}><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0" /></svg>;
export const IconDoc = (r: P) => <svg {...svg(r.size ?? 32, r)}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></svg>;
export const IconSupport = (r: P) => <svg {...svg(r.size ?? 32, r)}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.5" /><path d="M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5" /></svg>;
export const IconBond = (r: P) => <svg {...svg(r.size ?? 32, r)}><circle cx="9" cy="12" r="5" /><circle cx="15" cy="12" r="5" /></svg>;
