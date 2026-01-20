const ShopPage = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-serif font-bold text-primary mb-8 text-center">Shop All</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <div className="hidden md:block col-span-1">
                    <h3 className="font-bold text-lg mb-4">Filters</h3>
                    <div className="space-y-2">
                        <div className="flex items-center"><input type="checkbox" className="mr-2" /> Dresses</div>
                        <div className="flex items-center"><input type="checkbox" className="mr-2" /> Tops</div>
                        <div className="flex items-center"><input type="checkbox" className="mr-2" /> Skirts</div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="col-span-1 md:col-span-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
                                <div className="h-80 bg-gray-100 flex items-center justify-center">Product Image</div>
                                <div className="p-4">
                                    <h3 className="font-serif font-bold text-lg text-primary">Floral Summer Dress</h3>
                                    <p className="text-gray-500 text-sm mb-2">Dresses</p>
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-text">$120.00</span>
                                        <button className="text-primary hover:text-accent"><span className="text-sm font-semibold">Add to Cart</span></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
