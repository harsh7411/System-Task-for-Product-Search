const { Op } = require("sequelize");
const db = require("../models");


const searchProduct = async (req, res) => {
    try {
        const { handle, category, brand, minRating, maxRating, minPrice, maxPrice, optionName, optionValue, page = 1, limit = 10 } = req.query;
        const filters = {};
        if (handle) filters.handle = { [Op.like]: `%${handle}%` };

        const include = [
            { model: db.Category, where: category ? { name: { [Op.like]: `%${category}%` } } : undefined },
            { model: db.Brand, where: brand ? { name: { [Op.like]: `%${brand}%` } } : undefined },
            { model: db.Review, where: (minRating || maxRating) ? { name: { [Op.between]: [minRating || 0, maxRating || 5] } } : undefined },
            {
                model: db.ProductVariant,
                where: (minPrice || maxPrice) ? { price: { [Op.between]: [minPrice || 0, maxPrice || 999999] } } : undefined,
                include: optionName && optionValue ? [{
                    model: db.ProductVariantOption,
                    where: { name: optionName, value: optionValue }
                }] : []
            }
        ];


        const products = await db.Product.findAndCount({
            where: filters,
            include: include.filter(Boolean),
            offset: (page - 1) * limit,
            limit: parseInt(limit),
        })

        return res.status(200).json({
            total: products.findAndCount,
            page: parseInt(page),
            limit: parseInt(limit),
            data: products.row
        })
    } catch (error) {
        return res.status(400).json({ error: error, message: "Bad request" })
    }
};

module.exports = {
    searchProduct
}