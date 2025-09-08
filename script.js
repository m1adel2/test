var s=document.getElementById("sun")
var m=document.getElementById("moon")
var b=document.getElementById("body")
var c=document.getElementById("big")
s.addEventListener("click",function(){
    s.style.display="none"
    m.style.display="flex"
    b.style.background="black"
    c.style.color="black"
})
m.addEventListener("click",function(){
    s.style.display="flex"
    m.style.display="none"
    b.style.backgroundColor="yellow"
    c.style.color="greenyellow"
})