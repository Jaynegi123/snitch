import express from "express";
import multer from "multer";
import {
  auththenticate,
  auththenticateuser,
} from "../middlewares/authmiddleware.js";
import {
  createproduct,
  getsellerproduct,
  getallproducts,
  getproductdetail,
  Addproductvarient,
  getlikeproduct,
  searchproduct,
} from "../controllers/productscontroller.js";
import createproductvalidator from "../validator/productvalidator.js";
import { getMe } from "../controllers/authcontroller.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 7,
  },
});

// Accepts up to 7 files under the "images" field key.
// With upload.array, req.files is an ARRAY, which is what the createproduct controller expects.
const uploadProductMedia = upload.array("images", 7);

router.post(
  "/",
  uploadProductMedia,
  auththenticate,
  createproductvalidator,
  createproduct,
);
router.get("/seller", auththenticate, getsellerproduct);
router.get("/me", auththenticateuser, getMe);
router.get("/", getallproducts);
router.get("/detail/:id", getproductdetail);
router.post(
  "/:productId/varients",
  auththenticate,
  upload.array("images", 7),
  Addproductvarient,
);
router.get("/like/:productId/:varientId", auththenticateuser, getlikeproduct);
router.get("/search", searchproduct);
router.get("/search/:productname", searchproduct);

export default router;
