import {useEffect, useState} from 'react'


const Form = ({onSave, post, onCancel}) => {
  const [newPost, setNewPost]= useState({title: '', body: ''});

  useEffect(()=>{
    if(post){
      setNewPost({title: post.title, body: post.body});
      // error: React19 double dipping on dev
    } else {
      // for cancel, clear
      setNewPost({title: '', body: ''})
    }
  }, [post])


  function resetValues(){
    setNewPost({title:"", body: ""})
  }
  function handleOnSubmit(e) {
    e.preventDefault();
    console.log("post id in form: ", post.id); // 2 (always editing the second)
    onSave(newPost, post?.id);
    resetValues();
  }

  function handleTitleInput(e) {
    setNewPost({...newPost, title: e.target.value})
  }

    function handleBodyInput(e) {
    setNewPost({...newPost, body: e.target.value})
  }

  return (
    <div className="form-container">
      <form onSubmit={handleOnSubmit}>
      <div className="form_input-fields">
        <div className="form_form-field post-title">
        <label htmlFor="title">Title:</label>
        <input value={newPost.title} name="title" id="title" type="text" required onChange={handleTitleInput}/>
      </div>
      <div className="form_form-field post-body">
        <label htmlFor="body">Post:</label>
        <textarea value={newPost.body} name="body" id="body" required rows="5" cols="20" onChange={handleBodyInput}/>
      </div>
      </div>
      <div className="form_btns">
        <button type="reset" onClick={resetValues}>Reset</button>
        {post && <button type="button" onClick={onCancel}>Cancel</button>}
        <button type="submit">{post ? 'Update' : 'Submit'}</button>
      </div>
      
    </form>
      
    </div>
    
  )
}

export default Form