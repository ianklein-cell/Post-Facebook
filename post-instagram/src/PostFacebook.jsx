import React, { useState } from "react";
import "./PostFacebook.css";
import { AiOutlineLike } from "react-icons/ai";
import { IoChatboxOutline } from "react-icons/io5";
import { PiShareFat } from "react-icons/pi";

export default function PostFacebook() {
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [commentCount, setCommentCount] = useState(0);
  const [shareCount, setShareCount] = useState(0);

  const handleLike = () => {
    setLikeCount((prevCount) => (isLiked ? prevCount - 1 : prevCount + 1));
    setIsLiked((prevIsLiked) => !prevIsLiked);
  };

  const urlPerfil =
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.stockcake.com%2Fpublic%2Fd%2F1%2F3%2Fd139ebc7-c5bf-42c4-a51c-eb2557034e1e%2Furban-skateboarding-action-stockcake.jpg&f=1&nofb=1&ipt=61548eb7b5de88fc0a426c3e5050143bed33bef1dadcd9f466a4bb50e4ed39d8";
  const urlImage =
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftododia.com.br%2Fwp-content%2Fuploads%2F2024%2F07%2FRacas-de-cachorro.jpg&f=1&nofb=1&ipt=86aeed0a5cea48dd42996cf596f686313c8ea84f0cc16543cfc94c96f12af7e3";

  return (
    <div className="cardPost">
      <div className="postPerfil">
        <img src={urlPerfil} alt="Perfil" className="pfp" />
        <div className="userInfo">
          <div className="nome">José Augusto</div>
        </div>
      </div>
      <div className="descricao">
            <p>Foto do meu cachorro 👍</p>
          </div>
      <img src={urlImage} alt="Post" className="postImage" />
      <div className="menuOptions">
        <div 
          className="leftIcons" 
          onClick={handleLike} 
          style={{ 
            color: isLiked ? "#1877f2" : "inherit",
            fontWeight: isLiked ? "bold" : "normal"
          }}
        >
          <AiOutlineLike />
          <p>Like {likeCount > 0 && `(${likeCount})`}</p>
        </div>

        <div 
          className="midIcons" 
          onClick={() => setCommentCount((prev) => prev + 1)}
        >
          <IoChatboxOutline />
          <p>Comment {commentCount > 0 && `(${commentCount})`}</p>
        </div>

        <div 
          className="rightIcons" 
          onClick={() => setShareCount((prev) => prev + 1)}
        >
          <PiShareFat />
          <p>Share {shareCount > 0 && `(${shareCount})`}</p>
        </div>
      </div>
    </div>
  );
}