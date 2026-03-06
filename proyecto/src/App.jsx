import React, { useState } from "react";

export default function App() {

  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  const [form, setForm] = useState({
    user: "",
    tengo: "",
    busco: "",
    ubicacion: ""
  });

  const [message, setMessage] = useState("");

  const createPost = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      ...form,
      messages: []
    };

    setPosts([newPost, ...posts]);

    setForm({
      user: "",
      tengo: "",
      busco: "",
      ubicacion: ""
    });
  };

  const sendMessage = () => {

    if (!message.trim()) return;

    const updatedPosts = posts.map((post) => {
      if (post.id === selectedPost.id) {
        return {
          ...post,
          messages: [...post.messages, { text: message, time: new Date().toLocaleTimeString() }]
        };
      }
      return post;
    });

    setPosts(updatedPosts);

    const updatedPost = updatedPosts.find(p => p.id === selectedPost.id);
    setSelectedPost(updatedPost);

    setMessage("");
  };

  return (
    <div className="app">

      <style>{`

        body{
          margin:0;
          font-family: Arial, Helvetica, sans-serif;
          background:#0f172a;
          color:white;
        }

        .app{
          display:flex;
          height:100vh;
        }

        .sidebar{
          width:35%;
          background:#1e293b;
          padding:20px;
          overflow:auto;
          border-right:2px solid #334155;
        }

        .chat{
          width:65%;
          display:flex;
          flex-direction:column;
        }

        h1{
          font-size:20px;
          margin-bottom:20px;
        }

        form{
          display:flex;
          flex-direction:column;
          gap:10px;
          margin-bottom:25px;
        }

        input{
          padding:10px;
          border:none;
          border-radius:6px;
          background:#334155;
          color:white;
        }

        button{
          padding:10px;
          border:none;
          border-radius:6px;
          background:#22c55e;
          color:white;
          font-weight:bold;
          cursor:pointer;
        }

        button:hover{
          opacity:0.9;
        }

        .post{
          background:#334155;
          padding:15px;
          border-radius:8px;
          margin-bottom:10px;
          cursor:pointer;
        }

        .post:hover{
          background:#475569;
        }

        .post strong{
          color:#38bdf8;
        }

        .messages{
          flex:1;
          padding:20px;
          overflow:auto;
        }

        .msg{
          background:#1e293b;
          padding:10px;
          border-radius:6px;
          margin-bottom:8px;
        }

        .msg span{
          font-size:12px;
          color:#94a3b8;
        }

        .chatInput{
          display:flex;
          padding:15px;
          gap:10px;
          border-top:2px solid #334155;
        }

        .chatInput input{
          flex:1;
        }

        .empty{
          display:flex;
          justify-content:center;
          align-items:center;
          height:100%;
          color:#94a3b8;
        }

      `}</style>

      <div className="sidebar">

        <h1>Intercambio Cromos Mundial 2026</h1>

        <form onSubmit={createPost}>

          <input
            placeholder="Tu nombre"
            value={form.user}
            onChange={(e)=>setForm({...form,user:e.target.value})}
          />

          <input
            placeholder="Cromos que tienes"
            value={form.tengo}
            onChange={(e)=>setForm({...form,tengo:e.target.value})}
          />

          <input
            placeholder="Cromos que buscas"
            value={form.busco}
            onChange={(e)=>setForm({...form,busco:e.target.value})}
          />

          <input
            placeholder="Ubicación aproximada"
            value={form.ubicacion}
            onChange={(e)=>setForm({...form,ubicacion:e.target.value})}
          />

          <button>Publicar intercambio</button>

        </form>

        {posts.map((post)=>(
          <div
            key={post.id}
            className="post"
            onClick={()=>setSelectedPost(post)}
          >

            <div><strong>{post.user}</strong></div>
            <div>Tengo: {post.tengo}</div>
            <div>Busco: {post.busco}</div>
            <div>📍 {post.ubicacion}</div>

          </div>
        ))}

      </div>

      <div className="chat">

        {!selectedPost ? (
          <div className="empty">
            Selecciona un intercambio para abrir el chat
          </div>
        ) : (
          <>
            <div className="messages">

              <h2>Chat con {selectedPost.user}</h2>

              {selectedPost.messages.map((msg,i)=>(
                <div key={i} className="msg">
                  {msg.text}
                  <br/>
                  <span>{msg.time}</span>
                </div>
              ))}

            </div>

            <div className="chatInput">

              <input
                placeholder="Escribe para coordinar el encuentro..."
                value={message}
                onChange={(e)=>setMessage(e.target.value)}
              />

              <button onClick={sendMessage}>Enviar</button>

            </div>

          </>
        )}

      </div>

    </div>
  );
}