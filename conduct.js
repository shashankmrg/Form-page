var emailInput=document.getElementById("email-input");
var emailPara=document.getElementById("email-content");
var Button=document.getElementById("submit-button");
var number=document.getElementById("id-number");
var idNumber=document.getElementById("id-container");
var textData=document.getElementById("textData");
var textMsg=document.getElementById("textpara");
var content=document.getElementById("username-content");
var firstName=document.getElementById("firstname");
var lastName=document.getElementById("lastname");
Button.addEventListener("click",(event)=>{
    event.preventDefault()
    console.log("button clicked")
    emailPara.innerText=emailInput.value;
    idNumber.innerText=number.value;
    textMsg.innerText=textData.value;
    content.innerText=firstName.value+" "+lastName.value;
})
