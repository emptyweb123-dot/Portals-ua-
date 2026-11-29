(() => {
  const configNode=document.querySelector('#quiz-config'),root=document.querySelector('#quiz')
  if(!configNode||!root)return
  let config
  try{
    config=JSON.parse(configNode.textContent)
    if(!Array.isArray(config.questions)||config.questions.length!==config.expectedCount||config.questions.some(q=>!q.word||!Array.isArray(q.answers)||q.answers.length!==4||!Number.isInteger(q.correctAnswer)||q.correctAnswer<0||q.correctAnswer>3))throw new Error()
  }catch{root.innerHTML='<p class="feedback">Не вдалося завантажити квіз. Онови сторінку й спробуй ще раз.</p>';return}
  let current=0,advanceTimer=null
  const attempts=Array(config.questions.length).fill(null)
  function renderQuestion(){
    const q=config.questions[current]
    root.innerHTML=`<div class="progress">Слово ${current+1} з ${config.questions.length}</div><section class="word-card"><strong>${q.word}</strong></section><div class="answers" role="group" aria-label="Варіанти перекладу">${q.answers.map((a,i)=>`<button class="answer" type="button" data-answer="${i}">${a}</button>`).join('')}</div><p class="feedback" aria-live="polite"></p><div class="next-slot"></div>`
    root.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{
      if(attempts[current])return
      const picked=Number(button.dataset.answer),correct=q.correctAnswer
      attempts[current]={picked,correct:picked===correct}
      const buttons=[...root.querySelectorAll('[data-answer]')]
      buttons.forEach((item,index)=>{item.disabled=true;if(index===correct)item.classList.add('is-right');if(index===picked&&picked!==correct)item.classList.add('is-wrong')})
      const feedback=root.querySelector('.feedback')
      if(picked===correct){feedback.textContent='Правильно!';advanceTimer=setTimeout(next,650)}
      else{feedback.textContent='Це неправильна відповідь. Правильний варіант підсвічено зеленим.';root.querySelector('.next-slot').innerHTML='<button class="next" type="button">Далі</button>';root.querySelector('.next').addEventListener('click',next)}
    }))
  }
  function next(){if(advanceTimer)clearTimeout(advanceTimer);current++;if(current<config.questions.length)renderQuestion();else renderResult()}
  function renderResult(){
    const correctCount=attempts.filter(a=>a?.correct).length,percent=Math.round(correctCount/config.questions.length*100)
    const rows=config.questions.map((q,i)=>{const attempt=attempts[i],given=attempt?q.answers[attempt.picked]:'—',right=q.answers[q.correctAnswer];return `<tr><td>${i+1}. ${q.word}</td><td class="${attempt?.correct?'good':'bad'}">${given}</td><td>${right}</td><td class="${attempt?.correct?'good':'bad'}">${attempt?.correct?'Правильно':'Помилка'}</td></tr>`}).join('')
    root.innerHTML=`<section class="result"><div class="progress">Квіз завершено · ${config.questions.length} із ${config.questions.length}</div><h3>Твій результат</h3><p class="score">${correctCount} із ${config.questions.length} · ${percent}%</p><div class="result-table-wrap"><table class="result-table"><thead><tr><th>Слово</th><th>Твоя відповідь</th><th>Правильна відповідь</th><th>Результат</th></tr></thead><tbody>${rows}</tbody></table></div><a class="back-link" href="../">До квізів</a></section>`
  }
  renderQuestion()
})()