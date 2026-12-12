import assert from 'node:assert';
import fs from 'node:fs';

console.log('Running Guided Learning Tab Integration Test...\n');

const navbarContent = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');
const appContent = fs.readFileSync('src/App.tsx', 'utf-8');
const dashboardContent = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

// 1. Navbar checks
assert.ok(
  navbarContent.includes('<Compass'),
  'Navbar.tsx must render the Compass icon on the Guided Learn tab'
);
assert.ok(
  navbarContent.includes("'guided-learning'"),
  "NavbarProps activeTab and onSelectTab must include 'guided-learning'"
);
assert.ok(
  navbarContent.includes('<nav className="flex items-center gap-1 sm:gap-1.5">'),
  'Navbar navigation tabs must render in the always-visible tier-2 flex nav (2026-12-05 redesign; no hidden md:flex gating)'
);
assert.ok(
  navbarContent.includes("<span>Guided Learn</span>"),
  'Navbar must render Guided Learn tab label'
);

const dashboardTabIdx = navbarContent.indexOf("onSelectTab('dashboard')");
const guidedTabIdx = navbarContent.indexOf("onSelectTab('guided-learning')");
const reviewTabIdx = navbarContent.indexOf("onSelectTab('document-review')");

assert.ok(dashboardTabIdx !== -1, "Navbar must contain 'dashboard' tab");
assert.ok(guidedTabIdx !== -1, "Navbar must contain 'guided-learning' tab");
assert.ok(reviewTabIdx !== -1, "Navbar must contain 'document-review' tab");
assert.ok(
  guidedTabIdx > dashboardTabIdx && guidedTabIdx < reviewTabIdx,
  'Guided Learn tab must be positioned between Dashboard and Review Deck'
);

const guidedButtonStart = navbarContent.lastIndexOf('<button', guidedTabIdx);
const guidedButtonEnd = navbarContent.indexOf('>', guidedTabIdx);
const guidedButtonTag = navbarContent.slice(guidedButtonStart, guidedButtonEnd + 1);
assert.ok(
  guidedButtonTag.includes("disabled={examStatus === 'active'}"),
  "Guided Learn button must have disabled={examStatus === 'active'}"
);

// 2. App.tsx checks
assert.ok(
  appContent.includes("import('./components/GuidedLearningView')"),
  'App.tsx must lazy-load GuidedLearningView'
);
assert.ok(
  appContent.includes("'guided-learning'"),
  "App.tsx AppTab union must include 'guided-learning'"
);
assert.ok(
  appContent.includes("activeTab === 'practice-lab' || activeTab === 'guided-learning'") ||
    appContent.includes("activeTab === 'guided-learning' || activeTab === 'practice-lab'"),
  "handleStartExam must redirect both 'practice-lab' and 'guided-learning' to 'document-review'"
);
assert.ok(
  appContent.includes("activeTab === 'guided-learning' && examStatus !== 'active'"),
  "App.tsx must guard GuidedLearningView behind activeTab === 'guided-learning' && examStatus !== 'active'"
);
assert.ok(
  appContent.includes('<GuidedLearningView'),
  'App.tsx must render GuidedLearningView'
);
assert.ok(
  appContent.includes('onNavigateToReview') && appContent.includes('onNavigateToPracticeLab'),
  'App.tsx must pass onNavigateToReview and onNavigateToPracticeLab to GuidedLearningView'
);

// 2b. Full-width <main> workspace strictly scoped to 'guided-learning'
const mainTagMatch = appContent.match(/<main\s+className=\{[\s\S]*?\}\s*>/);
assert.ok(mainTagMatch, 'App.tsx <main> must compute its className conditionally');
const mainTag = mainTagMatch[0];
assert.ok(
  mainTag.includes("activeTab === 'guided-learning'"),
  "App.tsx <main> width must be conditioned strictly on activeTab === 'guided-learning'"
);
assert.ok(
  mainTag.includes('max-w-[1600px]'),
  "App.tsx <main> must use max-w-[1600px] when activeTab === 'guided-learning'"
);
assert.ok(
  mainTag.includes('max-w-5xl'),
  'App.tsx <main> must preserve max-w-5xl for all other tabs'
);

// 3. Dashboard.tsx checks
assert.ok(
  dashboardContent.includes("'guided-learning'"),
  "DashboardProps onNavigateToTab must include 'guided-learning'"
);
assert.ok(
  dashboardContent.includes('<span>Guided Lesson</span>'),
  'Dashboard.tsx must render Guided Lesson quick-action button on module cards'
);
assert.ok(
  dashboardContent.includes("onNavigateToTab('guided-learning')"),
  "Dashboard.tsx Guided Lesson button must navigate to 'guided-learning'"
);

console.log('✓ Guided Learning tab integration verified.\n');
