import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CONSENT_KEY, CONSENT_NOTICE, permissions, readConsent, recordChoice, requiresConsent } from "@/lib/trackingConsent";
import { getTrackingRegion, syncTracking } from "@/lib/tracking";

// A small tick-box bar asks first-time visitors (where consent is required);
// optional tags stay off until they tick and save.
export default function TrackingConsent() {
  const location = useLocation();
  const [region, setRegion] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [error, setError] = useState(false);
  const [needsChoice, setNeedsChoice] = useState(false);
  const [agree, setAgree] = useState(false);
  useEffect(() => {
    let live = true;
    getTrackingRegion().then(value => { if (!live) return; setRegion(value); setReady(true); setNeedsChoice(!readConsent() && requiresConsent(value)); syncTracking(value); });
    return () => { live = false; };
  }, []);
  useEffect(() => {
    const update = () => { syncTracking(region); };
    const storage = (event: StorageEvent) => { if (event.key === CONSENT_KEY) update(); };
    const open = () => { const choice = permissions(region, readConsent()); setAnalytics(choice.analytics); setAdvertising(choice.advertising); setSettings(true); };
    window.addEventListener("balance-consent-changed", update);
    window.addEventListener("balance-cookie-settings", open);
    window.addEventListener("storage", storage);
    return () => { window.removeEventListener("balance-consent-changed", update); window.removeEventListener("balance-cookie-settings", open); window.removeEventListener("storage", storage); };
  }, [region]);
  useEffect(() => { if (ready) syncTracking(region); }, [ready, region, location.pathname]);
  const save = (a: boolean, b: boolean) => { if (!recordChoice(a, b, region)) { setError(true); return; } setSettings(false); setError(false); setNeedsChoice(false); };
  const bar = needsChoice && !settings ? <div role="region" aria-label="Cookie choice" className="fixed inset-x-3 bottom-24 md:bottom-6 md:left-auto md:right-6 md:max-w-sm z-[75] rounded-md border border-border bg-background p-4 shadow-lg">
    <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-sage" /><span>I’m happy for balance to use cookies for analytics and ads. <a href="/cookies" className="underline">Cookie policy</a></span></label>
    <div className="mt-3 flex items-center justify-between gap-2"><button type="button" className="text-xs underline" onClick={() => window.dispatchEvent(new Event("balance-cookie-settings"))}>Cookie settings</button><Button variant="sage" size="sm" onClick={() => save(agree, agree)}>Save</Button></div>
  </div> : null;
  return <>{bar}<Dialog open={settings} onOpenChange={setSettings}><DialogContent className="w-[calc(100%-2rem)] max-h-[85dvh] overflow-y-auto z-[70] rounded-md"><DialogTitle className="font-heading text-2xl">cookie settings<span className="text-sage">.</span></DialogTitle><DialogDescription>Essential storage remembers these choices. Optional tracking is your decision, and you can change it at any time.</DialogDescription>
    <label className="flex items-start gap-3 border-t border-border pt-4"><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-sage" /><span><strong>Analytics</strong><span className="block text-sm mt-1">Google Analytics and Microsoft Clarity measure browsing, device information and website interactions.</span></span></label>
    <label className="flex items-start gap-3 border-t border-border pt-4"><input type="checkbox" checked={advertising} onChange={e => setAdvertising(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-sage" /><span><strong>Advertising</strong><span className="block text-sm mt-1">Meta uses page visits, cookie identifiers and device information for advertising measurement and optimisation. No customer matching or purchase reporting is enabled here.</span></span></label>
    <p className="text-xs leading-relaxed">{CONSENT_NOTICE.text} <a href="/cookies" className="underline">Cookie policy</a></p>
    <div className="grid grid-cols-2 gap-2"><Button variant="quiet" onClick={() => save(false, false)}>Reject optional</Button><Button variant="sage" onClick={() => save(analytics, advertising)}>Save choices</Button></div>{error && <p role="alert">Your browser couldn’t save your choice. Optional tracking remains off.</p>}
  </DialogContent></Dialog></>;
}
