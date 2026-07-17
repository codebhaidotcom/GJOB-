// DMCA Page

import { getLayout } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const content = `
    <div class="static-page" style="max-width:900px; margin:0 auto;">
      <h1 style="color:var(--primary); font-size:2rem; margin-bottom:20px;">©️ DMCA / Copyright Policy</h1>

      <p style="font-size:1.1rem; line-height:1.9; margin-bottom:20px;">
        <strong>GJob.in</strong> respects the intellectual property rights of others and expects users to do the same.
      </p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">1. Copyright Notice</h2>
      <p style="font-size:1.05rem; line-height:1.8;">All content published on GJob.in is for informational purposes. We do not claim ownership of government logos, official notifications, or trademarks. These belong to their respective government organizations.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">2. Fair Use</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We believe our use of official information falls under "Fair Use" as we provide educational and informational content that benefits job seekers.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">3. Takedown Request</h2>
      <p style="font-size:1.05rem; line-height:1.8;">If you believe your copyrighted material has been used in a way that constitutes copyright infringement, please contact us at <strong>contact@gjob.in</strong> with the following information:</p>
      <ul style="font-size:1.05rem; line-height:1.8; padding-left:30px;">
        <li>Description of the copyrighted work</li>
        <li>URL of the infringing material</li>
        <li>Your contact information</li>
        <li>Statement of good faith belief</li>
      </ul>

      <h2 style="color:var(--primary); margin:30px 0 15px;">4. Response Time</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We will respond to valid DMCA takedown requests within 48-72 hours.</p>
    </div>
  `;

  return new Response(getLayout(env, `DMCA / Copyright Policy - GJob.in`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
