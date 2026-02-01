// Stretch Flow - Stretching Workout App

// ==================== Data ====================

// Default stretches library
const DEFAULT_STRETCHES = [
    { id: 1, name: "Neck Rolls", description: "Gently roll your head in circles", defaultDuration: 30 },
    { id: 2, name: "Shoulder Shrugs", description: "Raise shoulders to ears, hold, release", defaultDuration: 20 },
    { id: 3, name: "Arm Circles", description: "Extend arms and make circular motions", defaultDuration: 30 },
    { id: 4, name: "Tricep Stretch", description: "Pull elbow behind head with opposite hand", defaultDuration: 30 },
    { id: 5, name: "Chest Opener", description: "Clasp hands behind back and lift", defaultDuration: 30 },
    { id: 6, name: "Cat-Cow Stretch", description: "Alternate between arching and rounding spine", defaultDuration: 45 },
    { id: 7, name: "Child's Pose", description: "Kneel and stretch arms forward on floor", defaultDuration: 45 },
    { id: 8, name: "Seated Forward Fold", description: "Sit with legs extended, reach for toes", defaultDuration: 45 },
    { id: 9, name: "Butterfly Stretch", description: "Sit with soles together, press knees down", defaultDuration: 45 },
    { id: 10, name: "Hip Flexor Stretch", description: "Lunge position, push hips forward", defaultDuration: 30 },
    { id: 11, name: "Pigeon Pose", description: "One leg bent in front, other extended back", defaultDuration: 45 },
    { id: 12, name: "Quad Stretch", description: "Stand on one leg, pull foot to glute", defaultDuration: 30 },
    { id: 13, name: "Hamstring Stretch", description: "Extend leg on surface, lean forward", defaultDuration: 30 },
    { id: 14, name: "Calf Stretch", description: "Press heel down with leg extended back", defaultDuration: 30 },
    { id: 15, name: "Standing Side Stretch", description: "Reach arm overhead and lean to side", defaultDuration: 30 },
    { id: 16, name: "Spinal Twist", description: "Seated twist with opposite elbow to knee", defaultDuration: 45 },
    { id: 17, name: "Figure Four Stretch", description: "Ankle on opposite knee, lean back", defaultDuration: 45 },
    { id: 18, name: "Cobra Stretch", description: "Lie face down, push chest up with arms", defaultDuration: 30 },
    { id: 19, name: "Downward Dog", description: "Inverted V position, heels toward floor", defaultDuration: 45 },
    { id: 20, name: "Standing Forward Fold", description: "Bend at hips, let arms hang down", defaultDuration: 30 },
];

// Predefined flows
const DEFAULT_FLOWS = [
    {
        id: "morning",
        name: "Morning Wake Up",
        description: "Gentle stretches to start your day",
        isCustom: false,
        stretches: [
            { stretchId: 1, duration: 30 },
            { stretchId: 2, duration: 20 },
            { stretchId: 15, duration: 30 },
            { stretchId: 6, duration: 45 },
            { stretchId: 7, duration: 45 },
            { stretchId: 19, duration: 45 },
            { stretchId: 20, duration: 30 },
        ]
    },
    {
        id: "post-run",
        name: "Post Run Recovery",
        description: "Cool down and stretch after running",
        isCustom: false,
        stretches: [
            { stretchId: 12, duration: 30 },
            { stretchId: 13, duration: 30 },
            { stretchId: 14, duration: 30 },
            { stretchId: 10, duration: 30 },
            { stretchId: 17, duration: 45 },
            { stretchId: 11, duration: 45 },
            { stretchId: 9, duration: 45 },
            { stretchId: 7, duration: 45 },
        ]
    },
    {
        id: "pre-bed",
        name: "Pre-Bed Relaxation",
        description: "Calm stretches to prepare for sleep",
        isCustom: false,
        stretches: [
            { stretchId: 1, duration: 30 },
            { stretchId: 7, duration: 60 },
            { stretchId: 9, duration: 45 },
            { stretchId: 16, duration: 45 },
            { stretchId: 8, duration: 45 },
            { stretchId: 6, duration: 45 },
        ]
    },
    {
        id: "desk-break",
        name: "Desk Break",
        description: "Quick stretches for office workers",
        isCustom: false,
        stretches: [
            { stretchId: 1, duration: 20 },
            { stretchId: 2, duration: 20 },
            { stretchId: 4, duration: 30 },
            { stretchId: 5, duration: 30 },
            { stretchId: 15, duration: 30 },
            { stretchId: 16, duration: 30 },
        ]
    },
    {
        id: "full-body",
        name: "Full Body Stretch",
        description: "Complete stretching routine for whole body",
        isCustom: false,
        stretches: [
            { stretchId: 1, duration: 30 },
            { stretchId: 3, duration: 30 },
            { stretchId: 4, duration: 30 },
            { stretchId: 5, duration: 30 },
            { stretchId: 15, duration: 30 },
            { stretchId: 6, duration: 45 },
            { stretchId: 18, duration: 30 },
            { stretchId: 19, duration: 45 },
            { stretchId: 10, duration: 30 },
            { stretchId: 11, duration: 45 },
            { stretchId: 12, duration: 30 },
            { stretchId: 13, duration: 30 },
            { stretchId: 14, duration: 30 },
            { stretchId: 9, duration: 45 },
            { stretchId: 7, duration: 60 },
        ]
    }
];

// ==================== App State ====================

let state = {
    stretches: [...DEFAULT_STRETCHES],
    flows: [],
    currentView: 'flows',
    editingFlowId: null,
    // Workout state
    workout: {
        active: false,
        flowId: null,
        currentIndex: 0,
        stretches: [],
        timerValue: 0,
        timerRunning: false,
        timerInterval: null,
        startTime: null,
        totalTime: 0
    },
    // Create flow state
    createFlow: {
        selectedStretches: []
    }
};

// ==================== Local Storage ====================

function loadFromStorage() {
    const saved = localStorage.getItem('stretchFlowData');
    if (saved) {
        const data = JSON.parse(saved);
        // Merge custom flows with default flows
        const customFlows = data.flows?.filter(f => f.isCustom) || [];
        state.flows = [...DEFAULT_FLOWS, ...customFlows];
    } else {
        state.flows = [...DEFAULT_FLOWS];
    }
}

function saveToStorage() {
    const customFlows = state.flows.filter(f => f.isCustom);
    localStorage.setItem('stretchFlowData', JSON.stringify({
        flows: customFlows
    }));
}

// ==================== Utility Functions ====================

function getStretchById(id) {
    return state.stretches.find(s => s.id === id);
}

function getFlowById(id) {
    return state.flows.find(f => f.id === id);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function calculateFlowDuration(flow) {
    return flow.stretches.reduce((total, s) => total + s.duration, 0);
}

function generateId() {
    return 'custom-' + Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ==================== View Management ====================

function showView(viewName) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Update views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    const viewElement = document.getElementById(`${viewName}-view`);
    if (viewElement) {
        viewElement.classList.add('active');
    }

    state.currentView = viewName;

    // Render view content
    switch (viewName) {
        case 'flows':
            renderFlows();
            break;
        case 'library':
            renderLibrary();
            break;
        case 'create':
            renderCreateFlow();
            break;
    }
}

// ==================== Render Functions ====================

function renderFlows() {
    const container = document.getElementById('flows-list');
    container.innerHTML = state.flows.map(flow => {
        const duration = calculateFlowDuration(flow);
        const stretchCount = flow.stretches.length;

        return `
            <div class="flow-card ${flow.isCustom ? 'custom' : ''}" data-flow-id="${flow.id}">
                <h3>${flow.name}</h3>
                <p class="flow-description">${flow.description}</p>
                <div class="flow-meta">
                    <span>${stretchCount} stretches</span>
                    <span>${formatTime(duration)}</span>
                </div>
                ${flow.isCustom ? `
                    <div class="flow-actions">
                        <button class="btn btn-secondary btn-edit" data-flow-id="${flow.id}">Edit</button>
                        <button class="btn btn-danger btn-delete" data-flow-id="${flow.id}">Delete</button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    // Add click handlers
    container.querySelectorAll('.flow-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-edit') || e.target.classList.contains('btn-delete')) {
                return;
            }
            startWorkout(card.dataset.flowId);
        });
    });

    container.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            editFlow(btn.dataset.flowId);
        });
    });

    container.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteFlow(btn.dataset.flowId);
        });
    });
}

function renderLibrary() {
    const container = document.getElementById('stretch-library');
    container.innerHTML = state.stretches.map(stretch => `
        <div class="stretch-item">
            <div class="stretch-info">
                <h4>${stretch.name}</h4>
                <p>${stretch.description}</p>
            </div>
            <span class="stretch-duration">${stretch.defaultDuration}s</span>
        </div>
    `).join('');
}

function renderCreateFlow() {
    const titleEl = document.getElementById('create-view-title');
    const nameInput = document.getElementById('flow-name');
    const descInput = document.getElementById('flow-description');

    if (state.editingFlowId) {
        const flow = getFlowById(state.editingFlowId);
        titleEl.textContent = 'Edit Flow';
        nameInput.value = flow.name;
        descInput.value = flow.description;
        state.createFlow.selectedStretches = flow.stretches.map(s => ({
            stretchId: s.stretchId,
            duration: s.duration
        }));
    } else {
        titleEl.textContent = 'Create New Flow';
        nameInput.value = '';
        descInput.value = '';
        state.createFlow.selectedStretches = [];
    }

    renderAvailableStretches();
    renderSelectedStretches();
}

function renderAvailableStretches() {
    const container = document.getElementById('available-stretches');
    container.innerHTML = state.stretches.map(stretch => {
        const isSelected = state.createFlow.selectedStretches.some(s => s.stretchId === stretch.id);
        return `
            <span class="stretch-chip ${isSelected ? 'selected' : ''}" data-stretch-id="${stretch.id}">
                ${stretch.name}
            </span>
        `;
    }).join('');

    container.querySelectorAll('.stretch-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            toggleStretchSelection(parseInt(chip.dataset.stretchId));
        });
    });
}

function renderSelectedStretches() {
    const container = document.getElementById('selected-stretches');

    if (state.createFlow.selectedStretches.length === 0) {
        container.innerHTML = '<p class="empty-message">No stretches added yet. Click stretches above to add them.</p>';
        return;
    }

    container.innerHTML = state.createFlow.selectedStretches.map((item, index) => {
        const stretch = getStretchById(item.stretchId);
        return `
            <div class="selected-stretch-item" draggable="true" data-index="${index}">
                <span class="stretch-name">${stretch.name}</span>
                <div class="duration-control">
                    <button class="decrease-duration" data-index="${index}">-</button>
                    <span class="duration-value">${item.duration}s</span>
                    <button class="increase-duration" data-index="${index}">+</button>
                </div>
                <button class="remove-btn" data-index="${index}">&times;</button>
            </div>
        `;
    }).join('');

    // Add duration controls
    container.querySelectorAll('.decrease-duration').forEach(btn => {
        btn.addEventListener('click', () => {
            adjustDuration(parseInt(btn.dataset.index), -5);
        });
    });

    container.querySelectorAll('.increase-duration').forEach(btn => {
        btn.addEventListener('click', () => {
            adjustDuration(parseInt(btn.dataset.index), 5);
        });
    });

    container.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            removeSelectedStretch(parseInt(btn.dataset.index));
        });
    });

    // Drag and drop reordering
    setupDragAndDrop(container);
}

function setupDragAndDrop(container) {
    const items = container.querySelectorAll('.selected-stretch-item');
    let draggedItem = null;

    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            draggedItem = item;
            item.classList.add('dragging');
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            draggedItem = null;
        });

        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            item.classList.add('drag-over');
        });

        item.addEventListener('dragleave', () => {
            item.classList.remove('drag-over');
        });

        item.addEventListener('drop', (e) => {
            e.preventDefault();
            item.classList.remove('drag-over');

            if (draggedItem && draggedItem !== item) {
                const fromIndex = parseInt(draggedItem.dataset.index);
                const toIndex = parseInt(item.dataset.index);

                const [moved] = state.createFlow.selectedStretches.splice(fromIndex, 1);
                state.createFlow.selectedStretches.splice(toIndex, 0, moved);

                renderSelectedStretches();
            }
        });
    });
}

// ==================== Flow Management ====================

function toggleStretchSelection(stretchId) {
    const index = state.createFlow.selectedStretches.findIndex(s => s.stretchId === stretchId);

    if (index === -1) {
        const stretch = getStretchById(stretchId);
        state.createFlow.selectedStretches.push({
            stretchId: stretchId,
            duration: stretch.defaultDuration
        });
    } else {
        state.createFlow.selectedStretches.splice(index, 1);
    }

    renderAvailableStretches();
    renderSelectedStretches();
}

function adjustDuration(index, change) {
    const item = state.createFlow.selectedStretches[index];
    item.duration = Math.max(5, Math.min(300, item.duration + change));
    renderSelectedStretches();
}

function removeSelectedStretch(index) {
    state.createFlow.selectedStretches.splice(index, 1);
    renderAvailableStretches();
    renderSelectedStretches();
}

function saveFlow(e) {
    e.preventDefault();

    const name = document.getElementById('flow-name').value.trim();
    const description = document.getElementById('flow-description').value.trim();

    if (!name) {
        alert('Please enter a flow name');
        return;
    }

    if (state.createFlow.selectedStretches.length === 0) {
        alert('Please add at least one stretch');
        return;
    }

    if (state.editingFlowId) {
        // Update existing flow
        const flow = getFlowById(state.editingFlowId);
        flow.name = name;
        flow.description = description;
        flow.stretches = [...state.createFlow.selectedStretches];
    } else {
        // Create new flow
        const newFlow = {
            id: generateId(),
            name: name,
            description: description || 'Custom flow',
            isCustom: true,
            stretches: [...state.createFlow.selectedStretches]
        };
        state.flows.push(newFlow);
    }

    saveToStorage();
    state.editingFlowId = null;
    state.createFlow.selectedStretches = [];
    showView('flows');
}

function editFlow(flowId) {
    state.editingFlowId = flowId;
    showView('create');
}

function deleteFlow(flowId) {
    if (confirm('Are you sure you want to delete this flow?')) {
        state.flows = state.flows.filter(f => f.id !== flowId);
        saveToStorage();
        renderFlows();
    }
}

function cancelFlowEdit() {
    state.editingFlowId = null;
    state.createFlow.selectedStretches = [];
    showView('flows');
}

// ==================== Workout Functions ====================

function startWorkout(flowId) {
    const flow = getFlowById(flowId);
    if (!flow || flow.stretches.length === 0) return;

    state.workout = {
        active: true,
        flowId: flowId,
        currentIndex: 0,
        stretches: flow.stretches.map(s => ({
            ...s,
            completed: false
        })),
        timerValue: flow.stretches[0].duration,
        timerRunning: false,
        timerInterval: null,
        startTime: Date.now(),
        totalTime: 0
    };

    // Hide nav
    document.querySelector('.main-nav').style.display = 'none';
    document.querySelector('.app-header').style.display = 'none';

    // Show workout view
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('workout-view').classList.add('active');

    document.getElementById('workout-flow-name').textContent = flow.name;
    updateWorkoutDisplay();
}

function updateWorkoutDisplay() {
    const workout = state.workout;
    const currentStretchData = workout.stretches[workout.currentIndex];
    const stretch = getStretchById(currentStretchData.stretchId);

    // Update progress
    const progress = ((workout.currentIndex) / workout.stretches.length) * 100;
    document.getElementById('workout-progress').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent =
        `${workout.currentIndex + 1} / ${workout.stretches.length}`;

    // Update current stretch
    document.getElementById('current-stretch-name').textContent = stretch.name;
    document.getElementById('current-stretch-description').textContent = stretch.description;
    document.getElementById('timer-value').textContent = workout.timerValue;

    // Update timer button
    document.getElementById('timer-toggle').textContent = workout.timerRunning ? 'Pause' : 'Start';

    // Update navigation buttons
    document.getElementById('prev-stretch').disabled = workout.currentIndex === 0;
}

function toggleTimer() {
    const workout = state.workout;

    if (workout.timerRunning) {
        // Pause timer
        clearInterval(workout.timerInterval);
        workout.timerRunning = false;
    } else {
        // Start timer
        workout.timerRunning = true;
        workout.timerInterval = setInterval(() => {
            workout.timerValue--;
            document.getElementById('timer-value').textContent = workout.timerValue;

            if (workout.timerValue <= 0) {
                clearInterval(workout.timerInterval);
                workout.timerRunning = false;

                // Auto advance to next stretch
                if (workout.currentIndex < workout.stretches.length - 1) {
                    nextStretch();
                } else {
                    completeWorkout();
                }
            }
        }, 1000);
    }

    document.getElementById('timer-toggle').textContent = workout.timerRunning ? 'Pause' : 'Start';
}

function adjustWorkoutTimer(change) {
    const workout = state.workout;
    workout.timerValue = Math.max(5, Math.min(300, workout.timerValue + change));
    document.getElementById('timer-value').textContent = workout.timerValue;
}

function previousStretch() {
    const workout = state.workout;
    if (workout.currentIndex > 0) {
        clearInterval(workout.timerInterval);
        workout.timerRunning = false;
        workout.currentIndex--;
        workout.timerValue = workout.stretches[workout.currentIndex].duration;
        updateWorkoutDisplay();
    }
}

function nextStretch() {
    const workout = state.workout;
    clearInterval(workout.timerInterval);
    workout.timerRunning = false;

    if (workout.currentIndex < workout.stretches.length - 1) {
        workout.currentIndex++;
        workout.timerValue = workout.stretches[workout.currentIndex].duration;
        updateWorkoutDisplay();
    } else {
        completeWorkout();
    }
}

function skipStretch() {
    nextStretch();
}

function exitWorkout() {
    if (confirm('Are you sure you want to exit the workout?')) {
        clearInterval(state.workout.timerInterval);
        state.workout.active = false;

        document.querySelector('.main-nav').style.display = 'flex';
        document.querySelector('.app-header').style.display = 'block';
        showView('flows');
    }
}

function completeWorkout() {
    const workout = state.workout;
    clearInterval(workout.timerInterval);

    const totalTime = Math.round((Date.now() - workout.startTime) / 1000);
    const flow = getFlowById(workout.flowId);

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('complete-view').classList.add('active');

    document.getElementById('complete-flow-name').textContent = flow.name;
    document.getElementById('complete-stretches').textContent = workout.stretches.length;
    document.getElementById('complete-time').textContent = formatTime(totalTime);
}

function backToFlows() {
    state.workout.active = false;
    document.querySelector('.main-nav').style.display = 'flex';
    document.querySelector('.app-header').style.display = 'block';
    showView('flows');
}

// ==================== Event Listeners ====================

function initializeEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showView(btn.dataset.view);
        });
    });

    // Flow form
    document.getElementById('flow-form').addEventListener('submit', saveFlow);
    document.getElementById('cancel-flow').addEventListener('click', cancelFlowEdit);

    // Workout controls
    document.getElementById('timer-toggle').addEventListener('click', toggleTimer);
    document.getElementById('timer-decrease').addEventListener('click', () => adjustWorkoutTimer(-5));
    document.getElementById('timer-increase').addEventListener('click', () => adjustWorkoutTimer(5));
    document.getElementById('prev-stretch').addEventListener('click', previousStretch);
    document.getElementById('next-stretch').addEventListener('click', nextStretch);
    document.getElementById('skip-stretch').addEventListener('click', skipStretch);
    document.getElementById('exit-workout').addEventListener('click', exitWorkout);
    document.getElementById('back-to-flows').addEventListener('click', backToFlows);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (!state.workout.active) return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                toggleTimer();
                break;
            case 'ArrowLeft':
                previousStretch();
                break;
            case 'ArrowRight':
                nextStretch();
                break;
        }
    });
}

// ==================== Initialize App ====================

function init() {
    loadFromStorage();
    initializeEventListeners();
    showView('flows');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
