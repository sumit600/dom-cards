var msg = document.querySelector('h4')

var btn = document.querySelector('button')

flag = 0

btn.addEventListener('click',function(){
    if(flag == 0){
        msg.innerHTML = "Friend"
        msg.style.color = "green"
        btn.innerHTML = "Remove"
        btn.style.color = "red"
        flag = 1;
    }else{
         msg.innerHTML = "Stranger"
        btn.innerHTML = "Add friend"
        msg.style.color = "black"
        btn.style.color = "black"
        flag = 0;
    }
    
})