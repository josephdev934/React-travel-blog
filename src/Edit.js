import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const Edit = ({
  posts,
  handleEdit,
  editBody,
  editImgURL,
  setEditBody,
  editTitle,
  setEditTitle,
  setEditImgURL
}) => {
  const { id } = useParams();
  const post = posts && posts.find(post => post.id.toString() === id);

  useEffect(() => {
    if (post) {
      setEditTitle(post.title);
      setEditImgURL(post.imgURL);
      setEditBody(post.body);
    }
  }, [post, setEditTitle, setEditBody, setEditImgURL]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (post) handleEdit(post.id);
  };

  return (
    <main className="Edit">
      {post && (
        <>
          <h1>Edit Post</h1>
          <form className="newPostForm" onSubmit={onSubmit}>
            <label htmlFor="postTitle">Title:</label>
            <input
              id="postTitle"
              type="text"
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <label htmlFor="postImgURL">Image URL:</label>
            <input
              id="postImgURL"
              type="text"
              required
              value={editImgURL}
              onChange={(e) => setEditImgURL(e.target.value)} 
            />
            <label htmlFor="postBody">Post:</label>
            <textarea
              id="postBody"
              required
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
            />
            <button type="submit">Submit</button> 
          </form>
        </>
      )}
      {!post && (
        <>
          <h2>Post Not Found</h2>
          <p>Well, that's disappointing.</p>
          <p>
            <Link to="/">Visit Our Home Page</Link>
          </p>
        </>
      )}
    </main>
  );
};

export default Edit;
