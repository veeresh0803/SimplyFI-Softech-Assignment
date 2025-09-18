import "@fortawesome/fontawesome-free/css/all.min.css";

import React from "react";



function UserCard({ user, onDelete, onLike, onEdit }) {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <div className="card shadow-sm h-100">
      <img
        src={avatarUrl}
        alt={user.name}
        className="card-img-top p-3"
        style={{ height: "180px", objectFit: "contain" }}
      />
      <div className="card-body text-center rounded-2">
        <h5 className="card-title fw-bold text-dark">{user.name}</h5>
        <p className="card-text mb-1">
          <i className="fa-solid fa-envelope text-primary me-2"></i>
          {user.email}
        </p>
        <p className="card-text mb-1">
          <i className="fa-solid fa-phone text-success me-2"></i>
          {user.phone}
        </p>
        <p className="card-text">
          <i className="fa-solid fa-globe text-info me-2"></i>
          {user.website}
        </p>
      </div>
      <div className="card-footer d-flex justify-content-around">
        {/* Like button */}
        <button className="btn btn-link p-0" onClick={onLike}>
          <i
            className={`fa-${user.liked ? "solid" : "regular"} fa-heart`}
            style={{
              color: user.liked ? "red" : "transparent",
              WebkitTextStroke: user.liked ? "0" : "1px red",
              fontSize: "1.4rem",
            }}
          ></i>
        </button>

        {/* Edit button */}
        <button className="btn btn-link p-0 text-primary" onClick={onEdit}>
          <i className="fa-solid fa-pen"></i>
        </button>

        {/* Delete button */}
        <button className="btn btn-link p-0 text-danger" onClick={onDelete}>
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  );
}

export default UserCard;
