import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <motion.div
        className="spinner-ring"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
      <motion.span
        className="loading-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        Loading...
      </motion.span>
    </div>
  );
};

export default LoadingSpinner;
