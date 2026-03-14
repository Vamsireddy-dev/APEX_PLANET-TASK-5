let posts = JSON.parse(localStorage.getItem("posts")) || [];

const postList = document.getElementById("postList");

function addPost(){

const title = document.getElementById("title").value;
const content = document.getElementById("content").value;

if(title === "" || content === ""){
alert("Fill all fields");
return;
}

posts.push({title, content});

localStorage.setItem("posts", JSON.stringify(posts));

document.getElementById("title").value="";
document.getElementById("content").value="";

displayPosts();
}

function displayPosts(){

postList.innerHTML="";

posts.forEach(post => {

const div = document.createElement("div");
div.className="post";

div.innerHTML = `
<h3>${post.title}</h3>
<p>${post.content}</p>
`;

postList.appendChild(div);

});
}

displayPosts();