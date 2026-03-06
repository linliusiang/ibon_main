document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const form = document.getElementById('checkInForm');
    const userNameInput = document.getElementById('userName');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.querySelector('.btn-text');
    const loader = document.querySelector('.loader');
    const successMessage = document.getElementById('successMessage');
    const displayUserName = document.getElementById('displayUserName');
    
    const viewRecordsBtn = document.getElementById('viewRecordsBtn');
    const recordsModal = document.getElementById('recordsModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const recordsList = document.getElementById('recordsList');
    const clearRecordsBtn = document.getElementById('clearRecordsBtn');

    // Load records from Local Storage
    const getRecords = () => JSON.parse(localStorage.getItem('ibonCheckInRecords')) || [];
    const saveRecord = (record) => {
        const records = getRecords();
        records.unshift(record); // Add to beginning
        localStorage.setItem('ibonCheckInRecords', JSON.stringify(records));
    };

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = userNameInput.value.trim();
        if (!name) return;

        // UI Loading State
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');

        // Simulate network delay for effect
        setTimeout(() => {
            // Save record
            const now = new Date();
            const timeString = now.toLocaleString('zh-TW', { 
                year: 'numeric', month: '2-digit', day: '2-digit',
                hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
            
            saveRecord({ id: Date.now(), name, time: timeString });

            // Update UI to success
            form.classList.add('hidden');
            displayUserName.textContent = name;
            successMessage.classList.remove('hidden');

            // Reset after 3 seconds
            setTimeout(() => {
                successMessage.classList.add('hidden');
                form.classList.remove('hidden');
                userNameInput.value = '';
                submitBtn.disabled = false;
                btnText.classList.remove('hidden');
                loader.classList.add('hidden');
                userNameInput.focus();
            }, 3000);

        }, 800);
    });

    // Render Records
    const renderRecords = () => {
        const records = getRecords();
        recordsList.innerHTML = '';

        if (records.length === 0) {
            recordsList.innerHTML = '<li class="empty-state">尚無簽到紀錄</li>';
            return;
        }

        records.forEach(record => {
            const li = document.createElement('li');
            li.className = 'record-item';
            li.innerHTML = `
                <div class="record-info">
                    <span class="record-name">👤 ${record.name}</span>
                    <span class="record-time">🕒 ${record.time}</span>
                </div>
            `;
            recordsList.appendChild(li);
        });
    };

    // Modal Interactions
    viewRecordsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        renderRecords();
        recordsModal.classList.remove('hidden');
    });

    closeModalBtn.addEventListener('click', () => {
        recordsModal.classList.add('hidden');
    });

    // Close on backdrop click
    recordsModal.addEventListener('click', (e) => {
        if (e.target === recordsModal) {
            recordsModal.classList.add('hidden');
        }
    });

    // Clear Records
    clearRecordsBtn.addEventListener('click', () => {
        if(confirm('確定要清除所有簽到紀錄嗎？')) {
            localStorage.removeItem('ibonCheckInRecords');
            renderRecords();
        }
    });
});
