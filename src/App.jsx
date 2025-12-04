import { useState, useEffect } from 'react';

import axios from 'axios';

import Card from './components/Card';
import Form from './components/Form';

function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading ] = useState(false);
 const [postToEdit, setPostToEdit] = useState(null);
  const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'
  // read fetch axios.get and get when app mounted
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${POSTS_URL}?_limit=5`);
        setPosts(response.data);
      } catch (err) {
        console.log(err);
        setError("Posts failed to load.")
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // create / save new(or edited) post with axios.post/.patch
  // below could be replaced by postData since postData has title and body which matches.
  // {
  //   title: postData.title,
  //   body: postData.body,
  // }
  const handleSavePost = async (postData, postId) => {

        try {
          // patch/edit
          if(postId){
            console.log(postId); // 2 (as expected)
            const response = await axios.patch(
            `${POSTS_URL}/${postId}`,
            postData);
            // look for the post that matche id
            // spread the post and then add response.data
            setPosts(posts.map((post) => post.id === postId ? {...post, ...response.data} : post));
          } else {
            // regular save/post
            const response = await axios.post(`${POSTS_URL}`, postData);
            setPosts([{...response.data, id: Date.now()}, ...posts]);
          }
          setPostToEdit(null);
      } catch (err) {
        console.log(err);
        setError(postId ? "Changes to post not saved" : "Post did not save.")
      } finally {
        console.log("post/patch done");
      }

      
  };

 // DELETE
  const handleDeletePost = async (postId) => {
    console.log(postId);
    try {
      await axios.delete(`${POSTS_URL}/${postId}`);
      setPosts(posts.filter((post) => post.id !== postId))
    }
    catch(err) {
      console.log(err);
      setError("Post not deleted")
    }
    finally {
      console.log("deletePost done");
    }
  }

  const handleEditPost = async (postData) => {
      setPostToEdit(postData);
  }

  return (
    <div className='container'>
      <section aria-label="blog post form">
        <Form onSave={handleSavePost} post={postToEdit} onCancel={() => setPostToEdit(null)}/>
      </section>
      <section  aria-label="blog posts">
        <div className="card-container">
          {loading && <p>Loading ...</p>}
          {error && <p className="error">{error}</p>}
          {posts.length > 0 && posts.map((post) => (
            <Card isEditing={postToEdit?.id === post.id} key={post.id} post={post} onDeletePost={handleDeletePost} onEditPost={handleEditPost} />
          ))}
        </div>
      </section>

    </div>
  );
}

export default App;
