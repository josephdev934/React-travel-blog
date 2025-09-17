import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import Home from './Home';
import Post from './Post';
import Edit from './Edit';
import PostPage from './PostPage';
import About from './About';
import Missing from './Missing';
import { Routes, Route,useNavigate } from 'react-router-dom';
import { useState, useEffect, } from 'react';
import api from './api/post';


function App() {
  const [posts, setPosts] = useState([]);
  const [search, setsearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [postTitle, setPostTitle] = useState('');
  const [postImgURL, setPostImgURL] = useState('');
  const [postBody, setPostBody] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editImgURL, setEditImgURL] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get('/posts');
        setPosts(response.data);
      } catch (err) {
        if (err.response) {
          // Not in the 200 response range
          console.log(err.response.data);
          console.log(err.response.status);
          console.log(err.response.headers);
        } else{
          console.log(`Error: ${err.message}`)
        }
      }
    }

    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();
  const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
  const datetime = new Date().toLocaleString();
  const newPost = {
    id,
    title: postTitle,
    datetime,
    imgURL: postImgURL,
    body: postBody
  };
  try {
    const response = await api.post('/posts', newPost);
    const allPosts = [...posts, response.data];
    setPosts(allPosts);
    setPostTitle('');
    setPostBody('');
    setPostImgURL('');
    navigate('/');
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
};


 // in handleEdit inside App.js
const handleEdit = async (id) => {
  const datetime = new Date().toLocaleString();
  const updatedPost = {
    id,
    title: editTitle,
    imgURL: editImgURL,
    body: editBody,
    datetime,
  };
  console.log('📤 Sending PUT request:', updatedPost); // <--- add this

  try {
    const response = await api.put(`/posts/${id}`, updatedPost);
    console.log('✅ PUT response', response.data); // <--- add this
    setPosts(posts.map(post => post.id === id ? response.data : post));
    setEditTitle('');
    setEditBody('');
    setEditImgURL('');
    navigate(`/post/${id}`);
  } catch (err) {
    console.log(`❌ Error: ${err.message}`);
  }
};




  const handleDelete = async (id) => {
    try{
        await api.delete(`/posts/${id}`)
        const postsList = posts.filter(post => post.id !== id);
        setPosts(postsList);
        navigate('/');
    } catch (err) {
      console.log(`Error: ${err.message}`)
    }
  }
  useEffect(() => {
    const filteredResults = posts.filter(post => 
      ((post.body).toLowerCase()).includes(search.toLowerCase()) ||
      ((post.title).toLowerCase()).includes(search.toLowerCase())
    );
    setSearchResults(filteredResults.reverse());
  }, [posts, search]);



  return (
    <div className="App">
      <Header title={'React Blog post'} />
      <Nav search={search} setsearch={setsearch} />
      <Routes>
        <Route path='/' element={<Home posts={searchResults} setPosts={setPosts} />} />
        <Route path='/post' element=
        {<Post
          posts={posts} setPosts={setPosts}
          postTitle={postTitle}
          setPostTitle={setPostTitle}
          postBody={postBody}
          setPostBody={setPostBody}
          postImgURL={postImgURL}
          setPostImgURL={setPostImgURL}
          handleSubmit={handleSubmit}
        />} />
        <Route path='/edit/:id' element={
        <Edit
            posts={posts}
            handleEdit={handleEdit}
            editTitle={editTitle}
            setEditTitle={setEditTitle}
            editBody={editBody}
            setEditBody={setEditBody}
            editImgURL={editImgURL}
            setEditImgURL={setEditImgURL}  
          />}
        />

        <Route path='/post/:id' element={<PostPage posts={posts} handleDelete={handleDelete} />} />
        <Route path='/about' element={<About />} />
        <Route path='*' element={<Missing />} />
      </Routes>
      <Footer />
    
    </div>
  );
}

export default App;
