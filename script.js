/**
 * Main Controller for Huang Jhen Yu's Personal Web Dashboard
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log("[System] Main Controller initialized successfully.");

  // --- Dynamic Live Clock & Date ---
  const hoursMinSec = document.getElementById("time-main");
  const milliseconds = document.getElementById("time-ms");
  const dateText = document.getElementById("date-text");
  const dayBadge = document.getElementById("day-badge");
  const tzText = document.getElementById("tz-text");
  
  // Day Progress Elements
  const progressFill = document.getElementById("progress-fill");
  const progressPct = document.getElementById("progress-pct");
  const progressText = document.getElementById("progress-text");

  const weekdays = [
    "Sunday / 星期日",
    "Monday / 星期一",
    "Tuesday / 星期二",
    "Wednesday / 星期三",
    "Thursday / 星期四",
    "Friday / 星期五",
    "Saturday / 星期六"
  ];

  const updateClock = () => {
    const now = new Date();

    // Time calculations
    let hh = now.getHours().toString().padStart(2, '0');
    let mm = now.getMinutes().toString().padStart(2, '0');
    let ss = now.getSeconds().toString().padStart(2, '0');
    let ms = Math.floor(now.getMilliseconds() / 10).toString().padStart(2, '0');

    // Update displays
    hoursMinSec.textContent = `${hh}:${mm}:${ss}`;
    milliseconds.textContent = `.${ms}`;

    // Date calculations
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const date = now.getDate().toString().padStart(2, '0');
    dateText.textContent = `${year}年${month}月${date}日`;
    dayBadge.textContent = weekdays[now.getDay()];

    // Timezone setup
    try {
      const tzName = Intl.DateTimeFormat().resolvedOptions().timeZone;
      tzText.innerHTML = `<span class="prompt-symbol">🌐</span> ${tzName} (UTC${getGMTOffset()})`;
    } catch (e) {
      tzText.textContent = "UTC+8";
    }

    // Day Progress calculation
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const endOfDay = startOfDay + 24 * 60 * 60 * 1000;
    const elapsed = now.getTime() - startOfDay;
    const dayProgress = (elapsed / (24 * 60 * 60 * 1000)) * 100;

    progressFill.style.width = `${dayProgress}%`;
    progressPct.textContent = `${dayProgress.toFixed(4)}%`;
    progressText.textContent = `Today is ${dayProgress.toFixed(2)}% elapsed`;
  };

  const getGMTOffset = () => {
    const offset = -new Date().getTimezoneOffset() / 60;
    return offset >= 0 ? `+${offset}` : `${offset}`;
  };

  // Run clock update and keep it in high frequency loop for millisecond precision
  setInterval(updateClock, 30);
  updateClock();

  // --- Subtitle Typing Carousel ---
  const typingText = document.getElementById("typing-text");
  const roles = [
    "Coding Enthusiast",
    "Frontend Creator",
    "Problem Solver",
    "Continuous Learner"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const handleTyping = () => {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
    } else {
      typingText.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      // Finished typing current word, pause before deleting
      isDeleting = true;
      typingSpeed = 2000; // Pause at full word
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 300; // Pause before next word
    }

    setTimeout(handleTyping, typingSpeed);
  };

  setTimeout(handleTyping, 1000);

  // --- Theme Color Switcher ---
  const themeBtns = document.querySelectorAll(".theme-btn");
  themeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Deactivate all
      themeBtns.forEach(b => b.classList.remove("active"));
      // Activate clicked
      btn.classList.add("active");
      
      const selectedTheme = btn.dataset.theme;
      console.log(`[Theme Switcher] User changed theme to: ${selectedTheme}`);
      if (selectedTheme === "default") {
        document.body.removeAttribute("data-theme");
      } else {
        document.body.setAttribute("data-theme", selectedTheme);
      }
    });
  });

  // --- Interactive Terminal Console ---
  const consoleOutput = document.getElementById("console-output");
  const shortcutBtns = document.querySelectorAll(".shortcut-btn");

  const bootMessages = [
    "System initialization... OK",
    "Establishing secure quantum connection...",
    "Connected to Huang Jhen Yu's mainframe.",
    "Type 'help' or click buttons below for interactive info."
  ];

  // Print initial boot sequence
  bootMessages.forEach((msg, idx) => {
    setTimeout(() => {
      printConsoleLine(msg, "response-text");
    }, (idx + 1) * 350);
  });

  function printConsoleLine(content, cssClass = "response-text", hasPrompt = false) {
    const line = document.createElement("div");
    line.className = "terminal-line";

    if (hasPrompt) {
      const prompt = document.createElement("span");
      prompt.className = "prompt-symbol";
      prompt.textContent = "$";
      line.appendChild(prompt);
    }

    const text = document.createElement("span");
    text.className = cssClass;
    text.innerHTML = content;
    line.appendChild(text);

    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  // Handle Command Executions
  const executeCommand = (cmd) => {
    const cleanedCmd = cmd.toLowerCase().trim();
    console.log(`[Terminal CLI] Command executed: "${cleanedCmd}"`);
    // 1. Print command in console
    printConsoleLine(cmd, "command-text", true);

    // 2. Process command registry
    setTimeout(() => {
      switch (cleanedCmd) {
        case "help":
          printConsoleLine("Available commands:", "response-text");
          printConsoleLine("  - <b>about</b>   : Reveal introduction and bio", "response-text");
          printConsoleLine("  - <b>skills</b>  : Output tech stack and levels", "response-text");
          printConsoleLine("  - <b>time</b>    : Detailed dashboard time telemetry", "response-text");
          printConsoleLine("  - <b>clear</b>   : Flush console history log", "response-text");
          break;
          
        case "about":
          printConsoleLine("Hello! I am <b>Huang Jhen Yu (黃振瑜)</b>.", "response-text");
          printConsoleLine("I am passionate about technology, creative development, and interactive designs.", "response-text");
          printConsoleLine("Welcome to my digital space. Let's create something extraordinary!", "response-text");
          break;
          
        case "skills":
          printConsoleLine("--- Skills Summary ---", "response-text");
          printConsoleLine("🖥️ Python Development : Advanced (Tkinter, Scripting)", "response-text");
          printConsoleLine("🌐 Web Development   : Modern HTML5, Custom CSS3, ES6 JavaScript", "response-text");
          printConsoleLine("🎨 UI/UX Design      : Glassmorphism, Micro-interactions", "response-text");
          printConsoleLine("🚀 Key Focus         : Building fast, visual, and highly responsive user experiences.", "response-text");
          break;
          
        case "time":
          const now = new Date();
          printConsoleLine(`[TELEMETRY] ${now.toString()}`, "response-text");
          printConsoleLine(`[DAY STATUS] ${( ( (now.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000 ) * 100 ).toFixed(6)}% completed`, "response-text");
          break;
          
        case "clear":
          consoleOutput.innerHTML = "";
          break;
          
        default:
          printConsoleLine(`Command not found: '${cleanedCmd}'. Type 'help' for instructions.`, "response-text");
      }
    }, 150);
  };

  // Add click handlers to shortcut buttons
  shortcutBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const command = btn.dataset.cmd;
      executeCommand(command);
    });
  });
});
