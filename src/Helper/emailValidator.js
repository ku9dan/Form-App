const regex = /^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/; //find on internet

function validateEmail(_string) {
  if(!regex.test(_string)){
    return false;
  }

  return true;
}

export default validateEmail;