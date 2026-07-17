// About Us Page

import { getLayout } from './utils/layout.js';

export async function onRequest(context) {
  const { env } = context;
  const content = `
    <div class="static-page" style="max-width:900px; margin:0 auto;">
      <h1 style="color:var(--primary); font-size:2rem; margin-bottom:20px;">🎯 About GJob.in</h1>

      <p style="font-size:1.15rem; line-height:1.9; margin-bottom:20px;">
        <strong>GJob.in</strong> is India\'s fastest growing government job portal dedicated to providing timely and accurate information about <strong>Sarkari Naukri</strong>, exam results, admit cards, answer keys, and syllabus updates.
      </p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">🚀 Our Mission</h2>
      <p style="font-size:1.1rem; line-height:1.8;">Our mission is to bridge the gap between job seekers and government opportunities by delivering instant updates, verified information, and easy-to-access resources all in one place.</p>

      <h2 style="color:var(--primary); margin:30px 0 15px;">📊 What We Offer</h2>
      <ul style="font-size:1.1rem; line-height:2; padding-left:30px;">
        <li><strong>Latest Government Jobs</strong> - SSC, UPSC, Railway, Banking, Defence, State Govt</li>
        <li><strong>Exam Results</strong> - Instant result updates with direct links</li>
        <li><strong>Admit Cards</strong> - Download hall tickets before exam</li>
        <li><strong>Answer Keys</strong> - Check your answers and estimate scores</li>
        <li><strong>Syllabus</strong> - Complete exam pattern and syllabus details</li>
        <li><strong>Notifications</strong> - Push alerts for new job openings</li>
      </ul>

      <h2 style="color:var(--primary); margin:30px 0 15px;">✅ Why Choose Us?</h2>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:20px; margin:20px 0;">
        <div style="background:#f8f9fa; padding:20px; border-radius:12px; border-left:4px solid #28a745;">
          <h3 style="color:#28a745;">⚡ Fast Updates</h3>
          <p>Get notified within hours of official announcements</p>
        </div>
        <div style="background:#f8f9fa; padding:20px; border-radius:12px; border-left:4px solid #007bff;">
          <h3 style="color:#007bff;">✅ Verified Info</h3>
          <p>All posts verified from official government sources</p>
        </div>
        <div style="background:#f8f9fa; padding:20px; border-radius:12px; border-left:4px solid #fd7e14;">
          <h3 style="color:#fd7e14;">📱 Mobile Friendly</h3>
          <p>Access anywhere on any device with PWA support</p>
        </div>
        <div style="background:#f8f9fa; padding:20px; border-radius:12px; border-left:4px solid #6f42c1;">
          <h3 style="color:#6f42c1;">🔍 Easy Search</h3>
          <p>Find jobs by category, organization, or keywords</p>
        </div>
      </div>

      <h2 style="color:var(--primary); margin:30px 0 15px;">📞 Contact Us</h2>
      <p style="font-size:1.1rem; line-height:1.8;">
        Email: contact@gjob.in<br>
        Website: https://gjob.in<br>
        Follow us on social media for instant updates!
      </p>
    </div>
  `;

  return new Response(getLayout(env, `About Us - GJob.in | India\'s Fast Job Portal`, content), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
