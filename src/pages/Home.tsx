import { Link, useSearchParams } from "react-router-dom";
import blogs from "../data/blogs";

function Home() {
 const [searchParams, setSearchParams] = useSearchParams();
const sort = searchParams.get("sort");

const sortedBlogs = [...blogs].sort((a, b) => {
  const titleA = a.title.toLowerCase();
  const titleB = b.title.toLowerCase();

  if (sort === "desc") {
    if (titleA < titleB) return 1;
    if (titleA > titleB) return -1;
    return 0;
  }
else{
  if (titleA > titleB) return 1;
  if (titleA < titleB) return -1;
  return 0;
}
  
});

  return (
    <div>
      <h1>Blogs</h1>

      <button style={{}} onClick={() => setSearchParams({ sort: "asc" })}>ASC</button>
      <button onClick={() => setSearchParams({ sort: "desc" })}>DESC</button>
      {sortedBlogs.map((blog) => (
        <div key={blog.id}>
          <h3>{blog.title}</h3>
          <Link to={`/blog/${blog.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
