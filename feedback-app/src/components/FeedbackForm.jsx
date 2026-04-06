import { useState } from "react";

function FeedbackForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Feedback submitted ✅");
        setForm({ name: "", email: "", message: "" });
        onAdd(data);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Server error");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ marginTop: "10px", marginBottom: "10px" }}> Give Feedback</h2>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
        required
      />

      <textarea
        placeholder="Message"
        value={form.message}
        onChange={(e) =>
          setForm({ ...form, message: e.target.value })
        }
        required
      />

      <button disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

export default FeedbackForm;