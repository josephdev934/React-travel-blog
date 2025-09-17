import { Link } from "react-router-dom";
const Feed = ({ post }) => {    
    return (
        <section className="Feed">
            {post && 
            <>
            <img src={post?.imgURL} alt={post?.title} />
            <h2><Link to={`/post/${post.id}`}>{post.title}</Link></h2>
            <p>{post.body}</p>
            <p><i>{post.date}</i></p>
            </>
    }{!post && <p>No posts to display</p>}
        </section>
    )
}
export default Feed;