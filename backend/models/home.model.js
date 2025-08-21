const mongoose = require('mongoose');

const homeModel = new mongoose.Schema(
    {
        topbanner: { type: String },
        TopCategoriesimages: { type: String },
        SareesOfIndiabanner: { type: String },
        TheSareeStoreimages: { type: String },
        BestsellingSareesbanner: { type: String },
        AsSeenOnSharkTankvideo: { type: String },
        ShopByOccasionsimages: { type: String },
        EthnicStorebanner: { type: String },
        TrendingNowbanner: { type: String },

        category1: {
            type: String,
            required: true,
            enum: [
                "topbanner",
                "TopCategoriesimages",
                "SareesOfIndiabanner",
                "TheSareeStoreimages",
                "BestsellingSareesbanner",
                "AsSeenOnSharkTankvideo",
                "ShopByOccasionsimages",
                "EthnicStorebanner",
                "TrendingNowbanner",
            ],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("home", homeModel);
