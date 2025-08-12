import React, { useState } from 'react';
import axios from 'axios';

export default function CreatePostForm() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    console.log(`${name}: ${value}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3001/create_post", formData);
      console.log("Post created:", response.data);

      // Optional: Reset form after submit
      setFormData({ title: '', content: '', author: '' });
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  return (
    <div>
      <h2>---------------Create post --------------</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          type='text'
          name='title'
          value={formData.title}
          onChange={handleChange}
        />
        <br /><br /><br />

        <label>Content:</label>
        <textarea
          name='content'
          value={formData.content}
          onChange={handleChange}
        />
        <br /><br /><br />

        <label>Author:</label>
        <input
          type='text'
          name='author'
          value={formData.author}
          onChange={handleChange}
        />
        <br /><br /><br />

        <button type='submit'>Submit</button>
      </form>
    </div>
  );
}
