import { supabase } from "@/integrations/supabase/client";

export const ESTIMATOR_TAG = "📋 Project Estimator";

/**
 * Keeps a copy of an estimator brief in Admin → Messages when the visitor
 * sends it on WhatsApp, so no lead is lost if the chat gets buried.
 * Saved once per brief per browser session.
 */
export const saveEstimatorLead = (brief: string) => {
  try {
    const key = `ik_lead_${brief.length}_${brief.slice(-40)}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    /* storage unavailable — save anyway */
  }
  void supabase
    .from("contact_messages")
    .insert({
      name: "Estimator visitor",
      email: "via WhatsApp",
      message: `${ESTIMATOR_TAG} — sent on WhatsApp; the client will message you there.\n\n${brief}`,
    })
    .then(() => undefined);
};
