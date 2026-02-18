import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CreatePost from "./pages/CreatePost/CreatePost";
import Feed from "./pages/Feed/Feed";
import { useState } from "react";

const App = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ96en76tc6_5RwaLXYqEXg0KtfN972AwAzJQ&s",
      caption: "Beautiful scenery",
    },
  ]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<CreatePost />} />
        <Route
          path="/feed"
          element={<Feed posts={posts} setPosts={setPosts} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
