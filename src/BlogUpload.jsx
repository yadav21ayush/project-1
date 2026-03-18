import React, { useState } from 'react';
import Navbar from './Navbar';

const BlogUpload = () => {
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [type, setType] = useState('');
    const [poster, setPoster] = useState('');
    const [link, setLink] = useState('');
    const [content, setContent] = useState('');

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!title || !year || !type || !link) {
            alert('Please fill all required fields (Title, Year, Type, Link)');
            return;
        }

        const newBlog = {
            Title: title,
            Year: year,
            Poster: poster || 'https://via.placeholder.com/400',
            Type: type,
            Link: link,
            Content: content   
        };

        try {

            const response = await fetch('http://localhost:5000/api/blogs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newBlog),
            });

            if (response.ok) {
                alert('✅ Blog uploaded successfully to your backend server!');
                
                setTitle('');
                setYear('');
                setType('');
                setPoster('');
                setLink('');
                setContent('');
            } else {
                alert('❌ Upload failed. Check your backend server.');
            }
        } catch (error) {
            console.error('Upload error:', error);
            alert('❌ Could not connect to backend. Make sure your server is running!');
        }
    };

    return (
        <>
            <div>
                <Navbar />
            </div>
            <div className="app">
                <h1>be a creator</h1>
                <h3>upload here</h3>

                <form onSubmit={handleUpload} className="upload-form">
                    <label>Title</label>
                    <input
                        type="text"
                        placeholder="Enter blog title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <label>Year</label>
                    <input
                        type="text"
                        placeholder="e.g. 2025"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        required
                    />

                    <label>Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        required
                    >
                        <option value="">Select Type</option>
                        <option value="Tutorial">Tutorial</option>
                        <option value="Programming">Programming</option>
                        <option value="Tech News">Tech News</option>
                        <option value="Design">Design</option>
                        <option value="DevOps">DevOps</option>
                        <option value="AI">AI</option>
                    </select>

                    <label>Poster Image URL (optional)</label>
                    <input
                        type="text"
                        placeholder="https://picsum.photos/id/123/400/300"
                        value={poster}
                        onChange={(e) => setPoster(e.target.value)}
                    />

                    <label>Blog Link (full article URL)</label>
                    <input
                        type="text"
                        placeholder="https://yourblog.com/my-post"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        required
                    />

                    <label>Blog Content (write here)</label>
                    <textarea
                        rows="8"
                        placeholder="Write your full blog content here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />

                    <button type="submit" className="upload-button">
                        Upload Blog to Server
                    </button>
                </form>
            </div>
        </>
    );
};

export default BlogUpload;