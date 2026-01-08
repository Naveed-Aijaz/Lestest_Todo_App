// MY crud operation

function delete_text(){
    var userResponse = confirm("Are you sure you want to delete this Todo?");
    if (userResponse === true){
        event.target.parentNode.remove()
    }else{}
    
 
} 


function edit_text(event){
    var paragraph_element = event.target.parentNode.querySelector("p")
    var newText = prompt("Enter New updated Text Here", paragraph_element.textContent);

    if (newText != null && newText.trim()){ 
    paragraph_element.innerText = newText}
}


function add_todo(event){
    event.preventDefault()

    var userInput = document.querySelector(".userInput").value 
    var result = document.querySelector(".result")
    result.innerHTML +=`
    <div class="singleTodo">
    <p>${userInput}</p>
    <button onclick="delete_text(event)">Delete</button>
    <button onclick="edit_text(event)">Edit</button>

    </div>

    ` 
    document.querySelector(".userInput").value = ""

}
