const timeline={
  2008:{label:'РОЖДЕНИЕ ИДЕИ',title:'Белая книга Сатоши',text:'31 октября появляется описание «одноранговой электронной денежной системы». Главный трюк: решить проблему двойной траты без центрального банка.',meaning:'впервые собраны вместе уже известные технологии так, что они работают как деньги без единого хозяина.'},
  2009:{label:'СЕТЬ ЗАПУЩЕНА',title:'Genesis block и первый перевод',text:'3 января Сатоши создаёт первый блок. Вскоре Хэл Финни получает от него тестовый перевод 10 BTC — сеть доказывает, что идея работает.',meaning:'проект перестаёт быть документом и становится живой системой.'},
  2010:{label:'ПЕРВАЯ ЦЕНА',title:'10 000 BTC за две пиццы',text:'Ласло Хейниц договаривается купить две пиццы за 10 000 BTC. Это не первый перевод, но знаменитый ранний обмен Bitcoin на реальный товар.',meaning:'у цифровых единиц появляется понятная связь с реальным миром.'},
  2011:{label:'РОСТ И ТЕНЬ',title:'Silk Road создаёт спрос',text:'Теневая площадка показывает практическую ценность переводов без привычного контроля. Вместе со спросом Bitcoin получает репутационный риск.',meaning:'технология нейтральна, но первые массовые сценарии определяют её общественный образ.'},
  2013:{label:'ВЫХОД В БОЛЬШОЙ МИР',title:'Предприниматели, регуляторы, миллионы',text:'Цена и внимание резко растут. Венчурные деньги приходят в кошельки и биржи; власти закрывают Silk Road, но сама сеть продолжает работать.',meaning:'государство может закрыть сервис и арестовать человека, но не выключить распределённый протокол одной кнопкой.'},
  2014:{label:'КРИЗИС ИНФРАСТРУКТУРЫ',title:'Крах Mt. Gox',text:'Крупнейшая ранняя биржа прекращает работу и объявляет о потере огромного объёма клиентских биткоинов. Для многих это выглядит как крах Bitcoin.',meaning:'сломалась не сеть Bitcoin, а централизованный посредник вокруг неё — различие, которое новичкам трудно увидеть.'}
};

const people={
  satoshi:{role:'АРХИТЕКТОР БЕЗ ЛИЦА',name:'Сатоши Накамото',hook:'Создал систему, запустил её — и исчез, оставив проект без лидера, которого можно было бы свергнуть.',gift:'Соединил криптографию, реестр блоков, proof-of-work и ограниченную эмиссию.',lesson:'Анонимность создателя стала не багом, а частью мифа и децентрализации.'},
  finney:{role:'ПЕРВЫЙ СОБЕСЕДНИК',name:'Хэл Финни',hook:'Один из немногих, кто отнёсся к странной идее серьёзно, когда почти никто не обращал внимания.',gift:'Запустил программу, помогал искать ошибки и получил первый известный перевод от Сатоши.',lesson:'Большим сетям нужны ранние участники, готовые тестировать идею без очевидной выгоды.'},
  andresen:{role:'ПРОДОЛЖАТЕЛЬ',name:'Гэвин Андресен',hook:'Помог проекту пережить исчезновение основателя и превратил разработку в командный процесс.',gift:'Развивал код, общался с сообществом и стал заметным координатором после ухода Сатоши.',lesson:'Децентрализованной системе всё равно нужны люди, которые принимают решения и несут репутацию.'},
  ulbricht:{role:'РАДИКАЛЬНЫЙ ПОЛЬЗОВАТЕЛЬ',name:'Росс Ульбрихт',hook:'Silk Road дал Bitcoin реальный спрос — и прочно связал его образ с незаконной торговлей.',gift:'Продемонстрировал, что Bitcoin может обслуживать рынок вне традиционной платёжной системы.',lesson:'Полезность ускоряет принятие технологии, даже когда конкретное применение разрушительно или незаконно.'},
  casares:{role:'МОСТ К ЭЛИТАМ',name:'Венсес Касарес',hook:'Аргентинский опыт валютных кризисов помог ему объяснять Bitcoin людям из Кремниевой долины как защиту от слабых денег.',gift:'Знакомил с идеей инвесторов и предпринимателей, переводя технический рассказ на язык финансов.',lesson:'Новую технологию распространяют не только создатели, но и убедительные переводчики между мирами.'},
  karpeles:{role:'ХРУПКИЙ ПОСРЕДНИК',name:'Марк Карпелес',hook:'Его Mt. Gox стал главным входом в Bitcoin — и самым громким доказательством риска централизованных бирж.',gift:'Биржа дала раннему рынку ликвидность и доступ, когда альтернатив почти не было.',lesson:'Децентрализованный актив можно потерять в централизованной компании.'}
};

const steps=[
  {title:'Алиса создаёт перевод',text:'Её кошелёк формирует сообщение: «отправить сумму Борису».',analogy:'Аналогия: выписать чек.'},
  {title:'Подписывает приватным ключом',text:'Цифровая подпись доказывает сети, что распоряжается монетами именно владелец ключа.',analogy:'Аналогия: подпись, которую почти невозможно подделать.'},
  {title:'Сеть проверяет и включает в блок',text:'Узлы проверяют правила, а майнер упорядочивает допустимые операции в очередной блок.',analogy:'Аналогия: множество бухгалтеров сверяют одну запись.'},
  {title:'Борис видит подтверждение',text:'Новые блоки добавляются сверху, и переписать операцию становится всё сложнее.',analogy:'Аналогия: запись высечена в общем журнале, копии которого у тысяч людей.'}
];

const quiz=[
  {q:'Что именно Bitcoin пытается заменить?',a:['Интернет','Необходимость центрального посредника для учёта переводов','Все обычные валюты автоматически'],correct:1,why:'Верно: ядро идеи — общий реестр и правила сети вместо одного доверенного банка.'},
  {q:'Что показал крах Mt. Gox?',a:['Что блокчейн Bitcoin остановился','Что 21 млн BTC уже были выпущены','Что централизованная биржа остаётся точкой риска'],correct:2,why:'Именно. Сеть продолжила работать; рухнул посредник, которому люди отдали хранение.'},
  {q:'Почему метафора «цифровое золото» работает не полностью?',a:['Цифровая редкость задана правилами, но ценность всё равно зависит от спроса и доверия','Bitcoin нельзя делить','У Bitcoin есть физические слитки'],correct:0,why:'Точно. Ограниченное предложение — свойство протокола; рыночная ценность — результат человеческого спроса.'}
];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

function setTimeline(year){const d=timeline[year];$('#eventYear').textContent=year;$('#eventLabel').textContent=d.label;$('#eventTitle').textContent=d.title;$('#eventText').textContent=d.text;$('#eventMeaning').innerHTML='<b>Смысл:</b> '+d.meaning;$$('.year').forEach(b=>{const on=b.dataset.year===String(year);b.classList.toggle('active',on);b.setAttribute('aria-selected',on)})}
$$('.year').forEach(b=>b.addEventListener('click',()=>setTimeline(b.dataset.year)));

function setPerson(id){const p=people[id];$('#personRole').textContent=p.role;$('#personName').textContent=p.name;$('#personHook').textContent=p.hook;$('#personGift').textContent=p.gift;$('#personLesson').textContent=p.lesson;$$('.person').forEach(b=>b.classList.toggle('active',b.dataset.person===id))}
$$('.person').forEach(b=>b.addEventListener('click',()=>setPerson(b.dataset.person)));

let step=0;
function renderStep(){const s=steps[step];$('#stepNumber').textContent=step+1;$('#stepTitle').textContent=s.title;$('#stepText').textContent=s.text;$('#stepAnalogy').textContent=s.analogy;$('#transferVisual').dataset.step=step+1;$('#prevStep').disabled=step===0;$('#nextStep').textContent=step===3?'Сначала ↺':'Дальше →';$$('.step-dots i').forEach((d,i)=>d.classList.toggle('on',i===step))}
$('#nextStep').addEventListener('click',()=>{step=step===3?0:step+1;renderStep()});$('#prevStep').addEventListener('click',()=>{step=Math.max(0,step-1);renderStep()});renderStep();

function updateTrust(){const v=Number($('#custodyRange').value);const self=100-v,service=v;$('#selfRisk').textContent=self+'%';$('#serviceRisk').textContent=service+'%';$('#balanceNeedle').style.transform=`translateX(-50%) translateX(${(v-50)*1.2}px)`;let label='Баланс',answer='Компромисс: часть контроля у тебя, часть — у сервиса. Удобство и независимость всегда обмениваются друг на друга.';if(v<30){label='Сам себе банк';answer='Максимум контроля, но и максимум личной ответственности: резервная копия и защита ключа полностью на тебе.'}if(v>70){label='Максимум удобства';answer='Сервис упрощает жизнь, но ты снова доверяешь посреднику. Именно такой скрытый риск проявился в истории Mt. Gox.'}$('#custodyLabel').textContent=label;$('#trustAnswer').textContent=answer}
$('#custodyRange').addEventListener('input',updateTrust);updateTrust();

let qi=0,score=0,locked=false;
function renderQuiz(){const item=quiz[qi];locked=false;$('#quizCurrent').textContent=qi+1;$('#quizQuestion').textContent=item.q;$('#quizFeedback').textContent='';$('#quizOptions').innerHTML='';item.a.forEach((text,i)=>{const b=document.createElement('button');b.type='button';b.className='quiz-option';b.textContent=text;b.addEventListener('click',()=>answerQuiz(i,b));$('#quizOptions').appendChild(b)})}
function answerQuiz(i,button){if(locked)return;locked=true;const item=quiz[qi];if(i===item.correct){score++;button.classList.add('correct')}else{button.classList.add('wrong');$$('.quiz-option')[item.correct].classList.add('correct')}$('#quizFeedback').textContent=item.why;setTimeout(()=>{qi++;if(qi<quiz.length)renderQuiz();else showResult()},1450)}
function showResult(){$('#quizBox').innerHTML=`<div class="quiz-result"><p class="quiz-count">ГОТОВО</p><div class="quiz-score">${score}/3</div><h3>${score===3?'Суть схвачена.':'Главное уже понятно.'}</h3><p>Теперь ты можешь объяснить, почему Bitcoin — это одновременно технология, денежный эксперимент и история человеческого доверия.</p><button class="button ghost" id="retryQuiz" type="button">Пройти ещё раз</button></div>`;$('#retryQuiz').addEventListener('click',()=>location.reload())}
renderQuiz();

const savedTheme=localStorage.getItem('dg-theme');if(savedTheme==='dark'||(!savedTheme&&matchMedia('(prefers-color-scheme: dark)').matches))document.body.classList.add('dark');
$('#themeButton').addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('dg-theme',document.body.classList.contains('dark')?'dark':'light')});
$('#quickMode').addEventListener('click',()=>{document.body.classList.toggle('quick');const q=document.body.classList.contains('quick');$('#quickMode').textContent=q?'✓ Режим 3 минуты':'⚡ Режим 3 минуты';$('#timeEstimate').textContent=q?'≈ 3 минуты':'≈ 10 минут'});
addEventListener('scroll',()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;$('#readingProgress').style.width=(max?100*h.scrollTop/max:0)+'%'} ,{passive:true});
