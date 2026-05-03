/** @format */

import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES injected as a <style> tag
───────────────────────────────────────────── */
const GlobalStyles = () => (
	<style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=Playfair+Display:ital@1&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --black:   #080808;
      --white:   #f5f4f0;
      --gray-1:  #111111;
      --gray-2:  #1a1a1a;
      --gray-3:  #2a2a2a;
      --gray-4:  #555555;
      --gray-5:  #888888;
      --accent:  #c8a96e;
      --accent2: #e8d5b0;
      --font-display: 'Bebas Neue', sans-serif;
      --font-italic:  'Playfair Display', serif;
      --font-body:    'DM Sans', sans-serif;
    }

    html { scroll-behavior: smooth; }
    body { background: var(--black); color: var(--white); font-family: var(--font-body); overflow-x: hidden; }

    /* Grain overlay */
    body::before {
      content: '';
      position: fixed; inset: 0; z-index: 9999;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      opacity: 0.35;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: var(--black); }
    ::-webkit-scrollbar-thumb { background: var(--accent); }

    /* ── Keyframes ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.94); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes lineGrow {
      from { width: 0; } to { width: 60px; }
    }
    @keyframes pulse-ring {
      0%   { transform: scale(1);   opacity: 0.7; }
      100% { transform: scale(1.8); opacity: 0; }
    }
    @keyframes marquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-12px); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    @keyframes rotateIn {
      from { opacity: 0; transform: rotate(-5deg) scale(0.95); }
      to   { opacity: 1; transform: rotate(0deg)  scale(1); }
    }

    /* ── Reveal animations ── */
    .reveal { opacity: 0; transform: translateY(36px); transition: opacity 0.8s cubic-bezier(.25,.8,.25,1), transform 0.8s cubic-bezier(.25,.8,.25,1); }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-left { opacity: 0; transform: translateX(-36px); transition: opacity 0.8s cubic-bezier(.25,.8,.25,1), transform 0.8s cubic-bezier(.25,.8,.25,1); }
    .reveal-left.visible { opacity: 1; transform: translateX(0); }
    .reveal-right { opacity: 0; transform: translateX(36px); transition: opacity 0.8s cubic-bezier(.25,.8,.25,1), transform 0.8s cubic-bezier(.25,.8,.25,1); }
    .reveal-right.visible { opacity: 1; transform: translateX(0); }
    .reveal-scale { opacity: 0; transform: scale(0.93); transition: opacity 0.8s cubic-bezier(.25,.8,.25,1), transform 0.8s cubic-bezier(.25,.8,.25,1); }
    .reveal-scale.visible { opacity: 1; transform: scale(1); }

    /* ── Hero ── */
    .hero-wrap { position: relative; height: 100vh; min-height: 620px; overflow: hidden; background: var(--black); }
    .hero-bg {
      position: absolute; inset: 0;
      background:
        linear-gradient(to bottom, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.1) 40%, rgba(8,8,8,0.7) 100%),
        linear-gradient(135deg, #0d0d0d 0%, #1a1410 40%, #0d0d0d 100%);
    }
    /* Fashion model silhouette via CSS art */
    .hero-figure {
      position: absolute; right: 8%; bottom: 0;
      width: 38%; max-width: 540px; height: 95%;
      background: linear-gradient(170deg, #1c1612 0%, #2a2018 35%, #141210 100%);
      clip-path: polygon(18% 0%, 82% 0%, 100% 8%, 100% 100%, 0 100%, 0 10%);
      animation: fadeIn 1.6s ease forwards;
      overflow: hidden;
    }
    .hero-figure::before {
      content: '';
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse at 50% 20%, rgba(200,169,110,0.12) 0%, transparent 60%),
        linear-gradient(to bottom, rgba(200,169,110,0.06) 0%, transparent 50%);
    }
    .hero-figure-inner {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display);
      font-size: clamp(5rem, 12vw, 11rem);
      color: rgba(200,169,110,0.07);
      letter-spacing: 0.15em;
      user-select: none;
    }
    /* Decorative vertical lines */
    .hero-lines { position: absolute; left: 0; top: 0; height: 100%; width: 120px; }
    .hero-lines span {
      position: absolute; top: 0; bottom: 0; width: 1px;
      background: linear-gradient(to bottom, transparent, rgba(200,169,110,0.15), transparent);
    }
    .hero-lines span:nth-child(1) { left: 20px; animation: fadeIn 2s 0.3s both; }
    .hero-lines span:nth-child(2) { left: 50px; animation: fadeIn 2s 0.6s both; }
    .hero-lines span:nth-child(3) { left: 90px; animation: fadeIn 2s 0.9s both; }

    .hero-content { position: relative; z-index: 2; padding: clamp(1.5rem, 5vw, 5rem); display: flex; flex-direction: column; justify-content: center; height: 100%; max-width: 700px; }
    .hero-eyebrow { font-size: 0.7rem; letter-spacing: 0.35em; text-transform: uppercase; color: var(--accent); animation: slideRight 1s 0.3s both; display: flex; align-items: center; gap: 12px; }
    .hero-eyebrow::before { content: ''; width: 32px; height: 1px; background: var(--accent); }
    .hero-h1 { font-family: var(--font-display); font-size: clamp(4rem, 9vw, 8.5rem); line-height: 0.9; letter-spacing: 0.01em; margin: 1.2rem 0 0.5rem; color: var(--white); }
    .hero-h1 .line1 { display: block; animation: fadeUp 1s 0.5s both; }
    .hero-h1 .line2 { display: block; animation: fadeUp 1s 0.7s both; color: transparent; -webkit-text-stroke: 1px var(--white); }
    .hero-h1 .line3 { display: block; animation: fadeUp 1s 0.9s both; }
    .hero-italic { font-family: var(--font-italic); font-size: clamp(1.1rem, 2.2vw, 1.5rem); color: var(--accent2); font-style: italic; animation: fadeUp 1s 1.1s both; margin-bottom: 0.5rem; }
    .hero-sub { font-size: clamp(0.8rem, 1.3vw, 0.95rem); color: var(--gray-5); line-height: 1.7; max-width: 380px; animation: fadeUp 1s 1.2s both; margin-bottom: 2.5rem; }
    .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; animation: fadeUp 1s 1.4s both; }

    .btn-primary {
      background: var(--white); color: var(--black);
      padding: 14px 32px; font-family: var(--font-body); font-weight: 600; font-size: 0.8rem;
      letter-spacing: 0.1em; text-transform: uppercase; border: none; cursor: pointer;
      position: relative; overflow: hidden; transition: transform 0.2s;
    }
    .btn-primary::after {
      content: ''; position: absolute; inset: 0;
      background: var(--accent); transform: translateX(-101%); transition: transform 0.35s cubic-bezier(.77,0,.18,1);
    }
    .btn-primary:hover::after { transform: translateX(0); }
    .btn-primary span { position: relative; z-index: 1; }
    .btn-primary:hover { transform: translateY(-1px); }

    .btn-outline {
      background: transparent; color: var(--white);
      padding: 13px 32px; font-family: var(--font-body); font-weight: 400; font-size: 0.8rem;
      letter-spacing: 0.1em; text-transform: uppercase; border: 1px solid rgba(245,244,240,0.3);
      cursor: pointer; transition: border-color 0.3s, color 0.3s, transform 0.2s;
    }
    .btn-outline:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-1px); }

    .hero-scroll { position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 8px; animation: fadeIn 2s 2s both; cursor: pointer; z-index: 2; }
    .hero-scroll span { font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--gray-4); }
    .scroll-line { width: 1px; height: 48px; background: linear-gradient(to bottom, var(--accent), transparent); animation: float 2s ease-in-out infinite; }

    /* ── Navbar ── */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      padding: 1.8rem 3rem; display: flex; align-items: center; justify-content: space-between;
      transition: background 0.4s, padding 0.4s, backdrop-filter 0.4s;
    }
    .nav.scrolled {
      background: rgba(8,8,8,0.9); backdrop-filter: blur(20px);
      padding: 1.2rem 3rem; border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .nav-logo { font-family: var(--font-display); font-size: 1.5rem; letter-spacing: 0.15em; color: var(--white); text-decoration: none; }
    .nav-logo span { color: var(--accent); }
    .nav-links { display: flex; gap: 2.5rem; list-style: none; }
    .nav-links a { font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(245,244,240,0.65); text-decoration: none; position: relative; transition: color 0.3s; }
    .nav-links a::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1px; background: var(--accent); transition: width 0.3s; }
    .nav-links a:hover { color: var(--white); }
    .nav-links a:hover::after { width: 100%; }
    .nav-cta { font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--black); background: var(--white); padding: 10px 22px; border: none; cursor: pointer; font-family: var(--font-body); font-weight: 600; transition: background 0.3s, color 0.3s; }
    .nav-cta:hover { background: var(--accent); color: var(--black); }

    /* Mobile menu */
    .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
    .hamburger span { display: block; width: 24px; height: 1px; background: var(--white); transition: all 0.3s; }
    .hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(4px, 4px); }
    .hamburger.open span:nth-child(2) { opacity: 0; }
    .hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(4px, -4px); }

    .mobile-menu {
      position: fixed; inset: 0; z-index: 999; background: var(--black);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem;
      transform: translateY(-100%); transition: transform 0.5s cubic-bezier(.77,0,.18,1);
    }
    .mobile-menu.open { transform: translateY(0); }
    .mobile-menu a { font-family: var(--font-display); font-size: 3.5rem; letter-spacing: 0.08em; color: var(--white); text-decoration: none; transition: color 0.3s; }
    .mobile-menu a:hover { color: var(--accent); }

    /* ── Marquee ── */
    .marquee-wrap { background: var(--accent); padding: 14px 0; overflow: hidden; }
    .marquee-track { display: flex; width: max-content; animation: marquee 22s linear infinite; }
    .marquee-item { font-family: var(--font-display); font-size: 0.85rem; letter-spacing: 0.2em; color: var(--black); white-space: nowrap; padding: 0 2.5rem; display: flex; align-items: center; gap: 2.5rem; }
    .marquee-dot { width: 4px; height: 4px; background: var(--black); border-radius: 50%; }

    /* ── Section shell ── */
    .section { padding: clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 5rem); }
    .section-label { font-size: 0.65rem; letter-spacing: 0.35em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: flex; align-items: center; gap: 12px; }
    .section-label::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, rgba(200,169,110,0.4), transparent); max-width: 80px; }
    .section-title { font-family: var(--font-display); font-size: clamp(2.8rem, 5vw, 5rem); line-height: 0.95; letter-spacing: 0.02em; }

    /* ── Featured Collection ── */
    .collections-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 3rem; }
    .collection-card { position: relative; aspect-ratio: 3/4; overflow: hidden; cursor: pointer; }
    .collection-card.large { grid-row: span 2; aspect-ratio: auto; }
    .card-bg {
      position: absolute; inset: 0;
      transition: transform 0.7s cubic-bezier(.25,.8,.25,1);
    }
    .collection-card:hover .card-bg { transform: scale(1.08); }
    .card-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.1) 55%, transparent 100%);
      opacity: 0.6; transition: opacity 0.4s;
    }
    .collection-card:hover .card-overlay { opacity: 0.85; }
    .card-info { position: absolute; bottom: 0; left: 0; right: 0; padding: 2rem 1.5rem; transform: translateY(8px); transition: transform 0.4s; }
    .collection-card:hover .card-info { transform: translateY(0); }
    .card-tag { font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.5rem; }
    .card-title { font-family: var(--font-display); font-size: clamp(1.5rem, 2.5vw, 2.2rem); letter-spacing: 0.04em; }
    .card-explore { font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(245,244,240,0.5); margin-top: 0.8rem; display: flex; align-items: center; gap: 8px; opacity: 0; transition: opacity 0.4s 0.1s; }
    .card-explore::after { content: '→'; transition: transform 0.3s; }
    .collection-card:hover .card-explore { opacity: 1; }
    .collection-card:hover .card-explore::after { transform: translateX(5px); }

    /* card color themes */
    .cc-1 .card-bg { background: linear-gradient(145deg, #1a1412 0%, #2d1f14 50%, #1a1008 100%); }
    .cc-2 .card-bg { background: linear-gradient(145deg, #0e1218 0%, #182030 60%, #0e1218 100%); }
    .cc-3 .card-bg { background: linear-gradient(145deg, #161616 0%, #222222 50%, #111 100%); }
    .cc-4 .card-bg { background: linear-gradient(145deg, #1a1520 0%, #241c30 60%, #12101a 100%); }

    /* ── Product Showcase ── */
    .products-section { background: var(--gray-1); }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1px; margin-top: 3rem; }
    .product-card { position: relative; background: var(--gray-2); cursor: pointer; }
    .product-img { position: relative; aspect-ratio: 3/4; overflow: hidden; }
    .product-img-bg {
      position: absolute; inset: 0;
      transition: transform 0.6s cubic-bezier(.25,.8,.25,1);
    }
    .product-card:hover .product-img-bg { transform: scale(1.05); }
    .product-quick {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      background: rgba(8,8,8,0.5); opacity: 0; transition: opacity 0.35s; backdrop-filter: blur(4px);
    }
    .product-card:hover .product-quick { opacity: 1; }
    .quick-btn { background: var(--white); color: var(--black); border: none; padding: 12px 24px; font-family: var(--font-body); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; transition: background 0.3s; }
    .quick-btn:hover { background: var(--accent); }
    .product-info { padding: 1.2rem 1.5rem 1.5rem; }
    .product-badge { font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.4rem; }
    .product-name { font-size: 0.9rem; font-weight: 400; letter-spacing: 0.05em; margin-bottom: 0.5rem; color: rgba(245,244,240,0.9); }
    .product-price-row { display: flex; align-items: center; justify-content: space-between; }
    .product-price { font-size: 0.85rem; font-weight: 600; color: var(--white); }
    .product-price .old { font-weight: 300; color: var(--gray-5); text-decoration: line-through; margin-right: 8px; font-size: 0.78rem; }
    .product-wish { width: 32px; height: 32px; background: none; border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: border-color 0.3s, background 0.3s; color: var(--gray-5); font-size: 14px; }
    .product-wish:hover { border-color: var(--accent); color: var(--accent); background: rgba(200,169,110,0.06); }

    /* product color themes */
    .pc-1 .product-img-bg { background: linear-gradient(160deg, #1c1410 0%, #2a1e12 40%, #1a1208 100%); }
    .pc-2 .product-img-bg { background: linear-gradient(160deg, #141820 0%, #1c2430 40%, #101418 100%); }
    .pc-3 .product-img-bg { background: linear-gradient(160deg, #1a1a1a 0%, #252525 40%, #111 100%); }
    .pc-4 .product-img-bg { background: linear-gradient(160deg, #18141e 0%, #241c2c 40%, #120e18 100%); }

    /* product silhouettes */
    .prod-art { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
    .prod-art svg { width: 55%; height: 55%; opacity: 0.18; }

    /* ── About ── */
    .about-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 0; min-height: 600px; }
    .about-visual { position: relative; overflow: hidden; min-height: 400px; }
    .about-visual-bg { position: absolute; inset: 0; background: linear-gradient(135deg, #1a1210 0%, #2a2018 50%, #141010 100%); }
    .about-visual-art { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
    .about-monogram { font-family: var(--font-display); font-size: clamp(8rem, 15vw, 14rem); color: rgba(200,169,110,0.08); line-height: 1; letter-spacing: -0.02em; user-select: none; }
    .about-grid-lines { position: absolute; inset: 0; }
    .about-grid-lines::before, .about-grid-lines::after {
      content: ''; position: absolute;
      background: rgba(200,169,110,0.06);
    }
    .about-grid-lines::before { top: 0; bottom: 0; left: 50%; width: 1px; }
    .about-grid-lines::after { left: 0; right: 0; top: 50%; height: 1px; }
    .about-year { position: absolute; bottom: 2rem; right: 2rem; font-family: var(--font-display); font-size: 0.8rem; letter-spacing: 0.2em; color: rgba(200,169,110,0.4); }

    .about-content { padding: clamp(3rem, 6vw, 6rem); display: flex; flex-direction: column; justify-content: center; background: var(--gray-1); }
    .about-stat-row { display: flex; gap: 3rem; margin-top: 2.5rem; margin-bottom: 2.5rem; }
    .about-stat span { display: block; }
    .about-stat .num { font-family: var(--font-display); font-size: 2.8rem; color: var(--accent); line-height: 1; }
    .about-stat .lbl { font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gray-5); margin-top: 0.3rem; }
    .about-p { color: var(--gray-5); line-height: 1.9; font-size: 0.92rem; font-weight: 300; max-width: 440px; }
    .about-link { display: inline-flex; align-items: center; gap: 10px; margin-top: 2rem; font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--white); text-decoration: none; border-bottom: 1px solid rgba(245,244,240,0.2); padding-bottom: 4px; transition: color 0.3s, border-color 0.3s; cursor: pointer; background: none; border-top: none; border-left: none; border-right: none; font-family: var(--font-body); }
    .about-link:hover { color: var(--accent); border-bottom-color: var(--accent); }
    .about-link::after { content: '→'; transition: transform 0.3s; }
    .about-link:hover::after { transform: translateX(6px); }

    /* ── Testimonials ── */
    .testimonials-section { background: var(--black); }
    .testimonials-wrap { position: relative; margin-top: 3rem; }
    .testimonials-slider { display: flex; gap: 24px; overflow-x: auto; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; scrollbar-width: none; padding-bottom: 1rem; }
    .testimonials-slider::-webkit-scrollbar { display: none; }
    .testi-card {
      flex: 0 0 clamp(300px, 35vw, 440px); scroll-snap-align: start;
      background: var(--gray-2); padding: 2.5rem; position: relative;
      border-top: 1px solid rgba(200,169,110,0.3);
      transition: background 0.3s;
    }
    .testi-card:hover { background: var(--gray-3); }
    .testi-quote { font-family: var(--font-display); font-size: 5rem; line-height: 0.6; color: rgba(200,169,110,0.15); margin-bottom: 1rem; }
    .testi-text { color: rgba(245,244,240,0.75); font-size: 0.9rem; line-height: 1.8; font-weight: 300; margin-bottom: 1.8rem; }
    .testi-stars { color: var(--accent); font-size: 0.75rem; letter-spacing: 3px; margin-bottom: 1.2rem; }
    .testi-author { display: flex; align-items: center; gap: 12px; }
    .testi-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--gray-3), var(--accent)); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 1.1rem; color: var(--black); }
    .testi-name { font-size: 0.8rem; font-weight: 500; }
    .testi-handle { font-size: 0.7rem; color: var(--gray-5); }
    .testi-controls { display: flex; gap: 12px; margin-top: 2rem; }
    .testi-btn { width: 44px; height: 44px; border: 1px solid rgba(255,255,255,0.12); background: none; color: var(--white); font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: border-color 0.3s, background 0.3s, color 0.3s; }
    .testi-btn:hover { border-color: var(--accent); color: var(--accent); background: rgba(200,169,110,0.06); }

    /* ── CTA ── */
    .cta-section {
      background: var(--white); color: var(--black);
      padding: clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 5rem);
      text-align: center; position: relative; overflow: hidden;
    }
    .cta-section::before {
      content: 'DEVNIX'; position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
      font-family: var(--font-display); font-size: clamp(6rem, 18vw, 18rem); color: rgba(0,0,0,0.04);
      white-space: nowrap; pointer-events: none; user-select: none;
    }
    .cta-label { font-size: 0.65rem; letter-spacing: 0.35em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; }
    .cta-h2 { font-family: var(--font-display); font-size: clamp(3rem, 7vw, 6.5rem); line-height: 0.95; letter-spacing: 0.02em; color: var(--black); margin-bottom: 1.5rem; }
    .cta-sub { color: rgba(8,8,8,0.5); font-size: 0.9rem; max-width: 440px; margin: 0 auto 2.5rem; line-height: 1.7; font-weight: 300; }
    .cta-form { display: flex; max-width: 440px; margin: 0 auto; position: relative; z-index: 1; }
    .cta-input { flex: 1; padding: 16px 20px; background: rgba(8,8,8,0.06); border: 1px solid rgba(8,8,8,0.15); border-right: none; font-family: var(--font-body); font-size: 0.85rem; color: var(--black); outline: none; transition: border-color 0.3s; }
    .cta-input::placeholder { color: rgba(8,8,8,0.35); }
    .cta-input:focus { border-color: var(--black); }
    .cta-submit { background: var(--black); color: var(--white); border: none; padding: 16px 28px; font-family: var(--font-body); font-weight: 600; font-size: 0.72rem; letter-spacing: 0.15em; text-transform: uppercase; cursor: pointer; transition: background 0.3s; white-space: nowrap; }
    .cta-submit:hover { background: var(--accent); color: var(--black); }
    .cta-note { font-size: 0.65rem; color: rgba(8,8,8,0.35); margin-top: 1rem; letter-spacing: 0.05em; }

    /* ── Footer ── */
    .footer { background: var(--gray-1); padding: clamp(3rem, 5vw, 5rem) clamp(1.5rem, 5vw, 5rem) 2rem; border-top: 1px solid rgba(255,255,255,0.05); }
    .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; margin-bottom: 4rem; }
    .footer-brand { }
    .footer-logo { font-family: var(--font-display); font-size: 2rem; letter-spacing: 0.12em; color: var(--white); margin-bottom: 1rem; }
    .footer-logo span { color: var(--accent); }
    .footer-tagline { font-size: 0.8rem; color: var(--gray-5); line-height: 1.7; max-width: 250px; font-weight: 300; }
    .footer-social { display: flex; gap: 12px; margin-top: 1.8rem; }
    .social-btn { width: 38px; height: 38px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--gray-5); cursor: pointer; transition: border-color 0.3s, color 0.3s, background 0.3s; text-decoration: none; background: none; }
    .social-btn:hover { border-color: var(--accent); color: var(--accent); background: rgba(200,169,110,0.06); }
    .footer-col h4 { font-size: 0.65rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--accent); margin-bottom: 1.5rem; }
    .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 0.8rem; }
    .footer-col a { font-size: 0.8rem; color: var(--gray-5); text-decoration: none; transition: color 0.3s; }
    .footer-col a:hover { color: var(--white); }
    .footer-bottom { display: flex; align-items: center; justify-content: space-between; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.05); }
    .footer-copy { font-size: 0.7rem; color: var(--gray-4); letter-spacing: 0.05em; }
    .footer-legal { display: flex; gap: 1.5rem; }
    .footer-legal a { font-size: 0.7rem; color: var(--gray-4); text-decoration: none; transition: color 0.3s; }
    .footer-legal a:hover { color: var(--gray-5); }

    /* ── Responsive ── */
    @media (max-width: 1024px) {
      .collections-grid { grid-template-columns: 1fr 1fr; }
      .collection-card.large { grid-row: span 1; aspect-ratio: 3/4; }
      .about-wrap { grid-template-columns: 1fr; }
      .about-visual { min-height: 350px; }
      .footer-top { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 768px) {
      .nav { padding: 1.2rem 1.5rem; }
      .nav.scrolled { padding: 1rem 1.5rem; }
      .nav-links, .nav-cta { display: none; }
      .hamburger { display: flex; }
      .collections-grid { grid-template-columns: 1fr; }
      .products-grid { grid-template-columns: 1fr 1fr; }
      .about-stat-row { gap: 1.5rem; flex-wrap: wrap; }
      .footer-top { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; }
      .cta-form { flex-direction: column; }
      .cta-input { border-right: 1px solid rgba(8,8,8,0.15); border-bottom: none; }
    }
    @media (max-width: 480px) {
      .products-grid { grid-template-columns: 1fr; }
      .hero-figure { display: none; }
      .about-stat-row { gap: 2rem; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   useScrollReveal hook
───────────────────────────────────────────── */
function useScrollReveal() {
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => {
					if (e.isIntersecting) {
						e.target.classList.add("visible");
						observer.unobserve(e.target);
					}
				});
			},
			{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
		);
		document
			.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
			.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 60);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const links = ["Home", "Shop", "Collections", "About", "Contact"];

	return (
		<>
			<nav className={`nav${scrolled ? " scrolled" : ""}`}>
				<a href='#' className='nav-logo'>
					DEVNIX<span>.</span>
				</a>
				<ul className='nav-links'>
					{links.map((l) => (
						<li key={l}>
							<a href={`#${l.toLowerCase()}`}>{l}</a>
						</li>
					))}
				</ul>
				<button
					className='nav-cta'
					style={{ display: mobileOpen ? "none" : undefined }}>
					Shop Now
				</button>
				<button
					className={`hamburger${mobileOpen ? " open" : ""}`}
					onClick={() => setMobileOpen((p) => !p)}
					aria-label='menu'>
					<span />
					<span />
					<span />
				</button>
			</nav>

			<div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
				{links.map((l) => (
					<a
						key={l}
						href={`#${l.toLowerCase()}`}
						onClick={() => setMobileOpen(false)}>
						{l}
					</a>
				))}
			</div>
		</>
	);
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
	return (
		<section className='hero-wrap' id='home'>
			<div className='hero-bg' />
			<div className='hero-lines'>
				<span />
				<span />
				<span />
			</div>

			{/* Abstract fashion figure */}
			<div className='hero-figure'>
				<div className='hero-figure-inner'>DS</div>
				<svg
					style={{
						position: "absolute",
						inset: 0,
						width: "100%",
						height: "100%",
						opacity: 0.06,
					}}
					viewBox='0 0 400 600'
					preserveAspectRatio='xMidYMid slice'>
					{/* Stylised garment lines */}
					<line
						x1='200'
						y1='80'
						x2='200'
						y2='520'
						stroke='#c8a96e'
						strokeWidth='0.5'
					/>
					<line
						x1='120'
						y1='140'
						x2='280'
						y2='140'
						stroke='#c8a96e'
						strokeWidth='0.5'
					/>
					<path
						d='M120,140 Q80,300 100,520'
						stroke='#c8a96e'
						strokeWidth='0.5'
						fill='none'
					/>
					<path
						d='M280,140 Q320,300 300,520'
						stroke='#c8a96e'
						strokeWidth='0.5'
						fill='none'
					/>
					<ellipse
						cx='200'
						cy='90'
						rx='45'
						ry='55'
						stroke='#c8a96e'
						strokeWidth='0.5'
						fill='none'
					/>
					<path
						d='M155,140 Q130,200 120,280 Q110,360 115,440'
						stroke='#c8a96e'
						strokeWidth='0.5'
						fill='none'
					/>
					<path
						d='M245,140 Q270,200 280,280 Q290,360 285,440'
						stroke='#c8a96e'
						strokeWidth='0.5'
						fill='none'
					/>
				</svg>
			</div>

			<div className='hero-content'>
				<div className='hero-eyebrow'>SS 2025 Collection</div>
				<h1 className='hero-h1'>
					<span className='line1'>REDEFINE</span>
					<span className='line2'>YOUR</span>
					<span className='line3'>STYLE</span>
				</h1>
				<p className='hero-italic'>Where fabric meets philosophy.</p>
				<p className='hero-sub'>
					Crafted for the bold. Designed for those who wear intention — not just
					clothing. Devnix Studio redefines premium streetwear for a new
					generation.
				</p>
				<div className='hero-btns'>
					<button className='btn-primary'>
						<span>Shop Now</span>
					</button>
					<button className='btn-outline'>Explore Collection</button>
				</div>
			</div>

			<div className='hero-scroll'>
				<span>Scroll</span>
				<div className='scroll-line' />
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   MARQUEE
───────────────────────────────────────────── */
function Marquee() {
	const items = [
		"New Arrivals",
		"SS 2025",
		"Limited Edition",
		"Free Shipping Over ₹3000",
		"Streetwear",
		"Essentials",
		"Premium Fabrics",
	];
	const doubled = [...items, ...items];
	return (
		<div className='marquee-wrap'>
			<div className='marquee-track'>
				{doubled.map((t, i) => (
					<div className='marquee-item' key={i}>
						{t} <span className='marquee-dot' />
					</div>
				))}
			</div>
		</div>
	);
}

/* ─────────────────────────────────────────────
   FEATURED COLLECTIONS
───────────────────────────────────────────── */
const collections = [
	{
		tag: "New Arrivals",
		title: "Shadow\nEssentials",
		cls: "cc-1 large",
		delay: 0,
	},
	{ tag: "Streetwear", title: "Urban\nCanvas", cls: "cc-2", delay: 0.1 },
	{ tag: "Essentials", title: "Core\nBlacks", cls: "cc-3", delay: 0.2 },
	{ tag: "Limited", title: "Void\nSeries", cls: "cc-4", delay: 0.15 },
];

function FeaturedCollections() {
	return (
		<section className='section' id='collections'>
			<div className='reveal'>
				<div className='section-label'>Featured Collections</div>
				<h2 className='section-title'>
					CURATED
					<br />
					<span
						style={{
							color: "transparent",
							WebkitTextStroke: "1px var(--white)",
						}}>
						DROPS
					</span>
				</h2>
			</div>
			<div className='collections-grid'>
				{collections.map((c, i) => (
					<div
						key={i}
						className={`collection-card ${c.cls} reveal-scale`}
						style={{ transitionDelay: `${c.delay}s` }}>
						<div className='card-bg' />
						<CollectionArt index={i} />
						<div className='card-overlay' />
						<div className='card-info'>
							<div className='card-tag'>{c.tag}</div>
							<div className='card-title'>
								{c.title.split("\n").map((l, j) => (
									<span key={j} style={{ display: "block" }}>
										{l}
									</span>
								))}
							</div>
							<div className='card-explore'>Explore</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

function CollectionArt({ index }) {
	const arts = [
		<svg
			viewBox='0 0 300 400'
			key='a'
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				opacity: 0.07,
			}}>
			<rect
				x='60'
				y='80'
				width='180'
				height='240'
				rx='2'
				stroke='#c8a96e'
				strokeWidth='0.8'
				fill='none'
			/>
			<line
				x1='60'
				y1='160'
				x2='240'
				y2='160'
				stroke='#c8a96e'
				strokeWidth='0.4'
			/>
			<circle
				cx='150'
				cy='120'
				r='30'
				stroke='#c8a96e'
				strokeWidth='0.4'
				fill='none'
			/>
		</svg>,
		<svg
			viewBox='0 0 300 400'
			key='b'
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				opacity: 0.07,
			}}>
			<path
				d='M80,60 L220,60 L260,200 L220,340 L80,340 L40,200 Z'
				stroke='#c8a96e'
				strokeWidth='0.6'
				fill='none'
			/>
			<line
				x1='150'
				y1='60'
				x2='150'
				y2='340'
				stroke='#c8a96e'
				strokeWidth='0.3'
			/>
		</svg>,
		<svg
			viewBox='0 0 300 300'
			key='c'
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				opacity: 0.07,
			}}>
			{[0, 1, 2, 3, 4].map((i) => (
				<circle
					key={i}
					cx='150'
					cy='150'
					r={30 + i * 25}
					stroke='#c8a96e'
					strokeWidth='0.4'
					fill='none'
				/>
			))}
		</svg>,
		<svg
			viewBox='0 0 300 400'
			key='d'
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				opacity: 0.07,
			}}>
			<path
				d='M50,200 Q150,40 250,200 Q150,360 50,200 Z'
				stroke='#c8a96e'
				strokeWidth='0.6'
				fill='none'
			/>
			<line
				x1='50'
				y1='200'
				x2='250'
				y2='200'
				stroke='#c8a96e'
				strokeWidth='0.3'
			/>
		</svg>,
	];
	return arts[index % arts.length];
}

/* ─────────────────────────────────────────────
   PRODUCT SHOWCASE
───────────────────────────────────────────── */
const products = [
	{
		name: "Shadow Oversized Tee",
		price: "₹2,499",
		badge: "Best Seller",
		cls: "pc-1",
	},
	{
		name: "Void Cargo Pant",
		price: "₹4,999",
		old: "₹6,500",
		badge: "Sale",
		cls: "pc-2",
	},
	{ name: "Matte Bomber Jacket", price: "₹8,999", badge: "New", cls: "pc-3" },
	{
		name: "Minimal Knit Hoodie",
		price: "₹3,799",
		badge: "Limited",
		cls: "pc-4",
	},
];

function ProductShowcase() {
	const [wished, setWished] = useState({});
	return (
		<section className='section products-section' id='shop'>
			<div className='reveal'>
				<div className='section-label'>Product Showcase</div>
				<h2 className='section-title'>
					LATEST
					<br />
					<span
						style={{
							color: "transparent",
							WebkitTextStroke: "1px var(--white)",
						}}>
						PIECES
					</span>
				</h2>
			</div>
			<div className='products-grid'>
				{products.map((p, i) => (
					<div
						key={i}
						className={`product-card ${p.cls} reveal`}
						style={{ transitionDelay: `${i * 0.1}s` }}>
						<div className='product-img'>
							<div className='product-img-bg' />
							<div className='prod-art'>
								<ProductIcon index={i} />
							</div>
							<div className='product-quick'>
								<button className='quick-btn'>Quick View</button>
							</div>
						</div>
						<div className='product-info'>
							<div className='product-badge'>{p.badge}</div>
							<div className='product-name'>{p.name}</div>
							<div className='product-price-row'>
								<div className='product-price'>
									{p.old && <span className='old'>{p.old}</span>}
									{p.price}
								</div>
								<button
									className='product-wish'
									onClick={() => setWished((w) => ({ ...w, [i]: !w[i] }))}
									aria-label='wishlist'>
									{wished[i] ? "♥" : "♡"}
								</button>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

function ProductIcon({ index }) {
	const icons = [
		<svg viewBox='0 0 100 120' fill='none' stroke='#c8a96e' strokeWidth='1'>
			<rect x='20' y='25' width='60' height='75' rx='2' />
			<path d='M20 45 Q50 35 80 45' />
			<line x1='50' y1='25' x2='50' y2='45' />
		</svg>,
		<svg viewBox='0 0 100 120' fill='none' stroke='#c8a96e' strokeWidth='1'>
			<rect x='15' y='10' width='70' height='100' rx='3' />
			<line x1='15' y1='40' x2='85' y2='40' />
			<rect x='30' y='50' width='18' height='12' rx='1' />
			<rect x='52' y='50' width='18' height='12' rx='1' />
		</svg>,
		<svg viewBox='0 0 100 110' fill='none' stroke='#c8a96e' strokeWidth='1'>
			<path d='M10 30 Q10 20 30 15 L50 10 L70 15 Q90 20 90 30 L90 100 L10 100 Z' />
			<line x1='10' y1='55' x2='90' y2='55' />
			<path d='M30 15 Q50 25 70 15' />
		</svg>,
		<svg viewBox='0 0 100 120' fill='none' stroke='#c8a96e' strokeWidth='1'>
			<path d='M20 30 Q50 20 80 30 L85 110 L15 110 Z' />
			<ellipse cx='50' cy='28' rx='18' ry='12' />
			<line x1='35' y1='55' x2='65' y2='55' />
			<line x1='32' y1='70' x2='68' y2='70' />
		</svg>,
	];
	return icons[index % icons.length];
}

/* ─────────────────────────────────────────────
   ABOUT
───────────────────────────────────────────── */
function About() {
	return (
		<section id='about'>
			<div className='about-wrap'>
				<div className='about-visual reveal-scale'>
					<div className='about-visual-bg' />
					<div className='about-grid-lines' />
					<div className='about-visual-art'>
						<div className='about-monogram'>DS</div>
					</div>
					<div className='about-year'>EST. 2022</div>
				</div>
				<div className='about-content'>
					<div className='section-label reveal-left'>Our Story</div>
					<h2
						className='section-title reveal-left'
						style={{ transitionDelay: "0.1s" }}>
						MADE WITH
						<br />
						<em
							style={{
								fontFamily: "var(--font-italic)",
								color: "var(--accent)",
								fontSize: "0.85em",
							}}>
							intention
						</em>
					</h2>
					<div
						className='about-stat-row reveal'
						style={{ transitionDelay: "0.2s" }}>
						{[
							["50K+", "Customers"],
							["120+", "Products"],
							["18+", "Cities"],
						].map(([n, l]) => (
							<div className='about-stat' key={l}>
								<span className='num'>{n}</span>
								<span className='lbl'>{l}</span>
							</div>
						))}
					</div>
					<p className='about-p reveal' style={{ transitionDelay: "0.3s" }}>
						Devnix Studio was born from a singular obsession — clothing that
						doesn't just cover you, but communicates who you are. We design for
						the generation that moves between worlds: streetwear and boardrooms,
						stadiums and galleries.
					</p>
					<p
						className='about-p reveal'
						style={{ transitionDelay: "0.4s", marginTop: "1rem" }}>
						Every stitch is deliberate. Every silhouette, considered. Premium
						fabrication, ethically sourced, designed in-house.
					</p>
					<button
						className='about-link reveal'
						style={{ transitionDelay: "0.5s" }}>
						Read Full Story
					</button>
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────── */
const testimonials = [
	{
		text: "Finally a brand that gets Gen Z aesthetics without being try-hard. The Shadow Tee is my everyday uniform now. Zero regrets.",
		name: "Aryan M.",
		handle: "@aryanwears",
		rating: 5,
		init: "A",
	},
	{
		text: "The quality is insane for the price. I've worn the Matte Bomber to three events and got compliments every single time.",
		name: "Priya K.",
		handle: "@priyakstyle",
		rating: 5,
		init: "P",
	},
	{
		text: "Devnix hits different. It's not just clothes — it's a whole vibe. The packaging alone felt premium AF.",
		name: "Samarth R.",
		handle: "@samarth.r",
		rating: 5,
		init: "S",
	},
	{
		text: "Ordered the Void Cargo on a whim. It arrived perfectly fitted. Sizing chart is actually accurate, which is rare. Obsessed.",
		name: "Noor A.",
		handle: "@nooratelier",
		rating: 5,
		init: "N",
	},
];

function Testimonials() {
	const sliderRef = useRef(null);
	const scroll = (dir) => {
		if (sliderRef.current) {
			sliderRef.current.scrollBy({ left: dir * 460, behavior: "smooth" });
		}
	};
	return (
		<section className='section testimonials-section' id='contact'>
			<div className='reveal'>
				<div className='section-label'>What They Say</div>
				<h2 className='section-title'>
					REAL
					<br />
					<span
						style={{
							color: "transparent",
							WebkitTextStroke: "1px var(--white)",
						}}>
						VOICES
					</span>
				</h2>
			</div>
			<div
				className='testimonials-wrap reveal'
				style={{ transitionDelay: "0.2s" }}>
				<div className='testimonials-slider' ref={sliderRef}>
					{testimonials.map((t, i) => (
						<div className='testi-card' key={i}>
							<div className='testi-quote'>"</div>
							<div className='testi-stars'>{"★".repeat(t.rating)}</div>
							<p className='testi-text'>{t.text}</p>
							<div className='testi-author'>
								<div className='testi-avatar'>{t.init}</div>
								<div>
									<div className='testi-name'>{t.name}</div>
									<div className='testi-handle'>{t.handle}</div>
								</div>
							</div>
						</div>
					))}
				</div>
				<div className='testi-controls'>
					<button className='testi-btn' onClick={() => scroll(-1)}>
						←
					</button>
					<button className='testi-btn' onClick={() => scroll(1)}>
						→
					</button>
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   CTA
───────────────────────────────────────────── */
function CTA() {
	const [email, setEmail] = useState("");
	const [subbed, setSubbed] = useState(false);
	const handleSub = () => {
		if (email.includes("@")) {
			setSubbed(true);
			setEmail("");
		}
	};
	return (
		<section className='cta-section'>
			<div className='cta-label reveal'>Join the Movement</div>
			<h2 className='cta-h2 reveal' style={{ transitionDelay: "0.1s" }}>
				WEAR THE
				<br />
				FUTURE
			</h2>
			<p className='cta-sub reveal' style={{ transitionDelay: "0.2s" }}>
				Be first to access new drops, exclusive offers, and members-only
				collections. No spam — just style.
			</p>
			{subbed ? (
				<div
					className='reveal'
					style={{
						fontFamily: "var(--font-display)",
						fontSize: "1.5rem",
						color: "var(--black)",
						letterSpacing: "0.1em",
						position: "relative",
						zIndex: 1,
					}}>
					YOU'RE IN THE MOVEMENT ✦
				</div>
			) : (
				<div className='cta-form reveal' style={{ transitionDelay: "0.3s" }}>
					<input
						className='cta-input'
						type='email'
						placeholder='your@email.com'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						onKeyDown={(e) => e.key === "Enter" && handleSub()}
					/>
					<button className='cta-submit' onClick={handleSub}>
						Subscribe
					</button>
				</div>
			)}
			<p className='cta-note reveal' style={{ transitionDelay: "0.4s" }}>
				By subscribing you agree to receive marketing communications.
				Unsubscribe anytime.
			</p>
		</section>
	);
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
	return (
		<footer className='footer'>
			<div className='footer-top'>
				<div className='footer-brand'>
					<div className='footer-logo'>
						DEVNIX<span>.</span>
					</div>
					<p className='footer-tagline'>
						Premium streetwear crafted for the intentional generation. Designed
						in India.
					</p>
					<div className='footer-social'>
						{[
							["IG", "#"],
							["TW", "#"],
							["LI", "#"],
							["YT", "#"],
						].map(([l, h]) => (
							<a key={l} className='social-btn' href={h} aria-label={l}>
								{l}
							</a>
						))}
					</div>
				</div>
				{[
					[
						"Shop",
						[
							"New Arrivals",
							"Streetwear",
							"Essentials",
							"Outerwear",
							"Accessories",
						],
					],
					[
						"Company",
						["Our Story", "Careers", "Press", "Sustainability", "Investors"],
					],
					[
						"Support",
						["FAQ", "Size Guide", "Returns", "Track Order", "Contact Us"],
					],
				].map(([title, links]) => (
					<div className='footer-col' key={title}>
						<h4>{title}</h4>
						<ul>
							{links.map((l) => (
								<li key={l}>
									<a href='#'>{l}</a>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
			<div className='footer-bottom'>
				<div className='footer-copy'>
					© 2025 Devnix Studio. All rights reserved.
				</div>
				<div className='footer-legal'>
					{["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
						<a key={l} href='#'>
							{l}
						</a>
					))}
				</div>
			</div>
		</footer>
	);
}

/* ─────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────── */
export default function DevnixStudio() {
	useScrollReveal();
	return (
		<>
			<GlobalStyles />
			<Navbar />
			<main>
				<Hero />
				<Marquee />
				<FeaturedCollections />
				<ProductShowcase />
				<About />
				<Testimonials />
				<CTA />
			</main>
			<Footer />
		</>
	);
}
