import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype.startsWith("image/") ||
    file.mimetype.startsWith("video/")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only image and video files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    files: 6,
    fileSize: 50 * 1024 * 1024,
  },
});

export const productMediaUpload = upload.fields([
  { name: "images", maxCount: 4 },
  { name: "videos", maxCount: 2 },
]);