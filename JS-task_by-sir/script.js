const btn1 = document.createElement("button");
btn1.innerHTML = '<p>Add Element</p>';

const btn2 = document.createElement("button");
btn2.innerHTML = '<p>Remove Element</p>';

const div = document.createElement("div");
div.innerText = "Hello, Welcome here!";
div.style.border = '1px solid black';
div.style.width = '30%';  
div.style.padding = '1em';  


btn1.addEventListener('click', () => {
    const para = document.createElement("p");
    para.innerText = "I'm doing JS-DOM task.";

    div.appendChild(para);
    div.style.backgroundColor='pink';
});

btn2.addEventListener('click', () => {
    if(div.lastChild){
        div.removeChild(div.lastChild);
    }
});

document.body.append(btn1, btn2, div);