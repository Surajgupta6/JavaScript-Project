const buttons=document.querySelectorAll("button");
let counter=0;
buttons.forEach(function(button){
    button.addEventListener("click",function(event){
        if(event.target.innerHTML==='Increase'){
            counter++;
        }
        else if(event.target.innerHTML==='Decrease'){
             if (counter > 0) {
                counter--;
            } else {
                alert("Counter cannot be less than 0!");
            }
        }
        else if(event.target.innerHTML==='Reset'){
            counter=0;
        }
        document.getElementById("Counter").textContent = counter;
    });
});