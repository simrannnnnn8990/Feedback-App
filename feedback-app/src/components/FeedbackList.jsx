function FeedbackList({ feedbacks }) {
  return (
    <div>
      <h2>All Feedback</h2>

      {feedbacks.length === 0 && <p>No feedback yet</p>}

      {feedbacks.map((item, index) => (
       <div className="card" key={index}>
        <h4 style={{ margin: "0 0 5px 0" }}>{item.name}</h4>

        <p style={{ margin: "5px 0" }}>
         {item.message}
        </p>

       <small>{item.email}</small>

       <span
        className="delete-btn"
        onClick={() => onDelete(index)}>
        🗑️
       </span>
       </div>
      ))}
    </div>
  );
}

export default FeedbackList;