alert("Hello! Welcome to toggle and random user");
const users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;
function toggleUser(){
    if(curId==0){ curId=1; }
    else{ curId=0; }
    const userNameElement = document.getElementById("user-name");
    const userImageElement = document.getElementById("user-image");
    const userGenderElement = document.getElementById("user-gender");
    userNameElement.innerHTML = users[curId].name;
    userImageElement.src = users[curId].image;
    userGenderElement.innerHTML = users[curId].gender;
}