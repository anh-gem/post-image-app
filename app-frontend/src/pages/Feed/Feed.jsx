import React, { useEffect } from "react";
import "./Feed.css";
import axios from "axios";

const Feed = ({ posts, setPosts }) => {
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/posts");
        console.log(res.data);
        setPosts(res.data.posts);
      } catch (error) {
        console.log(error);
      }
    };
    getData();
  }, [setPosts]);
  return (
    <section className="feed-section">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No posts available</h1>
      )}
    </section>
  );
};

export default Feed;
