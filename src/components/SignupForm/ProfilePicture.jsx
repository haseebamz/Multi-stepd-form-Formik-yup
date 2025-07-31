import { Field } from "formik";
import React from "react";
import * as Yup from "yup";

function ProfilePicture({ errors, touched }) {
  return (
    <div>
      <Field type="text" name="city" placeholder="city"></Field>
      {touched.city && errors.city && <p>{errors.city}</p>}



      
    </div>
  );
}

export default ProfilePicture;
