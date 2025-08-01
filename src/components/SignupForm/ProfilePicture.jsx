import React, { useState } from "react";
import { Field } from "formik";

function ProfilePicture({ errors, touched, setFieldValue }) {
  const [preview, setPreview] = useState(null);

  const defaultImg =
    "https://www.w3schools.com/howto/img_avatar.png"; // You can replace this with any image URL

  const handleChange = (e) => {
    const file = e.target.files[0];
    setFieldValue("image", file);

    if (file) {
      const imgURL = URL.createObjectURL(file);
      setPreview(imgURL);
    }
  };

  return (
    <div className="avatar-wrapper">
      <label className="avatar-label">
        <img
          src={preview || defaultImg}
          alt="Profile"
          className="avatar-image"
        />
        <div className="camera-overlay">&#128247;</div>
        <input
          type="file"
          accept="image/*"
          name="image"
          onChange={handleChange}
          className="avatar-input"
        />
      </label>

      {touched.image && errors.image && (
        <p className="error-text">{errors.image}</p>
      )}
    </div>
  );
}

export default ProfilePicture;
