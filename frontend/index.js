var users =[{
    "name":"John Doe",
    "gender":"male",
    "image": "john.png"
},
{
    "name":"Jane Doe",
    "gender":"female",
    "image": "jane.png"
}]

var curId=0;

function toggleuser(){
    curId=(curId+1)%users.length;
    var userImage = document.getElementById("user-image");
    var userName= document.getElementById("user-name");
     var userGender= document.getElementById("user-gender");


     userImage.src=users[curId].image;
     userName.innerHTML=users[curId].name;   
     userGender.innerHTML=users[curId].gender;

}

function randomuser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
    var userImage = document.getElementById("user-image");
    var userName= document.getElementById("user-name");
     var userGender= document.getElementById("user-gender");

    userImage.src=data.results[curId].picture.large;
    userName.innerHTML=data.results[0].name.first + " " + data.results[curId].name.last;
    userGender.innerHTML=data.results[curId].gender;
})
.catch(function(error){
    console.log(err);
}
)
}