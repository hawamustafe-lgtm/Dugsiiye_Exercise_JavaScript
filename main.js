const list = document.querySelector('#List');


function insertItem(){
 const newItem = document.createElement('Li');
newItem.textContent = 'newItem';
list.appendChild(newItem)



}
function DeleteItem(){
    if(list.lastChild){
    list.removeChild(list.lastChild);

    }else{
        alert("The end!");

    }


}