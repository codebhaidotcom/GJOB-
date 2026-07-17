// Disclaimer Page

import { getLayout } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const content = `
    <div class="static-page" style="max-width:900px; margin:0 auto;">
      <h1 style="color:var(--primary); font-size:2rem; margin-bottom:20px;">⚠️ Disclaimer</h1>

      <div style="background:#fff3cd; border-left:5px solid #ffc107; padding:20px; margin:20px 0; border-radius:0 12px 12px 0;">
        <p style="color:#856404; font-size:1.1rem; line-height:1.8;">
          <strong>Important:</strong> Please read this disclaimer carefully before using our website.
        </p>
      </div>

      <h2 style="color:var(--primary); margin:30px 0 15px;">1. Not Official Government Website</h2>
      <p style="font-size:1.05rem; line-height:1.8;"><strong>GJob.in</strong> is an independent job information portal and is <strong>NOT affiliated</strong> with any government organization, ministry, or department.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">2. Information Accuracy</h2>
      <p style="font-size:1.05rem; line-height:1.8;">All job information is sourced from official notifications and websites. While we make every effort to ensure accuracy, we do not guarantee completeness or correctness. Users are advised to verify all details from official sources before applying.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">3. No Liability</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We are not responsible for any loss, damage, or inconvenience caused due to incorrect information, delayed updates, or technical issues. Always refer to the official notification for final and accurate information.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">4. No Job Guarantee</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We do not provide job placements, recruitment services, or guarantee any selection. We only provide information about available opportunities.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">5. Free Service</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We do not charge any fee for job information. If anyone asks for money in our name, please report it immediately.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">6. Copyright</h2>
      <p style="font-size:1.05rem; line-height:1.8;">All content on this website is for informational purposes. Logos and trademarks belong to their respective owners.</p>
    </div>
  `;

  return new Response(getLayout(env, `Disclaimer - GJob.in`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
