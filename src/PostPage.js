import { useParams, Link, useNavigate } from 'react-router-dom';

const PostPage = ({ posts = [], handleDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => String(p.id) === String(id));

  if (!post) {
    return (
      <section className='Edit'>
        <h2>Post not found</h2>
        <p><Link to="/">Return home</Link></p>
      </section>
    );
  }

  return (
    <article className="PostPage">
      <h1>{post.title}</h1>
        <img src={post.imgURL} alt={post.title} />
      <p>{post.body}</p>
      <p><i>{post.date}</i></p>

      <p>
        <Link to={`/edit/${post.id}`}>Edit</Link>
      </p>
      <p>
        <button
          onClick={() => {
            handleDelete(post.id);
            navigate('/');
          }}
        >
          Delete
        </button>
        {' '}
        <Link to="/">Back</Link>
      </p>
    </article>
  );
};

export default PostPage;
