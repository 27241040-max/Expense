import { IoIosHeart } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import React, { useState } from "react";

interface Props {
  onClick: () => void;
}

const Like = ({ onClick }: Props) => {
  const [like, setLiked] = useState(false);
  const toy = () => {
    setLiked(!like);
    onClick();
  };
  if (like)
    return (
      <div>
        <IoIosHeart color="red" size={90} onClick={toy}></IoIosHeart>
      </div>
    );
  if (!like)
    return (
      <div>
        <CiHeart size={90} onClick={toy}></CiHeart>
      </div>
    );
};

export default Like;
