const MOCK_SERVER_URL = "http://localhost:3000";

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Failed to fetch posts (status ${response.status})`);
    }
    return await response.json();
  } catch (err) {
    console.error("getAllPosts error:", err);
    return [];
  }
};

export const getPostDetails = async (postId) => {
  try {
    const [postRes, commentsRes] = await Promise.all([
      fetch(`${MOCK_SERVER_URL}/posts/${postId}`),
      fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`),
    ]);

    if (!postRes.ok) {
      throw new Error(`Failed to fetch post ${postId} (status ${postRes.status})`);
    }
    if (!commentsRes.ok) {
      throw new Error(
        `Failed to fetch comments for post ${postId} (status ${commentsRes.status})`
      );
    }

    const postData = await postRes.json();
    const commentsData = await commentsRes.json();
    return { post: postData, comments: commentsData };
  } catch (err) {
    console.error("getPostDetails error:", err);
    return { post: null, comments: [] };
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create post (status ${response.status})`);
    }
  } catch (err) {
    console.error("createNewPost error:", err);
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData),
    });
    if (!response.ok) {
      throw new Error(
        `Failed to create comment on post ${postId} (status ${response.status})`
      );
    }
  } catch (err) {
    console.error("createNewComment error:", err);
  }
};
