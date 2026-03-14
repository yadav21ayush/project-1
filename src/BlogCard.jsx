import React from 'react';

const BlogCard = ({ blog }) => {
    return (
        <div className="Blog ">
            <div>
                <p>{blog.Year}</p>
            </div>

            <div>
                <img 
                    src={blog.Poster !== 'N/A' ? blog.Poster : 'https://via.placeholder.com/400'} alt={blog.Title} 
                />
            </div>

            <div>
                <span>{blog.Type}</span>
                <h3>
                    <a 
                        href={blog.Link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                        {blog.Title}
                    </a>
                </h3>
            </div>
        </div>
    );
};

export default BlogCard;