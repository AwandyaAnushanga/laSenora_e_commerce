import { useState } from 'react';

const CheckoutPage = () => {
    const [step, setStep] = useState(1);

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-serif font-bold text-primary mb-8 text-center">Checkout</h1>

            {/* Simple Stepper */}
            <div className="flex justify-center mb-8">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>1</div>
                <div className="w-16 h-1 bg-gray-200 self-center mx-2"></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>2</div>
                <div className="w-16 h-1 bg-gray-200 self-center mx-2"></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>3</div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm max-w-2xl mx-auto border border-gray-100">
                {step === 1 && (
                    <div>
                        <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                        {/* Form Mockup */}
                        <div className="space-y-4">
                            <input type="text" placeholder="Address" className="w-full border p-2 rounded" />
                            <input type="text" placeholder="City" className="w-full border p-2 rounded" />
                            <input type="text" placeholder="Postal Code" className="w-full border p-2 rounded" />
                            <input type="text" placeholder="Country" className="w-full border p-2 rounded" />
                        </div>
                        <button onClick={() => setStep(2)} className="mt-6 w-full btn-primary bg-primary text-white py-2 rounded">Continue to Payment</button>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                        <div className="space-y-4">
                            <label className="flex items-center space-x-3 p-4 border rounded cursor-pointer">
                                <input type="radio" name="payment" defaultChecked />
                                <span>Credit Card (Stripe)</span>
                            </label>
                            <label className="flex items-center space-x-3 p-4 border rounded cursor-pointer">
                                <input type="radio" name="payment" />
                                <span>Cash on Delivery</span>
                            </label>
                        </div>
                        <div className="flex justify-between mt-6">
                            <button onClick={() => setStep(1)} className="text-gray-500">Back</button>
                            <button onClick={() => setStep(3)} className="btn-primary bg-primary text-white px-6 py-2 rounded">Continue</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="text-center">
                        <h2 className="text-xl font-bold mb-4">Review Order</h2>
                        <p className="mb-4 text-gray-600">Items: $150.00</p>
                        <p className="mb-4 text-gray-600">Shipping: $10.00</p>
                        <p className="mb-6 text-xl font-bold text-primary">Total: $160.00</p>
                        <button className="w-full btn-primary bg-accent text-primary font-bold py-3 rounded">Place Order</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CheckoutPage;
