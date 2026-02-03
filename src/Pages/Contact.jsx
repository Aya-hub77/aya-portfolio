import React, {useState} from 'react'
import '../Components/Contact.css'

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);
    formData.append("replyto", formData.get("email"));

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData, });
      const data = await response.json();
      if (data.success) {
        setStatus("Message sent successfully ✔");
        e.target.reset();
      } else {
        setStatus("Something went wrong ✖");
      }
    } catch {
      setStatus("Network error ✖");
    }
  };
   return (
      <main className='contact'>
        <h1>Email Aya</h1>
        <form onSubmit={handleSubmit} >
            <div>
                <h3>To :</h3>
                <p>Aya Zerguine</p>
            </div>
            <div>
                <h3>From :</h3>
                <input type="text" name="name" required />
            </div>
            <div>
                <h3>Email :</h3>
                <input type="email" name="email" required />
            </div>
            <div className='subject'>
                <h3>Subject :</h3>
                <textarea type="text" name="message" rows="5" cols="40" required />
            </div>
            <input type="hidden" name="subject" value="New Contact Form Submission" />
            <input type="hidden" name="from_name" value="My Website" />
            <input type="text" name="botcheck" style={{ display: "none" }} />
            <button type="submit" className='submit'>Submit</button>
            {status && <p className={`status ${status.includes("successfully") ? "success" : "error"}`}>{status}</p>}
        </form>
      </main>
   )
}
export default Contact