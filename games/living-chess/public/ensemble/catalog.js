export const roles={
 queen:['Ферзь','Командующая','Матка роя','queen',20],
 king:['Король','Король Флота','Король Роя','royal',30],
 bishop:['Слон','Слон Флота','Слон Роя','bishops',20],
 knight:['Конь','Всадник Флота','Всадник Роя','v6',20],
 rook:['Ладья','Ладья Флота','Ладья Роя','rooks',20],
 pawn:['Пешка','Десантник','Разведчик','royal',19]
}
export function path(role,side){
 const mod=roles[role][3]
 if(mod==='queen')return 'ensemble/'+(side?'Hive-Queen-20':'Commander-20')
 if(mod==='royal')return mod+'/'+(side?'b':'w')+(role==='king'?'k':'p')
 return mod+'/'+(side?'Swarm':'Fleet')
}
export const views=['Арена','Доска','Голова','Правая рука','Левая рука','Профиль','Снизу','Сверху','Спина','Оружие','Лицо','Опоры','Плащ']
export function cameras(role,side){
 const a=views.slice(), ids=[0,1,10,5,8,7,6]
 if(role==='knight'){return ['Арена','Доска','Лицо','Плечи','Хват','Профиль']}
 if(role==='bishop')return ['Арена','Доска',side?'Голова':'Шлем','Плечи','Хват','Профиль','Локоть','Колено','Спина','Орудие','Лицо']
 if(role==='rook')return ['Арена','Доска','Башня','Привод','Опоры','Профиль','Снизу','Сверху','Спина',side?'Клешни':'Орудия','Глаза','Шасси']
 if(role==='queen')return a.map((v,k)=>ids.includes(k)?v:null)
 a[9]=role==='king'?'Клинок':side?'Когти':'Щит'
 if(role==='pawn')a.pop()
 return a
}
