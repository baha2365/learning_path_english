// ═══════════════════════════════════════════════════════════════════════
//  LinguaAI Learning Path — script.js
//  State management · Toast notifications · Icon/class refresh
// ═══════════════════════════════════════════════════════════════════════

const LEVEL_NAMES = {
  1: 'Greetings',
  2: 'Alphabet',
  3: 'Numbers',
  4: 'Colors',
  5: 'Family',
  6: 'Food',
  7: 'Travel',
  8: 'Advanced',
};

const TOTAL_LEVELS = Object.keys(LEVEL_NAMES).length;

// Highest level currently active (the one the user can click "Start" on)
let userProgress = {
  currentLevel: 1,
};

// ─── Boot ────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initPath();
});

// ─── Build / refresh the map state ───────────────────────────────────

function initPath() {
  const nodes = document.querySelectorAll('.level-node');

  nodes.forEach(node => {
    const levelId = parseInt(node.getAttribute('data-level'));
    const button  = node.querySelector('.node-btn');

    // Reset state classes
    node.classList.remove('unlocked', 'locked', 'current');

    if (levelId < userProgress.currentLevel) {
      // ── Completed ──
      node.classList.add('unlocked');
      button.removeAttribute('disabled');

    } else if (levelId === userProgress.currentLevel) {
      // ── Active / current ──
      node.classList.add('current');
      button.removeAttribute('disabled');

    } else {
      // ── Locked ──
      node.classList.add('locked');
      button.setAttribute('disabled', 'true');
    }

    // Attach click handler once only
    if (!button.dataset.listenerAttached) {
      button.addEventListener('click', () => handleNodeClick(levelId));
      button.dataset.listenerAttached = 'true';
    }
  });
}

// ─── Handle node click ───────────────────────────────────────────────

function handleNodeClick(levelId) {
  const name = LEVEL_NAMES[levelId] || `Level ${levelId}`;

  if (levelId === userProgress.currentLevel) {
    // Starting the active level
    showToast(`🚀 Starting ${name}…`, 'info');

    // Simulate lesson completion after 2 s
    setTimeout(() => {
      if (userProgress.currentLevel < TOTAL_LEVELS) {
        showToast(`⭐ ${name} complete! Keep going!`, 'success');
        userProgress.currentLevel++;
        initPath();

        // Scroll the new current node into view smoothly
        scrollToCurrentNode();
      } else {
        showToast('🎓 You finished all levels! Amazing!', 'success');
      }
    }, 2000);

  } else {
    // Reviewing a completed level
    showToast(`📖 Reviewing ${name}`, 'review');
  }
}

// ─── Scroll helper ───────────────────────────────────────────────────

function scrollToCurrentNode() {
  const current = document.querySelector('.level-node.current');
  if (current) {
    current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ─── Toast notification ──────────────────────────────────────────────

let toastTimer = null;

function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');

  // Clear any in-flight timer
  if (toastTimer) clearTimeout(toastTimer);

  toast.textContent = message;
  toast.className   = `toast ${type} show`;

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}