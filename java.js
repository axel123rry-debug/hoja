let nu=document.getElementById("nu")
let nu2=document.getElementById("nu2")
let nu3
let nu4
let r
let suma=document.getElementById("suma")
let resta=document.getElementById("resta")
let dividir=document.getElementById("dividir")
let multiplicar=document.getElementById("multiplicar")
let p=document.getElementById("p")


suma.addEventListener("click",hola)

function hola(){

     nu3=Number(nu.value)
     nu4=Number(nu2.value)
     r=nu3+nu4

     p.textContent=r
  
    }

resta.addEventListener("click",hola2)

function hola2(){

     nu3=Number(nu.value)
     nu4=Number(nu2.value)
     r=nu3-nu4

     p.textContent=r
  
    }

    multiplicar.addEventListener("click",hola3)

function hola3(){

     nu3=Number(nu.value)
     nu4=Number(nu2.value)
     r=nu3*nu4

     p.textContent=r
  
    }

    dividir.addEventListener("click",hola4)

function hola4(){

     nu3=Number(nu.value)
     nu4=Number(nu2.value)
     r=nu3/nu4

     p.textContent=r
  
    }
