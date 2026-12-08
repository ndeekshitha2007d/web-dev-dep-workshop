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
function randomUser(){
    //https://randomuser.me/api/
    fetch('https://randomuser.me/api/')
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            const userNameElement = document.getElementById("user-name");
            const userImageElement = document.getElementById("user-image");
            const userGenderElement = document.getElementById("user-gender");
            userNameElement.innerHTML = `${user.name.first} ${user.name.last}`;
            userImageElement.src = user.picture.large;
            userGenderElement.innerHTML = user.gender;
        });
}