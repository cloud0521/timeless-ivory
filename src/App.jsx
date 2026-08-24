import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';

import {
  ArrowDown,
  Check,
  ChevronDown,
  Gift,
  Music2,
  Pause,
} from 'lucide-react';

import { useWeddingExperience } from './contexts/WeddingExperienceContext';

import {
  isSupabaseConfigured,
  supabase,
  weddingSlug,
} from './lib/supabase';

import attireIllustration from './assets/attire-illustration.png';
import attirePalette from './assets/attire-palette.png';
import ceremonyChurch from './assets/ceremony-church.png';
import erMonogram from './assets/er-monogram.png';
import invitationFloralLarge from './assets/invitation-floral-large.png';
import invitationSprig from './assets/invitation-sprig.png';
import receptionVenueIllustration from './assets/reception-venue-illustration.png';
import storyUmbrellaCouple from './assets/story-umbrella-couple.png';
import page1and from './assets/sample-wedding/extras/and.png';
import page1btn from './assets/sample-wedding/extras/btn.png';
import page1leave from './assets/sample-wedding/leaves/btleaf.png';
import page2tlleave from './assets/sample-wedding/leaves/leave1.png';


/* =========================================================
   GLOBAL ANIMATION
========================================================= */

const ease = [0.22, 1, 0.36, 1];


/* =========================================================
   REUSABLE FADE COMPONENT
========================================================= */

function Fade({
  children,
  className = '',
  delay = 0,
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: reduced ? 0 : 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.18,
      }}
      transition={{
        duration: reduced ? 0.1 : 0.9,
        delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
}


/* =========================================================
   MONOGRAM
========================================================= */

function Mark({
  initials,
  className = '',
}) {
  return (
    <span
      className={`ti-mark ${className}`}
      role="img"
      aria-label={`${initials} wedding monogram`}
    >
      <img
        src={erMonogram}
        alt=""
        aria-hidden="true"
      />
    </span>
  );
}


/* =========================================================
   SECTION LABEL
========================================================= */

function Label({
  index,
  children,
}) {
  return (
    <div className="ti-label">
      <span>
        {String(index).padStart(2, '0')}
      </span>

      <p>{children}</p>
    </div>
  );
}


/* =========================================================
   ROLLING COUNTDOWN VALUE
========================================================= */

function RollingCountdownValue({ value }) {
  const reduced = useReducedMotion();

  return (
    <span className="ti-countdown-value">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          initial={{
            y: reduced ? '0%' : '100%',
            opacity: reduced ? 1 : 0.3,
          }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{
            y: reduced ? '0%' : '-100%',
            opacity: reduced ? 1 : 0.3,
          }}
          transition={{
            duration: reduced ? 0.01 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}


/* =========================================================
   SAVE THE DATE
========================================================= */

function SaveTheDate({ identity }) {
  const date = new Date(identity.weddingDate);

  const parts = {
    month: new Intl.DateTimeFormat('en-PH', {
      month: 'long',
      timeZone: 'Asia/Manila',
    }).format(date),

    day: new Intl.DateTimeFormat('en-PH', {
      day: '2-digit',
      timeZone: 'Asia/Manila',
    }).format(date),

    weekday: new Intl.DateTimeFormat('en-PH', {
      weekday: 'long',
      timeZone: 'Asia/Manila',
    }).format(date),

    year: new Intl.DateTimeFormat('en-PH', {
      year: 'numeric',
      timeZone: 'Asia/Manila',
    }).format(date),
  };

  const [firstName, secondName] =
    identity.coupleNames.split(/\s*&\s*/);

  return (
    <section
      className="ti-save-date"
      aria-label={`Save the date for ${identity.coupleNames}`}
    >
      <Fade className="ti-save-date-wrap">

        <Label index={1}>
          Save the date
        </Label>

        <div className="ti-save-date-card">
           <img
            className="ti-page2-leave"
            src={
              page2tlleave
            }
            alt=""
          />
          <div className="ti-save-date-content">    
            <p className="ti-std-title">Save the date</p>

            <div className="ti-std-rule" aria-hidden="true">
              <i>✥</i>
            </div>

            <p className="ti-std-kicker">For the wedding of</p>

            <h2>
              <span>{firstName}</span>
            </h2>
               <img src={page1and}/>
               <h2>
              <span>{secondName}</span>
            </h2>
            <p className="ti-std-month">{parts.month}</p>

            <div className="ti-std-date">
              <span>{parts.weekday}</span>
              <strong>{parts.day}</strong>
              <span>{parts.year}</span>
            </div>

            <p className="ti-std-follow">
              Formal invitation<br />to follow
            </p>
              <img src={page1leave}></img>
          </div>
        </div>

      </Fade>
    </section>
  );
}


/* =========================================================
   OPENING GATE
========================================================= */

function OpeningGate({
  identity,
  opening,
  onEnter,
}) {
  const [firstName, secondName] =
    identity.coupleNames.split(/\s*&\s*/);

  const [leaving, setLeaving] = useState(false);

  const reduced = useReducedMotion();

  const enter = () => {
    setLeaving(true);

    window.setTimeout(
      onEnter,
      reduced ? 100 : 1000,
    );
  };

  return (
    <motion.main
      className="ti-gate"
      animate={
        leaving
          ? { opacity: 0 }
          : { opacity: 1 }
      }
      transition={{
        duration: reduced ? 0.1 : 0.9,
      }}
    >
      <div className='btleaf'>
        <img src={page1leave} alt="">
        </img>
      </div>
      <div className="ti-gate-center">

        <Mark
          initials={identity.shortNames}
          className="ti-mark--gate"
        />

        <p>
          {opening.familyLine}
        </p>

        <h1>
          <span>{firstName}</span>
            <img src={page1and}></img>
          <span>{secondName}</span>
        </h1>

        <span>
          {opening.revealLine}
        </span>

        <button
          type="button"
          onClick={enter}
        >
          Open invitation
            
        </button>
        <img src={page1btn} type="button"
          onClick={enter} className='btn'/>

      </div>
   
      <blockquote>
        “{opening.verse}”{' '}
        <cite>
          {opening.citation}
        </cite>
      </blockquote>
        
    </motion.main>
  );
}


/* =========================================================
   DISSOLVING MEMORY GALLERY
========================================================= */

function classifyMemoryPhoto(photo, ratio) {
  if (photo.aspectMode) return photo.aspectMode;
  if (ratio > 1.2) return 'landscape';
  if (ratio >= 0.85) return 'square';
  return 'portrait';
}

function MemoryGallery({ gallery, names }) {
  const [active, setActive] = useState(0);
  const [outgoing, setOutgoing] = useState(null);
  const [photoModes, setPhotoModes] = useState({});
  const reduced = useReducedMotion();
  const touch = useRef(null);
  const timer = useRef(null);
  const imageCache = useRef(new Map());

  const preloadPhoto = (photo) => {
    if (!photo?.src) return Promise.resolve();
    if (imageCache.current.has(photo.src)) return imageCache.current.get(photo.src);

    const request = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        const ratio = image.naturalWidth / image.naturalHeight;
        setPhotoModes((current) => ({
          ...current,
          [photo.id]: classifyMemoryPhoto(photo, ratio),
        }));
        resolve(image);
      };
      image.onerror = () => resolve(null);
      image.src = photo.src;
    });

    imageCache.current.set(photo.src, request);
    return request;
  };

  useEffect(() => {
    const nearby = [
      gallery[active],
      gallery[(active + 1) % gallery.length],
      gallery[(active - 1 + gallery.length) % gallery.length],
    ];
    nearby.forEach((photo) => preloadPhoto(photo));
  }, [active, gallery]);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  const goTo = async (next) => {
    if (next === active || outgoing !== null) return;

    await preloadPhoto(gallery[next]);

    if (reduced) {
      setActive(next);
      return;
    }

    setOutgoing(active);
    setActive(next);
    timer.current = window.setTimeout(() => setOutgoing(null), 1900);
  };

  const move = (direction) => {
    goTo((active + direction + gallery.length) % gallery.length);
  };

  const activePhoto = gallery[active];
  const activeMode = photoModes[activePhoto.id] || activePhoto.aspectMode || 'portrait';
  const outgoingPhoto = outgoing !== null ? gallery[outgoing] : null;
  const outgoingMode = outgoingPhoto
    ? photoModes[outgoingPhoto.id] || outgoingPhoto.aspectMode || 'portrait'
    : null;

  return (
    <div
      className="ti-memory-gallery"
      role="region"
      aria-label={`${names}'s wedding moments`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
      onPointerDown={(event) => {
        touch.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        if (!touch.current) return;
        const dx = event.clientX - touch.current.x;
        const dy = event.clientY - touch.current.y;
        touch.current = null;

        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          move(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        touch.current = null;
      }}
    >
      <div className="ti-memory-label">
        <span>08</span>
        <p>Our moments</p>
        <i aria-hidden="true" />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          className="ti-memory-caption"
          key={activePhoto.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : 0.22 }}
        >
          {activePhoto.caption}
        </motion.p>
      </AnimatePresence>

      <button
        className="ti-memory-photo-stage"
        type="button"
        onClick={() => move(1)}
        aria-label="Show next wedding photograph"
      >
        <div className="ti-memory-photo-stack">
          <div className={`ti-memory-layer ti-memory-layer--${activeMode}`}>
            <img
              className="ti-memory-photo"
              src={activePhoto.src}
              alt={activePhoto.alt}
              onLoad={(event) => {
                const ratio = event.currentTarget.naturalWidth / event.currentTarget.naturalHeight;
                setPhotoModes((current) => ({
                  ...current,
                  [activePhoto.id]: classifyMemoryPhoto(activePhoto, ratio),
                }));
              }}
              style={{
                objectPosition: activePhoto.objectPosition || activePhoto.focalPoint || 'center',
                transform: `scale(${activePhoto.scale || 1})`,
              }}
            />
          </div>

          {outgoingPhoto && (
            <motion.svg
              className={`ti-memory-outgoing ti-memory-layer--${outgoingMode}`}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              initial={{ opacity: 1 }}
              animate={{ opacity: reduced ? 0 : 1 }}
              transition={{ duration: reduced ? 0.45 : 0 }}
            >
              <defs>
                <filter id="memory-softness" x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="4.5" />
                </filter>
                <mask id="memory-dissolve-mask">
                  <rect width="100" height="100" fill="white" />
                  <g className="ti-memory-holes" filter="url(#memory-softness)" fill="black">
                    <circle cx="17" cy="18" r="11" />
                    <circle cx="67" cy="12" r="10" />
                    <circle cx="89" cy="42" r="12" />
                    <circle cx="45" cy="48" r="13" />
                    <circle cx="14" cy="69" r="12" />
                    <circle cx="73" cy="78" r="14" />
                    <circle cx="38" cy="96" r="12" />
                  </g>
                </mask>
              </defs>
              <image
                href={outgoingPhoto.src}
                width="100"
                height="100"
                preserveAspectRatio="xMidYMid meet"
                mask="url(#memory-dissolve-mask)"
              />
            </motion.svg>
          )}
        </div>
      </button>

      <div className="ti-memory-footer">
        <p>{names}</p>
        <div aria-label={`Photograph ${active + 1} of ${gallery.length}`}>
          {gallery.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              className={index === active ? 'is-active' : ''}
              onClick={() => goTo(index)}
              aria-label={`Show photograph ${index + 1}: ${photo.caption}`}
              aria-current={index === active ? 'true' : undefined}
            >
              {index === active ? '◇' : '·'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


/* =========================================================
   PRESENT + PRACTICAL NOTES
========================================================= */

function PresentCard({ gift, names }) {
  const reduced = useReducedMotion();
  const [titleLead, titleTail = 'and Gratitude'] = gift.title.split(/\s+and\s+/i);

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduced ? 0 : 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: reduced ? 0.01 : 0.85, delay, ease },
  });

  return (
    <section className="ti-present" aria-labelledby="present-title">
      <span className="ti-present-botanical ti-present-botanical--top" aria-hidden="true" />
      <span className="ti-present-botanical ti-present-botanical--bottom" aria-hidden="true" />

      <div className="ti-present-inner">
        <motion.div className="ti-present-ornament" aria-hidden="true" {...reveal()}>
          <Gift />
          <i />
        </motion.div>

        <motion.h2 id="present-title" {...reveal(0.08)}>
          {titleLead}
          <span>and {titleTail}</span>
        </motion.h2>

        <motion.span className="ti-present-divider" aria-hidden="true" {...reveal(0.14)}>
          <i />
        </motion.span>

        <motion.p className="ti-present-lead" {...reveal(0.18)}>
          <span>Your presence and prayers are</span>
          <span>the greatest gifts we could receive.</span>
        </motion.p>

        <motion.div
          className="ti-present-glass"
          initial={{ opacity: 0, scale: reduced ? 1 : 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduced ? 0.01 : 0.95, delay: reduced ? 0 : 0.22, ease }}
        >
          <span className="ti-present-glass-light" aria-hidden="true" />

          <p>
            <span>Should you wish to honor us with a gift,</span>
            <span>your thoughtful gesture would be</span>
            <span>warmly appreciated.</span>
          </p>

          <span className="ti-present-glass-divider" aria-hidden="true"><i /></span>

          <p>
            <span>For those who prefer to give in another way,</span>
            <span>a monetary gift toward the life</span>
            <span>we are building together</span>
            <span>would be cherished with</span>
            <span>heartfelt gratitude.</span>
          </p>
        </motion.div>

        <motion.footer className="ti-present-signature" {...reveal(0.34)}>
          <span>{names.replace(/\s*[♡&]\s*/g, ' & ').toUpperCase()}</span>
          <i aria-hidden="true" />
        </motion.footer>
      </div>
    </section>
  );
}

function FewNotesCard({ guide, faqs, openFaq, setOpenFaq }) {
  return (
    <section className="ti-few-notes" aria-labelledby="few-notes-title">
      <Fade className="ti-few-notes-heading">
        <span>{guide?.eyebrow || 'Guest guide'}</span>
        <h2 id="few-notes-title">{guide?.title || 'A few thoughtful notes'}</h2>
        {guide?.intro && <p>{guide.intro}</p>}
      </Fade>

      <div className="ti-faqs">
        {faqs.map((faq, index) => (
          <article key={faq.id}>
            <button
              type="button"
              className={index % 2 === 0 ? 'is-forward' : 'is-reversed'}
              onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              aria-expanded={openFaq === faq.id}
            >
              <span className="ti-faq-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="ti-faq-question">{faq.question}</span>
              <ChevronDown className="ti-faq-chevron" />
            </button>

            <AnimatePresence>
              {openFaq === faq.id && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  {faq.answer}
                </motion.p>
              )}
            </AnimatePresence>
          </article>
        ))}
      </div>
    </section>
  );
}


/* =========================================================
   MAIN APP
========================================================= */

export default function App() {

  /* ---------------------------------------------------------
     Wedding data
  --------------------------------------------------------- */

  const experience =
    useWeddingExperience();

  const {
    identity,
    opening,
    assets,
    copy,
    schedule,
    gallery,
    entourage = [],
    gifts = [],
    faqs = [],
    branding,
    rsvp,
  } = experience;


  const [
    firstName,
    secondName,
  ] = identity.coupleNames.split(
    /\s*&\s*/,
  );

  const reduced =
    useReducedMotion();

  const entourageSections = useMemo(() => {
    const sectionOrder = [
      'Parents of the Bride',
      'Parents of the Groom',
      'Principal Sponsors',
      'Secondary Sponsors',
      'Maid of Honor',
      'Best Man',
      'Bridesmaids',
      'Groomsmen',
      'Flower Girl',
      'Ring Bearer',
    ];

    return sectionOrder
      .map((title) => ({
        title,
        people: entourage.filter((person) => person.role === title),
      }))
      .filter((section) => section.people.length > 0);
  }, [entourage]);


  /* ---------------------------------------------------------
     General state
  --------------------------------------------------------- */

  const [
    entered,
    setEntered,
  ] = useState(false);

  const [
    music,
    setMusic,
  ] = useState(false);

  const [
    openFaq,
    setOpenFaq,
  ] = useState(null);


  /* ---------------------------------------------------------
     RSVP state
  --------------------------------------------------------- */

  const [
    submitted,
    setSubmitted,
  ] = useState(false);

  const [
    submitting,
    setSubmitting,
  ] = useState(false);

  const [
    rsvpError,
    setRsvpError,
  ] = useState('');


  const attendanceOptions =
    rsvp.questions.find(
      (question) =>
        question.id ===
        'attendance',
    )?.options || [];

  const seatOptions =
    rsvp.questions.find(
      (question) =>
        question.id ===
        'guest-count',
    )?.options || [];

  const responseDeadline = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Manila',
  }).format(new Date(rsvp.deadline));

  const responseSignature = identity.coupleNames
    .replace(/\s*[♡&]\s*/g, ' & ')
    .toUpperCase();


  const [
    form,
    setForm,
  ] = useState({
    name: '',

    attendance:
      attendanceOptions[0]
        ?.value || 'yes',

    guests:
      seatOptions[0]
        ?.value ||
      String(
        rsvp.defaultReservedSeats,
      ),

    message: '',
  });


  /* ---------------------------------------------------------
     Countdown
  --------------------------------------------------------- */

  const [
    remaining,
    setRemaining,
  ] = useState(() =>
    Math.max(
      0,
      new Date(
        identity.weddingDate,
      ).getTime() -
        Date.now(),
    ),
  );


  const countdown =
    useMemo(() => {
      const seconds =
        Math.floor(
          remaining / 1000,
        );

      return [
        [
          'Days',
          Math.floor(
            seconds / 86400,
          ),
        ],

        [
          'Hours',
          Math.floor(
            (
              seconds % 86400
            ) / 3600,
          ),
        ],

        [
          'Minutes',
          Math.floor(
            (
              seconds % 3600
            ) / 60,
          ),
        ],

        [
          'Seconds',
          seconds % 60,
        ],
      ];
    }, [remaining]);


  /* ---------------------------------------------------------
     Audio
  --------------------------------------------------------- */

  const audioRef =
    useRef(null);


  useEffect(() => {
    const audio = new Audio(
      opening.musicSrc ||
        '/bg-music.mp3',
    );

    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.32;

    audioRef.current =
      audio;

    return () => {
      audio.pause();

      audioRef.current =
        null;
    };
  }, [opening.musicSrc]);


  /* ---------------------------------------------------------
     Countdown timer
  --------------------------------------------------------- */

  useEffect(() => {
    const timer =
      window.setInterval(
        () => {
          setRemaining(
            Math.max(
              0,

              new Date(
                identity.weddingDate,
              ).getTime() -
                Date.now(),
            ),
          );
        },

        1000,
      );

    return () => {
      window.clearInterval(
        timer,
      );
    };
  }, [
    identity.weddingDate,
  ]);


  /* ---------------------------------------------------------
     Formatted wedding date
  --------------------------------------------------------- */

  const weddingDate =
    new Intl.DateTimeFormat(
      'en-PH',
      {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone:
          'Asia/Manila',
      },
    ).format(
      new Date(
        identity.weddingDate,
      ),
    );

  const ceremonyDate = new Date(schedule.ceremony.dateTime);
  const ceremonyWeekday = new Intl.DateTimeFormat('en-PH', {
    weekday: 'long',
    timeZone: 'Asia/Manila',
  }).format(ceremonyDate);
  const ceremonyDateLabel = new Intl.DateTimeFormat('en-PH', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Manila',
  }).format(ceremonyDate);
  const [ceremonyVenueLead, ceremonyVenueTail] =
    schedule.ceremony.venue.split(/\s+on\s+/i);
  const receptionDate = new Date(schedule.reception.dateTime);
  const receptionWeekday = new Intl.DateTimeFormat('en-PH', {
    weekday: 'long',
    timeZone: 'Asia/Manila',
  }).format(receptionDate);
  const receptionDateLabel = new Intl.DateTimeFormat('en-PH', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Manila',
  }).format(receptionDate);
  const [receptionVenueLead, ...receptionVenueRest] =
    schedule.reception.venue.split(/\s+/);
  const receptionVenueTail = receptionVenueRest.join(' ');


  /* ---------------------------------------------------------
     Enter invitation
  --------------------------------------------------------- */

  const enter = () => {
    setEntered(true);

    audioRef.current
      ?.play()
      .then(() => {
        setMusic(true);
      })
      .catch(() => {
        setMusic(false);
      });
  };


  /* ---------------------------------------------------------
     Music control
  --------------------------------------------------------- */

  const toggleMusic = () => {
    if (!audioRef.current) {
      return;
    }

    if (music) {
      audioRef.current.pause();
    } else {
      audioRef.current
        .play()
        .catch(() => {});
    }

    setMusic(!music);
  };


  /* ---------------------------------------------------------
     RSVP submission
  --------------------------------------------------------- */

  const submitRsvp =
    async (event) => {
      event.preventDefault();

      if (
        !form.name.trim()
      ) {
        return;
      }

      setRsvpError('');
      setSubmitting(true);

      try {
        if (!supabase) {
          throw new Error(
            'Supabase is not configured',
          );
        }

        const {
          error,
        } = await supabase.rpc(
          'submit_wedding_rsvp',
          {
            p_wedding_slug:
              weddingSlug ||
              identity.slug,

            p_full_name:
              form.name.trim(),

            p_attendance:
              form.attendance,

            p_guest_count:
              Number(
                form.guests,
              ),

            p_message:
              form.message.trim() ||
              null,
          },
        );

        if (error) {
          throw error;
        }

        setSubmitted(true);
      } catch (error) {
        console.error(error);

        setRsvpError(
          isSupabaseConfigured
            ? 'We could not save your response. Please try again.'
            : 'RSVP is not configured for this preview yet.',
        );
      } finally {
        setSubmitting(false);
      }
    };


  /* ---------------------------------------------------------
     Opening screen
  --------------------------------------------------------- */

  if (!entered) {
    return (
      <OpeningGate
        identity={identity}
        opening={opening}
        onEnter={enter}
      />
    );
  }


  /* =========================================================
     INVITATION
  ========================================================= */

  return (
    <div className="ti-shell">

      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <header className="ti-nav">

        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,

              behavior:
                reduced
                  ? 'auto'
                  : 'smooth',
            })
          }
        >
          <Mark
            initials={
              identity.shortNames
            }
          />
        </button>


        <nav aria-label="Invitation navigation">
          <a href="#details">
            Details
          </a>

          <a href="#story">
            Story
          </a>

          <a href="#gallery">
            Gallery
          </a>

          <a href="#rsvp">
            RSVP
          </a>
        </nav>


        <button
          type="button"
          onClick={
            toggleMusic
          }
          aria-label={
            music
              ? 'Pause music'
              : 'Play music'
          }
        >
          {music
            ? <Pause />
            : <Music2 />
          }
        </button>

      </header>


      <main>

        {/* ===================================================
            HERO / INTRO
        ==================================================== */}

        <section className="ti-intro">

          <motion.img
            className="ti-intro-botanical"
            src={
              assets.leaves.leaves1
            }
            alt=""
            aria-hidden="true"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 0.8,
            }}
            transition={{
              duration:
                reduced
                  ? 0.1
                  : 1.6,

              delay: 0.2,
            }}
          />


          <motion.div
            className="ti-intro-date"
            initial={{
              opacity: 0,

              y:
                reduced
                  ? 0
                  : 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration:
                reduced
                  ? 0.1
                  : 0.8,

              delay: 0.35,
            }}
          >

            <span>
              {new Intl.DateTimeFormat(
                'en-PH',
                {
                  weekday:
                    'long',

                  timeZone:
                    'Asia/Manila',
                },
              ).format(
                new Date(
                  identity.weddingDate,
                ),
              )}
            </span>


            <strong>
              {new Intl.DateTimeFormat(
                'en-PH',
                {
                  day: '2-digit',

                  timeZone:
                    'Asia/Manila',
                },
              ).format(
                new Date(
                  identity.weddingDate,
                ),
              )}
            </strong>


         


            <span>
              {new Intl.DateTimeFormat(
                'en-PH',
                {
                  month: 'long',

                  year:
                    'numeric',

                  timeZone:
                    'Asia/Manila',
                },
              ).format(
                new Date(
                  identity.weddingDate,
                ),
              )}
            </span>

  <motion.img
            className="ti-intro-date-underline"
            src={
              assets.underline.underline1
            }
            alt=""
            aria-hidden="true"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 0.8,
            }}
            transition={{
              duration:
                reduced
                  ? 0.1
                  : 1.6,

              delay: 0.2,
            }}
          />

          </motion.div>


          <motion.div
            className="ti-intro-names"
            initial={{
              opacity: 0,

              y:
                reduced
                  ? 0
                  : 18,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration:
                reduced
                  ? 0.1
                  : 1,

              delay: 0.65,
            }}
          >
              <motion.img
            src={
              assets.page1and }
          />

            <p>
              {copy.coverKicker}
            </p>


            <h1>
              <span>
                {firstName}
              </span>

        

              <span>
                {secondName}
              </span>
            </h1>
            
            <p>
              {copy.promise?.text || opening.revealLine}
            </p>

            <div>
              <span>
                {
                  schedule
                    .ceremony
                    .timeLabel
                }
              </span>
              <motion.img
                      src={
                        assets.underline.underline1 }
              />

              <span>
                {
                  schedule
                    .ceremony
                    .venue
                }
              </span>
              
                            <motion.img
                      src={
                        assets.underline.underline1 }
              />
            </div>
          </motion.div>


          <motion.button
            type="button"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration:
                reduced
                  ? 0.1
                  : 0.8,

              delay: 1.15,
            }}
            onClick={() =>
              document
                .querySelector(
                  '#portrait',
                )
                ?.scrollIntoView({
                  behavior:
                    reduced
                      ? 'auto'
                      : 'smooth',
                })
            }
          >
            Scroll to begin
            <ArrowDown />
          </motion.button>

        </section>


        {/* ===================================================
            SAVE THE DATE
        ==================================================== */}

        <SaveTheDate
          identity={identity}
        />


        {/* ===================================================
            PORTRAIT / INVITATION MESSAGE
        ==================================================== */}

        <section
          className="ti-portrait"
          id="portrait"
          aria-labelledby="invitation-heading"
        >
          <motion.div
            className="ti-invitation-label"
            initial={{ opacity: 0, y: reduced ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduced ? 0.1 : 0.75, ease }}
          >
            <span>02</span>
            <p>The invitation</p>
            <i aria-hidden="true" />
          </motion.div>

          <motion.div
            className="ti-invitation-copy"
            initial={{ opacity: 0, y: reduced ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduced ? 0.1 : 0.9, delay: reduced ? 0 : 0.1, ease }}
          >
            <p className="ti-invitation-family">
              Together with<br />our families,
            </p>
            <h2 id="invitation-heading">
              we invite you<br />
              to celebrate<br />
              with us.
            </h2>
          </motion.div>

          <motion.figure
            className="ti-invitation-photo"
            initial={{ opacity: 0, scale: reduced ? 1 : 1.025 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduced ? 0.1 : 1.25, delay: reduced ? 0 : 0.18, ease }}
          >
            <img
              src={assets.heroNoBorder}
              alt={`${firstName} and ${secondName} sharing a joyful moment outdoors`}
            />
          </motion.figure>

          <motion.img
            className="ti-invitation-floral"
            src={invitationFloralLarge}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: reduced ? 0 : -18 }}
            whileInView={{ opacity: 0.45, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduced ? 0.1 : 1.1, delay: reduced ? 0 : 0.25, ease }}
          />

          

          <motion.footer
            className="ti-invitation-signature"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduced ? 0.1 : 0.8, delay: reduced ? 0 : 0.48, ease }}
          >
            <motion.img
            className="ti-invitation-sprig"
            src={invitationSprig}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, rotate: reduced ? -7 : -12 }}
            whileInView={{ opacity: 0.72, rotate: -7 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduced ? 0.1 : 0.9, delay: reduced ? 0 : 0.42, ease }}
          />
            <p>{firstName} <span>&amp;</span> {secondName}</p>
            <small>{weddingDate}</small>
            <i aria-hidden="true" />
          </motion.footer>

        </section>


        {/* ===================================================
            WEDDING DETAILS
        ==================================================== */}

        <section
          className="ti-details"
          id="details"
        >
          <div className="ti-events">
            <article className="ti-ceremony" aria-labelledby="ceremony-venue">
              <motion.header
                className="ti-ceremony-kicker"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{ duration: reduced ? 0.1 : 0.75, ease }}
              >
                <i aria-hidden="true">✦</i>
                <p>The ceremony</p>
                <span aria-hidden="true"><b /><em /><b /></span>
              </motion.header>

              <motion.div
                className="ti-ceremony-title"
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: reduced ? 0.1 : 0.9, delay: reduced ? 0 : 0.08, ease }}
              >
                <h2 id="ceremony-venue">{ceremonyVenueLead}</h2>
                {ceremonyVenueTail && <p>On {ceremonyVenueTail}</p>}
              </motion.div>

              <motion.img
                className="ti-ceremony-church"
                src={ceremonyChurch}
                alt={`Architectural illustration of ${schedule.ceremony.venue}`}
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                whileInView={{ opacity: 0.9, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: reduced ? 0.1 : 1.05, delay: reduced ? 0 : 0.16, ease }}
              />

              <motion.div
                className="ti-ceremony-date"
                initial={{ opacity: 0, y: reduced ? 0 : 9 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: reduced ? 0.1 : 0.85, delay: reduced ? 0 : 0.24, ease }}
              >
                <p>{ceremonyWeekday}</p>
                <span className="ti-ceremony-rule" aria-hidden="true"><b /><em>✧</em><b /></span>
                <strong>{ceremonyDateLabel}</strong>
                <i aria-hidden="true" />
                <time dateTime={schedule.ceremony.dateTime}>{schedule.ceremony.timeLabel}</time>
              </motion.div>

              {schedule.ceremony.mapUrl && (
                <motion.a
                  className="ti-ceremony-location"
                  href={schedule.ceremony.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${schedule.ceremony.venue} location in maps`}
                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: reduced ? 0.1 : 0.75, delay: reduced ? 0 : 0.34, ease }}
                >
                  <span>View location</span>
                  <small>{schedule.ceremony.address}</small>
                  <i aria-hidden="true">✦</i>
                </motion.a>
              )}

              <img
                className="ti-ceremony-botanical"
                src={page2tlleave}
                alt=""
                aria-hidden="true"
              />
            </article>

            <article
              className="ti-ceremony ti-reception-venue"
              aria-labelledby="reception-venue"
            >
              <motion.header
                className="ti-ceremony-kicker"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{ duration: reduced ? 0.1 : 0.75, ease }}
              >
                <i aria-hidden="true">✦</i>
                <p>The reception</p>
                <span aria-hidden="true"><b /><em /><b /></span>
              </motion.header>

              <motion.div
                className="ti-ceremony-title ti-reception-title"
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: reduced ? 0.1 : 0.9, delay: reduced ? 0 : 0.08, ease }}
              >
                <h2 id="reception-venue">{receptionVenueLead}</h2>
                {receptionVenueTail && <p>{receptionVenueTail}</p>}
              </motion.div>

              <motion.img
                className="ti-ceremony-church ti-reception-building"
                src={receptionVenueIllustration}
                alt={`Architectural illustration of ${schedule.reception.venue}`}
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                whileInView={{ opacity: 0.9, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: reduced ? 0.1 : 1.05, delay: reduced ? 0 : 0.16, ease }}
              />

              <motion.div
                className="ti-ceremony-date"
                initial={{ opacity: 0, y: reduced ? 0 : 9 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: reduced ? 0.1 : 0.85, delay: reduced ? 0 : 0.24, ease }}
              >
                <p>{receptionWeekday}</p>
                <span className="ti-ceremony-rule" aria-hidden="true"><b /><em>✧</em><b /></span>
                <strong>{receptionDateLabel}</strong>
                <i aria-hidden="true" />
                <time dateTime={schedule.reception.dateTime}>{schedule.reception.timeLabel}</time>
              </motion.div>

              {schedule.reception.mapUrl && (
                <motion.a
                  className="ti-ceremony-location"
                  href={schedule.reception.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${schedule.reception.venue} location in maps`}
                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: reduced ? 0.1 : 0.75, delay: reduced ? 0 : 0.34, ease }}
                >
                  <span>View location</span>
                  <small>{schedule.reception.address}</small>
                  <i aria-hidden="true">✦</i>
                </motion.a>
              )}

              <img
                className="ti-ceremony-botanical ti-reception-botanical"
                src={page2tlleave}
                alt=""
                aria-hidden="true"
              />
            </article>

          </div>


          {/* Countdown */}

          <motion.div
            className="ti-countdown"
            initial={{
              opacity: 0,

              y:
                reduced
                  ? 0
                  : 12,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.55,
            }}
            transition={{
              duration:
                reduced
                  ? 0.1
                  : 0.8,

              ease:
                'easeOut',
            }}
          >

            <div
              className="ti-countdown-ornament"
              aria-hidden="true"
            >
              <span />

              <b>
                ✦
              </b>

              <span />
            </div>


            <h2>
              <span>
                Until we say
              </span>

              <em>
                ‘I do’
              </em>
            </h2>


            <div
              className="ti-countdown-divider"
              aria-hidden="true"
            >
              <span />

              <b>
                ♥
              </b>

              <span />
            </div>


            <div
              className="ti-countdown-units"
              aria-label="Time remaining until the wedding"
            >

              {countdown.map(
                
                ([
                  label,
                  value,
                ]) => (
                  
                  <span
                    className="ti-countdown-unit"
                    key={label}
                  >
                    <i>
                      {label}
                    </i>

                    <strong>
                      <RollingCountdownValue
                        value={String(
                          value,
                        ).padStart(
                          2,
                          '0',
                        )}
                      />
                    </strong>

                    

                  </span>
                ),
              )}

            </div>

          </motion.div>

        </section>


        {/* ===================================================
            STORY
        ==================================================== */}

        {copy.story && (
          <section
            className="ti-story"
            id="story"
            aria-labelledby="story-heading"
          >
            <motion.div
              className="ti-story-marker"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: reduced ? 0.1 : 0.75, ease }}
            >
              <span>03</span>
              <p>Where it all<br />began</p>
              <i aria-hidden="true" />
            </motion.div>

            <motion.p
              className="ti-story-opening"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: reduced ? 0.1 : 0.85, delay: reduced ? 0 : 0.08, ease }}
            >
              {copy.story.kicker}
            </motion.p>

            <motion.div
              className="ti-story-image"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: reduced ? 0.1 : 1.3, delay: reduced ? 0 : 0.12, ease }}
            >
              <img
                src={storyUmbrellaCouple}
                alt={copy.story.photoAlt || `${firstName} and ${secondName} beneath a transparent umbrella`}
              />
            </motion.div>

            <motion.h2
              id="story-heading"
              className="ti-story-statement"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: reduced ? 0.1 : 0.85, delay: reduced ? 0 : 0.08, ease }}
            >
              {copy.story.heading}
            </motion.h2>

            <motion.p
              className="ti-story-body"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reduced ? 0.1 : 0.85, ease }}
            >
              {copy.story.text}
            </motion.p>

            <motion.div
              className="ti-story-reflection"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reduced ? 0.1 : 0.9, ease }}
            >
              <img src={invitationSprig} alt="" aria-hidden="true" />
              <blockquote>“{copy.story.quote}”</blockquote>
            </motion.div>

            <motion.footer
              className="ti-story-signature"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: reduced ? 0.1 : 0.8, ease }}
            >
              <p>{firstName} <span>&amp;</span> {secondName}</p>
              <i aria-hidden="true" />
            </motion.footer>

            <img
              className="ti-story-botanical"
              src={page2tlleave}
              alt=""
              aria-hidden="true"
            />

          </section>
        )}


        {/* ===================================================
            GALLERY
        ==================================================== */}

        {gallery.length > 0 && (
          <section
            className="ti-gallery-section"
            id="gallery"
          >
            <MemoryGallery
              gallery={gallery}
              names={
                identity.coupleNames
              }
            />

          </section>
        )}


        {/* ===================================================
            ENTOURAGE + ATTIRE
        ==================================================== */}

        <section className="ti-party-attire">

          {entourage.length >
            0 && (
            <div className="ti-party">
              <div className="ti-entourage-marker">
                <span>05</span>
                <p>Our people</p>
                <i aria-hidden="true" />
              </div>

              <motion.header
                className="ti-entourage-heading"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: reduced ? 0.1 : 0.8, ease }}
              >
                <i aria-hidden="true">✦</i>
                <p>Our people</p>
                <span aria-hidden="true"><b /><em /><b /></span>
                <h2>Entourage</h2>
                <span aria-hidden="true"><b /><i>✧</i><b /></span>
              </motion.header>

              <div className="ti-entourage-groups">
                {entourageSections.map((section, index) => {
                  const paired = section.title.includes('Sponsors');
                  const featured = [
                    'Maid of Honor',
                    'Best Man',
                    'Flower Girl',
                    'Ring Bearer',
                  ].includes(section.title);

                  return (
                    <motion.section
                      className={`ti-entourage-group${paired ? ' is-paired' : ''}${featured ? ' is-featured' : ''}`}
                      key={section.title}
                      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: reduced ? 0.1 : 0.75, delay: reduced ? 0 : Math.min(index * 0.015, 0.08), ease }}
                    >
                      {index > 1 && <i className="ti-entourage-transition" aria-hidden="true">✦</i>}
                      <h3>{section.title}</h3>
                      <span className="ti-entourage-rule" aria-hidden="true"><b /><em /><b /></span>
                      <div>
                        {section.people.map((person) => (
                          <p key={person.id}>{person.name}</p>
                        ))}
                      </div>
                    </motion.section>
                  );
                })}
              </div>

              <motion.footer
                className="ti-entourage-closing"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: reduced ? 0.1 : 0.8, ease }}
              >
                <p>Thank you for being part of our forever.</p>
                <i aria-hidden="true">✦</i>
                <strong>{firstName} <span>&amp;</span> {secondName}</strong>
                <em aria-hidden="true" />
              </motion.footer>

              <img className="ti-entourage-botanical ti-entourage-botanical--one" src={page2tlleave} alt="" aria-hidden="true" />
              <img className="ti-entourage-botanical ti-entourage-botanical--two" src={invitationSprig} alt="" aria-hidden="true" />
              <img className="ti-entourage-botanical ti-entourage-botanical--three" src={page2tlleave} alt="" aria-hidden="true" />

            </div>
          )}


          {/* Attire */}

          <div className="ti-attire-card">
            <div className="ti-attire-copy">
              <div className="ti-attire-marker">
                <span>06</span>
                <p>Attire</p>
                <i aria-hidden="true" />
              </div>

              <h2>
                <span>Formal</span>
                <small>Attire</small>
              </h2>

              <p className="ti-attire-code">
                {schedule.dressCode.name}
              </p>

              <img
                className="ti-attire-palette"
                src={attirePalette}
                alt="Four formal attire illustrations in coordinated neutral tones"
              />

              <p className="ti-attire-note">
                {copy.attireNote}
              </p>

              <i className="ti-attire-divider" aria-hidden="true" />

              <p className="ti-attire-guidance">
                {schedule.dressCode.description}
              </p>
            </div>

            <img
              className="ti-attire-illustration"
              src={attireIllustration}
              alt="Formal evening gown and tuxedo fashion illustration"
            />

            <span className="ti-attire-ornament" aria-hidden="true">♧</span>

          </div>

        </section>


        {/* ===================================================
            RSVP
        ==================================================== */}

        <section
          className="ti-rsvp"
          id="rsvp"
        >
          <div className="ti-rsvp-stationery">
            <header className="ti-rsvp-heading">
              <span className="ti-rsvp-botanical" aria-hidden="true">◇</span>
              <p className="ti-rsvp-eyebrow">Kindly reply</p>
              <h2>
                Will you
                <br />
                join us?
              </h2>
              <span className="ti-rsvp-divider" aria-hidden="true"><i /></span>
              <div className="ti-rsvp-deadline">
                <span>Please respond by</span>
                <strong>{responseDeadline}</strong>
              </div>
            </header>

            <div className="ti-rsvp-form">

            <AnimatePresence mode="wait">

              {!submitted ? (

                <motion.form
                  key="form"
                  onSubmit={
                    submitRsvp
                  }
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                >

                  {/* Name */}

                  <label className="ti-rsvp-line-field">
                    <span>Name</span>

                    <input
                      aria-label={rsvp.nameLabel}
                      required
                      autoComplete="name"
                      value={
                        form.name
                      }
                      onChange={(
                        event,
                      ) =>
                        setForm({
                          ...form,

                          name:
                            event
                              .target
                              .value,
                        })
                      }
                      placeholder={
                        rsvp.namePlaceholder
                      }
                    />

                  </label>


                  <fieldset className="ti-rsvp-attendance">
                    <legend className="sr-only">{rsvp.attendanceLabel}</legend>
                    {attendanceOptions.map((option) => (
                      <label key={option.value}>
                        <input
                          type="radio"
                          name="attendance"
                          value={option.value}
                          checked={form.attendance === option.value}
                          onChange={(event) => setForm({
                            ...form,
                            attendance: event.target.value,
                          })}
                        />
                        <span className="ti-rsvp-diamond" aria-hidden="true" />
                        <span>
                          {option.value === 'yes' ? 'With pleasure' : 'With regret'}
                        </span>
                      </label>
                    ))}
                  </fieldset>

                  <label className="ti-rsvp-line-field">
                    <span>Number attending</span>

                      <select
                        aria-label={rsvp.seatsLabel}
                        value={
                          form.guests
                        }
                        onChange={(
                          event,
                        ) =>
                          setForm({
                            ...form,

                            guests:
                              event
                                .target
                                .value,
                          })
                        }
                      >

                        {seatOptions.map(
                          (
                            option,
                          ) => (
                            <option
                              key={
                                option.value
                              }
                              value={
                                option.value
                              }
                            >
                              {
                                option.label
                              }
                            </option>
                          ),
                        )}

                      </select>

                  </label>


                  {/* Guest message */}

                  {rsvp.allowGuestMessage && (
                    <label className="ti-rsvp-note-field">
                      <span>A note for the couple</span>

                      <textarea
                        aria-label={rsvp.messageLabel}
                        rows="2"
                        value={
                          form.message
                        }
                        onChange={(
                          event,
                        ) =>
                          setForm({
                            ...form,

                            message:
                              event
                                .target
                                .value,
                          })
                        }
                        placeholder={
                          rsvp.messagePlaceholder
                        }
                      />

                    </label>
                  )}


                  {/* RSVP error */}

                  {rsvpError && (
                    <p className="ti-rsvp-error" role="alert">
                      {rsvpError}
                    </p>
                  )}


                  {/* Submit */}

                  <button
                    className="ti-rsvp-submit"
                    type="submit"
                    disabled={
                      submitting
                    }
                    aria-label={submitting ? 'Sending response' : rsvp.submitLabel}
                  >
                    <span className="ti-rsvp-seal" aria-hidden="true">
                      <img src={erMonogram} alt="" />
                    </span>
                    <span>{submitting ? 'Sending…' : 'Send response'}</span>
                    <i className="ti-rsvp-submit-rule" aria-hidden="true" />
                  </button>

                </motion.form>

              ) : (

                <motion.div
                  className="ti-thanks"
                  key="thanks"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                >

                  <Check />

                  <h3>
                    Thank you,{' '}
                    {form.name}.
                  </h3>

                  <p>
                    {form.attendance ===
                    'yes'
                      ? rsvp
                          .confirmation
                          .accepted
                      : rsvp
                          .confirmation
                          .declined
                    }
                  </p>

                </motion.div>

              )}

            </AnimatePresence>

            </div>

            <footer className="ti-rsvp-signature" aria-hidden="true">
              <span>{responseSignature}</span>
              <i />
            </footer>
          </div>

        </section>


        {/* ===================================================
            PRESENT
        ==================================================== */}

        {gifts[0] && (
          <PresentCard gift={gifts[0]} names={identity.coupleNames} />
        )}


        {/* ===================================================
            A FEW NOTES
        ==================================================== */}

        <FewNotesCard
          guide={copy.guestGuide}
          faqs={faqs}
          openFaq={openFaq}
          setOpenFaq={setOpenFaq}
        />


        {/* ===================================================
            FOOTER
        ==================================================== */}

        <footer className="ti-footer">

          <Mark
            initials={
              identity.shortNames
            }
          />

          <p>
            {copy.closingLine}
          </p>

          <h2>
            {firstName}

            <i>
              &amp;
            </i>

            {secondName}
          </h2>

          <span>
            {weddingDate}
          </span>

          <small>
            {branding.signature}
          </small>

        </footer>

      </main>

    </div>
  );
}
