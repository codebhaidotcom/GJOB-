// Terms of Use Page

import { getLayout } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const content = `
    <div class="static-page" style="max-width:900px; margin:0 auto;">
      <h1 style="color:var(--primary); font-size:2rem; margin-bottom:20px;">📋 Terms of Use</h1>
      <p style="color:#666; margin-bottom:30px;">Last Updated: June 2026</p>

      <p style="font-size:1.1rem; line-height:1.9; margin-bottom:20px;">
        By accessing and using <strong>GJob.in</strong>, you agree to comply with and be bound by the following terms and conditions.
      </p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">1. Acceptance of Terms</h2>
      <p style="font-size:1.05rem; line-height:1.8;">By using this website, you agree to these Terms of Use. If you do not agree, please do not use our services.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">2. Use of Content</h2>
      <p style="font-size:1.05rem; line-height:1.8;">All content on this website is for personal, non-commercial use only. You may not reproduce, distribute, or modify any content without prior written permission.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">3. User Conduct</h2>
      <p style="font-size:1.05rem; line-height:1.8;">Users agree not to use this website for any unlawful purpose, not to interfere with the website's operation, and not to attempt unauthorized access.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">4. Intellectual Property</h2>
      <p style="font-size:1.05rem; line-height:1.8;">All trademarks, logos, and service marks displayed on the site are the property of their respective owners.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">5. Modifications</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of the updated terms.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">6. Governing Law</h2>
      <p style="font-size:1.05rem; line-height:1.8;">These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in India.</p>
    </div>
  `;

  return new Response(getLayout(env, `Terms of Use - GJob.in`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
