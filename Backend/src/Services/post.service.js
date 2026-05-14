const postModel = require('../Models/post.model')
const imagekit = require('../Config/imagekit')

const createPostService = async (file, caption) => {

    // upload image to imagekit
    const uploadImage = await imagekit.upload({
        file: file.buffer.toString("base64"),
        fileName: file.originalname,
        folder: "posts"
    })

    // save in mongodb
    const post = await postModel.create({
        image: uploadImage.url,
        caption: caption
    })

    return post
}


const getPostsService = async () => {
    const posts = await postModel.find({})
    return posts;
}

module.exports = { createPostService, getPostsService };