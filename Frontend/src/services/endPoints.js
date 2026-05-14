import api from './api';

export const getPost = async () => {
  try {
    const res = await api.get("/post")
    return res.data;
  } catch (error) {
    console.log(error)
  }
}

export const createPost = async (post) => {
  try {
    const res = await api.post("/post", post);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};