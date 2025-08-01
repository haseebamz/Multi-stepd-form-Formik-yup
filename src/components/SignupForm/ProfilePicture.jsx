import React, { useState } from "react";
import { Field } from "formik";

function ProfilePicture({ errors, touched, setFieldValue }) {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    setFieldValue("image", file);

    if (file) {
      const imgURL = URL.createObjectURL(file);
      setPreview(imgURL);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        name="image"
        onChange={handleChange}
      />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          style={{
            width: "150px",
            height: "150px",
            objectFit: "cover",
            marginTop: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      )}

      {touched.image && errors.image && (
        <p style={{ color: "red" }}>{errors.image}</p>
      )}
    </div>
  );
}

export default ProfilePicture;
