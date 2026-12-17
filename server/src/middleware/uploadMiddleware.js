const fs = require('fs');
const path = require('path');
const multer = require('multer');

const uploadDir = process.env.NODE_ENV === 'test' && process.env.TEST_UPLOAD_DIR
  ? process.env.TEST_UPLOAD_DIR
  : path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    cb(null, `${base || 'file'}-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
  },
});

function fileFilter(req, file, cb) {
  const types = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
    '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif' };
  if (file.fieldname === 'floorPlan') types['.pdf'] = 'application/pdf';
  // Allow images everywhere, plus PDFs for floor plans.
  if (types[path.extname(file.originalname).toLowerCase()] === file.mimetype) {
    return cb(null, true);
  }
  return cb(Object.assign(new Error('Unsupported file format or extension'), { status: 400 }));
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB per file
});

/** Property images (up to 10) + optional floor plan. */
const uploadPropertyImages = upload.fields([
  { name: 'images', maxCount: 10 },
  { name: 'floorPlan', maxCount: 1 },
]);

/** Single avatar/profile image. */
const uploadAvatar = upload.single('avatar');

/** Convert multer results in req.files to `/uploads/...` public paths. */
function filesToPaths(files, field) {
  if (!files || !files[field]) return [];
  return files[field].map((f) => `/uploads/${f.filename}`);
}

function singleFileToPath(file) {
  return file ? `/uploads/${file.filename}` : undefined;
}

module.exports = { upload, uploadPropertyImages, uploadAvatar, filesToPaths, singleFileToPath, uploadDir };
