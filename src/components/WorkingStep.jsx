import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../utilis/animationVariants';
import workProgressImg from '../assets/work-proceess.webp'; // Import image

const WorkingStep = () => {
  return (
    <div
      className='relative bg-cover bg-center py-12'
      style={{ backgroundImage: `url(${workProgressImg})` }}
    >
      <div className='absolute inset-0 bg-heroBg bg-opacity-90'></div>
      <div className='relative container mx-auto px-8 py-20'>
        {/* Animated Title and Description */}
        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.7 }}
          className='text-center text-white mb-20'
        >
          <h2 className='text-3xl font-bold mb-4'>How It Works</h2>
          <p className='text-lg md:w-1/2 mx-auto'>
            Our approach is simple and focused on your well-being. Just follow the steps to begin your journey towards emotional and mental wellness.
          </p>
        </motion.div>

        <div className='flex flex-col md:w-4/5 mx-auto md:flex-row gap-8'>
          {/* Step 1 */}
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.7 }}
            className='relative bg-white text-center rounded-lg p-6 flex-1'
          >
            <div className='absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white size-14 rounded-full flex items-center justify-center text-xl font-bold'>
              1
            </div>
            <h3 className='text-lg font-medium mt-8'>Fill a Form</h3>
            <p className='my-2'>
              Tell us a bit about yourself and the kind of support you're seeking — it's quick, confidential, and easy to start.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.7 }}
            className='relative bg-white text-center rounded-lg p-6 flex-1'
          >
            <div className='absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white size-14 rounded-full flex items-center justify-center text-xl font-bold'>
              2
            </div>
            <h3 className='text-lg font-medium mt-8'>Get Matched</h3>
            <p className='my-2'>
              Based on your needs, we’ll connect you with a professional therapist or counselor best suited to help you.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: false, amount: 0.7 }}
            className='relative bg-white text-center rounded-lg p-6 flex-1'
          >
            <div className='absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white size-14 rounded-full flex items-center justify-center text-xl font-bold'>
              3
            </div>
            <h3 className='text-lg font-medium mt-8'>Schedule a Session</h3>
            <p className='my-2'>
              Choose a convenient time to begin your healing journey. Online and in-person sessions available.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WorkingStep;
