import { useState } from 'react'
import {
  AudioWaveform,
  Disc3,
  ExternalLink,
  Flame,
  Radio,
  Skull,
} from 'lucide-react'
import './App.css'

const albums = [
  {
    id: 'hell',
    title: 'CITY MORGUE VOL. 1: HELL OR HIGH WATER',
    year: '2018',
    type: 'Дебютный альбом',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ad/13/32/ad13320b-9973-20d1-46d7-ed2bc9082225/00602577013348.rgb.jpg/600x600bb.jpg',
    color: '#e21d2c',
    tracks: ['CALIGULA', 'ARSON', '33rd Blakk Glass', 'Sk8 Head', 'SHINNERS13'],
    story:
      'Первый полный залп City Morgue: грязная смесь 808-баса, панк-энергии, металлических гитарных текстур и клиповой шок-эстетики. Альбом закрепил формулу дуэта после ранних интернет-синглов.',
    meaning:
      'Пластинка звучит как манифест: злость, уличная паранойя, сцены из андеграунда, образ "мясорубки" большого города и ощущение, что рэп-концерт превращается в хардкор-шоу.',
  },
  {
    id: 'dead',
    title: 'CITY MORGUE VOL. 2: AS GOOD AS DEAD',
    year: '2019',
    type: 'Прорыв в чартах',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/de/27/1f/de271f53-0712-8038-cc76-bb71d0897573/19UM1IM08769.rgb.jpg/600x600bb.jpg',
    color: '#d9ff2f',
    tracks: ['NECK BRACE', 'DRAINO', 'THE GIVE UP', 'THE BALLOONS', 'SCREAMING AT THE RAIN'],
    story:
      'Второй альбом расширил звук: больше мрачной мелодики, более кинематографичная атмосфера, участие Denzel Curry и исполнительный продакшн Майка Дина.',
    meaning:
      'Это все еще музыка для мош-пита, но внутри появляется больше пустоты и усталости: темы боли, саморазрушения, бессонного города и готической тревоги.',
  },
  {
    id: 'toxic',
    title: 'TOXIC BOOGALOO',
    year: '2020',
    type: 'Микстейп',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/1b/be/ca/1bbecab3-17ea-9330-9f14-a432e621015a/3149020941577.png/600x600bb.jpg',
    color: '#11d370',
    tracks: ["HURTWORLD '99", 'YELLOW PISS', 'THE ELECTRIC EXPERIENCE', 'YAKUZA'],
    story:
      'Короткий и токсичный релиз, который вышел в 2020 году и звучит как концентрат City Morgue без длинной экспозиции: быстрый, грязный, резкий.',
    meaning:
      'Здесь меньше "биографии" и больше приступа: паника, злость, абсурдные лозунги, мрачный юмор и звук, рассчитанный на моментальный удар.',
  },
  {
    id: 'barrel',
    title: 'CITY MORGUE VOLUME 3: BOTTOM OF THE BARREL',
    year: '2021',
    type: 'Третья глава',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6b/85/bc/6b85bcae-314a-152d-c4cc-9a0a8753e290/21UM1IM25271.rgb.jpg/600x600bb.jpg',
    color: '#98a4b5',
    tracks: ['DEATH CULT INTRO', 'CABIN IN THE WOODS', "WHAT'S MY NAME", 'EVERYTHING IS BROKEN', 'HOT SHELLS'],
    story:
      'На третьем томе дуэт звучит как группа, которая уже знает свой культовый образ и доводит его до еще более холодной, индустриальной формы.',
    meaning:
      'Название работает как ощущение дна: усталость, обломки, злость после перегрева и попытка сохранить фирменную агрессию, когда сцена уже изменилась.',
  },
  {
    id: 'america',
    title: 'MY BLOODY AMERICA',
    year: '2023',
    type: 'Финальный альбом',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/65/e5/17/65e51712-59db-4c9f-e7ad-7790df122415/23UMGIM53329.rgb.jpg/600x600bb.jpg',
    color: '#ff2d2d',
    tracks: ['Hell (Prelude)', 'Skull & Bones 322', 'HAHA WACO', 'FUNNY', 'Pros'],
    story:
      'Альбом вышел 15 сентября 2023 года и подавался как последняя студийная глава City Morgue. После него дуэт еще играл концерты, но общий вектор стал сольным.',
    meaning:
      'Последняя запись превращает Америку в антиутопический фон: насилие как медиа-шум, нигилизм, усталость от собственного хаоса и прощание без красивой развязки.',
  },
]

const eras = [
  {
    id: 'roots',
    year: 'до 2017',
    title: 'Корни в нью-йоркском андеграунде',
    text:
      'Junius Rogers, известный как ZillaKami, двигался вокруг Hikari-Ultra и ранней SoundCloud-сцены. Vinicius Sosa, он же SosMula, пришел из уличного нью-йоркского бэкграунда. Их общий язык появился там, где рэп, панк, хоррор-визуал и интернет-провокация стали одной средой.',
    detail:
      'В биографии группы часто упоминают продюсера Thraxx как важнейшего архитектора раннего звука: сухой лоу-фай, разорванный бас и металлическая агрессия вместо обычной клубной гладкости.',
  },
  {
    id: 'spark',
    year: '2017',
    title: 'Первые синглы и шум вокруг клипов',
    text:
      'Первые треки выходили быстро и грубо: Go, Babbage Patch Kids, Yukk Mouth, Wardog Anthem, позже SHINNERS13. Именно в этот период City Morgue стали восприниматься не как обычный дуэт, а как опасный интернет-миф.',
    detail:
      'Важен был не только звук. Видео, образы, названия, монтаж и концертная энергетика работали как единый удар: фанаты приходили не за спокойным рэпом, а за ощущением тревоги и взрыва.',
  },
  {
    id: 'rise',
    year: '2018',
    title: 'Hell or High Water и первая большая волна',
    text:
      '33rd Blakk Glass, Sk8 Head и SHINNERS13 стали точками входа для многих слушателей. Затем вышел CITY MORGUE VOL. 1: HELL OR HIGH WATER, а ZillaKami появился на Vengeance у Denzel Curry, что сильно расширило аудиторию.',
    detail:
      'Первая популярность пришла из связки WorldStarHipHop, YouTube-клипов, SoundCloud-репутации и живых шоу, где толпа вела себя скорее как на хардкор-панке, чем как на обычном рэп-концерте.',
  },
  {
    id: 'blast',
    year: '2019-2021',
    title: 'Чарты, туры и закрепление формулы',
    text:
      'AS GOOD AS DEAD попал в топы Billboard и Apple Music Rock, а релизы TOXIC BOOGALOO и BOTTOM OF THE BARREL удержали их образ: ZillaKami как хриплый, почти гранжевый крик, SosMula как резкий ad-lib-монстр и Thraxx-подобная грязь в продакшне.',
    detail:
      'В этот период группа стала мостом между SoundCloud rap, nu-metal, hardcore punk и хорроркором. Они не пытались звучать "правильно"; их сила была в конфликте жанров.',
  },
  {
    id: 'split',
    year: '2022-2024',
    title: 'Последняя глава и расход по сольным дорогам',
    text:
      'С 2022 года участники публично намекали, что следующий альбом и туровый цикл могут стать последними для City Morgue. My Bloody America вышел в 2023 году как финальная студийная запись дуэта, после чего ZillaKami и SosMula все заметнее двигались как отдельные артисты.',
    detail:
      'Распад выглядит не как один театральный хлопок дверью, а как выгорание проекта: выполненные контрактные ожидания, сольные интересы, усталость от формулы и последний концертный круг. На официальной странице тура на июнь 2026 года нет будущих дат.',
  },
]

const trackStories = [
  {
    id: 'shinners',
    title: 'SHINNERS13',
    era: 'ранний взрыв',
    album: 'HELL OR HIGH WATER',
    note:
      'Один из треков, который сформировал культ City Morgue: бешеная лояльность, угрожающая подача, хардкорный ритм и клиповая эстетика, которую фанаты сразу запомнили.',
    writing:
      'Песня выросла из раннего периода, когда ZillaKami, SosMula и продюсеры строили звук на коротких, жестких ударах и максимальном контрасте голосов.',
    meaning:
      'Смысл не в подробной истории, а в образе банды и выживания: "мы против всех", без полутонов и без попытки понравиться радио.',
  },
  {
    id: 'blakk',
    title: '33rd Blakk Glass',
    era: 'первый вирусный гимн',
    album: 'HELL OR HIGH WATER',
    note:
      'Трек стал одной из визиток дуэта до выхода дебютника. Его обсуждали как пример того, насколько жестко рэп может принять металлическую подачу.',
    writing:
      'В центре - продакшн с тяжелым басом и грубой электронной текстурой. Куплеты построены на столкновении двух типов энергии: ZillaKami давит хрипом, SosMula режет более высоким и нервным тоном.',
    meaning:
      'Образ "черного стекла" читается как броня и угроза: хрупкая поверхность выглядит красивой, но внутри трека все работает на чувство неразбиваемости.',
  },
  {
    id: 'sk8',
    title: 'Sk8 Head',
    era: 'панк-скейт-ярость',
    album: 'HELL OR HIGH WATER',
    note:
      'Ранняя вещь, где особенно слышно, что City Morgue забирали язык скейт-культуры, уличной панк-сцены и SoundCloud-рэпа.',
    writing:
      'Минимум украшений, максимум прямого давления. Песня работает как короткий концертный заряд, который легко представить в слэме.',
    meaning:
      'Это не исповедь, а поза сопротивления: агрессивная свобода, грязный стиль и демонстративное нежелание быть аккуратными.',
  },
  {
    id: 'draino',
    title: 'DRAINO feat. Denzel Curry',
    era: 'мрачная мелодика',
    album: 'AS GOOD AS DEAD',
    note:
      'Один из самых запоминающихся треков второго альбома: участие Denzel Curry добавляет драматизма, а сама песня звучит темнее и мелодичнее обычного удара City Morgue.',
    writing:
      'Трек держится на готической атмосфере и более просторной структуре, поэтому агрессия не только бьет, но и тянет вниз.',
    meaning:
      'Название можно читать как метафору смывания боли и попытки заглушить внутренний шум. Это одна из точек, где за маской ярости слышна уязвимость.',
  },
  {
    id: 'balloons',
    title: 'THE BALLOONS',
    era: 'готический кошмар',
    album: 'AS GOOD AS DEAD',
    note:
      'Apple Music отдельно выделяет готичность этой вещи. Она показывает, что City Morgue могли строить страх не только громкостью, но и атмосферой.',
    writing:
      'Вокальная подача становится более тягучей, а инструментал оставляет больше пустого пространства, чем ранние синглы.',
    meaning:
      'Трек звучит как карнавал после катастрофы: внешне яркий образ, внутри - тревога, мрачный юмор и ощущение обреченности.',
  },
  {
    id: 'hurtworld',
    title: "HURTWORLD '99",
    era: 'Toxic Boogaloo',
    album: 'TOXIC BOOGALOO',
    note:
      'Лид-сингл микстейпа 2020 года. City Morgue снова сжимают звук до резкого, почти физического удара.',
    writing:
      'Песня не растягивает идею: короткая форма, жесткий повтор, шумная энергия и прямой концертный расчет.',
    meaning:
      'Название работает как мир боли: трек меньше рассказывает, больше помещает слушателя в состояние перегрева.',
  },
  {
    id: 'name',
    title: "WHAT'S MY NAME",
    era: 'третий том',
    album: 'BOTTOM OF THE BARREL',
    note:
      'Сингл к третьему альбому вернул группу к формату лозунга: легко кричать вместе с залом, трудно сделать вид, что это фоновая музыка.',
    writing:
      'Гитарная энергия и грубый бас дают треку почти спортивную структуру, где каждая фраза работает как удар по сцене.',
    meaning:
      'Это трек про самоназвание и контроль образа: City Morgue напоминают, кто они, даже когда вокруг уже много подражателей.',
  },
  {
    id: 'skull',
    title: 'Skull & Bones 322',
    era: 'финальная эпоха',
    album: 'MY BLOODY AMERICA',
    note:
      'Первый сингл финального альбома. Он открыл последний большой цикл City Morgue перед тем, как участники окончательно ушли в сольные траектории.',
    writing:
      'По звуку это поздняя City Morgue-формула: знакомая тяжесть, но с более усталым, антиутопическим оттенком.',
    meaning:
      'Здесь много символики власти, тайных знаков и апокалиптической Америки. Трек звучит как титры к проекту, который сам себя сжигает.',
  },
]

const sources = [
  {
    label: 'Официальный сайт City Morgue',
    url: 'https://www.citymorgueofficial.com/',
  },
  {
    label: 'Официальная страница тура',
    url: 'https://www.citymorgueofficial.com/tour/',
  },
  {
    label: 'Goodlive Artists: биография, чарты, My Bloody America',
    url: 'https://goodliveartists.com/artists/city-morgue',
  },
  {
    label: 'Apple Music: About City Morgue и страницы альбомов',
    url: 'https://music.apple.com/us/artist/city-morgue/1361386830',
  },
  {
    label: 'Revolver: интервью о trap metal и названии группы',
    url: 'https://www.revolvermag.com/music/city-morgue-getting-weird-trap-metals-most-dangerous-duo/',
  },
  {
    label: 'Thrasher: интервью о панк-влиянии',
    url: 'https://www.thrashermagazine.com/articles/music-interviews/city-morgue-interview/',
  },
  {
    label: 'HotNewHipHop: материал о финальном альбоме',
    url: 'https://www.hotnewhiphop.com/714187-city-morgue-my-bloody-america',
  },
]

function Stat({ value, label }) {
  return (
    <div className="stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function EraButton({ era, isActive, onPick }) {
  return (
    <button className={`era-button ${isActive ? 'active' : ''}`} onClick={() => onPick(era.id)}>
      <span>{era.year}</span>
      {era.title}
    </button>
  )
}

function AlbumCard({ album, isActive, onPick }) {
  return (
    <button
      className={`album-card ${isActive ? 'active' : ''}`}
      style={{ '--album-color': album.color }}
      onClick={() => onPick(album.id)}
    >
      <img src={album.cover} alt={`Обложка ${album.title}`} />
      <span>{album.year}</span>
      <h3>{album.title}</h3>
      <p>{album.type}</p>
    </button>
  )
}

function TrackButton({ track, isActive, onPick }) {
  return (
    <button className={`track-button ${isActive ? 'active' : ''}`} onClick={() => onPick(track.id)}>
      <Radio size={18} />
      <span>{track.title}</span>
    </button>
  )
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function SourceLink({ source }) {
  return (
    <a className="source-link" href={source.url} target="_blank" rel="noreferrer">
      <ExternalLink size={16} />
      {source.label}
    </a>
  )
}

function App() {
  const [activeEra, setActiveEra] = useState(eras[2].id)
  const [activeAlbum, setActiveAlbum] = useState(albums[0].id)
  const [activeTrack, setActiveTrack] = useState(trackStories[0].id)
  const [noiseMode, setNoiseMode] = useState(true)

  const selectedEra = eras.find((era) => era.id === activeEra)
  const selectedAlbum = albums.find((album) => album.id === activeAlbum)
  const selectedTrack = trackStories.find((track) => track.id === activeTrack)

  return (
    <main className={noiseMode ? 'noise-on' : 'noise-off'}>
      <section className="hero-section" id="top">
        <div className="blood-rain" aria-hidden="true"></div>
        <nav className="topbar" aria-label="Главная навигация">
          <a href="#bio">Биография</a>
          <a href="#albums">Альбомы</a>
          <a href="#tracks">Треки</a>
          <a href="#split">Распад</a>
          <button onClick={() => setNoiseMode((value) => !value)}>
            <AudioWaveform size={18} />
            {noiseMode ? 'Шум включен' : 'Шум выключен'}
          </button>
        </nav>

        <div className="hero-layout">
          <div className="hero-copy">
            <span className="warning-line">New York trap metal dossier</span>
            <h1 data-text="CITY MORGUE">CITY MORGUE</h1>
            <p>
              ZillaKami и SosMula превратили рэп в бетонный подвал с гитарами, 808-басом,
              панк-агрессией и хоррор-образом. Это история о том, как интернет-андеграунд
              стал культом, дошел до чартов и сгорел в финальном альбоме.
            </p>
            <div className="hero-actions">
              <a href="#albums" className="primary-action">
                <Disc3 size={19} />
                Смотреть альбомы
              </a>
              <a href="#tracks" className="secondary-action">
                <Flame size={19} />
                Истории треков
              </a>
            </div>
          </div>

          <div className="cover-stack" aria-label="Коллаж обложек City Morgue">
            {albums.slice(0, 4).map((album, index) => (
              <img
                key={album.id}
                src={album.cover}
                alt={`Обложка ${album.title}`}
                style={{ '--stack-index': index }}
              />
            ))}
          </div>
        </div>

        <div className="stats-row">
          <Stat value="2017" label="старт дуэта" />
          <Stat value="5" label="ключевых релизов" />
          <Stat value="NYC" label="корни сцены" />
          <Stat value="2023" label="финальный альбом" />
        </div>
      </section>

      <section className="bio-section" id="bio">
        <SectionTitle eyebrow="биография" title="От SoundCloud-шума до культа">
          История City Morgue построена не как гладкая карьера, а как серия взрывов: ранние
          синглы, вирусные клипы, туры, чартовый прорыв и финальная усталость проекта.
        </SectionTitle>

        <div className="era-grid">
          <div className="era-list">
            {eras.map((era) => (
              <EraButton
                key={era.id}
                era={era}
                isActive={activeEra === era.id}
                onPick={setActiveEra}
              />
            ))}
          </div>
          <article className="era-panel">
            <span>{selectedEra.year}</span>
            <h3>{selectedEra.title}</h3>
            <p>{selectedEra.text}</p>
            <p>{selectedEra.detail}</p>
          </article>
        </div>

        <div className="manifesto-grid">
          <article>
            <Skull />
            <h3>Что представляет собой группа</h3>
            <p>
              City Morgue - это дуэт на границе рэпа и тяжелой сцены. Их можно описать как
              trap metal, punk rap, horrorcore и nu-metal rap, но точнее сказать так: они
              сделали музыку, которая звучит как драка между SoundCloud-рэпом и подвальным
              хардкор-шоу.
            </p>
          </article>
          <article>
            <Flame />
            <h3>О чем читают тексты</h3>
            <p>
              В текстах много злости, нигилизма, уличных образов, оружейной символики,
              наркотической тьмы, травмы и черного юмора. При этом часть песен работает не
              как реалистичный дневник, а как экстремальный сценический персонаж, созданный
              для давления на слушателя.
            </p>
          </article>
          <article>
            <AudioWaveform />
            <h3>Почему их заметили</h3>
            <p>
              Их ранняя популярность выросла из видео, которые невозможно было перепутать,
              и звука, который ломал привычный рэп-формат. После фита ZillaKami у Denzel
              Curry и релиза Hell or High Water аудитория стала намного шире, а второй
              альбом уже зашел в чарты.
            </p>
          </article>
        </div>
      </section>

      <section className="albums-section" id="albums">
        <SectionTitle eyebrow="дискография" title="Обложки, движение, смысл альбомов">
          Нажимай на релиз: карточка ниже меняет историю альбома, ключевые треки и
          настроение записи.
        </SectionTitle>

        <div className="album-grid">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
              isActive={activeAlbum === album.id}
              onPick={setActiveAlbum}
            />
          ))}
        </div>

        <article className="album-detail" style={{ '--album-color': selectedAlbum.color }}>
          <img src={selectedAlbum.cover} alt={`Обложка ${selectedAlbum.title}`} />
          <div>
            <span>{selectedAlbum.year} / {selectedAlbum.type}</span>
            <h3>{selectedAlbum.title}</h3>
            <p>{selectedAlbum.story}</p>
            <p>{selectedAlbum.meaning}</p>
            <ul>
              {selectedAlbum.tracks.map((track) => (
                <li key={track}>{track}</li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      <section className="tracks-section" id="tracks">
        <SectionTitle eyebrow="треки" title="Истории, написание и смысл">
          Без цитирования текстов: только пересказ контекста, звучания и идеи песен.
        </SectionTitle>

        <div className="track-layout">
          <div className="track-list">
            {trackStories.map((track) => (
              <TrackButton
                key={track.id}
                track={track}
                isActive={activeTrack === track.id}
                onPick={setActiveTrack}
              />
            ))}
          </div>
          <article className="track-panel">
            <span>{selectedTrack.era} / {selectedTrack.album}</span>
            <h3>{selectedTrack.title}</h3>
            <p>{selectedTrack.note}</p>
            <div>
              <h4>Как написан</h4>
              <p>{selectedTrack.writing}</p>
            </div>
            <div>
              <h4>Смысл</h4>
              <p>{selectedTrack.meaning}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="split-section" id="split">
        <div>
          <SectionTitle eyebrow="финал" title="Как группа распалась">
            City Morgue не исчезли за одну ночь. Их финал был постепенным: участники
            говорили о последнем туре и последнем альбоме, My Bloody America вышел как
            прощальный студийный релиз, а дальше центр тяжести ушел в сольные карьеры.
          </SectionTitle>
          <p>
            ZillaKami уже развивал более личный и мелодичный материал, а SosMula уходил в
            собственную "sleez"-эстетику, где больше трэповой бравады, адлибов и
            карикатурного криминального театра. На июнь 2026 года официальный сайт не
            показывает будущих дат City Morgue, поэтому проект фактически выглядит
            завершенным как активная группа.
          </p>
        </div>
        <div className="split-poster">
          <img src={albums[4].cover} alt="Обложка My Bloody America" />
          <span>final studio album</span>
        </div>
      </section>

      <section className="sources-section" id="sources">
        <SectionTitle eyebrow="источники" title="На чем собран контент">
          Данные сверены по официальным страницам, музыкальным платформам и интервью.
        </SectionTitle>
        <div className="sources-grid">
          {sources.map((source) => (
            <SourceLink key={source.url} source={source} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
