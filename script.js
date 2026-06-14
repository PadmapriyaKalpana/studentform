var nameval=document.getElementById("name")
var ageval=document.getElementById("age")
var emailval=document.getElementById("email")
var courseval=document.getElementById("course")
var table=document.getElementById("list-container")
function getGender(){
    var radios = document.getElementsByName("gender")
    for(var i = 0; i < radios.length; i++){
        if(radios[i].checked){
            return radios[i].value
        }
    }
    return ""
}
function add(event){
    var form = document.querySelector("form")
    if(!form.checkValidity()){
        form.reportValidity()
        return
    }
    event.preventDefault()
    var row=document.createElement("tr")
    row.innerHTML= "<td>" + nameval.value + "</td>" +
                   "<td>" + ageval.value + "</td>" +
                   "<td>" + getGender() + "</td>" +
                   "<td>" + courseval.options[courseval.selectedIndex].text + "</td>" +
                   "<td>" + emailval.value + "</td>" +       
                   "<td>" + "<button id='delbtn' onclick='deleteitem(event)'>Delete</button>" + "</td>"
    table.append(row)
    form.reset()
}
function deleteitem(event){
    event.target.closest("tr").remove()
}