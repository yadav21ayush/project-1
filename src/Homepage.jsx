import react from 'react';
import './App.css';
import { useState, useEffect } from 'react';
import search from './search.svg';
import BlogCard from './BlogCard';
import blogData from './blogData.json';
import Navbar from './Navbar';

const Homepage = () => {
    const [blogs, setBlogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const searchBlogs = (title) => {
        const filtered = blogData.filter((blog) =>
            blog.Title.toLowerCase().includes(title.toLowerCase())
        );
        setBlogs(filtered);
    };

    useEffect(() => {
        searchBlogs('');  
    }, []);

    return (
      <>
       <div>
      <Navbar />
       </div>
        <div className="app">
            <h1>Mama ke nuske  </h1>
            <h3>Range of knowledge and inspiration</h3>

            <div className="search">
                <input 
                    placeholder="Search for blogs"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <img 
                    src={search} 
                    alt="Search" 
                    onClick={() => searchBlogs(searchTerm)} 
                />
            </div >

            {
                blogs?.length > 0 ? (
                    <div className="container"> 
                        {blogs.map((blog) => (
                            <BlogCard blog={blog} />
                        ))}
                    </div>
                ) : (
                    <div className="empty">
                        <h1>No blog found</h1>
                    </div>
                )
            }
        </div>
        </>
    );
};

export default Homepage;