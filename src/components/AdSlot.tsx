import React, { useEffect, useRef, useState } from 'react';

interface AdSlotProps {
  slotId?: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
  adClient?: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

export const AdSlot: React.FC<AdSlotProps> = ({
  slotId = '1234567890',
  format = 'auto',
  className = '',
  adClient = 'ca-pub-2650221548917155',
  label = 'Advertisement',
}) => {
  const adRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [isAdFilled, setIsAdFilled] = useState(false);

  useEffect(() => {
    const el = adRef.current;
    if (!el) return;

    const checkFilled = () => {
      const status = el.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setIsAdFilled(false);
        return;
      }
      const hasIframe = el.querySelector('iframe') !== null;
      if (status === 'filled' || (hasIframe && el.offsetHeight > 0)) {
        setIsAdFilled(true);
      }
    };

    const observer = new MutationObserver(checkFilled);
    observer.observe(el, {
      attributes: true,
      attributeFilter: ['data-ad-status', 'style'],
      childList: true,
    });

    if (!pushedRef.current) {
      pushedRef.current = true;
      try {
        if (typeof window !== 'undefined' && window.adsbygoogle) {
          window.adsbygoogle.push({});
        }
      } catch {
        // AdSense push errors caught silently when blocked or unfilled
      }
    }

    checkFilled();

    return () => observer.disconnect();
  }, [slotId]);

  return (
    <div
      className={`w-full text-center overflow-hidden ${isAdFilled ? 'my-6' : 'my-0'} ${className}`}
      aria-hidden={!isAdFilled}
    >
      {isAdFilled && (
        <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 flex items-center justify-center gap-2 select-none">
          <span className="w-8 h-px bg-slate-200" />
          <span>{label}</span>
          <span className="w-8 h-px bg-slate-200" />
        </div>
      )}

      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={adClient}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};
