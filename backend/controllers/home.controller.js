const homeModel = require("../models/home.model");

const homeController = {
    addHomedata: async (req, res) => {
        try {
            const { category1 } = req.body;
            const topbanner = req.files?.topbanner?.[0]?.filename;
            const TopCategoriesimages = req.files?.TopCategoriesimages?.[0]?.filename;
            const SareesOfIndiabanner = req.files?.SareesOfIndiabanner?.[0]?.filename;
            const TheSareeStoreimages = req.files?.TheSareeStoreimages?.[0]?.filename;
            const BestsellingSareesbanner = req.files?.BestsellingSareesbanner?.[0]?.filename;
            const AsSeenOnSharkTankvideo = req.files?.AsSeenOnSharkTankvideo?.[0]?.filename;
            const ShopByOccasionsimages = req.files?.ShopByOccasionsimages?.[0]?.filename;
            const EthnicStorebanner = req.files?.EthnicStorebanner?.[0]?.filename;
            const TrendingNowbanner = req.files?.TrendingNowbanner?.[0]?.filename;
            const homeData = new homeModel(
                {
                    category1,
                    topbanner,
                    TopCategoriesimages,
                    SareesOfIndiabanner,
                    TheSareeStoreimages,
                    BestsellingSareesbanner,
                    AsSeenOnSharkTankvideo,
                    ShopByOccasionsimages,
                    EthnicStorebanner,
                    TrendingNowbanner,
                }
            )
            await homeData.save();
            res.status(201).json({ message: "home data added successfully", homeData });
        } catch (err) {
            res.status(500).json({ message: "Internal Server Error", error: err.message })
        }
    },
    getHomedata: async (req, res) => {
        try {
            const { category1 } = req.query;
            const filter = category1 ? { category1 } : {};
            const homeData = await homeModel.find(filter).sort({ createdAt: -1 })
            res.status(200).json({ message: "image Read success", homeData })
        } catch (err) {
            res.status(500).json({ message: "Internal server error", error: err.message })
        }
    },
    getSingleImage: async (req, res) => {
        try {
            const homeData = await homeModel.findById(req.params.id);
            if (!homeData) {
                return res.status(404).json({ message: "Home image not found" });
            }
            res.status(200).json(homeData);
        } catch (err) {
            console.error("Error fetching single image:", err.message);
            res.status(500).json({ message: "Internal server error", error: err.message });
        }
    },
    updateHomedata: async (req, res) => {
        try {
            const { id } = req.params;
            const selectedCategory = req.body.category1;
            const updates = { category1: selectedCategory };
            const allCategories = [
                "topbanner",
                "TopCategoriesimages",
                "SareesOfIndiabanner",
                "TheSareeStoreimages",
                "BestsellingSareesbanner",
                "AsSeenOnSharkTankvideo",
                "ShopByOccasionsimages",
                "EthnicStorebanner",
                "TrendingNowbanner"
            ];

            // ✅ Set only selected category field (if file uploaded)
            if (req.files?.[selectedCategory]?.[0]?.filename) {
                updates[selectedCategory] = req.files[selectedCategory][0].filename;
            }

            // ❌ Unset all other image fields
            const unsetFields = {};
            for (const field of allCategories) {
                if (field !== selectedCategory) {
                    unsetFields[field] = "";
                }
            }
            const updatedData = await homeModel.findByIdAndUpdate(id,
                {
                    $set: updates,
                    $unset: unsetFields
                },
                { new: true }
            );

            if (!updatedData) {
                return res.status(400).json({ message: "Home image not updated" });
            }
            res.status(200).json({ message: "Home image updated successfully", updatedData });
        } catch (err) {
            console.error("Update error:", err);
            res.status(500).json({ message: "Internal Server Error" });
        }
    },

    deleteHome: async (req, res) => {
        try {
            const deleted = await homeModel.findByIdAndDelete(req.params.id);
            if (!deleted) {
                return res.status(400).json({ message: "home image not Deleted" })
            }
            res.json({ message: "Deleted Home Image" })
        } catch (err) {
            res.status(500).json({ message: "Internal server Error" })
        }
    }



}

module.exports = homeController;