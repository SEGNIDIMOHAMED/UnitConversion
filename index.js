// const inputEl = document.getElementById("input-el")
// const inputBtn = document.getElementById("input-btn")
// const ulEl  = document.getElementById("ul-el")
// const deleteBtn = document.getElementById("delete-btn")
// const tabBtn = document.getElementById("tab-btn")
// let myLeads = []
// let myLeadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
// if (myLeadsFromLocalStorage){
//     myLeads = myLeadsFromLocalStorage
//     render(myLeads)
// }

// tabBtn.addEventListener("click", function(){
//     chrome.tabs.query({active:true, currentWindow:true}, function(tabs){
//         myLeads.push(tabs[0].url)
//         localStorage.setItem("myLeads", JSON.stringify(myLeads))
//         render(myLeads)
//     })
// })
// inputBtn.addEventListener("click", function(){
//     myLeads.push(inputEl.value)
//     inputEl.value = ""
//     localStorage.setItem("myLeads", JSON.stringify(myLeads) )
//     render(myLeads)
    


// })

// function render(leads){
//     let listElements = ""
//     for (let i = 0 ; i<leads.length; i++){
//         listElements += `<li>
//                         <a target="_blank" href ="${leads[i]}">${leads[i]}</a>
//         </li>`
//     }
//     ulEl.innerHTML = listElements
// }


// deleteBtn.addEventListener("dblclick", function(){
//     myLeads=[]
//     render(myLeads)
//     localStorage.clear()

// })



// localStorage.setItem("myFum", "Mohamed")


/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const nbreInput = document.getElementById("nbre-input")
const convertBtn = document.getElementById("convert-btn")
const container1 = document.getElementById("container1")
const container2 = document.getElementById("container2")
const container3 = document.getElementById("container3")
let nbre= 0



convertBtn.addEventListener("click", function(){
    nbre= nbreInput.value 
    render()
})



function render(){

    container1.innerHTML += `<p>${nbre} meters = ${(nbre*3.281).toFixed(3)} feet | ${nbre} feet =  ${(nbre/3.281).toFixed(3)} meters </p>`
    container2.innerHTML += `<p>${nbre} liters = ${(nbre*0.264).toFixed(3)} gallons | ${nbre} gallons =  ${(nbre/0.264).toFixed(3)} liters </p>`
    container3.innerHTML += `<p>${nbre} kilos = ${(nbre*2.204).toFixed(3)} pounds | ${nbre} pounds =  ${(nbre/2.204).toFixed(3)} kilos</p>`

}