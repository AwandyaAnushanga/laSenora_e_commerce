const Footer = () => {
    return (
        <footer className="bg-[color:var(--color-primary)] text-white pt-12 pb-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h2 className="text-2xl font-serif font-bold text-accent mb-4">La Senora</h2>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Discover elegance and style with our exclusive collection of women's fashion. Designed for the modern lady.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-accent">Shop</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/shop" className="hover:text-white transition">New Arrivals</a></li>
                            <li><a href="/shop?category=dresses" className="hover:text-white transition">Dresses</a></li>
                            <li><a href="/shop?category=tops" className="hover:text-white transition">Tops</a></li>
                            <li><a href="/shop?category=accessories" className="hover:text-white transition">Accessories</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-accent">Support</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
                            <li><a href="/faq" className="hover:text-white transition">FAQs</a></li>
                            <li><a href="/shipping" className="hover:text-white transition">Shipping & Returns</a></li>
                            <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-accent">Newsletter</h3>
                        <p className="text-gray-300 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                            />
                            <button className="px-4 py-2 bg-accent text-primary font-bold rounded hover:bg-white hover:text-primary transition duration-300">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} La Senora. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
