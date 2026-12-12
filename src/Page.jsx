// Markup of the invitation. The couple's full names appear once, in the hero.
const VENUE_QUERY = encodeURIComponent('Sangamam Marriage Hall, Podanur, Coimbatore')
const GOOGLE_CALENDAR =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Nikkah — Washim & Rifana') +
  '&dates=20270124T053000Z/20270124T063000Z' +
  '&location=' + VENUE_QUERY

// January 2027 starts on a Friday
const MONTH_DAYS = [...Array(5).fill(''), ...Array.from({ length: 31 }, (_, i) => i + 1)]

const WHATSAPP_SHARE =
  'https://wa.me/?text=' +
  encodeURIComponent('You are warmly invited to our Nikkah on Sunday, 24 January 2027. ' + (typeof location !== 'undefined' ? location.href : ''))

const Divider = () => <div className="gold-divider reveal" aria-hidden="true"><i></i></div>

export default function Page() {
  return (
    <>
      <div id="opening">
        <div className="opening-stage">
          <video id="opening-video" src="assets/opening-video.mp4" poster="assets/opening-poster.jpg" muted playsInline preload="auto"></video>

          <div className="opening-shade"></div>

          <div className="opening-top">
            <p className="arabic" lang="ar" dir="rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            <p className="opening-kicker">You are invited</p>
            <p className="opening-title">Our Nikkah</p>
          </div>
          <button className="open-invitation-btn" id="open-invitation-btn">Open Invitation</button>


          <button className="skip-btn" id="skip-btn">Skip</button>
        </div>
      </div>

      <div className="petals" aria-hidden="true"></div>

      <section id="hero" className="bg-section">
        <div className="content hero-inner">
          <div className="arabic reveal" lang="ar" dir="rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
          <p className="eyebrow reveal">The Nikkah of</p>
          <h1>
            <span className="name foil write"><b className="cap">M</b>.<b className="cap">A</b>hamed <b className="cap">W</b>ashim <b className="cap">R</b>aja</span>
            <span className="amp reveal">&amp;</span>
            <span className="name foil write"><b className="cap">A</b>.<b className="cap">R</b>ifana <b className="cap">P</b>arveen</span>
          </h1>
          <div className="date-pill reveal">Sunday · 24 January 2027</div>
        </div>
        <div className="scroll-indicator">Scroll down ↓</div>
      </section>

      <section id="family" className="bg-section">
        <div className="content">
          <p className="verse reveal">“And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.”</p>
          <p className="verse-source reveal">Surah Ar-Rum 30:21</p>
          <Divider />
          <h2 className="section-title foil reveal">With Joyful Hearts</h2>
          <p className="section-sub reveal">With the blessings of Almighty Allah, we invite you and your family to grace the Nikkah of our beloved children’s</p>
          <div className="families stagger-group">
            <div className="family-card">
              <div className="eyebrow">Groom’s Parents</div>
              <p>S. Mohamed Ali<span>&amp;</span>M. Sagubar Nisha</p>
            </div>
            <div className="family-card">
              <div className="eyebrow">Bride’s Parents</div>
              <p>A. Alavudeen<span>&amp;</span>A. Raseetha Beena</p>
            </div>
          </div>
        </div>
      </section>

      <section id="event" className="bg-section">
        <div className="content">
          <p className="eyebrow reveal">Mark your calendar</p>
          <h2 className="section-title foil reveal">Save the Date</h2>
          <Divider />
          <div className="calendar reveal">
            <p className="calendar-month">January 2027</p>
            <div className="calendar-grid">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={'w' + i} className="dow">{d}</span>)}
              {MONTH_DAYS.map((d, i) => d === 24
                ? (
                  <span key={i} className="wedding" id="date-scratch" role="button" tabIndex={0} aria-label="Scratch to reveal the wedding date: 24">
                    <i className="glow" aria-hidden="true"></i>
                    <i className="ring" aria-hidden="true"></i>
                    <i className="ring r2" aria-hidden="true"></i>
                    <b className="day-num">24</b>
                    <em className="burst" aria-hidden="true">{Array.from({ length: 12 }, (_, k) => <s key={k} style={{ '--a': k * 30 + 'deg' }}></s>)}</em>
                    <canvas className="scratch" width="44" height="44" aria-hidden="true"></canvas>
                  </span>
                )
                : <span key={i}>{d}</span>)}
            </div>
          </div>
          <p className="scratch-hint reveal" id="scratch-hint"><span className="hand" aria-hidden="true">☝</span> Scratch to reveal the date</p>
          <div className="when reveal">
            <p className="day-name">Sunday, 24th January</p>
            <p className="time">11:00 AM — 12:00 PM</p>
          </div>
        </div>
      </section>

      <section id="countdown" className="bg-section">
        <div className="content">
          <p className="eyebrow reveal">Counting the moments</p>
          <h2 className="section-title foil reveal">Until the Blessed Day</h2>
          <Divider />
          <div className="countdown-grid reveal">
            <div className="count-card"><div className="num" id="cd-days">00</div><div className="lbl">Days</div></div>
            <div className="count-card"><div className="num" id="cd-hours">00</div><div className="lbl">Hours</div></div>
            <div className="count-card"><div className="num" id="cd-mins">00</div><div className="lbl">Minutes</div></div>
            <div className="count-card"><div className="num" id="cd-secs">00</div><div className="lbl">Seconds</div></div>
          </div>
          <div className="calendar-links reveal">
            <a className="map-btn" href={GOOGLE_CALENDAR} target="_blank" rel="noopener">Add to Google Calendar</a>
            <a className="text-link" href="assets/nikkah.ics" download>Apple / Outlook calendar</a>
          </div>
        </div>
      </section>

      <section id="location" className="bg-section">
        <div className="content">
          <p className="eyebrow reveal">Join us at</p>
          <h2 className="section-title foil reveal">The Venue</h2>
          <div className="venue-card reveal">
            <span className="pin" aria-hidden="true">📍</span>
            <h3 className="venue-name">Sangamam Marriage Hall</h3>
            <p className="venue-place">Podanur, Coimbatore</p>
            <div className="venue-map">
              <iframe title="Map to Sangamam Marriage Hall" src={`https://www.google.com/maps?q=${VENUE_QUERY}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
            </div>
            <a className="map-btn" href={`https://www.google.com/maps/search/?api=1&query=${VENUE_QUERY}`} target="_blank" rel="noopener">Open Google Maps</a>
          </div>
        </div>
      </section>

      <section id="thankyou" className="bg-section">
        <div className="content thankyou-inner">
          <div className="arabic reveal" lang="ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</div>
          <p className="dua reveal">May Allah bless us both, shower His blessings upon us, and unite us in goodness.</p>
          <Divider />
          <h2 className="foil reveal">Thank You</h2>
          <p className="thanks-text reveal">Your presence and prayers will be the greatest blessing on our special day.</p>
          <p className="eyebrow compliments reveal">With best compliments from<br />groom &amp; bride family</p>
          <a className="map-btn reveal" href={WHATSAPP_SHARE} target="_blank" rel="noopener">Share on WhatsApp</a>
        </div>
      </section>

      <div className="floating-controls">
        <button className="fab" id="music-fab" title="Play/Pause music" aria-label="Play or pause music">♪</button>
      </div>

      <audio id="bg-music" src="assets/song.mp3" loop preload="auto"></audio>
    </>
  )
}
