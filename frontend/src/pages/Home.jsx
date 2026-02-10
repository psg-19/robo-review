import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [url, setUrl] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (url) {
            navigate(`/product?url=${encodeURIComponent(url)}`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Product Search</h1>
                <form onSubmit={handleSearch} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Enter Amazon Product URL"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-200"
                    >
                        Search
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Home;
