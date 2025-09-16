import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../Lib/api';
import PDFViewer from './PDFViewer';  

export default function Viewer() {
  const { uuid } = useParams();
  const [pdf, setPdf] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/pdf/${uuid}`);
        setPdf(res.data.pdf);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [uuid]);

  if (!pdf) return <div>Loading…</div>;

  // Normalize Windows backslashes
  const url = `${api.defaults.baseURL.replace(/\/$/, '')}/${pdf.path
    .replace(/^\.?\//, '')
    .replace(/\\/g, '/')}`;

  return <PDFViewer url={url} />;
}
