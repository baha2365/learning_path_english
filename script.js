// State management tracking the highest unlocked level
let userProgress = {
  currentLevel: 1
};

document.addEventListener("DOMContentLoaded", () => {
  initPath();
});

function initPath() {
  const nodes = document.querySelectorAll(".level-node");

  nodes.forEach(node => {
    const levelId = parseInt(node.getAttribute("data-level"));
    const button = node.querySelector(".node-btn");

    // Clear previous dynamic state classes
    node.classList.remove("unlocked", "locked", "current");

    if (levelId < userProgress.currentLevel) {
      // Completed Levels
      node.classList.add("unlocked");
      button.removeAttribute("disabled");
    } else if (levelId === userProgress.currentLevel) {
      // Current Active Level
      node.classList.add("current");
      button.removeAttribute("disabled");
    } else {
      // Upcoming Locked Levels
      node.classList.add("locked");
      button.setAttribute("disabled", "true");
    }

    // Assign event listeners only once
    if (!button.dataset.listenerAttached) {
      button.addEventListener("click", () => handleNodeClick(levelId));
      button.dataset.listenerAttached = "true";
    }
  });
}

function handleNodeClick(levelId) {
  // Check if they clicked their current active progression node
  if (levelId === userProgress.currentLevel) {
    alert(`Starting Level ${levelId}!`);
    
    // Simulate passing the level after completing lessons
    setTimeout(() => {
      alert(`Congratulations! Level ${levelId} complete!`);
      userProgress.currentLevel++;
      initPath(); // Refresh map elements
    }, 1000);
  } else {
    alert(`Reviewing Level ${levelId}.`);
  }
}
