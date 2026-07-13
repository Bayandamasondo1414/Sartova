import { useState, useEffect } from "react";
import {
  Heart, Plus, X, Instagram, Shirt, ShoppingBag, Footprints, Users, Factory,
  MapPin, ArrowLeft, LogOut,
} from "lucide-react";

const TOKENS = `
  @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  html, body, #root {
    height: 100%;
    margin: 0;
    padding: 0;
  }
  * { box-sizing: border-box; }

  .ju-root {
    --ink: #15130F;
    --bone: #EFE8DA;
    --accent: #8E44AD;
    --concrete: #8C877D;
    --line: #3A362E;
    --line-light: #D9D2C1;
    --swatch-1: #6B5B4D;
    --swatch-2: #3E4C4A;
    --swatch-3: #7A4B3A;
    --swatch-4: #4A4E5A;
    background: var(--ink);
    color: var(--bone);
    font-family: 'Inter', sans-serif;
    min-height: 100vh;
    width: 100%;
  }

  .ju-display { font-family: 'Anton', sans-serif; font-weight: 400; letter-spacing: 0.5px; }
  .ju-mono { font-family: 'IBM Plex Mono', monospace; }

  .ju-header {
    padding: 28px 28px 20px;
    border-bottom: 1px solid var(--line);
  }
  .ju-logo-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
  .ju-logo {
    font-size: 40px;
    line-height: 0.85;
    color: var(--bone);
    text-transform: uppercase;
  }
  .ju-logo span { color: var(--accent); }
  .ju-tagline {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    color: var(--concrete);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-top: 6px;
  }
  .ju-header-actions { display: flex; align-items: center; gap: 18px; }
  .ju-account-menu { position: relative; }
  .ju-account-btn {
    background: none; border: 1px solid var(--line-light); border-radius: 999px;
    width: 36px; height: 36px; padding: 0; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  .ju-account-btn:hover { border-color: var(--accent); }
  .ju-account-avatar {
    width: 100%; height: 100%; border-radius: 999px;
    background: var(--accent); color: var(--bone);
    display: flex; align-items: center; justify-content: center;
    font-family: 'IBM Plex Mono', monospace; font-size: 14px; font-weight: 600;
  }
  .ju-account-menu-backdrop { position: fixed; inset: 0; z-index: 40; }
  .ju-account-dropdown {
    position: absolute; top: 44px; right: 0; z-index: 41;
    background: #1c1a15; border: 1px solid var(--line); border-radius: 4px;
    min-width: 160px; overflow: hidden;
    box-shadow: 0 8px 20px rgba(0,0,0,0.4);
  }
  .ju-account-dropdown-item {
    display: block; width: 100%; text-align: left;
    padding: 12px 14px; background: none; border: none; color: var(--bone);
    font-family: 'IBM Plex Mono', monospace; font-size: 12px;
    text-transform: uppercase; letter-spacing: 0.04em; cursor: pointer;
  }
  .ju-account-dropdown-item:hover { background: rgba(239, 232, 218, 0.06); color: var(--accent); }
  .ju-hi { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--concrete); }
  .ju-signout-btn { background: none; border: none; color: var(--concrete); cursor: pointer; display: flex; align-items: center; padding: 4px; }
  .ju-signout-btn:hover { color: var(--bone); }

  .ju-post-btn {
    display: flex; align-items: center; gap: 8px;
    background: var(--accent); color: var(--bone);
    border: none; border-radius: 2px;
    padding: 12px 18px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em;
    cursor: pointer;
    transition: transform 0.12s ease, background 0.12s ease;
  }
  .ju-post-btn:hover { background: #a659c2; transform: translateY(-1px); }
  .ju-post-btn:focus-visible { outline: 2px solid var(--bone); outline-offset: 2px; }

  .ju-filters {
    display: flex; gap: 24px; flex-wrap: wrap;
    padding: 18px 28px; border-bottom: 1px solid var(--line);
  }
  .ju-filter-group { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .ju-filter-label {
    font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--concrete);
    text-transform: uppercase; letter-spacing: 0.08em; margin-right: 4px;
  }
  .ju-chip {
    font-family: 'IBM Plex Mono', monospace; font-size: 11px;
    padding: 6px 12px; border-radius: 999px; border: 1px solid var(--line-light);
    background: transparent; color: var(--bone); cursor: pointer;
    text-transform: uppercase; letter-spacing: 0.04em;
    transition: all 0.12s ease;
  }
  .ju-chip:hover { border-color: var(--concrete); }
  .ju-chip.active { background: var(--bone); color: var(--ink); border-color: var(--bone); }
  .ju-chip:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  .ju-feed {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 34px 22px;
    padding: 40px 28px 60px;
  }

  .ju-card {
    position: relative;
    background: #1c1a15;
    border: 1px solid var(--line);
    border-radius: 3px;
    overflow: visible;
    display: flex;
    flex-direction: column;
  }

  .ju-tag {
    position: absolute;
    top: -12px;
    left: 14px;
    background: repeating-linear-gradient(45deg, #3B5679 0, #3B5679 3px, #32496A 3px, #32496A 6px);
    border: 2px dashed #D9A62E;
    color: var(--bone);
    padding: 12px 12px 6px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10.5px;
    letter-spacing: 0.03em;
    transform: rotate(-3deg);
    box-shadow: 1px 3px 6px rgba(0,0,0,0.35);
    z-index: 2;
    max-width: 85%;
  }
  .ju-tag::before {
    content: '';
    position: absolute;
    top: -7px;
    left: 50%;
    transform: translateX(-50%);
    width: 12px; height: 12px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #d9aef7, var(--accent) 55%, #3a1152 100%);
    box-shadow: 0 2px 3px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.12);
    z-index: 3;
  }
  .ju-tag::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 18px; height: 5px;
    background: rgba(0,0,0,0.16);
    border-radius: 50%;
    filter: blur(1.5px);
    z-index: 1;
  }
  .ju-tag strong, .ju-tag em { position: relative; z-index: 2; }
  .ju-tag strong { display: block; text-transform: uppercase; }
  .ju-tag em { font-style: normal; color: #E8B93E; font-weight: 500; }

  .ju-swatch {
    height: 210px;
    display: flex; align-items: center; justify-content: center;
    border-bottom: 1px solid var(--line);
    position: relative;
    overflow: hidden;
  }
  .ju-img-cover { width: 100%; height: 100%; object-fit: cover; display: block; }

  .ju-card-body {
    padding: 16px 14px 14px;
    display: flex; flex-direction: column; gap: 10px;
  }
  .ju-card-name { font-size: 15px; font-weight: 600; color: var(--bone); }
  .ju-card-meta {
    display: flex; align-items: center; gap: 6px;
    font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--concrete);
  }
  .ju-card-footer {
    display: flex; align-items: center; justify-content: space-between;
    margin-top: 4px;
  }
  .ju-ig {
    display: flex; align-items: center; gap: 5px;
    color: var(--bone); font-size: 12px; text-decoration: none;
    font-family: 'IBM Plex Mono', monospace;
  }
  .ju-ig:hover { color: var(--accent); }

  .ju-like-btn {
    display: flex; align-items: center; gap: 6px;
    background: transparent; border: none; cursor: pointer;
    color: var(--concrete); font-family: 'IBM Plex Mono', monospace; font-size: 12px;
    padding: 4px 6px;
  }
  .ju-like-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 3px; }
  .ju-like-btn.liked { color: var(--accent); }

  .ju-empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 80px 20px;
    color: var(--concrete);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 13px;
  }
  .ju-center-msg {
    padding: 120px 20px;
    text-align: center;
    font-family: 'IBM Plex Mono', monospace;
    color: var(--concrete);
    font-size: 13px;
  }
  .ju-error-text {
    color: #E8785A; font-size: 12px; font-family: 'IBM Plex Mono', monospace;
    margin-bottom: 10px; line-height: 1.5;
  }

  .ju-modal-backdrop {
    position: fixed; inset: 0; background: rgba(10,9,7,0.72);
    display: flex; align-items: center; justify-content: center;
    padding: 20px; z-index: 50;
  }
  .ju-modal {
    background: var(--bone); color: var(--ink);
    width: 100%; max-width: 440px;
    border-radius: 4px;
    padding: 26px 26px 24px;
    position: relative;
    max-height: 90vh;
    overflow-y: auto;
  }
  .ju-modal-close {
    position: absolute; top: 16px; right: 16px;
    background: transparent; border: none; cursor: pointer; color: var(--ink);
  }
  .ju-modal-close:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .ju-modal h2 {
    font-family: 'Anton', sans-serif; font-size: 26px; margin: 0 0 4px;
    text-transform: uppercase;
  }
  .ju-modal-sub {
    font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #6b6558;
    margin-bottom: 18px; text-transform: uppercase; letter-spacing: 0.05em;
  }
  .ju-form-group { margin-bottom: 14px; }
  .ju-form-label {
    display: block; font-family: 'IBM Plex Mono', monospace; font-size: 10px;
    text-transform: uppercase; letter-spacing: 0.06em; color: #6b6558; margin-bottom: 6px;
  }
  .ju-type-row { display: flex; gap: 8px; margin-bottom: 16px; }
  .ju-type-btn {
    flex: 1; padding: 10px 6px; border-radius: 3px; border: 1px solid #cfc6b0;
    background: transparent; cursor: pointer; font-size: 12px; font-family: 'IBM Plex Mono', monospace;
    text-transform: uppercase; color: var(--ink);
  }
  .ju-type-btn.active { background: var(--ink); color: var(--bone); border-color: var(--ink); }
  .ju-input, .ju-select {
    width: 100%; padding: 10px 12px; border: 1px solid #cfc6b0; border-radius: 3px;
    background: #fff; font-family: 'Inter', sans-serif; font-size: 13px; color: var(--ink);
    box-sizing: border-box;
  }
  .ju-input:focus, .ju-select:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
  .ju-submit {
    width: 100%; margin-top: 6px; padding: 13px; border: none; border-radius: 3px;
    background: var(--accent); color: var(--bone); font-family: 'IBM Plex Mono', monospace;
    font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; cursor: pointer;
  }
  .ju-submit:hover { background: #a659c2; }
  .ju-submit:disabled { opacity: 0.6; cursor: default; }
  .ju-submit:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }

  .ju-card-clickable { cursor: pointer; background: none; border: none; padding: 0; text-align: left; display: block; width: 100%; color: inherit; font: inherit; }
  .ju-card-clickable:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  .ju-back-btn {
    display: flex; align-items: center; gap: 6px;
    background: transparent; border: none; color: var(--concrete);
    font-family: 'IBM Plex Mono', monospace; font-size: 12px; text-transform: uppercase;
    letter-spacing: 0.05em; cursor: pointer; padding: 0;
  }
  .ju-back-btn:hover { color: var(--bone); }
  .ju-back-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  .ju-profile {
    padding: 22px 28px 60px;
    max-width: 720px;
  }
  .ju-profile-hero {
    position: relative;
    margin-top: 26px;
    border: 1px solid var(--line);
    border-radius: 3px;
    background: #1c1a15;
    display: flex;
    gap: 22px;
    padding: 26px;
    flex-wrap: wrap;
  }
  .ju-profile-swatch {
    width: 120px; height: 120px; flex-shrink: 0;
    border-radius: 3px;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .ju-profile-info { flex: 1; min-width: 200px; }
  .ju-profile-name { font-size: 30px; margin: 0 0 8px; }
  .ju-profile-pill {
    display: inline-block;
    background: var(--accent); color: var(--bone);
    font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; text-transform: uppercase;
    letter-spacing: 0.05em; padding: 4px 10px; border-radius: 999px; margin-bottom: 10px;
  }
  .ju-profile-meta-row {
    display: flex; gap: 16px; flex-wrap: wrap;
    font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--concrete);
    margin-bottom: 14px;
  }
  .ju-profile-meta-row span { display: flex; align-items: center; gap: 5px; }
  .ju-profile-ig-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--bone); color: var(--ink);
    padding: 10px 16px; border-radius: 3px; text-decoration: none;
    font-family: 'IBM Plex Mono', monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;
  }
  .ju-profile-ig-btn:hover { background: #a659c2; color: var(--bone); }

  .ju-stat-row {
    display: flex; gap: 26px; margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--line);
  }
  .ju-stat { display: flex; flex-direction: column; gap: 2px; }
  .ju-stat-num { font-family: 'Anton', sans-serif; font-size: 24px; color: var(--bone); }
  .ju-stat-label { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--concrete); text-transform: uppercase; letter-spacing: 0.06em; }

  .ju-gallery-label {
    margin-top: 40px; margin-bottom: 18px;
    font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--concrete);
    text-transform: uppercase; letter-spacing: 0.08em;
    border-bottom: 1px solid var(--line); padding-bottom: 10px;
  }
  .ju-gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 30px 20px;
  }

  .ju-nav-tabs { display: flex; gap: 22px; margin-top: 18px; }
  .ju-nav-tab {
    position: relative;
    background: none; border: none; cursor: pointer;
    color: var(--concrete);
    font-family: 'IBM Plex Mono', monospace; font-size: 12px; text-transform: uppercase;
    letter-spacing: 0.06em; padding: 0 0 10px;
  }
  .ju-nav-tab:hover { color: var(--bone); }
  .ju-nav-tab.active { color: var(--bone); }
  .ju-nav-tab.active::after {
    content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--accent);
  }
  .ju-nav-tab:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  .ju-directory { padding: 26px 28px 60px; max-width: 640px; }
  .ju-search-input {
    width: 100%; margin-top: 16px; margin-bottom: 22px;
    padding: 12px 14px; border-radius: 3px; border: 1px solid var(--line-light);
    background: #1c1a15; color: var(--bone);
    font-family: 'Inter', sans-serif; font-size: 13px;
    box-sizing: border-box;
  }
  .ju-search-input::placeholder { color: var(--concrete); }
  .ju-search-input:focus { outline: 2px solid var(--accent); outline-offset: 1px; }

  .ju-directory-list { border-top: 1px solid var(--line); }
  .ju-directory-row {
    display: flex; align-items: center; gap: 16px; width: 100%;
    padding: 16px 4px; border: none; border-bottom: 1px solid var(--line);
    background: none; color: inherit; font: inherit; text-align: left; cursor: pointer;
  }
  .ju-directory-row:hover { background: rgba(239, 232, 218, 0.04); }
  .ju-directory-row:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
  .ju-directory-row-icon {
    width: 48px; height: 48px; flex-shrink: 0; border-radius: 3px;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .ju-directory-row-info { flex: 1; min-width: 0; }
  .ju-directory-row-name { font-size: 14.5px; font-weight: 600; color: var(--bone); }
  .ju-directory-row-meta { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--accent); margin-top: 3px; }
  .ju-directory-row-city {
    display: flex; align-items: center; gap: 4px; margin-top: 3px;
    font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--concrete);
  }
  .ju-directory-row-right {
    display: flex; align-items: center; gap: 16px; flex-shrink: 0;
  }
  .ju-directory-ig {
    display: flex; align-items: center; gap: 5px;
    font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--concrete);
  }
  .ju-directory-likes {
    display: flex; align-items: center; gap: 5px;
    font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--concrete);
  }

  .ju-browse { padding: 26px 28px 60px; }
  .ju-browse-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 12px;
  }
  .ju-browse-tile {
    position: relative;
    aspect-ratio: 3 / 4;
    border: none; padding: 0; margin: 0;
    border-radius: 2px;
    overflow: hidden;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.15s ease, filter 0.15s ease;
  }
  .ju-browse-tile:hover { transform: scale(1.03); filter: brightness(1.08); }
  .ju-browse-tile:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  .ju-file-label {
    display: block; width: 100%; box-sizing: border-box;
    padding: 10px 12px; border: 1px solid #cfc6b0; border-radius: 3px;
    background: #fff; font-family: 'Inter', sans-serif; font-size: 13px; color: var(--ink);
    cursor: pointer;
  }
  .ju-file-label:hover { border-color: var(--accent); }

  .ju-profile-bio {
    font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.6;
    color: var(--bone); margin: 0 0 16px; max-width: 480px;
  }
  .ju-profile-actions { display: flex; gap: 10px; flex-wrap: wrap; }
  .ju-profile-edit-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: var(--bone); border: 1px solid var(--line-light);
    padding: 10px 16px; border-radius: 3px; cursor: pointer;
    font-family: 'IBM Plex Mono', monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;
  }
  .ju-profile-edit-btn:hover { border-color: var(--accent); color: var(--accent); }

  .ju-hi-btn {
    background: none; border: none; cursor: pointer; padding: 0;
    font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--concrete);
  }
  .ju-hi-btn:hover { color: var(--bone); }

  @media (max-width: 480px) {
    .ju-header, .ju-filters, .ju-feed, .ju-profile, .ju-directory, .ju-browse { padding-left: 16px; padding-right: 16px; }
    .ju-logo { font-size: 30px; }
    .ju-profile-hero { padding: 18px; }
    .ju-directory-row-right { flex-direction: column; align-items: flex-end; gap: 6px; }
  }
`;

// ============================================
// SUPABASE — direct REST calls (no SDK needed)
// ============================================
const SUPABASE_URL = "https://iixgkmeuyugkaekrdisj.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlpeGdrbWV1eXVna2Fla3JkaXNqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1NzEwNDMsImV4cCI6MjA5OTE0NzA0M30.GNuctNsP2gL_ZbSC_XIHVRQ4mrRZxxQH3Yp1FRN2FVs";

async function sb(path, { method = "GET", body, token, headers = {} } = {}) {
  const res = await fetch(`${SUPABASE_URL}${path}`, {
    method,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const raw = await res.text();
  const data = raw ? JSON.parse(raw) : null;
  if (!res.ok) {
    const msg = (data && (data.msg || data.message || data.error_description)) || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

const api = {
  signUp: (email, password) => sb("/auth/v1/signup", { method: "POST", body: { email, password } }),
  signIn: (email, password) => sb("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password } }),
  fetchUsers: () => sb("/rest/v1/users?select=*&order=created_at.desc"),
  fetchPosts: () => sb("/rest/v1/posts?select=*,users!user_id(*)&order=created_at.desc"),
  fetchLikes: () => sb("/rest/v1/likes?select=*"),
  createProfile: (profile, token) =>
    sb("/rest/v1/users", { method: "POST", body: profile, token, headers: { Prefer: "return=representation" } }),
  createPost: (post, token) =>
    sb("/rest/v1/posts?select=*,users!user_id(*)", { method: "POST", body: post, token, headers: { Prefer: "return=representation" } }),
  like: (userId, postId, token) =>
    sb("/rest/v1/likes", { method: "POST", body: { user_id: userId, post_id: postId }, token, headers: { Prefer: "return=representation" } }),
  unlike: (userId, postId, token) =>
    sb(`/rest/v1/likes?user_id=eq.${userId}&post_id=eq.${postId}`, { method: "DELETE", token }),
  updateProfile: (userId, fields, token) =>
    sb(`/rest/v1/users?id=eq.${userId}`, { method: "PATCH", body: fields, token, headers: { Prefer: "return=representation" } }),
  uploadImage: async (file, userId, token) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "");
    const path = `${userId}/${Date.now()}-${safeName}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/post-images/${path}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${token}`,
        "Content-Type": file.type || "application/octet-stream",
      },
      body: file,
    });
    if (!res.ok) {
      const t = await res.text();
      throw new Error(t || "Image upload failed");
    }
    return `${SUPABASE_URL}/storage/v1/object/public/post-images/${path}`;
  },
};

const CATEGORY_ICON = { clothes: Shirt, bags: ShoppingBag, shoes: Footprints, caps: Shirt };
const CATEGORY_LABEL = { clothes: "Clothes", bags: "Bags", shoes: "Shoes", caps: "Caps" };
const SWATCHES = ["var(--swatch-1)", "var(--swatch-2)", "var(--swatch-3)", "var(--swatch-4)"];

function swatchFor(id) {
  let sum = 0;
  for (const c of String(id || "x")) sum += c.charCodeAt(0);
  return SWATCHES[sum % SWATCHES.length];
}

function CardIcon({ accountType, category }) {
  if (accountType === "designer") {
    const Icon = CATEGORY_ICON[category] || Shirt;
    return <Icon size={40} color="var(--bone)" strokeWidth={1.3} />;
  }
  if (accountType === "model") return <Users size={40} color="var(--bone)" strokeWidth={1.3} />;
  return <Factory size={40} color="var(--bone)" strokeWidth={1.3} />;
}

function Thumb({ imageUrl, accountType, category, seed }) {
  if (imageUrl) return <img src={imageUrl} alt="" className="ju-img-cover" />;
  return (
    <div className="ju-img-cover" style={{ background: swatchFor(seed), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <CardIcon accountType={accountType} category={category} />
    </div>
  );
}

function Tag({ name, accountType, category, city, specialty }) {
  if (accountType === "designer") {
    return (
      <div className="ju-tag">
        <strong>{name}</strong>
        <em>{CATEGORY_LABEL[category] || "Piece"} · Designer</em>
      </div>
    );
  }
  if (accountType === "model") {
    return (
      <div className="ju-tag">
        <strong>{name}</strong>
        <em>Model{city ? ` · ${city}` : ""}</em>
      </div>
    );
  }
  return (
    <div className="ju-tag">
      <strong>{name}</strong>
      <em>{specialty || "Manufacturer"}</em>
    </div>
  );
}

function Card({ post, likeCount, likedByMe, onToggleLike, onOpenProfile }) {
  const u = post.users || {};
  return (
    <div className="ju-card">
      <Tag name={u.name} accountType={u.account_type} category={post.category} city={u.city} specialty={u.specialty} />
      <button className="ju-card-clickable" onClick={() => onOpenProfile(u.id)} aria-label={`View ${u.name}'s profile`}>
        <div className="ju-swatch">
          <Thumb imageUrl={post.image_url} accountType={u.account_type} category={post.category} seed={post.id} />
        </div>
      </button>
      <div className="ju-card-body">
        <button className="ju-card-clickable" onClick={() => onOpenProfile(u.id)}>
          <div className="ju-card-name">{u.name}</div>
        </button>
        {u.account_type === "manufacturer" && u.city && (
          <div className="ju-card-meta"><MapPin size={12} />{u.city}</div>
        )}
        <div className="ju-card-footer">
          <a
            className="ju-ig"
            href={`https://instagram.com/${(u.instagram || "").replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={14} /> {u.instagram}
          </a>
          <button
            className={`ju-like-btn${likedByMe ? " liked" : ""}`}
            onClick={() => onToggleLike(post.id)}
            aria-pressed={likedByMe}
            aria-label={likedByMe ? "Unlike" : "Like"}
          >
            <Heart size={16} fill={likedByMe ? "var(--accent)" : "none"} />
            {likeCount}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProfilePage({ userId, users, posts, likeCounts, likedPostIds, onToggleLike, onBack, onOpenProfile, isOwnProfile, onEditProfile }) {
  const user = users.find((u) => u.id === userId);
  const gallery = posts.filter((p) => p.user_id === userId);

  if (!user) {
    return (
      <div className="ju-profile">
        <button className="ju-back-btn" onClick={onBack}><ArrowLeft size={14} /> Back to feed</button>
        <div className="ju-empty" style={{ marginTop: 30 }}>This profile could not be found.</div>
      </div>
    );
  }

  const totalLikes = gallery.reduce((sum, p) => sum + (likeCounts[p.id] || 0), 0);
  const pillText = user.account_type === "designer" ? "Designer" : user.account_type === "model" ? "Model" : "Manufacturer";

  return (
    <div className="ju-profile">
      <button className="ju-back-btn" onClick={onBack}><ArrowLeft size={14} /> Back to feed</button>

      <div className="ju-profile-hero">
        <div className="ju-profile-swatch">
          <Thumb imageUrl={user.avatar_url || gallery[0]?.image_url} accountType={user.account_type} category={gallery[0]?.category} seed={user.id} />
        </div>
        <div className="ju-profile-info">
          <div className="ju-profile-pill">{pillText}</div>
          <h1 className="ju-profile-name ju-display">{user.name}</h1>
          <div className="ju-profile-meta-row">
            {user.account_type === "manufacturer" && user.specialty && <span>{user.specialty}</span>}
            {user.city && <span><MapPin size={12} /> {user.city}</span>}
          </div>
          {user.bio && <p className="ju-profile-bio">{user.bio}</p>}
          <div className="ju-profile-actions">
            <a
              className="ju-profile-ig-btn"
              href={`https://instagram.com/${(user.instagram || "").replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={14} /> {user.instagram}
            </a>
            {isOwnProfile && (
              <button type="button" className="ju-profile-edit-btn" onClick={onEditProfile}>
                Edit profile
              </button>
            )}
          </div>
          <div className="ju-stat-row">
            <div className="ju-stat">
              <div className="ju-stat-num">{gallery.length}</div>
              <div className="ju-stat-label">{gallery.length === 1 ? "Piece posted" : "Pieces posted"}</div>
            </div>
            <div className="ju-stat">
              <div className="ju-stat-num">{totalLikes}</div>
              <div className="ju-stat-label">Total likes</div>
            </div>
          </div>
        </div>
      </div>

      {gallery.length > 0 && (
        <>
          <div className="ju-gallery-label">Everything from {user.name}</div>
          <div className="ju-gallery-grid">
            {gallery.map((p) => (
              <Card
                key={p.id}
                post={{ ...p, users: user }}
                likeCount={likeCounts[p.id] || 0}
                likedByMe={likedPostIds.has(p.id)}
                onToggleLike={onToggleLike}
                onOpenProfile={onOpenProfile}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Directory({ users, posts, likeCounts, directoryType, onSetType, query, onSetQuery, onOpenProfile }) {
  const q = query.trim().toLowerCase();
  const rows = users
    .filter((u) => u.account_type === directoryType)
    .filter((u) => {
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        (u.specialty || "").toLowerCase().includes(q) ||
        (u.city || "").toLowerCase().includes(q) ||
        (u.instagram || "").toLowerCase().includes(q)
      );
    });

  return (
    <div className="ju-directory">
      <div className="ju-filter-group">
        {["manufacturer", "model"].map((t) => (
          <button key={t} className={`ju-chip${directoryType === t ? " active" : ""}`} onClick={() => onSetType(t)}>
            {t}s
          </button>
        ))}
      </div>

      <input
        className="ju-search-input"
        value={query}
        onChange={(e) => onSetQuery(e.target.value)}
        placeholder={directoryType === "manufacturer" ? "Search by name, specialty, or city" : "Search by name or city"}
      />

      <div className="ju-directory-list">
        {rows.length === 0 ? (
          <div className="ju-empty">No {directoryType}s here yet — be the first.</div>
        ) : (
          rows.map((u) => {
            const firstPost = posts.find((p) => p.user_id === u.id);
            const likeTotal = posts.filter((p) => p.user_id === u.id).reduce((sum, p) => sum + (likeCounts[p.id] || 0), 0);
            return (
              <button key={u.id} className="ju-directory-row" onClick={() => onOpenProfile(u.id)}>
                <div className="ju-directory-row-icon">
                  <Thumb imageUrl={firstPost?.image_url} accountType={u.account_type} category={firstPost?.category} seed={u.id} />
                </div>
                <div className="ju-directory-row-info">
                  <div className="ju-directory-row-name">{u.name}</div>
                  {u.account_type === "manufacturer" && u.specialty && <div className="ju-directory-row-meta">{u.specialty}</div>}
                  {u.city && <div className="ju-directory-row-city"><MapPin size={11} /> {u.city}</div>}
                </div>
                <div className="ju-directory-row-right">
                  <span className="ju-directory-ig"><Instagram size={13} /> {u.instagram}</span>
                  <span className="ju-directory-likes"><Heart size={13} /> {likeTotal}</span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

function Browse({ posts, onOpenProfile }) {
  const pieces = posts.filter((p) => p.users && p.users.account_type !== "model");
  return (
    <div className="ju-browse">
      <div className="ju-browse-grid">
        {pieces.map((p) => (
          <button
            key={p.id}
            className="ju-browse-tile"
            onClick={() => onOpenProfile(p.users.id)}
            aria-label={`View ${p.users.name}'s profile`}
          >
            <Thumb imageUrl={p.image_url} accountType={p.users.account_type} category={p.category} seed={p.id} />
          </button>
        ))}
      </div>
    </div>
  );
}

function UploadModal({ profile, onClose, onSubmit, submitting, error }) {
  const [category, setCategory] = useState("clothes");
  const [file, setFile] = useState(null);
  const [localError, setLocalError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      setLocalError("Please choose a photo to upload.");
      return;
    }
    setLocalError("");
    onSubmit({ category: profile.account_type === "designer" ? category : null, file });
  };

  return (
    <div className="ju-modal-backdrop" onClick={onClose}>
      <div className="ju-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ju-modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2>Post to Sartova</h2>
        <div className="ju-modal-sub">Posting as {profile.name}</div>

        <form onSubmit={handleSubmit}>
          {profile.account_type === "designer" && (
            <div className="ju-form-group">
              <label className="ju-form-label" htmlFor="ju-cat">Category</label>
              <select id="ju-cat" className="ju-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="clothes">Clothes</option>
                <option value="bags">Bags</option>
                <option value="shoes">Shoes</option>
                <option value="caps">Caps</option>
              </select>
            </div>
          )}

          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="ju-file">Photo</label>
            <input
              id="ju-file"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <label htmlFor="ju-file" className="ju-file-label">
              {file ? file.name : "Choose a photo"}
            </label>
          </div>

          {(localError || error) && <div className="ju-error-text">{localError || error}</div>}

          <button type="submit" className="ju-submit" disabled={submitting}>
            {submitting ? "Posting…" : "Post it"}
          </button>
        </form>
      </div>
    </div>
  );
}

function EditProfileModal({ profile, onClose, onSubmit, submitting, error }) {
  const [bio, setBio] = useState(profile.bio || "");
  const [avatarFile, setAvatarFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ bio, avatarFile });
  };

  return (
    <div className="ju-modal-backdrop" onClick={onClose}>
      <div className="ju-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ju-modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2>Edit Profile</h2>
        <div className="ju-modal-sub">Update your description and photo</div>

        <form onSubmit={handleSubmit}>
          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="ep-bio">Description</label>
            <textarea
              id="ep-bio"
              className="ju-input"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell people about your work..."
              style={{ resize: "vertical", fontFamily: "'Inter', sans-serif" }}
            />
          </div>

          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="ep-avatar">Profile photo</label>
            <input
              id="ep-avatar"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
            />
            <label htmlFor="ep-avatar" className="ju-file-label">
              {avatarFile ? avatarFile.name : "Choose a photo"}
            </label>
          </div>

          {error && <div className="ju-error-text">{error}</div>}

          <button type="submit" className="ju-submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

function AuthModal({ onClose, onSignUp, onSignIn, submitting, error, notice }) {
  const [mode, setMode] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [accountType, setAccountType] = useState("designer");
  const [instagram, setInstagram] = useState("");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "signup") {
      onSignUp({
        email,
        password,
        name,
        account_type: accountType,
        instagram: instagram.startsWith("@") ? instagram : `@${instagram}`,
        city,
        specialty,
      });
    } else {
      onSignIn({ email, password });
    }
  };

  return (
    <div className="ju-modal-backdrop" onClick={onClose}>
      <div className="ju-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ju-modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2>{mode === "signup" ? "Join Sartova" : "Welcome back"}</h2>
        <div className="ju-modal-sub">{mode === "signup" ? "One account, however you show up" : "Sign in to post and like"}</div>

        <div className="ju-type-row">
          <button type="button" className={`ju-type-btn${mode === "signup" ? " active" : ""}`} onClick={() => setMode("signup")}>Sign up</button>
          <button type="button" className={`ju-type-btn${mode === "signin" ? " active" : ""}`} onClick={() => setMode("signin")}>Sign in</button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <>
              <div className="ju-type-row">
                {["designer", "model", "manufacturer"].map((t) => (
                  <button key={t} type="button" className={`ju-type-btn${accountType === t ? " active" : ""}`} onClick={() => setAccountType(t)}>
                    {t}
                  </button>
                ))}
              </div>

              <div className="ju-form-group">
                <label className="ju-form-label" htmlFor="au-name">
                  {accountType === "manufacturer" ? "Business name" : "Name"}
                </label>
                <input id="au-name" className="ju-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>

              {accountType === "manufacturer" && (
                <div className="ju-form-group">
                  <label className="ju-form-label" htmlFor="au-spec">Specialty</label>
                  <input
                    id="au-spec"
                    className="ju-input"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    placeholder="e.g. Knitwear, small batch runs"
                  />
                </div>
              )}

              {(accountType === "manufacturer" || accountType === "model") && (
                <div className="ju-form-group">
                  <label className="ju-form-label" htmlFor="au-city">City</label>
                  <input id="au-city" className="ju-input" value={city} onChange={(e) => setCity(e.target.value)} />
                </div>
              )}

              <div className="ju-form-group">
                <label className="ju-form-label" htmlFor="au-ig">Instagram handle</label>
                <input
                  id="au-ig"
                  className="ju-input"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="@yourhandle"
                  required
                />
              </div>
            </>
          )}

          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="au-email">Email</label>
            <input id="au-email" className="ju-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="au-pass">Password</label>
            <input id="au-pass" className="ju-input" type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          {notice && <div className="ju-error-text" style={{ color: "#5c7a3f" }}>{notice}</div>}
          {error && <div className="ju-error-text">{error}</div>}

          <button type="submit" className="ju-submit" disabled={submitting}>
            {submitting ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

function CompleteProfileModal({ onClose, onSubmit, submitting, error }) {
  const [accountType, setAccountType] = useState("designer");
  const [name, setName] = useState("");
  const [instagram, setInstagram] = useState("");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name,
      account_type: accountType,
      instagram: instagram.startsWith("@") ? instagram : `@${instagram}`,
      city,
      specialty,
    });
  };

  return (
    <div className="ju-modal-backdrop">
      <div className="ju-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ju-modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2>Finish your profile</h2>
        <div className="ju-modal-sub">One more step before you can post</div>

        <form onSubmit={handleSubmit}>
          <div className="ju-type-row">
            {["designer", "model", "manufacturer"].map((t) => (
              <button key={t} type="button" className={`ju-type-btn${accountType === t ? " active" : ""}`} onClick={() => setAccountType(t)}>
                {t}
              </button>
            ))}
          </div>

          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="cp-name">
              {accountType === "manufacturer" ? "Business name" : "Name"}
            </label>
            <input id="cp-name" className="ju-input" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          {accountType === "manufacturer" && (
            <div className="ju-form-group">
              <label className="ju-form-label" htmlFor="cp-spec">Specialty</label>
              <input
                id="cp-spec"
                className="ju-input"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="e.g. Knitwear, small batch runs"
              />
            </div>
          )}

          {(accountType === "manufacturer" || accountType === "model") && (
            <div className="ju-form-group">
              <label className="ju-form-label" htmlFor="cp-city">City</label>
              <input id="cp-city" className="ju-input" value={city} onChange={(e) => setCity(e.target.value)} />
            </div>
          )}

          <div className="ju-form-group">
            <label className="ju-form-label" htmlFor="cp-ig">Instagram handle</label>
            <input
              id="cp-ig"
              className="ju-input"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="@yourhandle"
              required
            />
          </div>

          {error && <div className="ju-error-text">{error}</div>}

          <button type="submit" className="ju-submit" disabled={submitting}>
            {submitting ? "Saving..." : "Finish setup"}
          </button>
        </form>
      </div>
    </div>
  );
}

function AccountMenu({ profile, onViewProfile, onCompleteProfile, onLogout }) {
  const [open, setOpen] = useState(false);
  const initial = (profile?.name || "?").charAt(0).toUpperCase();

  return (
    <div className="ju-account-menu">
      <button className="ju-account-btn" onClick={() => setOpen((o) => !o)} aria-label="Account menu">
        <div className="ju-account-avatar">{initial}</div>
      </button>
      {open && (
        <>
          <div className="ju-account-menu-backdrop" onClick={() => setOpen(false)} />
          <div className="ju-account-dropdown">
            <button
              className="ju-account-dropdown-item"
              onClick={() => { setOpen(false); profile ? onViewProfile() : onCompleteProfile(); }}
            >
              {profile ? "View profile" : "Complete profile"}
            </button>
            <button className="ju-account-dropdown-item" onClick={() => { setOpen(false); onLogout(); }}>
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function Sartova() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [likes, setLikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);

  const [mainView, setMainView] = useState("feed");
  const [directoryType, setDirectoryType] = useState("manufacturer");
  const [directoryQuery, setDirectoryQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [activeProfileId, setActiveProfileId] = useState(null);

  const [showUpload, setShowUpload] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editSubmitting, setEditSubmitting] = useState(false);
  const [editError, setEditError] = useState("");
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);
  const [completeSubmitting, setCompleteSubmitting] = useState(false);
  const [completeError, setCompleteError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [u, p, l] = await Promise.all([api.fetchUsers(), api.fetchPosts(), api.fetchLikes()]);
        setUsers(u || []);
        setPosts(p || []);
        setLikes(l || []);

        const saved = localStorage.getItem("sartova_session");
        if (saved) {
          const parsedSession = JSON.parse(saved);
          setSession(parsedSession);
          const found = (u || []).find((usr) => usr.id === parsedSession.userId);
          setProfile(found || null);
        }
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const likeCounts = {};
  likes.forEach((l) => { likeCounts[l.post_id] = (likeCounts[l.post_id] || 0) + 1; });
  const likedPostIds = new Set(session ? likes.filter((l) => l.user_id === session.userId).map((l) => l.post_id) : []);

  const toggleLike = async (postId) => {
    if (!session) {
      setShowAuth(true);
      return;
    }
    const already = likedPostIds.has(postId);
    setLikes((prev) =>
      already
        ? prev.filter((l) => !(l.post_id === postId && l.user_id === session.userId))
        : [...prev, { post_id: postId, user_id: session.userId }]
    );
    try {
      if (already) await api.unlike(session.userId, postId, session.token);
      else await api.like(session.userId, postId, session.token);
    } catch (err) {
      setLikes((prev) =>
        already
          ? [...prev, { post_id: postId, user_id: session.userId }]
          : prev.filter((l) => !(l.post_id === postId && l.user_id === session.userId))
      );
    }
  };

  const handlePostSubmit = async ({ category, file }) => {
    setPosting(true);
    setPostError("");
    try {
      const imageUrl = await api.uploadImage(file, session.userId, session.token);
      const created = await api.createPost({ user_id: session.userId, category, image_url: imageUrl }, session.token);
      const newPost = created[0];
      setPosts((prev) => [{ ...newPost, users: newPost.users || profile }, ...prev]);
      setShowUpload(false);
    } catch (err) {
      setPostError(err.message);
    } finally {
      setPosting(false);
    }
  };

  const handleSignUp = async (formData) => {
    setAuthSubmitting(true);
    setAuthError("");
    setAuthNotice("");
    try {
      const { email, password, ...profileFields } = formData;
      const authRes = await api.signUp(email, password);
      if (!authRes.access_token) {
        setAuthNotice("Account created — check your email to confirm, then sign in. (Tip: turn off 'Confirm email' in Supabase Auth settings for faster testing.)");
        setAuthSubmitting(false);
        return;
      }
      const token = authRes.access_token;
      const userId = authRes.user.id;
      const created = await api.createProfile({ id: userId, ...profileFields }, token);
      const newProfile = created[0];
      const newSession = { token, userId, email };
      setSession(newSession);
      setProfile(newProfile);
      setUsers((prev) => [newProfile, ...prev]);
      localStorage.setItem("sartova_session", JSON.stringify(newSession));
      setShowAuth(false);
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignIn = async ({ email, password }) => {
    setAuthSubmitting(true);
    setAuthError("");
    setAuthNotice("");
    try {
      const res = await api.signIn(email, password);
      const token = res.access_token;
      const userId = res.user.id;
      let found = users.find((u) => u.id === userId);
      if (!found) {
        const rows = await sb(`/rest/v1/users?id=eq.${userId}&select=*`, { token });
        found = rows && rows[0];
      }
      const newSession = { token, userId, email: res.user.email };
      setSession(newSession);
      setProfile(found || null);
      localStorage.setItem("sartova_session", JSON.stringify(newSession));
      setShowAuth(false);
      if (!found) {
        setCompleteError("");
        setShowCompleteProfile(true);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = () => {
    setSession(null);
    setProfile(null);
    localStorage.removeItem("sartova_session");
  };

  const handleUpdateProfile = async ({ bio, avatarFile }) => {
    setEditSubmitting(true);
    setEditError("");
    try {
      let avatarUrl = profile.avatar_url;
      if (avatarFile) {
        avatarUrl = await api.uploadImage(avatarFile, session.userId, session.token);
      }
      const updated = await api.updateProfile(session.userId, { bio, avatar_url: avatarUrl }, session.token);
      const newProfile = updated[0];
      setProfile(newProfile);
      setUsers((prev) => prev.map((u) => (u.id === newProfile.id ? newProfile : u)));
      setShowEditProfile(false);
    } catch (err) {
      setEditError(err.message);
    } finally {
      setEditSubmitting(false);
    }
  };

  const handleCompleteProfile = async (fields) => {
    setCompleteSubmitting(true);
    setCompleteError("");
    try {
      const created = await api.createProfile({ id: session.userId, ...fields }, session.token);
      const newProfile = created[0];
      setProfile(newProfile);
      setUsers((prev) => [newProfile, ...prev]);
      setShowCompleteProfile(false);
    } catch (err) {
      setCompleteError(err.message);
    } finally {
      setCompleteSubmitting(false);
    }
  };

  const filtered = posts.filter((p) => {
    const accType = p.users?.account_type;
    if (categoryFilter !== "all") return accType === "designer" && p.category === categoryFilter;
    if (typeFilter !== "all") return accType === typeFilter;
    return true;
  });

  if (loading) {
    return (
      <div className="ju-root">
        <style>{TOKENS}</style>
        <div className="ju-center-msg">Loading Sartova…</div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="ju-root">
        <style>{TOKENS}</style>
        <div className="ju-center-msg">
          Couldn't load Sartova.<br />{loadError}
        </div>
      </div>
    );
  }

  return (
    <div className="ju-root">
      <style>{TOKENS}</style>

      <header className="ju-header">
        <div className="ju-logo-row">
          <div>
            <div className="ju-logo ju-display">Sarto<span>va</span></div>
            <div className="ju-tagline">A fashion community — post it, get seen</div>
          </div>
          <div className="ju-header-actions">
            {session ? (
              <>
                <button
                  className="ju-post-btn"
                  onClick={() => {
                    if (!profile) {
                      setCompleteError("");
                      setShowCompleteProfile(true);
                      return;
                    }
                    setPostError("");
                    setShowUpload(true);
                  }}
                >
                  <Plus size={15} /> Post
                </button>
                <AccountMenu
                  profile={profile}
                  onViewProfile={() => setActiveProfileId(session.userId)}
                  onCompleteProfile={() => { setCompleteError(""); setShowCompleteProfile(true); }}
                  onLogout={handleSignOut}
                />
              </>
            ) : (
              <>
                <button className="ju-back-btn" onClick={() => { setAuthError(""); setAuthNotice(""); setShowAuth(true); }}>Log in</button>
                <button className="ju-post-btn" onClick={() => { setAuthError(""); setAuthNotice(""); setShowAuth(true); }}>
                  <Plus size={15} /> Post
                </button>
              </>
            )}
          </div>
        </div>
        <div className="ju-nav-tabs">
          <button
            className={`ju-nav-tab${mainView === "feed" && !activeProfileId ? " active" : ""}`}
            onClick={() => { setMainView("feed"); setActiveProfileId(null); }}
          >
            Feed
          </button>
          <button
            className={`ju-nav-tab${mainView === "directory" && !activeProfileId ? " active" : ""}`}
            onClick={() => { setMainView("directory"); setActiveProfileId(null); }}
          >
            Directory
          </button>
          <button
            className={`ju-nav-tab${mainView === "browse" && !activeProfileId ? " active" : ""}`}
            onClick={() => { setMainView("browse"); setActiveProfileId(null); }}
          >
            Browse
          </button>
        </div>
      </header>

      {activeProfileId ? (
        <ProfilePage
          userId={activeProfileId}
          users={users}
          posts={posts}
          likeCounts={likeCounts}
          likedPostIds={likedPostIds}
          onToggleLike={toggleLike}
          onBack={() => setActiveProfileId(null)}
          onOpenProfile={setActiveProfileId}
          isOwnProfile={!!session && session.userId === activeProfileId}
          onEditProfile={() => { setEditError(""); setShowEditProfile(true); }}
        />
      ) : mainView === "directory" ? (
        <Directory
          users={users}
          posts={posts}
          likeCounts={likeCounts}
          directoryType={directoryType}
          onSetType={setDirectoryType}
          query={directoryQuery}
          onSetQuery={setDirectoryQuery}
          onOpenProfile={setActiveProfileId}
        />
      ) : mainView === "browse" ? (
        <Browse posts={posts} onOpenProfile={setActiveProfileId} />
      ) : (
        <>
          <div className="ju-filters">
            <div className="ju-filter-group">
              <span className="ju-filter-label">Show</span>
              {["all", "designer", "model", "manufacturer"].map((t) => (
                <button
                  key={t}
                  className={`ju-chip${typeFilter === t && categoryFilter === "all" ? " active" : ""}`}
                  onClick={() => { setTypeFilter(t); setCategoryFilter("all"); }}
                >
                  {t === "all" ? "Everyone" : `${t}s`}
                </button>
              ))}
            </div>
            <div className="ju-filter-group">
              <span className="ju-filter-label">Category</span>
              {["all", "clothes", "bags", "shoes", "caps"].map((c) => (
                <button
                  key={c}
                  className={`ju-chip${categoryFilter === c ? " active" : ""}`}
                  onClick={() => { setCategoryFilter(c); if (c !== "all") setTypeFilter("designer"); }}
                >
                  {c === "all" ? "All pieces" : CATEGORY_LABEL[c]}
                </button>
              ))}
            </div>
          </div>

          <div className="ju-feed">
            {filtered.length === 0 ? (
              <div className="ju-empty">Nothing here yet — be the first to post.</div>
            ) : (
              filtered.map((post) => (
                <Card
                  key={post.id}
                  post={post}
                  likeCount={likeCounts[post.id] || 0}
                  likedByMe={likedPostIds.has(post.id)}
                  onToggleLike={toggleLike}
                  onOpenProfile={setActiveProfileId}
                />
              ))
            )}
          </div>
        </>
      )}

      {showUpload && profile && (
        <UploadModal
          profile={profile}
          onClose={() => setShowUpload(false)}
          onSubmit={handlePostSubmit}
          submitting={posting}
          error={postError}
        />
      )}

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onSignUp={handleSignUp}
          onSignIn={handleSignIn}
          submitting={authSubmitting}
          error={authError}
          notice={authNotice}
        />
      )}

      {showEditProfile && profile && (
        <EditProfileModal
          profile={profile}
          onClose={() => setShowEditProfile(false)}
          onSubmit={handleUpdateProfile}
          submitting={editSubmitting}
          error={editError}
        />
      )}

      {showCompleteProfile && session && (
        <CompleteProfileModal
          onClose={() => setShowCompleteProfile(false)}
          onSubmit={handleCompleteProfile}
          submitting={completeSubmitting}
          error={completeError}
        />
      )}
    </div>
  );
}
