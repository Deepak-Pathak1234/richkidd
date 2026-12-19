import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  gold:
    'bg-[#C6A15B] text-[#080808] border border-[#C6A15B] hover:bg-[#D9B878] hover:border-[#D9B878]',
  outline:
    'bg-transparent text-[#F2EBDD] border border-[#C6A15B]/45 hover:border-[#C6A15B] hover:bg-[#C6A15B]/10 hover:text-[#F2EBDD]',
  ghost:
    'bg-transparent text-[#F2EBDD]/80 border border-transparent hover:text-[#C6A15B]',
};

export function LuxuryButton({
  children,
  to,
  href,
  onClick,
  variant = 'outline',
  className = '',
  type = 'button',
  disabled = false,
  icon: Icon,
}) {
  const baseClasses = `inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.24em] font-medium transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.outline} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon className="h-3.5 w-3.5 stroke-[1.75]" />}
    </>
  );

  if (to) {
    return (
      <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.985 }} className="inline-block">
        <Link to={to} className={baseClasses}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} whileHover={{ y: -1 }} whileTap={{ scale: 0.985 }} className={baseClasses}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
