const regex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/; //min 8 letter, 1 symbol 1 upper 1 lower 1 number

function validatePassword(_string) {
  if(!regex.test(_string)){
    return false;
  }

  return true;
}

export default validatePassword;