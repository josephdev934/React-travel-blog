import Feed from "./Feed";

const Home = ({posts}) => {
    const truncate = (text, n = 25) =>
        text && text.length > n ? text.slice(0, n) + '...' : text || '';

    return (
        <main className="Home">
            <div className="home-grid">
                {posts.map((post) => (
                <Feed
                    key={post.id}
                    post={{ ...post, body: truncate(post.body, 25) }}
                />
            ))}
            </div>
            
        </main>
    )
}
export default Home;