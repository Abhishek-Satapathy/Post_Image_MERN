const { createPostService, getPostsService } = require('../Services/post.service')


const createPost = async (req, res) => {
    const caption = req.body.caption
    const file = req.file

    if (!caption || !file) {
        return res.status(400).json({
            message: "Caption and image are required"
        })
    }


    const post = await createPostService(file, caption)
    res.status(201).json({
        message: 'Post created successfully',
        post
    })
}

const getPosts = async (req,res) => {
    const posts = await getPostsService();
    res.status(200).json({
        message: 'Post fetched successfully',
        posts
    })
}


module.exports = {
    createPost, getPosts
}
