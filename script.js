function addPara(){
    let pa = document.createElement('p');
    pa.textContent="Hello";
    
   const di=document.body.querySelector('.show')
   console.log(di)
   di.appendChild(pa)
}