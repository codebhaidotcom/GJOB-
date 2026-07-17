// Privacy Policy Page

import { getLayout } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const content = `
    <div class="static-page" style="max-width:900px; margin:0 auto;">
      <h1 style="color:var(--primary); font-size:2rem; margin-bottom:20px;">🔒 Privacy Policy</h1>
      <p style="color:#666; margin-bottom:30px;">Last Updated: June 2026</p>

      <p style="font-size:1.1rem; line-height:1.9; margin-bottom:20px;">
        At <strong>GJob.in</strong>, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.
      </p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">1. Information We Collect</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We do not collect personal information unless voluntarily provided. We may collect non-personal data such as browser type, IP address, device information, and pages visited for analytics and improving user experience.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">2. Cookies</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand user preferences. You can disable cookies in your browser settings.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">3. Third-Party Services</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We may use third-party services like Google Analytics and Google AdSense. These services may collect data according to their own privacy policies. We do not control or take responsibility for their practices.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">4. Data Security</h2>
      <p style="font-size:1.05rem; line-height:1.8;">We implement reasonable security measures to protect your information. However, no method of transmission over the internet is 100% secure.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">5. External Links</h2>
      <p style="font-size:1.05rem; line-height:1.8;">Our website contains links to official government websites. We are not responsible for the privacy practices of these external sites.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">6. Contact</h2>
      <p style="font-size:1.05rem; line-height:1.8;">For privacy-related queries, contact us at contact@gjob.in</p>
    </div>
  `;

  return new Response(getLayout(env, `Privacy Policy - GJob.in`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
