
import "./ProjectList.css";

const ProjectList = (items) => {
  const imagesList = items.projects.map((image, index) => (
    <img
      key={index}
      src={image.img}
      className="project-list-image"
      cat={image.category}
    />
  ));

  return (
    <div className="project-list-wrapper">
      {imagesList}
    </div>
  );
};

export default ProjectList;
