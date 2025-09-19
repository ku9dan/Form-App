import React, { useContext, useEffect, useImperativeHandle, useRef, useState } from "react";
import { FormContext } from "../../Provider/FormContext";

function Input({type, placeholder, label, checkOnBlur }, ref) {
  const { formInput, setFormInput } = useContext(FormContext);
  const [isValid, setIsValid] = useState(true);
  const [shake, setShake] = useState(false);

  const localRef = useRef(null);

  useEffect(() => {
    setIsValid(true);
    setShake(false);
  }, [formInput[label]]);  

  useImperativeHandle(ref, () => {
    return{
    focus: () => localRef.current.focus(),
    setInvalid: () => setIsValid(false),
    shake: () => setShake(true)
    }
  }, []);

  return (
    <>
    <input
      size={25}
      className={`${!isValid ? "border border-red-500" : ""} ${
        shake ? "animate-shake" : ""
      } outline`}
      ref={localRef}
      value={formInput[label] || ""}
      type={type}
      onBlur={checkOnBlur}
      placeholder={placeholder}
      onChange={(e) => {
        setFormInput({...formInput, [label]: e.target.value});
      }}
    />

    <span className="text-red-600 flex">{ (!isValid) ? `${label} is invalid` : '' }</span>
    </>
  );
}

export default React.forwardRef(Input);