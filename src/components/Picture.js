import React from "react";

const Picture = ({ data }) => {
  return (
    <div className="picture">
      <p>{data.photographer}</p>
      <div className="imageContainer">
        <img src={data.src.large} alt={data.alt} />
      </div>
      <p>
        <a target="_blank" href={data.src.large}>
          原始圖片
        </a>
      </p>
    </div>
  );
};

export default Picture;
