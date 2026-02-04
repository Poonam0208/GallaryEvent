let cl = console.log;



const selectColor = document.getElementById('selectColor');

function onColorChange (eve){
  let color =  eve.target.value
   // cl(color)
  const allDiv = [...document.querySelectorAll('.all')]
  allDiv.forEach(div=>{
      div.classList.add('d-none')
  })

  const selectDiv = [...document.querySelectorAll("."+color)]
  selectDiv.forEach(div=>{
    div.classList.remove('d-none')
  })

}



selectColor.addEventListener('change', onColorChange)






































