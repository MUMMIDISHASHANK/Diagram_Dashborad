import { useState, useEffect } from "react";
import { fetchComponents } from "../services/api";
import DiagramViewer from "../Components/Diagram_viewer";
import ComponentList from "../Components/ComponentList";
import UploadBox from "../Components/UploadBox";
import "../App.css"
const Dashboard = () => {
  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setComponents(fetchComponents());
  }, []);

  const upload = (file) => {
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
  <div className="page">

    <div className="dashboard">

      <div className="upload">
        <UploadBox onUpload={upload} />
      </div>

      <div className="layout">

        <div className="viewer">
          <DiagramViewer
            image={image}
            components={components}
            selectedId={selected}
          />
        </div>

        <div className="sidebar">
          <ComponentList
            components={components}
            selectedId={selected}
            onSelect={setSelected}
          />
        </div>

      </div>

    </div>

  </div>
);
};

export default Dashboard;