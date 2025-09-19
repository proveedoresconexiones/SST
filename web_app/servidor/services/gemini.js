const { GoogleGenerativeAI } = require('@google/generative-ai');
const Product = require('../models/product.model');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Initialize the Gemini AI model
// Make sure to have GEMINI_API_KEY in your .env file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

// Helper function to convert local file to generative part
function fileToGenerativePart(filePath, mimeType) {
    return {
        inlineData: {
            data: Buffer.from(fs.readFileSync(filePath)).toString("base64"),
            mimeType
        },
    };
}

async function analyzeImageAndRecommendProducts(imagePath, mimeType) {
    try {
        const prompt = `
            Analyze the following image of an industrial environment.
            Your task is to identify all potential energy sources or equipment that require lockout/tagout procedures
            according to general safety standards.

            For each identified risk, provide:
            1. A brief 'description' of the risk (e.g., "Uncovered circuit breaker panel").
            2. A generic 'deviceType' needed for lockout (e.g., "Circuit Breaker Lockout", "Valve Lockout", "Padlock", "Electrical Plug Lockout", "Gate Valve Lockout").

            Return the result as a single, minified JSON object with a key "risks", which is an array of objects.
            Example: {"risks":[{"description":"A red valve handle that is not secured.","deviceType":"Gate Valve Lockout"},{"description":"An electrical panel that is closed but not locked.","deviceType":"Padlock"}]}

            If no risks are found, return an empty risks array: {"risks":[]}
        `;

        const imagePart = fileToGenerativePart(imagePath, mimeType);

        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        // Clean up the text to get a valid JSON string
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const analysisResult = JSON.parse(jsonString);

        const risks = analysisResult.risks || [];
        let recommendedProducts = [];

        if (risks.length > 0) {
            const allProducts = await Product.find();
            for (const risk of risks) {
                const deviceType = risk.deviceType.toLowerCase().split(' ')[0]; // Use first word for broader matching
                for (const product of allProducts) {
                    const productName = product.name.toLowerCase();
                    if (productName.includes(deviceType)) {
                        if (!recommendedProducts.some(p => p._id.equals(product._id))) {
                            recommendedProducts.push(product);
                        }
                    }
                }
            }
        }

        return {
            success: true,
            risks: risks.map(r => r.description).join('\\n'),
            recommendations: recommendedProducts.map(p => p._id)
        };

    } catch (error) {
        console.error('Error analyzing image with Gemini:', error);
        return { success: false, error: error.message };
    }
}

module.exports = { analyzeImageAndRecommendProducts };
