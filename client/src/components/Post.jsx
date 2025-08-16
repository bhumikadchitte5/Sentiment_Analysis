import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Post.css'; // Create or merge styles here

const PostAndCommentManager = () => {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [uploadMsg, setUploadMsg] = useState('');
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState('');
  const [file, setFile] = useState(null);

  // Fetch existing posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        setPosts(res.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      }
    };
    fetchPosts();
  }, []);

  // Add new post
  const handleAddPost = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/add-post', { title });
      setMessage('✅ Post added successfully!');
      setTitle('');
      // Re-fetch posts to update dropdown
      const res = await axios.get('http://localhost:5000/api/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
      setMessage('❌ Error adding post.');
    }
  };

  // Upload comments
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedPost || !file) return;

    const formData = new FormData();
    formData.append('postId', selectedPost);
    formData.append('file', file);

    try {
      await axios.post('http://localhost:5000/api/upload-comments', formData);
      setUploadMsg('✅ Comments uploaded successfully!');
      setFile(null);
    } catch (err) {
      console.error(err);
      setUploadMsg('❌ Failed to upload comments.');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div>
        <h2>Add New Post</h2>
        <form onSubmit={handleAddPost}>
          <input
            type="text"
            value={title}
            placeholder="Add Post title"
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <button type="submit">Add Post</button>
        </form>
        {message && <p className="message">{message}</p>}
        </div>
        <div>
        <h2>Upload Comments</h2>
        <form onSubmit={handleUpload} encType="multipart/form-data">
          <select
            value={selectedPost}
            onChange={(e) => setSelectedPost(e.target.value)}
            required
          >
            <option value="">Select Post</option>
            {posts.map((post) => (
              <option key={post._id} value={post._id}>{post.title}</option>
            ))}
          </select>
          <input
            type="file"
            accept=".txt,.csv"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
          <button type="submit">Upload</button>
        </form>
        {uploadMsg && <p className="message">{uploadMsg}</p>}
      
        </div>
      </div>
    </div>
  );
};

export default PostAndCommentManager;
