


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