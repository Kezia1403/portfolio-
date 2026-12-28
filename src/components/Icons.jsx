export { Download, Mail, Menu, X, ArrowUp, ArrowUpRight, Moon, Sun } from 'lucide-react';
// Brand marks are drawn here because current Lucide releases do not ship them.
const Svg = ({ size = 18, children, ...p }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>{children}</svg>;
export const Github = (p) => <Svg {...p}><path d="M9 19c-5 1.5-5-2.500-7-3m14 6v-3.900a3.400 3.400 0 0 0-.9-2.600c3.100-.3 6.400-1.500 6.400-7A5.400 5.400 0 0 0 20 4.800 5 5 0 0 0 19.900 1S18.700.7 16 2.500a13.400 13.400 0 0 0-7 0C6.300.7 5.100 1 5.100 1A5 5 0 0 0 5 4.800a5.400 5.400 0 0 0-1.500 3.700c0 5.400 3.300 6.600 6.400 7a3.400 3.400 0 0 0-.9 2.600V22" /></Svg>;
export const Linkedin = (p) => <Svg {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></Svg>;
