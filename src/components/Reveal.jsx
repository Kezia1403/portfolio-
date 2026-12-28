import { motion } from 'framer-motion';
const offsets = { up: { y: 24 }, left: { x: -60 }, right: { x: 60 }, pop: { scale: 0.85 } };
export default function Reveal({ children, delay = 0, className, from = 'up' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, ...offsets[from] }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}
