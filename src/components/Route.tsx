'use client'
import { useState } from 'react'

const TABS = [
  { id: 'see', name: 'Что посмотреть', items: [['Музеи и мастерские', 'Места, где видно, как рождается роспись. Здесь будет подборка.'], ['Прогулка от станции', 'Маршрут пешком с остановками. Добавим после проверки пути.'], ['Магазины при заводах', 'Где купить на месте и чем это отличается от заказа онлайн.']] },
  { id: 'eat', name: 'Где поесть', items: [['Рядом со станцией', 'Кафе, куда зайти сразу после электрички.'], ['В центре посёлка', 'Где пообедать спокойно и без очереди.'], ['С собой', 'Пекарни и места для перекуса по дороге.']] },
  { id: 'class', name: 'Мастер-классы', items: [['Для взрослых', 'Где расписать свою чашку или тарелку.'], ['С детьми', 'Короткие занятия для первого знакомства с росписью.'], ['Для компании', 'Групповые мастер-классы: как записаться.']] },
]

export default function Route() {
  const [t, setT] = useState('see')
  return (
    <section className="dark" id="route">
      <h2>Гжель: куда поехать</h2>
      <div className="tabs" role="tablist">
        {TABS.map(x => <button key={x.id} className="tab" role="tab" aria-selected={t === x.id} onClick={() => setT(x.id)}>{x.name}</button>)}
      </div>
      {TABS.map(x => (
        <div key={x.id} className="panel" role="tabpanel" hidden={t !== x.id}>
          {x.items.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      ))}
    </section>
  )
}
