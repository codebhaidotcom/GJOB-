// Contact Us Page

import { getLayout } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const content = `
    <div class="static-page" style="max-width:800px; margin:0 auto;">
      <h1 style="color:var(--primary); font-size:2rem; margin-bottom:20px;">📞 Contact Us</h1>

      <p style="font-size:1.15rem; line-height:1.9; margin-bottom:30px;">
        Have questions, suggestions, or feedback? We would love to hear from you! Reach out to us using any of the methods below.
      </p>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:20px; margin:30px 0;">
        <div style="background:#f8f9fa; padding:25px; border-radius:12px; text-align:center; border-left:4px solid #007bff;">
          <div style="font-size:2.5rem; margin-bottom:10px;">📧</div>
          <h3 style="color:#007bff; margin-bottom:10px;">Email</h3>
          <p style="font-size:1.1rem;">contact@gjob.in</p>
          <p style="color:#666; font-size:0.9rem;">We typically respond within 24-48 hours</p>
        </div>
        <div style="background:#f8f9fa; padding:25px; border-radius:12px; text-align:center; border-left:4px solid #25d366;">
          <div style="font-size:2.5rem; margin-bottom:10px;">📱</div>
          <h3 style="color:#25d366; margin-bottom:10px;">WhatsApp</h3>
          <p style="font-size:1.1rem;">Join our channel</p>
          <p style="color:#666; font-size:0.9rem;">Get instant job alerts</p>
        </div>
        <div style="background:#f8f9fa; padding:25px; border-radius:12px; text-align:center; border-left:4px solid #0088cc;">
          <div style="font-size:2.5rem; margin-bottom:10px;">✈️</div>
          <h3 style="color:#0088cc; margin-bottom:10px;">Telegram</h3>
          <p style="font-size:1.1rem;">@gjob_in</p>
          <p style="color:#666; font-size:0.9rem;">Daily job updates</p>
        </div>
      </div>

      <div style="background:#fff3cd; border-left:5px solid #ffc107; padding:20px; margin:30px 0; border-radius:0 12px 12px 0;">
        <h3 style="color:#856404; margin-bottom:10px;">⚠️ Important</h3>
        <p style="color:#856404; font-size:1rem; line-height:1.8;">
          We do not provide job placements or guarantee any recruitment. All information is sourced from official government websites. 
          For any discrepancies, please contact the respective recruiting organization directly.
        </p>
      </div>
    </div>
  `;

  return new Response(getLayout(env, `Contact Us - GJob.in`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
