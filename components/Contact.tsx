import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  const handleConnect = () => {
    window.open('https://wa.openinapp.co/xg0ig', '_blank');
  };

  return (
    <footer id="contact" className="relative pt-32 pb-10 bg-surface overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-bold mb-8"
          >
            Ready to <span className="text-primary">Explode</span> Your Growth?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mb-12"
          >
            Don't let your brand fade into the background. DM us to scale your presence and become the authority in your niche.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <Button 
              onClick={handleConnect}
              className="px-12 py-5 text-lg"
            >
              Connect with Growzenic
            </Button>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold font-display">Growzenic</div>
          
          <div className="flex gap-6">
            <a href="https://www.instagram.com/growzenic.in?igsh=MTd1Y3d6dmN6aTlsOQ==" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all hover:scale-110">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all hover:scale-110">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all hover:scale-110">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all hover:scale-110">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-gray-500 text-sm">
            © 2024 Growzenic. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};