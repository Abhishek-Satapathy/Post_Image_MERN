const { createPost,getPosts } = require('../Controllers/post.controller')
const express = require('express')
const multer = require('multer');
const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage()
})
router.post('/', upload.single("image"), createPost);
router.get('/', getPosts);


module.exports = router;