const axios = require('axios');
const cheerio = require('cheerio');
const Product = require('../models/product.model');

const YALE_URL = 'https://tiendaonline.yalecolombia.com/collections/bloqueo-y-etiquetado';

async function scrapeYaleProducts() {
    try {
        const { data } = await axios.get(YALE_URL);
        const $ = cheerio.load(data);

        let products = [];

        // Primary selector guess based on modern Shopify themes
        $('.card-wrapper').each((i, el) => {
            const name = $(el).find('.card__heading a').text().trim();
            const priceText = $(el).find('.price__container .price-item').text().trim();
            const productUrlRelative = $(el).find('.card__heading a').attr('href');
            let imageUrl = $(el).find('.card__media img').attr('src');

            if (name && priceText && productUrlRelative) {
                if (imageUrl && !imageUrl.startsWith('http')) {
                    imageUrl = 'https:' + imageUrl;
                }

                const productData = {
                    name,
                    price: priceText.replace(/[^0-9.,]/g, '').trim(),
                    productUrl: `https://tiendaonline.yalecolombia.com${productUrlRelative}`,
                    imageUrl: imageUrl,
                    description: ''
                };
                products.push(productData);
            }
        });

        // Fallback selector for older or different Shopify themes
        if (products.length === 0) {
            console.log('Primary selectors failed. Trying fallback selectors.');
            $('.grid__item').each((i, el) => {
                const name = $(el).find('.product-card__name').text().trim();
                const priceText = $(el).find('.price-item--regular').text().trim();
                const productUrlRelative = $(el).find('a').attr('href');
                let imageUrl = $(el).find('img').attr('src');

                if (name && priceText && productUrlRelative) {
                     if (imageUrl && !imageUrl.startsWith('http')) {
                        imageUrl = 'https:' + imageUrl;
                    }
                    const productData = {
                        name,
                        price: priceText.replace(/[^0-9.,]/g, '').trim(),
                        productUrl: `https://tiendaonline.yalecolombia.com${productUrlRelative}`,
                        imageUrl: imageUrl,
                        description: ''
                    };
                    products.push(productData);
                }
            });
        }

        console.log(`Found ${products.length} products.`);

        if (products.length > 0) {
            for (const product of products) {
                await Product.findOneAndUpdate(
                    { productUrl: product.productUrl },
                    product,
                    { upsert: true, new: true, setDefaultsOnInsert: true }
                );
            }
            console.log('Scraping and database update complete.');
            return { success: true, count: products.length };
        } else {
            console.log('Could not scrape any products. The CSS selectors are likely incorrect.');
            return { success: false, count: 0, message: 'Could not find any products. The CSS selectors may need to be updated.' };
        }

    } catch (error) {
        console.error('Error scraping products:', error);
        return { success: false, error: error.message };
    }
}

module.exports = { scrapeYaleProducts };
