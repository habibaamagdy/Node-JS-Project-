const express = require("express");
const router = express.Router();
const { updateProfile } = require("../controllers/ProfileController");
const verifyToken = require("../middleware/verifyToken");
const multer = require("multer");
const AppError = require("../utils/AppError");

const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    // console.log(req, file, cb);
    // console.log("File", file);
    cb(null, "uploads");
  },
  filename(req,file,cb){
    const ext=file.mimetype.split('/')[1]
     if (ext === "jpeg") ext == "jpg";
    const filename = `user-${Date.now()}.${ext}`;
    cb(null,filename)
  }
});
const filefilter = (req,file,cb)=>{
  const imagetype = file.mimetype.split("/")[0];
  if (imagetype=="image") {
    cb(null,true)
  }
  else {
    return cb(AppError.create("the file must be an image"),false)
  }
}

const upload = multer({ storage: diskStorage , fileFilter :filefilter});

// console.log("ProfileRoutes loaded");
// console.log("verifyToken:", verifyToken);
// console.log("updateProfile:", updateProfile);
// console.log("upload:", upload.single("avatar"));
// router.patch("/profile", verifyToken, upload.single("avatar"), updateProfile);
router.patch("/profile", verifyToken, upload.single("avatar"), updateProfile);

module.exports=router;

