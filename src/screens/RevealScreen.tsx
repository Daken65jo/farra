import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EyeOff, Home, ScanLine, ShieldCheck } from 'lucide-react';
import { decodeCharadesPayload, type CharadesPayload } from '../utils/charades';

export function SecretCard({ payload }: { payload: CharadesPayload }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hide = () => setVisible(false);
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('pagehide', hide);
    };
  }, []);
  return (
    <section className="panel stack secret-card">
      {visible ? (
        <>
          <span className="tag">{payload.c}</span>
          <h1 className="secret-word" dir="auto">
            {payload.w}
          </h1>
          {payload.h && <p dir="auto">{payload.h}</p>}
          <button className="btn" onClick={() => setVisible(false)}>
            <EyeOff />
            أخفِ الكلمة
          </button>
        </>
      ) : (
        <>
          <ShieldCheck className="secret-icon" />
          <h1>ولا كلمة</h1>
          <p>تأكّد من أن الشاشة لا يراها سواك.</p>
          <button className="btn primary" onClick={() => setVisible(true)}>
            اضغط لإظهار الكلمة السرية
          </button>
        </>
      )}
    </section>
  );
}

export function RevealScreen() {
  const [params] = useSearchParams();
  const data = params.get('d');
  const payload = decodeCharadesPayload(data);
  return (
    <main className="page private-reveal">
      {payload ? (
        <SecretCard key={data} payload={payload} />
      ) : (
        <section className="panel stack secret-card">
          <ScanLine className="secret-icon" />
          <h1>رمز غير صالح</h1>
          <p>امسح الرمز من شاشة اللعبة مرة أخرى.</p>
          <Link className="btn primary" to="/">
            <Home />
            العودة للرئيسية
          </Link>
        </section>
      )}
    </main>
  );
}
