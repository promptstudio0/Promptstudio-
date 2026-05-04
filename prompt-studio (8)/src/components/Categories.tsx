import { motion } from 'motion/react';
import { Camera, Heart, Users, Car, Moon, Film } from 'lucide-react';

const categories = [
  { id: 1, title: 'Cinematic', icon: Film, bgImg: 'https://picsum.photos/seed/cinematic/800/800' },
  { id: 2, title: 'Luxury Lifestyle', icon: Camera, bgImg: 'https://picsum.photos/seed/luxury/800/800' },
  { id: 3, title: 'Couple Editing', icon: Heart, bgImg: 'https://picsum.photos/seed/couple/800/800' },
  { id: 4, title: 'Anime Style', icon: Users, bgImg: 'https://picsum.photos/seed/anime/800/800' },
  { id: 5, title: 'Car Backgrounds', icon: Car, bgImg: 'https://picsum.photos/seed/car/800/800' },
  { id: 6, title: 'Dark Moody', icon: Moon, bgImg: 'https://picsum.photos/seed/moody/800/800' },
];

export default function Categories() {
  return (
    <section id="categories" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Trending <span className="text-gradient-gold">Styles</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Discover our most popular AI prompt categories. Perfect for TikTok, Instagram Reels, and viral aesthetic edits.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-48 md:h-64 rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.bgImg})` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:from-black/95" />
              
              <a href="#free" className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="glass w-10 h-10 rounded-full flex items-center justify-center mb-3 text-gold-500 border border-gold-500/20 transform translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white tracking-wide transform transition-transform duration-300 group-hover:-translate-y-1">{category.title}</h3>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
