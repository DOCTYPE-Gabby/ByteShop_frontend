export async function isAdminIsLogged() {
  const userStr = window.localStorage.getItem("User");
  const user = JSON.parse(userStr)
 
  if (user != null && user.isAdmin === true && user.logged === true ) {
    
    return true
  } 
  else {
    return false
  }
}