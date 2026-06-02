// DYNAMIC SECURE SYSTEM REGISTRY
let systemNodeDatabase = [
    { id: 101, name: "Alpha Secure Core Cluster", avatar: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150", lastMsg: "System handshake established successfully.", time: "18:42", unread: 3, isSecure: true, history: [] },
    { id: 102, name: "Data Pipeline Sync", avatar: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=150", lastMsg: "Voice telemetry frame array", time: "Yesterday", unread: 1, isSecure: false, isAudio: true, audioPath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", history: [] },
    { id: 103, name: "Node Network 07", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", lastMsg: "All terminal parameters cleared.", time: "5/28/26", unread: 0, isSecure: true, history: [] }
];

let activeNodeSession = null;
let currentActiveFilter = "all";
let audioPlaybackEngine = null;
let isAudioPlaying = false;

// SYSTEM boot initialization
document.addEventListener("DOMContentLoaded", () => {
    buildTerminalChatsView();
    calculateSystemBadges();
    buildCallsLogInterface();
});

// CORE INTERFACE LAYER SWITCHER
function triggerTabViewportChange(paneId, tabElement) {
    document.querySelectorAll('.nav-matrix-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.viewport-pane').forEach(el => el.classList.remove('active'));
    
    tabElement.classList.add('active');
    document.getElementById('pane-' + paneId).classList.add('active');
}

// 1. DYNAMIC CHATS INJECTOR & FILTER ENGINE
function buildTerminalChatsView() {
    const target = document.getElementById("chats-dynamic-injector");
    if (!target) return;
    target.innerHTML = "";

    let subset = systemNodeDatabase;
    if (currentActiveFilter === "unread") {
        subset = systemNodeDatabase.filter(n => n.unread > 0);
    } else if (currentActiveFilter === "secure") {
        subset = systemNodeDatabase.filter(n => n.isSecure === true);
    }

    subset.forEach(node => {
        let badgeNode = node.unread > 0 ? `<span class="node-indicator-badge">${node.unread}</span>` : '';
        let msgClass = node.isAudio ? 'neon-blue-text' : '';
        let iconPrefix = node.isAudio ? '<i class="fa-solid fa-waveform-lines"><i class="fa-solid fa-microphone"></i></i> Telemetry ' : '';
        let blueTicks = (node.unread === 0) ? '<i class="fa-solid fa-check-double neon-blue-text" style="font-size:11px; margin-right:4px;"></i>' : '';

        let row = document.createElement("div");
        row.className = "node-list-row";
        row.onclick = () => openLiveChatroomInterface(node.id);
        row.innerHTML = `
            <div class="avatar-ring-frame">
                <img src="${node.avatar}" class="node-avatar">
            </div>
            <div class="node-text-details">
                <div class="node-meta-junction">
                    <span class="node-primary-title">${node.name}</span>
                </div>
                <div class="node-msg-junction">
                    <span class="node-secondary-text ${msgClass}">${blueTicks}${iconPrefix}${node.lastMsg}</span>
                </div>
            </div>
            <div class="node-right-meta">
                <span class="node-time-stamp ${node.unread > 0 ? 'neon-blue-text' : ''}">${node.time}</span>
                ${badgeNode}
            </div>
        `;
        target.appendChild(row);
    });
}

function executeCategoryFiltering(category, element) {
    document.querySelectorAll('.pill-filter').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    currentActiveFilter = category;
    buildTerminalChatsView();
}

// 2. TERMINAL GATEWAYS (SMS SIMULATOR CODE)
function executeSystemAuthentication() {
    const phone = document.getElementById("gate-phone-node").value.trim();
    const otpContainer = document.getElementById("gate-otp-node");
    const token = document.getElementById("gate-otp-input").value.trim();

    if (phone === "") {
        alert("CRITICAL ERROR: Terminal Identification sequence missing.");
        return;
    }

    if (otpContainer.classList.contains("hidden-element")) {
        otpContainer.classList.remove("hidden-element");
    } else {
        if (token === "0000") {
            document.getElementById("layer-auth").classList.remove("active");
            document.getElementById("layer-dashboard").classList.remove("hidden-element");
        } else {
            alert("SECURITY ALERT: Cryptographic token validation failure.");
        }
    }
}

// 3. LIVE ENCRYPTED CHATROOM SYSTEM
function openLiveChatroomInterface(nodeId) {
    const node = systemNodeDatabase.find(n => n.id === nodeId);
    if (!node) return;
    activeNodeSession = node;
    node.unread = 0;
    buildTerminalChatsView();
    calculateSystemBadges();

    document.getElementById("chatroom-node-title").innerText = node.name;
    document.getElementById("chatroom-node-avatar").src = node.avatar;
    document.getElementById("layer-chatroom").classList.remove("hidden-element");

    const board = document.getElementById("chatroom-messages-scroll-board");
    
    // Inject custom internal structures if audio or text
    if(node.isAudio) {
        board.innerHTML = `
            <div class="cyber-bubble incoming">
                <div style="display:flex; align-items:center; gap:12px; cursor:pointer;" onclick="toggleAudioTelemetry('${node.audioPath}', this.querySelector('.play-ico'))">
                    <i class="fa-solid fa-play play-ico" style="font-size:20px; color:var(--neon-blue);"></i>
                    <span>Secure Voice Log Stream (0:44)</span>
                </div>
                <span class="bubble-timestamp-node">11:02 AM</span>
            </div>
        `;
    } else {
        board.innerHTML = `
            <div class="cyber-bubble incoming">Main secure uplink stream synchronized. Authorization Level 5 cleared. <span class="bubble-timestamp-node">Yesterday</span></div>
            <div class="cyber-bubble outgoing">Quantum parameters locked. Standing by for package transmission. <span class="bubble-timestamp-node">Now <i class="fa-solid fa-check-double"></i></span></div>
        `;
    }
    board.scrollTop = board.scrollHeight;
}

function closeLiveChatroomSession() {
    if(isAudioPlaying && audioPlaybackEngine) {
        audioPlaybackEngine.pause();
        isAudioPlaying = false;
    }
    document.getElementById("layer-chatroom").classList.add("hidden-element");
}

// REAL VOIP AUDIO FRAMEWORK INJECTOR
function toggleAudioTelemetry(url, iconElement) {
    if(!isAudioPlaying) {
        audioPlaybackEngine = new Audio(url);
        audioPlaybackEngine.play();
        iconElement.className = "fa-solid fa-pause play-ico";
        isAudioPlaying = true;
        audioPlaybackEngine.onended = () => { iconElement.className = "fa-solid fa-play play-ico"; isAudioPlaying = false; };
    } else {
        audioPlaybackEngine.pause();
        iconElement.className = "fa-solid fa-play play-ico";
        isAudioPlaying = false;
    }
}

function assessFieldInputState() {
    const val = document.getElementById("chatroom-message-field").value.trim();
    const trigger = document.getElementById("chatroom-action-icon");
    trigger.className = val !== "" ? "fa-solid fa-paper-plane neon-blue-text" : "fa-solid fa-microphone";
}

function dispatchMessagePacket() {
    const field = document.getElementById("chatroom-message-field");
    const text = field.value.trim();
    if (text === "") return;

    const board = document.getElementById("chatroom-messages-scroll-board");
    const bubble = document.createElement("div");
    bubble.className = "cyber-bubble outgoing";
    bubble.innerHTML = `${text} <span class="bubble-timestamp-node">Now <i class="fa-solid fa-check-double" style="color:var(--neon-blue);"></i></span>`;
    board.appendChild(bubble);

    activeNodeSession.lastMsg = text;
    activeNodeSession.time = "Now";
    field.value = "";
    assessFieldInputState();
    buildTerminalChatsView();
    board.scrollTop = board.scrollHeight;

    // HIGH-END AUTOMATED TERMINAL TYPING SIMULATION
    setTimeout(() => {
        document.getElementById("chatroom-node-status-subtext").innerText = "encoding packet...";
        document.getElementById("chatroom-node-status-subtext").className = "neon-blue-text";
        setTimeout(() => {
            document.getElementById("chatroom-node-status-subtext").innerText = "Active connection";
            document.getElementById("chatroom-node-status-subtext").className = "neon-green-text";
            
            const autoReply = document.createElement("div");
            autoReply.className = "cyber-bubble incoming";
            autoReply.innerHTML = `Data packet parsed into secure mainframe database storage safely. <span class="bubble-timestamp-node">Now</span>`;
            board.appendChild(autoReply);
            board.scrollTop = board.scrollHeight;
        }, 1400);
    }, 600);
}

// 4. PRECISE SETTINGS ARCHITECTURE CONTROLLERS
function openQuantumSettingsMaster() {
    triggerMasterDropdown(); // Close menu
    document.getElementById("layer-settings").classList.remove("hidden-element");
}
function closeQuantumSettingsMaster() {
    document.getElementById("layer-settings").classList.add("hidden-element");
}

// 5. UTILITY & SEARCH JNC
function triggerMasterDropdown() { document.getElementById("masterDropdownMenu").classList.toggle("show"); }
function triggerDynamicSearchPanel() { document.getElementById("live-search-bar-node").classList.toggle("hidden-element"); }

function coreFilterEngine() {
    let query = document.getElementById('master-search-filter').value.toLowerCase();
    let cards = document.getElementById('chats-dynamic-injector').getElementsByClassName('node-list-row');
    for (let i = 0; i < cards.length; i++) {
        let text = cards[i].querySelector('.node-primary-title').innerText.toLowerCase();
        cards[i].style.display = text.includes(query) ? "flex" : "none";
    }
}

function calculateSystemBadges() {
    let total = systemNodeDatabase.reduce((acc, curr) => acc + curr.unread, 0);
    const badge = document.getElementById("badge-master-chats");
    if(badge) {
        badge.innerText = total;
        badge.style.display = total > 0 ? "flex" : "none";
    }
}

function buildCallsLogInterface() {
    const target = document.getElementById("calls-log-target");
    if(!target) return;
    target.innerHTML = `
        <div class="node-list-row">
            <div class="avatar-ring-frame"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" class="node-avatar"></div>
            <div class="node-text-details">
                <span class="node-primary-title" style="color:var(--neon-red);">Mainframe Audio Link Fail (3)</span>
                <span class="node-secondary-text"><i class="fa-solid fa-arrow-down-left" style="color:var(--neon-red);"></i> Today, 11:22</span>
            </div>
            <div class="neon-blue-text" style="font-size:18px;"><i class="fa-solid fa-phone"></i></div>
        </div>
    `;
}

// TRANSMISSION STATE ENGINE
function playFullscreenTransmission(name, src) {
    document.getElementById("transmission-source-name").innerText = name;
    document.getElementById("transmission-img-payload").src = src;
    document.getElementById("transmission-modal-viewer").classList.remove("hidden-element");
    const fill = document.getElementById("transmission-timeline-fill");
    fill.style.width = "0%";
    setTimeout(() => { fill.style.width = "100%"; fill.style.transition = "width 3.5s linear"; }, 40);
    this.statusTimer = setTimeout(() => { closeFullscreenTransmission(); }, 3550);
}
function closeFullscreenTransmission() {
    document.getElementById("transmission-modal-viewer").classList.add("hidden-element");
    clearTimeout(this.statusTimer);
}
function uploadNewTransmissionNode() { document.getElementById("media-node-picker").click(); }
function processTransmissionUpload(e) {
    let file = e.target.files[0];
    if (file) {
        alert("Secure Data Matrix Frame Transmission broadcast updated successfully.");
    }
}

function toggleQuantumPowerMode() {
    alert("Quantum Power Protocol engaged: Latency matrix reduced to 0ms.");
}

// Dismiss popup menu globally on stray pointer triggers
window.onclick = function(e) {
    if (!e.target.matches('#masterMenuTrigger')) {
        document.getElementById("masterDropdownMenu").classList.remove("show");
    }
}