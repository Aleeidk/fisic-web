import React, { createContext, useState } from "react";
import PropTypes from "prop-types";
import initialComments from "../data/user.json";

const CommentsContext = createContext();

const CommentsProvider = ({ children }) => {
  const [comments, setComments] = useState(initialComments.usuarios);

  const addComment = (nombre, comentario) => {
    const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${nombre}`;
    const newComment = {
      nombre_usuario: nombre,
      comentario,
      foto_url: avatarUrl
    };
    setComments([...comments, newComment]);
  };

  return (
    <CommentsContext.Provider value={{ comments, addComment }}>
      {children}
    </CommentsContext.Provider>
  );
};

CommentsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { CommentsContext, CommentsProvider };
