import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs";


function Author() {
const { authorId } = useParams();
const authorBlogs = blogs.filter(b => b.authorId === authorId);


if (authorBlogs.length === 0) return <h2>No blogs found</h2>;


return (
<div>
<h1>Author Blogs</h1>


{authorBlogs.map(blog => (
<div key={blog.id}>
<h3>{blog.title}</h3>
<Link to={`/blog/${blog.id}`}>Read</Link>
</div>
))}
</div>
);
}

export default Author