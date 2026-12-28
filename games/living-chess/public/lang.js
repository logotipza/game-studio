(()=>{
 const en={
 'Фигуры и атаки':'Pieces and attacks',
 'Бездна':'Abyss','Бездна ·':'Abyss ·',
 'Лунные медузы против удильщиков бездны.':'Moon jellies face the anglerfish of the abyss.',
 'Два подводных короля в лучах света':'Two undersea kings in shafts of light',
 'Экспериментальная функция':'Experimental feature',
 'Связь может прерываться. Возвращайся в партию из того же браузера.':'The connection may drop. Rejoin the game using the same browser.',
 "Игра по сети": "Play online", "Ссылка на партию": "Game link", "Скопировать ссылку": "Copy link", "Поделиться": "Share", "Отозвать ссылку": "Cancel invitation", "Создать ссылку": "Create link", "Ты играешь белыми. Отправь ссылку одному сопернику. Она действует час и закроется после его входа.": "You play White. Send the link to one opponent. It expires in an hour or when your opponent joins.", "Ожидаем соперника. Ссылка действует один час с момента создания.": "Waiting for your opponent. This link is valid for one hour from creation.", "Соперник приглашает тебя сыграть чёрными. Место закрепится за этим браузером.": "You’ve been invited to play Black. This browser will remember your seat.", "Играть чёрными": "Play as Black", "Ссылка скопирована": "Link copied", "Скопируй выделенную ссылку.": "Copy the selected link.", "Соединяемся…": "Connecting…", "Партия доступна в этом браузере в течение суток после последнего хода.": "You can return in this browser for 24 hours after the last move.", "Вернуться в партию": "Return to game", "Открыть партию": "Open game", "Создать новую партию": "Create new game", "Место уже занято. Попроси новую ссылку.": "This seat is taken. Ask for a new link.", "Срок действия ссылки истёк или её отозвали.": "This link has expired or was cancelled.", "Не удалось подключиться. Проверь интернет и повтори попытку.": "Connection failed. Check your internet connection and try again.", "Повторить": "Try again", "Для игры по сети разреши сохранение данных в браузере.": "Allow browser storage to play online.", "Сеть · белые": "Online · White", "Сеть · чёрные": "Online · Black", "Ход соперника": "Opponent’s turn", "Отправляем ход…": "Sending move…", "Восстанавливаем связь…": "Reconnecting…", "Партия недоступна": "Game unavailable", "Сетевая партия": "Online game", "Приглашение": "Invitation", "Партия завершена. Повтор доступен в течение суток.": "Game over. The replay is available for 24 hours.", "Создать новую ссылку": "Create a new link", "В меню": "Main menu", "Завершить партию можно через настройки.": "You can resign in Settings.", "У тебя уже есть партия. При входе по новой ссылке прежняя исчезнет из меню.": "You already have a game. Joining this one will replace its shortcut in the menu.",

 'Живые шахматы':'Living Chess','Главное меню':'Main menu','Белый и чёрный деревянные короли смотрят друг другу в глаза':'Two carved wooden kings face each other',
 'Набор фигур':'Chess set','Север и Лес':'North & Forest','Классика':'Classic','Флот и Рой':'Fleet & Swarm',
 'Продолжить':'Resume','С компьютером':'Play vs computer','Играть вдвоём':'Two players','Как играть':'How to play','Настройки':'Settings',
 'Меню':'Menu','Новая партия':'New game','Новая':'New','партия':'game','Космическая доска':'Space chessboard','Пропустить':'Skip',
 'Сменить пейзаж':'Change scenery','Две деревни':'Twin Villages','Лунная река':'Moonlit River','Перевал на закате':'Sunset Pass',
 'Панорама':'Panorama','Развернуть доску':'Flip board','Вид сверху':'Top view','Сбросить камеру':'Reset camera',
 'Подготовка партии':'Setting up the game','Расставляем фигуры…':'Setting up the pieces…','Вернуться в меню':'Back to menu',
 'Ход назад':'Undo','Ходы':'Moves','Предыдущий пейзаж':'Previous scene','Следующий пейзаж':'Next scene','Закрыть':'Close',
 'Играйте по очереди на одном устройстве. Первыми ходят белые.':'Take turns on the same device. White moves first.',
 'За кого играть':'Choose your side','Белые':'White','Чёрные':'Black','Вдвоём':'Two players','Сила компьютера':'Difficulty','Легко':'Easy','Средне':'Medium','Сложно':'Hard',
 'Новая партия заменит текущее сохранение.':'Starting a new game will replace your saved game.','Начать партию':'Start game','Скопировать PGN':'Copy PGN','Оформление':'Chess set','Чистый стол':'Board only',
 'Для каждой новой партии случайно выбирается один из трёх пейзажей.':'Each new game starts with one of three scenes chosen at random.',
 'Пейзаж':'Scenery','Громкость':'Volume','Качество графики':'Graphics quality','Детально':'High','Баланс':'Balanced','Экономично':'Low',
 'Эффекты атак':'Attack effects','Приближать бой':'Zoom in on battles','Движения в ожидании':'Idle animations',
 'Коснись фигуры и подсвеченной клетки. Чтобы взять фигуру, нажми на неё или на клетку под ней. Для рокировки выбери короля и клетку его назначения.':'Tap a piece and then a highlighted square. To capture, tap the opposing piece or its square. To castle, tap your king and then its destination.',
 'Проведи пальцем для поворота доски. Два пальца меняют масштаб.':'Swipe to rotate the board. Pinch to zoom.',
 'Партия сохраняется в этом браузере.':'Your game is saved in this browser.','Сдаться':'Resign',
 'Ход.':'Moving pieces.','Перетащи фигуру на подсвеченную клетку мышью или пальцем. Можно также нажать на фигуру, затем на клетку. У белых ходы голубые, у чёрных — оранжевые. Кругом отмечено взятие.':'Drag a piece to a highlighted square, or tap the piece and then the square. Blue marks legal moves for White and orange for Black. A ring marks a capture.',
 'Цель.':'Goal.','Поставь мат королю соперника. При шахе нужно увести короля, перекрыть линию удара или взять атакующую фигуру.':'Checkmate the opposing king. If you are in check, move your king to safety, block the attack or capture the attacking piece.',
 'Особые ходы.':'Special moves.','Для рокировки передвинь короля на две клетки к ладье. На последней горизонтали пешка превращается в выбранную фигуру.':'To castle, move your king two squares toward the rook. When a pawn reaches the last rank, choose a piece to promote it to.',
 'Обзор.':'Camera.','Чтобы повернуть доску, потяни за свободное место. Сведи два пальца или прокрути колесо для изменения масштаба.':'Drag an empty area to rotate the board. Pinch or use the mouse wheel to zoom.',
 'Понятно':'Got it','В кого превратить пешку?':'Choose a promotion piece.','Посмотреть доску':'View board','Завершить партию и признать поражение?':'Resign and end the game?','Продолжить игру':'Keep playing',
 'Слоновая кость, оникс и золото. Короткие ходы без боёв.':'Ivory, onyx and gold. Quick moves without battle animations.',
 'Резные герои, три пейзажа и поединки на доске.':'Carved heroes, three landscapes and battles on the board.',
 'Флот и Рой сражаются над планетой. Кнопка с планетой открывает панораму.':'The Fleet and the Swarm face off above a planet. Tap the planet icon for a panoramic view.',
 'Снежный и лесной короли на фоне северного сияния':'The Snow and Forest kings under the northern lights',
 'Классические короли из слоновой кости и оникса':'Classic ivory and onyx kings','Короли Флота и Роя среди звёзд':'The Fleet and Swarm kings among the stars',
 'Выключить':'Mute','Включить':'Unmute','Выключить звук':'Mute sound','Включить звук':'Unmute sound','выкл.':'off',
 'Только доска и фигуры на деревянном столе.':'Only the board and pieces on a wooden table.','Игра вдвоём':'Two players','Не удалось открыть доску. Проверь подключение.':'Could not load the board. Check your connection.',
 'Загружаем фигуры…':'Loading pieces…','Пейзажи':'Scenery','Ладья':'Rook','Ходы партии':'Move history','Пат':'Stalemate','Компьютер':'Computer','Нет доступных ходов':'No legal moves','Оформление изменено.':'Chess set changed.','Играть':'Play','Ход чёрных':'Black to move','Ход белых':'White to move',
 'Не удалось сменить набор. Повтори попытку.':'Could not switch chess sets. Try again.','· взятие':'· capture','Скопировано':'Copied','Твой ход · чёрные':'Your move · Black','Твой ход · белые':'Your move · White','Троекратное повторение позиции':'Threefold repetition','Вдвоём за доской':'Two players',
 'Чёрные победили':'Black wins','Белые победили':'White wins','Флот и Рой ·':'Fleet & Swarm ·','Игрок':'Player','Компьютер думает…':'Computer thinking…','Подготовка освещения… 93%':'Setting up lighting… 93%','Мат.':'Checkmate.','Мат':'Checkmate','средне':'medium','сложно':'hard','легко':'easy','Компьютер ·':'Computer ·',
 'Король':'King','Прервано соединение с графическим процессором. Обновите страницу для продолжения игры.':'Graphics connection lost. Reload the page to continue.',
 'Неполная анимация':'Incomplete animation','Белые ходят':'White moves','Чёрные ходят':'Black moves','Сохранение недоступно. Не закрывай вкладку.':'Saving is unavailable. Keep this tab open.','Отпусти на подсвеченной клетке':'Drop on a highlighted square','Слон':'Bishop','Ничья':'Draw','Шах!':'Check!','на':'on','Превращение':'Promotion','Недостаточно материала':'Insufficient material','Пока нет ходов':'No moves yet',
 'Не найдена привязка':'Missing attachment','Правило 50 ходов':'Fifty-move rule','Ферзь':'Queen','на проходе':'en passant','Не удалось загрузить пейзаж':'Could not load scenery','Пешка':'Pawn','Превращение пешки':'Pawn promotion','Конь':'Knight',
 'Перетащи фигуру или выбери её нажатием':'Drag a piece or tap to select it','Выбери подсвеченную клетку':'Choose a highlighted square','Партия завершена сдачей.':'Game ended by resignation.','Сдаться?':'Resign?','Список моделей недоступен':'Model list unavailable','CPU · без WebGL':'CPU · WebGL unavailable','Неполный комплект фигур':'Incomplete chess set',
 'Неизвестный пейзаж':'Unknown scene','Неполный набор движений':'Missing animations','мс   ·':'ms   ·','выз.   ·':'calls   ·',
 'Язык':'Language','Авто':'Auto','Посмотреть партию':'Watch replay','Повтор':'Replay','Пауза':'Pause','Скорость':'Speed','К итогу':'Result','Повтор партии':'Game replay','Повтор последней партии':'Watch last game','Приближение':'Zoom',
 'Повтор.':'Replay.','После окончания игры нажми «Посмотреть партию». Повтор можно приостановить или ускорить. Проведи пальцем, чтобы повернуть доску. Сведи или разведи два пальца, чтобы изменить масштаб даже на паузе.':'After the game, choose Watch replay. You can pause or change the speed. Drag to rotate and pinch to zoom, even while paused.'
 };
 function autoLanguage(languages,locale){
  for(const tag of [...languages,locale]){
   if(!tag)continue
   try{
    const {language,region}=new Intl.Locale(tag.replaceAll('_','-'))
    if(language==='ru'||region==='RU')return 'ru'
    if(language==='en')return 'en'
    if(region==='BY'&&language==='be')return 'ru'
   }catch{}
  }
  return 'en'
 }
 const $=id=>document.getElementById(id)
 let mode='auto',lang
 try{mode=localStorage.getItem('living.language')||mode}catch{}
 if(!['auto','ru','en'].includes(mode))mode='auto'
 const translate=window.lcText=s=>lang==='en'?s.replace(/^(\s*)(.*?)(\s*)$/s,(_,a,key,b)=>a+(en[key]??key)+b):s
 const labels=[]
 const nodes=document.createTreeWalker(document,NodeFilter.SHOW_TEXT)
 while(nodes.nextNode()){
  const x=nodes.currentNode
  if(!x.parentElement.closest('script,style')&&/[а-яё]/i.test(x.data))labels.push([x,null,x.data])
 }
 for(const x of document.querySelectorAll('[title],[alt],[aria-label]'))for(const k of ['title','alt','aria-label']){
  const s=x.getAttribute(k)
  if(s&&/[а-яё]/i.test(s))labels.push([x,k,s])
 }
 function apply(){
  lang=mode==='auto'?autoLanguage(navigator.languages||[navigator.language],Intl.DateTimeFormat().resolvedOptions().locale):mode
  document.documentElement.lang=lang
  for(const [x,k,s] of labels){
   if(k)x.setAttribute(k,translate(s))
   else if(x.isConnected)x.data=translate(s)
  }
  for(const x of document.querySelectorAll('.brand img,#readyPanel img'))x.src=lang==='ru'?'title.svg?v=25':'title-en.svg?v=25'
  for(const x of [$('language'),$('quickLang')])x.value=mode
  $('quickCode').textContent=lang==='ru'?'RU':'EN'
  window.dispatchEvent(new Event('lc-language'))
 }
 for(const x of [$('language'),$('quickLang')])x.onchange=()=>{
  mode=x.value;try{localStorage.setItem('living.language',mode)}catch{}apply()
 }
 window.addEventListener('languagechange',()=>{if(mode==='auto')apply()})
 apply()
})()
