

const Post = ({ posts = [], setPosts, postTitle, setPostTitle, postBody, setPostBody, postImgURL, setPostImgURL,handleSubmit }) => {
   

   
    return (
       <form onSubmit={handleSubmit} className="PostForm">
        <label htmlFor="postTitle">Title:</label>
        <input 
            id="postTitle"
            type="text"
            required
            value={postTitle}  
            onChange={(e) => setPostTitle(e.target.value)}
        />
        <label htmlFor="postImgURL">Image URL:</label>
        <input  
            id="postImgURL"
            type="text"
            required
            value={postImgURL}         
            onChange={(e) => setPostImgURL(e.target.value)}
        />
        <label htmlFor="postBody">Body:</label>
        <textarea 
            id="postBody"
            required       
            value={postBody}   
            onChange={(e) => setPostBody(e.target.value)}
        />
        <button type="submit" >Submit</button>

       </form>  
    )
}
export default Post;