const Card = ({post, onDeletePost, onEditPost, isEditing}) => {
// todo: edit post and send for .patch
  
  function onClickEditPost (post) {
    onEditPost( post)
  }

  return (
    <div className={`card ${isEditing ? "editing" : ""}`}>
      <div className="card_content">
        <h2 className="card_title">{post.title}</h2>
        <p className="card_body">{post.body}</p>
      </div>
      <div className="card_btns">
        <button onClick={()=>onClickEditPost(post)}>Edit</button>
        <button onClick={()=>onDeletePost(post.id)}>Delete</button>
      </div>
    </div>
  )
}

export default Card
