// Markup of the invitation. The couple's full names appear once, in the hero.
const VENUE_QUERY = encodeURIComponent('Sangamam Marriage Hall, Podanur, Coimbatore')
const GOOGLE_CALENDAR =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Nikkah — Washim & Rifana') +
  '&dates=20270124T053000Z/20270124T063000Z' +
  '&location=' + VENUE_QUERY

const Divider = () => <div className="gold-divider reveal" aria-hidden="true"><i></i></div>

export default function Page() {
  return (
    <>
      <div id="opening">
        <div className="opening-stage">
          <video id="opening-video" src="assets/opening-video.mp4" poster="assets/opening-poster.jpg" muted playsInline preload="auto"></video>

          <div className="opening-top">
            <p className="opening-kicker">You are invited</p>
            <p className="opening-title">Our Nikkah</p>
          </div>
          <button className="open-invitation-btn" id="open-invitation-btn">Open Invitation</button>


          <button className="skip-btn" id="skip-btn">Skip</button>
        </div>
      </div>

      <section id="hero" className="bg-section">
        <div className="particles"></div>
        <div className="content hero-inner">
          <div className="arabic reveal" lang="ar" dir="rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
          <p className="eyebrow reveal">The Nikkah of</p>
          <h1>
            <span className="name reveal">M. Ahamed<br />Washim Raja</span>
            <span className="amp reveal">weds</span>
            <span className="name reveal">A. Rifana<br />Parveen</span>
          </h1>
          <div className="date-pill reveal">Sunday · 24 January 2027</div>
        </div>
        <div className="scroll-indicator"><span>Scroll</span><div className="line"></div></div>
      </section>

      <section id="family" className="bg-section">
        <div className="content">
          <p className="verse reveal">“And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.”</p>
          <p className="verse-source reveal">Surah Ar-Rum 30:21</p>
          <Divider />
          <h2 className="section-title reveal">With Joyful Hearts</h2>
          <p className="section-sub reveal">With the blessings of Almighty Allah, we invite you and your family to grace the Nikkah of our beloved son</p>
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
          <p className="eyebrow reveal">Save the date</p>
          <h2 className="section-title reveal">The Nikkah</h2>
          <Divider />
          <div className="date-block reveal">
            <span className="side">Sunday</span>
            <span className="day">24</span>
            <span className="side">11 AM</span>
          </div>
          <p className="month reveal">January 2027</p>
          <p className="time reveal">11:00 AM — 12:00 PM</p>
          <Divider />
          <p className="venue-line reveal">Sangamam Marriage Hall<br /><span>Podanur, Coimbatore</span></p>
        </div>
      </section>

      <section id="countdown" className="bg-section">
        <div className="content">
          <p className="eyebrow reveal">Counting the moments</p>
          <h2 className="section-title reveal">Until the Blessed Day</h2>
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
          <h2 className="section-title reveal">Find Your Way</h2>
          <p className="section-sub reveal">We can’t wait to welcome you</p>
          <div className="venue-card reveal">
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
          <p className="dua reveal">May Allah bless you both, shower His blessings upon you, and unite you in goodness.</p>
          <Divider />
          <h2 className="reveal">Thank You</h2>
          <p className="reveal">Your presence and prayers will be the greatest blessing on our special day.</p>
          <p className="eyebrow reveal">With best compliments from the groom’s family</p>
        </div>
      </section>

      <div className="floating-controls">
        <button className="fab" id="music-fab" title="Play/Pause music" aria-label="Play or pause music">♪</button>
      </div>

      <audio id="bg-music" src="assets/song.mp3" loop preload="auto"></audio>
    </>
  )
}
