import React from 'react';

import { motion } from 'framer-motion';
import { m } from '@/paraglide/messages.js';
import { Link } from '@tanstack/react-router';
import { Rocket, Code } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { HomeModel } from './home-model';

const transition = { duration: 1, ease: [0.25, 0.1, 0.25, 1] };
const variants = {
  hidden: { filter: 'blur(10px)', transform: 'translateY(20%)', opacity: 0 },
  visible: { filter: 'blur(0)', transform: 'translateY(0)', opacity: 1 }
};

export function HomeHero() {
  return (
    <section id='hero' className='grid gap-8 md:grid-cols-2'>
      <motion.div
        className='space-y-6 md:space-y-12'
        initial='hidden'
        whileInView='visible'
        transition={{ staggerChildren: 0.04 }}>
        <motion.h1
          className='text-2xl tracking-widest md:text-4xl'
          transition={transition}
          variants={variants}>
          Bayu Aprio Pamungkas
        </motion.h1>

        <motion.h2
          className='text-6xl font-black md:text-8xl'
          transition={transition}
          variants={variants}>
          Full-Stack Developer
        </motion.h2>

        <motion.p
          className='text-muted-foreground md:text-xl'
          transition={transition}
          variants={variants}>
          {m['home_hero.tagline']()}
        </motion.p>

        <div className='flex gap-4'>
          <motion.div transition={transition} variants={variants}>
            <Button className='rounded-full' asChild>
              <Link to='/contact'>
                <Rocket />
                {m['home_hero.contact_cta']()}
              </Link>
            </Button>
          </motion.div>

          <motion.div transition={transition} variants={variants}>
            <Button variant='outline' className='rounded-full' asChild>
              <Link to='/projects'>
                <Code />
                {m['home_hero.projects_cta']()}
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <HomeModel />
    </section>
  );
}
