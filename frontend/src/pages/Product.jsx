import { useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Product() {
    const [searchParams] = useSearchParams();
    const productUrl = searchParams.get('url');

    const [productData, setProductData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!productUrl) return;

        const fetchProductData = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://localhost:3000/api/product?url=${encodeURIComponent(productUrl)}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch product data');
                }
                const data = await response.json();
                setProductData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
    }, [productUrl]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-red-500 text-xl font-bold">Error: {error}</div>
            </div>
        );
    }

    if (!productData) return null;

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row">
                {/* Product Image Section */}
                <div className="md:w-1/2 p-8 flex items-center justify-center bg-white">
                    <img
                        src={productData.image || "https://via.placeholder.com/400"}
                        alt={productData.title}
                        className="max-h-96 object-contain hover:scale-105 transition-transform duration-300"
                    />
                </div>

                {/* Product Details Section */}
                <div className="md:w-1/2 p-8 flex flex-col justify-center bg-gray-50 border-l border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 leading-tight">{productData.title}</h2>

                    <div className="flex items-center mb-4">
                        <span className="text-yellow-400 text-xl mr-1">★★★★☆</span>
                        <span className="text-gray-600 text-sm">({productData.ratingCount} ratings)</span>
                    </div>

                    <div className="text-4xl font-bold text-red-600 mb-6">{productData.price}</div>

                    <div className="space-y-3">
                        <a
                            href={productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-full transition duration-200 shadow-md"
                        >
                            View on Amazon
                        </a>
                        <button className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-full transition duration-200 shadow-md">
                            Add to Cart
                        </button>
                    </div>
                    <p className="mt-4 text-xs text-center text-gray-500">
                        Link: {productUrl ? productUrl.substring(0, 50) + "..." : "No URL provided"}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Product;
