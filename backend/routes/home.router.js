const express = require('express');
const upload = require('../middleware/multer');
const { addHomedata, getHomedata, getSingleImage, updateHomedata,deleteHome } = require('../controllers/home.controller')
const homeRouter = express.Router();

homeRouter.get(
    "/", getHomedata
);
homeRouter.post(
    "/", upload.fields([{ name: "topbanner", maxCount: 1 }, { name: "TopCategoriesimages", maxCount: 1 }, { name: "SareesOfIndiabanner", maxCount: 1 }, { name: "TheSareeStoreimages", maxCount: 1 }, { name: "BestsellingSareesbanner", maxCount: 1 }, { name: "AsSeenOnSharkTankvideo", maxCount: 1 }, { name: "ShopByOccasionsimages", maxCount: 1 }, { name: "EthnicStorebanner", maxCount: 1 }, { name: "TrendingNowbanner", maxCount: 1 }]), addHomedata
)
homeRouter.get(
    "/:id", getSingleImage
)
homeRouter.put(
    "/:id", upload.fields([{ name: "topbanner", maxCount: 1 }, { name: "TopCategoriesimages", maxCount: 1 }, { name: "SareesOfIndiabanner", maxCount: 1 }, { name: "TheSareeStoreimages", maxCount: 1 }, { name: "BestsellingSareesbanner", maxCount: 1 }, { name: "AsSeenOnSharkTankvideo", maxCount: 1 }, { name: "ShopByOccasionsimages", maxCount: 1 }, { name: "EthnicStorebanner", maxCount: 1 }, { name: "TrendingNowbanner", maxCount: 1 }]), updateHomedata
)
homeRouter.delete(
    "/:id",deleteHome
)

module.exports = homeRouter;