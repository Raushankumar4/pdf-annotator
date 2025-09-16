import React, { useEffect, useState } from "react";
import api from "../Lib/api";
import { Link } from "react-router-dom";

export default function Library() {
  const [list, setList] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchList();
  }, []);
  async function fetchList() {
    try {
      const res = await api.get("/pdf/list");
      setList(res.data.list);
    } catch (err) {
      console.error(err);
    }
  }

  async function upload(e) {
    e.preventDefault();
    if (!file) return alert("select file");
    const fd = new FormData();
    fd.append("pdf", file);
    const res = await api.post("/pdf/upload", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    fetchList();
  }

  return (
    <div>
      <h2>My Library</h2>
      <form onSubmit={upload}>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button>Upload</button>
      </form>
      <ul>
        {list.map((p) => (
          <li key={p._id}>
            {p.originalName} - <Link to={`/viewer/${p.uuid}`}>Open</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
