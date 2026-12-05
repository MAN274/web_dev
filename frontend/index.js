alert("this is javascript");
const users=[
    {
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },
    {
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female"
    },
]

var curId=0;
function toggleUser(){
    if(curId==0)
        curId=1;
    else curId=0;
    const userName=document.getElementById("name");
    userName.innerText=users[curId].name;
    const userImage=document.getElementById("image");
    userImage.src=users[curId].image;
    const userGender=document.getElementById("gender");
    userGender.innerText=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
document.getElementById("gender").innerText=data.results[0].gender
document.getElementById("name").innerText=data.results[0].name.first
document.getElementById("image").src=data.results[0].picture.large;
    })
}
