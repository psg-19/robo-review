const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Helper function to extract product ID from Amazon URL
const getProductId = (url) => {
  const regex = /\/dp\/([A-Z0-9]{10})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

// Scraping endpoint
app.get('/api/product', async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      }
    });

    const $ = cheerio.load(data);

    const title = $('#productTitle').text().trim();
    // Try to find price in multiple common selectors
    let price = $('.a-price .a-offscreen').first().text().trim();
    if (!price) {
        price = $('#priceblock_ourprice').text().trim();
    }
     if (!price) {
        price = $('#priceblock_dealprice').text().trim();
    }
    
    // Rating
    const rating = $('#acrPopover').attr('title')?.split(' ')[0] || 'N/A';
    const ratingCount = $('#acrCustomerReviewText').text().trim().split(' ')[0] || '0';

    // Image - try main image or landing image
    let image = $('#landingImage').attr('src');
    if (!image) {
        // Fallback for some layouts
        const dynamicImage = $('#imgTagWrapperId img').attr('src');
        if (dynamicImage) image = dynamicImage;
    }

    if (!title) {
        return res.status(404).json({ error: 'Could not extract product details. Amazon might be blocking the request.' });
    }

    res.json({
      title,
      price,
      rating,
      ratingCount,
      image
    });

  } catch (error) {
    console.error('Error scraping:', error.message);
    res.status(500).json({ error: 'Failed to fetch product data' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
