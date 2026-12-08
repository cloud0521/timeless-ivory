import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  AnimatePresence,
  motion,
  useInView,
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

import attireIllustration from './assets/attire-illustration.webp';
import attirePalette from './assets/attire-palette.webp';
import ceremonyChurch from './assets/ceremony-church.webp';
import erMonogram from './assets/er-monogram.webp';
import invitationFloralLarge from './assets/invitation-floral-large.webp';
import invitationSprig from './assets/invitation-sprig.webp';
import receptionVenueIllustration from './assets/reception-venue-illustration.webp';
import storyUmbrellaCouple from './assets/story-umbrella-couple.webp';
import page1and from './assets/sample-wedding/extras/and.webp';
import page1btn from './assets/sample-wedding/extras/btn.webp';
import page1leave from './assets/sample-wedding/leaves/btleaf.webp';
import page2tlleave from './assets/sample-wedding/leaves/leave1.webp';


/* =========================================================
   GLOBAL ANIMATION
========================================================= */

const ease = [0.22, 1, 0.36, 1];
const motionTime = {
  micro: 0.2,
  support: 0.56,
  feature: 0.86,
  scene: 1.08,
  reduced: 0.12,
};
const onceInView = { once: true, amount: 'some' };

function revealOnView(reduced, { distance = 0, delay = 0, duration = motionTime.support, opacity = 1 } = {}) {
  const rest = distance ? { opacity, y: 0 } : { opacity };
  return {
    initial: reduced ? rest : { opacity: 0, ...(distance && { y: distance }) },
    whileInView: rest,
    viewport: onceInView,
    transition: { duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease },
  };
}

function coverReveal(reduced, delay, { distance = 0, duration = motionTime.support, mask = false, opacity = 1 } = {}) {
  const rest = { opacity };
  const initial = { opacity: 0 };
  if (distance) {
    rest.y = 0;
    initial.y = distance;
  }
  if (mask && !reduced) {
    rest.clipPath = 'inset(-25% -12% -25% -12%)';
    rest.transitionEnd = { clipPath: 'none' };
    initial.clipPath = 'inset(125% -12% -25% -12%)';
  }
  return {
    initial: reduced ? { opacity: 0 } : initial,
    animate: reduced ? { opacity } : rest,
    transition: { duration: reduced ? motionTime.reduced : duration, delay: reduced ? 0 : delay, ease },
  };
}

function usePortraitBreathing(entered) {
  const ref = useRef(null);

  useEffect(() => {
    const image = ref.current;
    if (!entered || !image?.animate || !window.IntersectionObserver) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let animation;
    const sync = () => {
      if (preference.matches) {
        animation?.cancel();
        animation = undefined;
      } else if (visible && !document.hidden) {
        animation ??= image.animate(
          [
            { transform: 'none', easing: 'ease-in-out' },
            { transform: 'scale(1.032)', easing: 'ease-in-out' },
            { transform: 'none' },
          ],
          { duration: 24000, iterations: Infinity },
        );
        animation.play();
      } else {
        animation?.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.15;
      sync();
    }, { threshold: 0.15 });

    observer.observe(image);
    document.addEventListener('visibilitychange', sync);
    preference.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      preference.removeEventListener('change', sync);
      animation?.cancel();
    };
  }, [entered]);

  return ref;
}

const galleryImageSizes = '(min-width: 1000px) min(65vw, 928px), 90vw';
const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);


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
      {...revealOnView(reduced, { distance: 8, delay, duration: motionTime.feature })}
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
  reveal = false,
}) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className={`ti-mark ${className}`}
      role="img"
      aria-label={`${initials} wedding monogram`}
      {...(reveal && {
        initial: { opacity: 0, scale: reduced ? 1 : 0.985 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: reduced ? motionTime.reduced : motionTime.feature, ease },
      })}
    >
      <img
        src={erMonogram}
        width="540"
        height="540"
        alt=""
        aria-hidden="true"
      />
    </motion.span>
  );
}


/* =========================================================
   SECTION LABEL
========================================================= */

function SectionLabel({
  number,
  title,
  align = 'left',
  className = '',
  showDivider = true,
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`ti-section-label ti-section-label--${align} ${className}`.trim()}
      {...revealOnView(reduced)}
    >
      <span>
        {String(number).padStart(2, '0')}
      </span>
      <p>{title}</p>
      {showDivider && <i aria-hidden="true" />}
    </motion.div>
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
   COUNTDOWN
========================================================= */

function CountdownUnits({ weddingDate }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const deadline = Date.parse(weddingDate);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!visible) return;

    let interval;
    const sync = () => {
      window.clearInterval(interval);
      if (document.hidden) return;
      setNow(Date.now());
      if (Date.now() < deadline) {
        interval = window.setInterval(() => {
          const time = Date.now();
          setNow(time);
          if (time >= deadline) window.clearInterval(interval);
        }, 1000);
      }
    };

    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [deadline, visible]);

  const seconds = Math.floor(Math.max(0, deadline - now) / 1000);
  const units = [
    ['Days', Math.floor(seconds / 86400)],
    ['Hours', Math.floor((seconds % 86400) / 3600)],
    ['Minutes', Math.floor((seconds % 3600) / 60)],
    ['Seconds', seconds % 60],
  ];

  return (
    <div ref={ref} className="ti-countdown-units" aria-label="Time remaining until the wedding">
      {units.map(([label, value]) => (
        <span className="ti-countdown-unit" key={label}>
          <i>{label}</i>
          <strong>
            <RollingCountdownValue value={String(value).padStart(2, '0')} />
          </strong>
        </span>
      ))}
    </div>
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

        <SectionLabel number={1} title="Save the date" align="center" />

        <div className="ti-save-date-card">
           <img
            loading="lazy" decoding="async" className="ti-page2-leave"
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
               <img src={page1and} alt="" />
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
              <img src={page1leave} alt="" />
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
  onOpening,
  onEnter,
}) {
  const [firstName, secondName] =
    identity.coupleNames.split(/\s*&\s*/);

  const [leaving, setLeaving] = useState(false);
  const openingStarted = useRef(false);

  const reduced = useReducedMotion();

  const enter = () => {
    if (openingStarted.current) return;
    openingStarted.current = true;
    onOpening();
    setLeaving(true);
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
        duration: reduced ? motionTime.reduced : motionTime.feature,
        ease,
      }}
      onAnimationComplete={(target) => {
        if (target.opacity === 0) onEnter();
      }}
    >
      <div className='btleaf'>
        <img src={page1leave} alt="" width="640" height="960" fetchPriority="high" />
      </div>
      <div className="ti-gate-center">

        <Mark
          initials={identity.shortNames}
          className="ti-mark--gate"
          reveal
        />

        <p>
          {opening.familyLine}
        </p>

        <h1>
          <span>{firstName}</span>
            <img src={page1and} alt="" width="720" height="360" />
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
        <img src={page1btn} alt="" width="480" height="462"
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
  const imageCache = useRef(new Map());
  const galleryRef = useRef(null);
  const activeImage = useRef(null);
  const outgoingSrc = useRef(null);
  const galleryNearby = useInView(galleryRef, { once: true, margin: '300px 0px' });
  const loadingPhoto = useRef(false);

  const preloadPhoto = (photo) => {
    if (!photo?.src) return Promise.resolve();
    if (imageCache.current.has(photo.src)) return imageCache.current.get(photo.src);

    const request = new Promise((resolve) => {
      const image = new Image();
      image.decoding = 'async';
      if (photo.srcSet) {
        image.sizes = galleryImageSizes;
        image.srcset = photo.srcSet;
      }
      image.onload = async () => {
        await image.decode().catch(() => {});
        const ratio = image.naturalWidth / image.naturalHeight;
        setPhotoModes((current) => ({
          ...current,
          [photo.id]: classifyMemoryPhoto(photo, ratio),
        }));
        resolve(true);
      };
      image.onerror = () => {
        imageCache.current.delete(photo.src);
        resolve(null);
      };
      image.src = photo.src;
    });

    imageCache.current.set(photo.src, request);
    return request;
  };

  useEffect(() => {
    if (!galleryNearby || !gallery.length) return;
    const nearby = [
      gallery[active],
      gallery[(active + 1) % gallery.length],
      gallery[(active - 1 + gallery.length) % gallery.length],
    ];
    nearby.forEach((photo) => preloadPhoto(photo));
  }, [active, gallery, galleryNearby]);

  const goTo = async (next) => {
    if (next === active || outgoing !== null || loadingPhoto.current) return;

    loadingPhoto.current = true;
    const photo = await preloadPhoto(gallery[next]);
    loadingPhoto.current = false;
    if (!photo) return;

    if (reduced) {
      setActive(next);
      return;
    }

    outgoingSrc.current = activeImage.current?.currentSrc || gallery[active].src;
    setOutgoing(active);
    setActive(next);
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
      ref={galleryRef}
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
      <SectionLabel number={8} title="Our moments" className="ti-memory-label" />

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          className="ti-memory-caption"
          key={activePhoto.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: motionTime.micro, ease } }}
          transition={{
            duration: reduced ? motionTime.reduced : motionTime.support,
            delay: reduced ? 0 : motionTime.feature / 2,
            ease,
          }}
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
            <motion.img
              key={activePhoto.id}
              className="ti-memory-photo"
              ref={activeImage}
              src={activePhoto.src}
              srcSet={activePhoto.srcSet}
              sizes={activePhoto.srcSet ? galleryImageSizes : undefined}
              alt={activePhoto.alt}
              loading="lazy"
              decoding="async"
              onLoad={(event) => {
                const ratio = event.currentTarget.naturalWidth / event.currentTarget.naturalHeight;
                setPhotoModes((current) => ({
                  ...current,
                  [activePhoto.id]: classifyMemoryPhoto(activePhoto, ratio),
                }));
              }}
              style={{
                objectPosition: activePhoto.objectPosition || activePhoto.focalPoint || 'center',
              }}
              initial={outgoingPhoto && !reduced ? { scale: (activePhoto.scale || 1) * 1.025 } : false}
              animate={{ scale: activePhoto.scale || 1 }}
              transition={{ duration: reduced ? 0 : motionTime.feature, ease }}
            />
          </div>

          {outgoingPhoto && (
            <motion.div
              key={outgoingPhoto.id}
              className={`ti-memory-layer ti-memory-outgoing ti-memory-layer--${outgoingMode}`}
              aria-hidden="true"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: reduced ? motionTime.reduced : motionTime.feature, ease }}
              onAnimationComplete={() => setOutgoing(null)}
            >
              <motion.img
                className="ti-memory-photo"
                src={outgoingSrc.current}
                alt=""
                style={{ objectPosition: outgoingPhoto.objectPosition || outgoingPhoto.focalPoint || 'center' }}
                initial={{ scale: outgoingPhoto.scale || 1 }}
                animate={{ scale: (outgoingPhoto.scale || 1) * (reduced ? 1 : 0.985) }}
                transition={{ duration: reduced ? 0 : motionTime.feature, ease }}
              />
            </motion.div>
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
  const glassRef = useRef(null);
  const glassVisible = useInView(glassRef, { once: true });
  const [titleLead, titleTail = 'and Gratitude'] = gift.title.split(/\s+and\s+/i);

  const reveal = (delay = 0) => revealOnView(reduced, { delay });

  return (
    <section className="ti-present" aria-labelledby="present-title">
      <span className="ti-present-botanical ti-present-botanical--top" aria-hidden="true" />
      <span className="ti-present-botanical ti-present-botanical--bottom" aria-hidden="true" />

      <div className="ti-present-inner">
        <SectionLabel number={10} title="With love and gratitude" align="center" />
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
          ref={glassRef}
          data-revealed={glassVisible || undefined}
          {...revealOnView(reduced, { duration: motionTime.feature })}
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
  const reduced = useReducedMotion();
  return (
    <section className="ti-few-notes" aria-labelledby="few-notes-title">
      <SectionLabel number={11} title="A few thoughtful notes" align="center" />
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
              className="is-forward"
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
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : motionTime.micro, ease }}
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
  const portraitPhoto = usePortraitBreathing(entered);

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
     Audio
  --------------------------------------------------------- */

  const audioRef =
    useRef(null);


  useEffect(() => {
    const audio = new Audio();

    audio.loop = true;
    audio.preload = 'none';
    audio.src = opening.musicSrc || `${import.meta.env.BASE_URL}bg-music.mp3`;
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

  const startOpening = () => {
    for (const src of [assets.leaves.leaves1, assets.underline.underline1, assets.page1and]) {
      const image = new Image();
      image.src = src;
      void image.decode().catch(() => {});
    }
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

  const toggleMusic = async () => {
    if (!audioRef.current) {
      return;
    }

    if (music) {
      audioRef.current.pause();
      setMusic(false);
    } else {
      try {
        await audioRef.current.play();
        setMusic(true);
      } catch {
        setMusic(false);
      }
    }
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
        if (!isSupabaseConfigured) {
          throw new Error(
            'Supabase is not configured',
          );
        }

        const { supabase, weddingSlug } = await import('./lib/supabase');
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
      } catch {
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
        onOpening={startOpening}
        onEnter={() => setEntered(true)}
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
            initial={{ opacity: 0, rotate: reduced ? -8 : -9.1 }}
            animate={{ opacity: 0.32, rotate: -8 }}
            transition={{ duration: reduced ? motionTime.reduced : motionTime.scene, ease }}
          />


          <motion.div
            className="ti-intro-date"
            {...coverReveal(reduced, 0.26, { distance: 5, duration: motionTime.feature })}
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
            {...coverReveal(reduced, 0.48, { opacity: 0.8 })}
          />

          </motion.div>


          <div className="ti-intro-names">
            <motion.p {...coverReveal(reduced, 0.1)}>
              {copy.coverKicker}
            </motion.p>


            <h1 aria-label={identity.coupleNames}>
              <motion.span {...coverReveal(reduced, 0.16, { distance: 7, duration: motionTime.feature, mask: true })}>
                {firstName}
              </motion.span>

              <motion.img
                className="ti-intro-connector"
                {...coverReveal(reduced, 0.34, { duration: motionTime.feature, mask: true })}
                src={assets.page1and}
                alt=""
                width="720"
                height="360"
              />
              <motion.span {...coverReveal(reduced, 0.42, { distance: 7, duration: motionTime.feature, mask: true })}>
                {secondName}
              </motion.span>
            </h1>
            
            <motion.p {...coverReveal(reduced, 0.52)}>
              {copy.promise?.text || opening.revealLine}
            </motion.p>

            <motion.div className="ti-intro-ceremony" {...coverReveal(reduced, 0.62, { distance: 5 })}>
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
                alt=""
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
                alt=""
              />
            </motion.div>
          </div>


          <motion.button
            type="button"
            {...coverReveal(reduced, 0.85)}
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
          <SectionLabel number={2} title="The invitation" className="ti-invitation-label" />

          <motion.div
            className="ti-invitation-copy"
            {...revealOnView(reduced, { distance: 8, delay: 0.1 })}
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
            {...revealOnView(reduced, { duration: motionTime.scene })}
          >
            <img loading="lazy" decoding="async"
              ref={portraitPhoto}
              src={assets.heroNoBorder}
              alt={`${firstName} and ${secondName} sharing a joyful moment outdoors`}
            />
          </motion.figure>

          <motion.img loading="lazy" decoding="async"
            className="ti-invitation-floral"
            src={invitationFloralLarge}
            alt=""
            aria-hidden="true"
            {...revealOnView(reduced, { opacity: 0.45, delay: 0.12, duration: motionTime.feature })}
          />

          

          <motion.footer
            className="ti-invitation-signature"
            {...revealOnView(reduced)}
          >
            <motion.img loading="lazy" decoding="async"
            className="ti-invitation-sprig"
            src={invitationSprig}
            alt=""
            aria-hidden="true"
            style={{ rotate: -7 }}
            {...revealOnView(reduced, { opacity: 0.72 })}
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
          <SectionLabel number={4} title="Wedding day" className="ti-details-label" />
          <div className="ti-events">
            <article className="ti-ceremony" aria-labelledby="ceremony-venue">
              <motion.header
                className="ti-ceremony-kicker"
                {...revealOnView(reduced)}
              >
                <i aria-hidden="true">✦</i>
                <p>The ceremony</p>
                <span aria-hidden="true"><b /><em /><b /></span>
              </motion.header>

              <motion.div
                className="ti-ceremony-title"
                {...revealOnView(reduced, { delay: 0.08 })}
              >
                <h2 id="ceremony-venue">{ceremonyVenueLead}</h2>
                {ceremonyVenueTail && <p>On {ceremonyVenueTail}</p>}
              </motion.div>

              <motion.img loading="lazy" decoding="async"
                className="ti-ceremony-church"
                src={ceremonyChurch}
                alt={`Architectural illustration of ${schedule.ceremony.venue}`}
                {...revealOnView(reduced, { opacity: 0.9, duration: motionTime.feature, delay: 0.16 })}
              />

              <motion.div
                className="ti-ceremony-date"
                {...revealOnView(reduced)}
              >
                <p>{ceremonyWeekday}</p>
                <span className="ti-ceremony-rule" aria-hidden="true"><b /><em>✧</em><b /></span>
                <strong>{ceremonyDateLabel}</strong>
                <i aria-hidden="true" />
                <time dateTime={schedule.ceremony.dateTime}>{schedule.ceremony.timeLabel}</time>
              </motion.div>

              {schedule.ceremony.mapUrl && (
                <a
                  className="ti-ceremony-location"
                  href={schedule.ceremony.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${schedule.ceremony.venue} location in maps`}
                >
                  <span>View location</span>
                  <small>{schedule.ceremony.address}</small>
                  <i aria-hidden="true">✦</i>
                </a>
              )}

              <img loading="lazy" decoding="async"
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
                {...revealOnView(reduced)}
              >
                <i aria-hidden="true">✦</i>
                <p>The reception</p>
                <span aria-hidden="true"><b /><em /><b /></span>
              </motion.header>

              <motion.div
                className="ti-ceremony-title ti-reception-title"
                {...revealOnView(reduced, { delay: 0.08 })}
              >
                <h2 id="reception-venue">{receptionVenueLead}</h2>
                {receptionVenueTail && <p>{receptionVenueTail}</p>}
              </motion.div>

              <motion.img loading="lazy" decoding="async"
                className="ti-ceremony-church ti-reception-building"
                src={receptionVenueIllustration}
                alt={`Architectural illustration of ${schedule.reception.venue}`}
                {...revealOnView(reduced, { opacity: 0.9, duration: motionTime.feature, delay: 0.16 })}
              />

              <motion.div
                className="ti-ceremony-date"
                {...revealOnView(reduced)}
              >
                <p>{receptionWeekday}</p>
                <span className="ti-ceremony-rule" aria-hidden="true"><b /><em>✧</em><b /></span>
                <strong>{receptionDateLabel}</strong>
                <i aria-hidden="true" />
                <time dateTime={schedule.reception.dateTime}>{schedule.reception.timeLabel}</time>
              </motion.div>

              {schedule.reception.mapUrl && (
                <a
                  className="ti-ceremony-location"
                  href={schedule.reception.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${schedule.reception.venue} location in maps`}
                >
                  <span>View location</span>
                  <small>{schedule.reception.address}</small>
                  <i aria-hidden="true">✦</i>
                </a>
              )}

              <img loading="lazy" decoding="async"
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
            {...revealOnView(reduced, { duration: motionTime.feature })}
          >

            <SectionLabel
              number={5}
              title="Until we say I do"
              className="ti-countdown-section-label"
            />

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


            <CountdownUnits weddingDate={identity.weddingDate} />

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
            <SectionLabel number={3} title="Where it all began" className="ti-story-marker" />

            <motion.p
              className="ti-story-opening"
              {...revealOnView(reduced, { delay: 0.08 })}
            >
              {copy.story.kicker}
            </motion.p>

            <motion.div
              className="ti-story-image"
              {...revealOnView(reduced, { duration: motionTime.scene })}
            >
              <img loading="lazy" decoding="async"
                src={storyUmbrellaCouple}
                alt={copy.story.photoAlt || `${firstName} and ${secondName} beneath a transparent umbrella`}
              />
            </motion.div>

            <motion.h2
              id="story-heading"
              className="ti-story-statement"
              {...revealOnView(reduced, { distance: 6, delay: 0.08, duration: motionTime.feature })}
            >
              {copy.story.heading}
            </motion.h2>

            <p className="ti-story-body">
              {copy.story.text}
            </p>

            <motion.div
              className="ti-story-reflection"
              {...revealOnView(reduced)}
            >
              <img loading="lazy" decoding="async" src={invitationSprig} alt="" aria-hidden="true" />
              <blockquote>“{copy.story.quote}”</blockquote>
            </motion.div>

            <footer className="ti-story-signature">
              <p>{firstName} <span>&amp;</span> {secondName}</p>
              <i aria-hidden="true" />
            </footer>

            <img loading="lazy" decoding="async"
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
              <SectionLabel number={6} title="Our people" className="ti-entourage-marker" />

              <motion.header
                className="ti-entourage-heading"
                {...revealOnView(reduced)}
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
                      {...revealOnView(reduced, { delay: Math.min(index * 0.015, 0.08) })}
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
                {...revealOnView(reduced)}
              >
                <p>Thank you for being part of our forever.</p>
                <i aria-hidden="true">✦</i>
                <strong>{firstName} <span>&amp;</span> {secondName}</strong>
                <em aria-hidden="true" />
              </motion.footer>

              <img loading="lazy" decoding="async" className="ti-entourage-botanical ti-entourage-botanical--one" src={page2tlleave} alt="" aria-hidden="true" />
              <img loading="lazy" decoding="async" className="ti-entourage-botanical ti-entourage-botanical--two" src={invitationSprig} alt="" aria-hidden="true" />
              <img loading="lazy" decoding="async" className="ti-entourage-botanical ti-entourage-botanical--three" src={page2tlleave} alt="" aria-hidden="true" />

            </div>
          )}


          {/* Attire */}

          <div className="ti-attire-card">
            <div className="ti-attire-copy">
              <SectionLabel number={7} title="Attire" className="ti-attire-marker" />

              <h2>
                <span>Formal</span>
                <small>Attire</small>
              </h2>

              <p className="ti-attire-code">
                {schedule.dressCode.name}
              </p>

              <img loading="lazy" decoding="async"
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

            <img loading="lazy" decoding="async"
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
            <SectionLabel number={9} title="Kindly reply" align="center" className="ti-rsvp-section-label" />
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

            <AnimatePresence mode="wait" initial={false}>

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
                  transition={{ duration: reduced ? 0 : motionTime.micro, ease }}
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
                      <img loading="lazy" decoding="async" src={erMonogram} alt="" />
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
                  transition={{ duration: reduced ? 0 : motionTime.support, ease }}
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
