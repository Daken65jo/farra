import { useEffect, useState } from 'react';
import {
  HashRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  CircleHelp,
  Copy,
  Moon,
  RefreshCw,
  Share,
  Sun,
  MonitorCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { RoomProvider } from './context/RoomContext';
import { JoinRoomScreen } from './screens/JoinRoomScreen';
import { MatchProvider, useMatch } from './context/MatchContext';
import { RevealScreen } from './screens/RevealScreen';
import { GameScreen } from './screens/GameScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { SetupScreen } from './screens/SetupScreen';
import { LiveVisualScreen } from './screens/LiveVisualScreen';
import { Emblem, Modal } from './components/UI';
import { useWakeLock } from './hooks/useWakeLock';
import { sfx } from './audio/sfx';
import { dismissIosBanner, isIosBannerDismissed, isIosSafariNonStandalone } from './utils/pwa';

function HistorySync() {
  const { getSyncCode, applySyncCode, playedCount } = useMatch();
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('');
  async function importCode() {
    try {
      const code = value.trim();
      if (!code.startsWith('FARRA1:') || code.length > 65536) throw Error();
      atob(code.slice(7));
      const result = await applySyncCode(code);
      setMessage(result.ok ? 'دُمج السجل بنجاح.' : result.errorAr || 'رمز غير صالح.');
      if (result.ok) setValue('');
    } catch {
      setMessage('تحقق من الرمز وأعد المحاولة.');
    }
  }
  return (
    <>
      <p>لديك {playedCount} سؤالًا في السجل. انسخ الرمز لنقل سجل الأسئلة إلى جهاز آخر.</p>
      <textarea
        dir="ltr"
        aria-label="رمز هذا الجهاز"
        readOnly
        value={getSyncCode()}
        onFocus={(e) => e.target.select()}
      />
      <button
        className="btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(getSyncCode());
            setMessage('نُسخ الرمز.');
          } catch {
            setMessage('حدّد الرمز في الحقل أعلاه وانسخه يدويًا.');
          }
        }}
      >
        <Copy />
        نسخ الرمز
      </button>
      <label>
        رمز الجهاز الآخر
        <textarea
          dir="ltr"
          className="mt-2"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="FARRA1:"
        />
      </label>
      <button className="btn primary" disabled={!value.trim()} onClick={importCode}>
        دمج السجلين
      </button>
      <p role="status">{message}</p>
    </>
  );
}

function Shell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const playing = pathname === '/game' || pathname === '/live';
  const { muted, toggleMute, hydrated } = useMatch();
  const wake = useWakeLock(playing);
  const [modal, setModal] = useState<'sync' | 'help' | 'home' | null>(null);
  const [showIosBanner, setShowIosBanner] = useState(
    () => isIosSafariNonStandalone() && !isIosBannerDismissed(),
  );
  const [day, setDay] = useState(() => {
    try {
      return localStorage.getItem('farra.theme') === 'day';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = day ? 'day' : 'night';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', day ? '#F4F7FC' : '#0B1120');
    try {
      localStorage.setItem('farra.theme', day ? 'day' : 'night');
    } catch {
      /* Session only */
    }
  }, [day]);
  useEffect(() => {
    setModal(null);
    window.scrollTo(0, 0);
  }, [pathname]);
  const wakeLabel = !wake.isSupported
    ? 'تثبيت الشاشة غير مدعوم'
    : wake.isActive
      ? 'الشاشة نشطة'
      : playing
        ? 'تعذّر تثبيت الشاشة'
        : 'تثبيت الشاشة عند اللعب';
  const muteLabel = muted ? 'تشغيل الصوت' : 'كتم الصوت';
  const themeLabel = day ? 'الوضع الليلي' : 'الوضع النهاري';
  return (
    <div
      className="shell"
      onClickCapture={(e) => {
        if ((e.target as Element).closest('button:not(:disabled), a, summary')) {
          sfx.unlock();
          sfx.playClick();
        }
      }}
    >
      <header className="top">
        <div className="row wrap-width">
          <Link
            to="/"
            onClick={(event) => {
              if (pathname === '/game') {
                event.preventDefault();
                setModal('home');
              }
            }}
            className="brand row"
            aria-label="فرّة، الرئيسية"
          >
            <Emblem />
            فرّة
          </Link>
          <div className="row tools ms-auto">
            <span
              role="status"
              className="wake"
              title={wakeLabel}
              aria-label={wakeLabel}
              data-on={wake.isActive}
            >
              <MonitorCheck />
              {wakeLabel}
            </span>
            <button
              className="btn help"
              aria-label="كيف تلعب؟"
              title="كيف تلعب؟"
              onClick={() => setModal('help')}
            >
              <CircleHelp />
              <span>كيف تلعب؟</span>
            </button>
            <button
              className="icon"
              aria-label="مزامنة السجل"
              title="مزامنة السجل"
              onClick={() => setModal('sync')}
            >
              <RefreshCw />
            </button>
            <button
              className="icon"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={() => setDay(!day)}
            >
              {day ? <Moon /> : <Sun />}
            </button>
            <button className="icon" aria-label={muteLabel} title={muteLabel} onClick={toggleMute}>
              {muted ? <VolumeX /> : <Volume2 />}
            </button>
          </div>
        </div>
      </header>
      {showIosBanner && (
        <aside className="ios-itp-banner" role="note" aria-label="تنبيه حفظ السجل على سفاري">
          <div className="wrap-width row">
            <Share className="ios-itp-icon" aria-hidden="true" />
            <p className="grow">
              لحفظ سجل الأسئلة التي لعبتها دون مسحه تلقائيًا بعد ٧ أيام في سفاري، أضف <b>فرّة</b> إلى
              الشاشة الرئيسية عبر زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».
            </p>
            <button
              type="button"
              className="icon"
              aria-label="إغلاق التنبيه"
              onClick={() => {
                dismissIosBanner();
                setShowIosBanner(false);
              }}
            >
              <X />
            </button>
          </div>
        </aside>
      )}
      {modal === 'home' ? (
        <Modal title="العودة للرئيسية؟" close={() => setModal(null)}>
          <p>سيتم حفظ الجولة الحالية تلقائياً للاستئناف لاحقاً.</p>
          <div className="row">
            <button className="btn primary grow" onClick={() => navigate('/')}>
              العودة للرئيسية
            </button>
            <button className="btn grow" onClick={() => setModal(null)}>
              إلغاء
            </button>
          </div>
        </Modal>
      ) : (
        modal && (
          <Modal
            title={modal === 'help' ? 'كيف تلعب؟' : 'مزامنة السجل'}
            close={() => setModal(null)}
          >
            {modal === 'sync' ? (
              <HistorySync />
            ) : (
              <ol className="stack list-decimal ps-5">
                <li>كوّنوا فريقين إلى أربعة فرق، واختاروا لكل فريق ثلاث فئات وثلاث وسائل مساعدة.</li>
                <li>
                  يختار صاحب الدور سؤالًا بقيمة 200 أو 400 أو 600 نقطة. استخدموا الدبل أو الحفرة قبل
                  كشف السؤال فقط.
                </li>
                <li>
                  لكل دور وسيلة مساعدة واحدة. التلميح الأول يُبقي 67٪ من النقاط والثاني يُبقي 33٪.
                  الخيارات الإضافية تخصم النصف خارج الوضع العائلي.
                </li>
                <li>
                  إذا تعثّر الفريق، استخدموا «ختم السرعة» لتمرير فرصة السرقة إلى المنافسين بالترتيب.
                  اكشفوا الإجابة ثم حدّدوا من يستحق النقاط. ينتقل الدور إلى الفريق التالي دائمًا.
                </li>
                <li>
                  للمشاركة بالهواتف، افتحوا غرفة الهوست وشاركوا رمزها. في «سين جرس» تُعطى الأولوية
                  لأول ضغطة تصل إلى الهوست. وفي «ولا كلمة» يختار الهوست الممثّل لتصله الكلمة سرًّا.
                </li>
                <li>بعد اكتمال اللوحة يفوز صاحب أعلى رصيد. عند التعادل يحسم سؤال إضافي النتيجة.</li>
                <li>
                  في وضع التلفاز، يوقف مفتاح المسافة المؤقت ويستأنفه، ويكشف مفتاح الإدخال الإجابة.
                </li>
              </ol>
            )}
          </Modal>
        )
      )}
      {hydrated ? (
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/setup" element={<SetupScreen />} />
          <Route
            path="/game"
            element={
              <GameScreen onHome={() => setModal('home')} confirmingHome={modal === 'home'} />
            }
          />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/reveal" element={<RevealScreen />} />
          <Route path="/join/:roomCode?" element={<JoinRoomScreen />} />
          <Route path="/live" element={<LiveVisualScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <p role="status" className="text-center p-8">
          جارٍ استعادة الجولة…
        </p>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MatchProvider>
      <HashRouter>
        <RoomProvider>
          <Shell />
        </RoomProvider>
      </HashRouter>
    </MatchProvider>
  );
}
