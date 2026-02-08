import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs";


function BlogDetails() {
const { id } = useParams();
const blog = blogs.find(b => b.id === id);


if (!blog) return <h2>Blog not found</h2>;


return (
<div>
<h1>{blog.title}</h1>
<p>{blog.content}</p>


<Link to={`/author/${blog.authorId}`}>
More from {blog.authorName}
</Link>
</div>
);
}


export default BlogDetails;