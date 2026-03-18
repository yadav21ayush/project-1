import React from 'react';

const BlogCard = ({ blog }) => {
    const handleClick = () => {
        window.open(blog.Link, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="Blog "
        onClick={handleClick}
            style={{ cursor: 'pointer' }}
            >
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
                <h3> {blog.Title}</h3>
                <button 
                    onClick={(e) => {
                        e.stopPropagation(); 
                        handleClick();
                    }}
                    style={{
                        marginTop: '12px',
                        padding: '10px 18px',
                        backgroundColor: '#76498e',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        width: '100%'
                    }}
                >
                    Read More →
                </button>
            </div>
        </div>
    );
};

export default BlogCard;