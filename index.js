let jatekos = "X"
let lista = ["_","_","_",
            "_","_","_",
            "_","_","_"]

let lepes = 1

let kockaelemek = document.getElementsByClassName("kocka")
let ujjatekellenorzo = document.getElementById("ujjatek")

for(let i = 0; i < kockaelemek.length;i++){
    kockaelemek[i].addEventListener("click",function(){
        if(lista[i] == "_"){
            if(lepes % 2 != 0){
                lista[i] = "X"
                kockaelemek[i].textContent = "X"
            }else{
                lista[i] = "O"
                kockaelemek[i].textContent = "O"
            }
        }
    lepes+=1
    })
}

for(let i = 0;i < kockaelemek.length;i++){
    ujjatekellenorzo.addEventListener("click",function(){
        jatekos = "X"
        lepes = 1
        kockaelemek[i].textContent=""
        lista[i]="_"
    })
}