const profile = document.querySelector(".profile")
const inputText = document.querySelector("#inputText")

const userArr = [
  {
    profileUrl:"HP.jpg",
    name:"Hardik Panday",
    email:"hardik@gmail.com"
  },
  {
    profileUrl:"JB.jpg",
    name:"Bumrah",
    email:"bumrah@gmail.com"
  },
  {
    profileUrl:"RS.jpg",
    name:"Rohit Sharma",
    email:"rohit@gmail.com"
  },
  {
    profileUrl:"MSD.webp",
    name:"Dhoni",
    email:"dhoni@gmail.com"
  }
]


function searchUsers(users){

  if(users.length === 0){
  profile.innerHTML = "<p>No user found..!</p>";
  return;
}

  profile.innerHTML = ""

  users.map((obj)=>{
  const {profileUrl, name,email} = obj;
  let elem = document.createElement("div");
  elem.classList = "userItems"
  elem.innerHTML = `
        <div class="userImage">
          <img src="${profileUrl}">
        </div>
        <div class="userDetails">
          <h4 class="p1">${name}</h4>
          <p class="p2">${email}</p>
        </div>
  `;
  profile.append(elem)
})
}

searchUsers(userArr)

const searchInput = (e)=>{
  const searchValue = e.target.value.toLowerCase();

  const filterUsers = userArr.filter(user=>
      user.name.toLowerCase().includes(searchValue) || user.email.toLowerCase().includes(searchValue)
  
  );
 searchUsers(filterUsers);
}
inputText.addEventListener("keyup",searchInput)