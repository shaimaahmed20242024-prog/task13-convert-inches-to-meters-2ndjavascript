
const inchesinput = document.querySelector(".inchesinput")
const metersinput = document.querySelector(".meters")
const btn = document.querySelector("button").addEventListener("click",function() {
    const x = Number(inchesinput.value)
    
    const result = (x * 0.0254)
    console.log(result)
    metersinput.value = result
})
