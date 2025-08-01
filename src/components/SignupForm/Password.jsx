import React from "react";
import { Field } from "formik";
import * as Yup from "yup";





function Password({ errors, touched }) {
  return (
    <div>
      <Field className="input-field" name="password" type="password" placeholder="Set password" />
      {touched.password && errors.password && <p className="error-text">{errors.password}</p>}

      <Field className="input-field"  name="confirmPassword" type="password" placeholder="Confirm password" />
      {touched.confirmPassword && errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
    </div>
  );
}

export default Password;
