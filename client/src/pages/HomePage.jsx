import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Suspend } from 'react';
import Hero3D from '../components/3d/HeroScene'; // Import 3D Component

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3
        }
    }
};

const HomePage = () => {
    const { scrollY } = useScroll();

    // Parallax effect for 3D container (subtle move)
    const yHero = useTransform(scrollY, [0, 1000], [0, 200]);

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] bg-gray-900 overflow-hidden">
                {/* 3D Background */}
                <motion.div style={{ y: yHero }} className="absolute inset-0 z-0">
                    <Hero3D /> {/* Replaced Static Image with 3D Canvas */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent pointer-events-none"></div>
                </motion.div>

                {/* Content */}
                <div className="relative z-10 h-full flex items-center justify-center text-center px-4 pointer-events-none"> {/* content pointer-events-none to let 3D be interactive if needed, but buttons need pointer-events-auto */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto pointer-events-auto -translate-y-5"
                    >
                        <motion.span
                            variants={fadeInUp}
                            className="inline-block text-accent uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-semibold mt-2"
                        >
                            Est. 2024
                        </motion.span>
                        <motion.h1
                            variants={fadeInUp}
                            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-8"
                        >
                            Girlish <span className="italic text-accent/90">Luxury</span>
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-lg md:text-xl text-gray-200 font-light tracking-wide max-w-lg mx-auto mb-70 leading-relaxed"
                        >
                            Curated elegance for the modern woman. Discover a collection where style meets sophistication.
                        </motion.p>
                        <motion.div variants={fadeInUp} className="mt-8">
                            <Link
                                to="/shop"
                                className="inline-block bg-white text-primary px-10 py-4 font-sans text-sm uppercase tracking-widest font-bold hover:bg-accent hover:text-white transition-all duration-500 ease-out transform hover:-translate-y-1 shadow-2xl"
                            >
                                Shop The Collection
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-24 bg-white relative z-20"> {/* z-20 to cover 3D parallax if overlap */}
                <div className="container mx-auto px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Curated Essentials</h2>
                        <div className="w-16 h-0.5 bg-accent mx-auto"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {[
                            { title: 'Dresses', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Tops', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Accessories', img: 'https://images.unsplash.com/photo-1511556820780-d612a425f029?auto=format&fit=crop&q=80&w=800' }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                viewport={{ once: true }}
                                className="group cursor-pointer"
                            >
                                <div className="relative overflow-hidden aspect-[3/4] mb-6 shadow-sm">
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                                    />
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-serif text-gray-900 mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                                    <span className="text-xs font-bold text-accent uppercase tracking-widest border-b border-transparent group-hover:border-accent transition-all pb-1">View Products</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
