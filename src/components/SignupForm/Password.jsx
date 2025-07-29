import React from "react";
import { Field } from "formik";
import * as Yup from "yup";





function Password({ errors, touched }) {
  return (
    <div>
      <Field name="password" type="password" placeholder="Set password" />
      {touched.password && errors.password && <p>{errors.password}</p>}

      <Field name="confirmPassword" type="password" placeholder="Confirm password" />
      {touched.confirmPassword && errors.confirmPassword && <p>{errors.confirmPassword}</p>}
    </div>
  );
}

export default Password;
