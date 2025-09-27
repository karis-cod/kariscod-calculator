const numEle = document.querySelectorAll('.js-btn-');
const inpEle = document.querySelector('#inp');
const delEle = document.querySelector('.js-btn-del');
const subEle = document.querySelector('.js-btn-sub');

numEle.forEach(ele => {
  ele.addEventListener('click', () => {
  inpEle.value += ele.innerHTML
})
});

delEle.addEventListener('click', () => {
  inpEle.value = ''; 
});

subEle.addEventListener('click', () => { 
  try{
      inpEle.value = eval(inpEle.value);
  }catch (error) {
    inpEle.value = 'u wan break my code'
  }
}); 