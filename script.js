class TimeZoneClock {
    constructor() {
        this.selectedTimezones = [];
        this.defaultTimezones = ['America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.renderClocks();
        this.startClock();
    }

    setupEventListeners() {
        document.getElementById('addBtn').addEventListener('click', () => this.openModal());
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('timezoneModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('timezoneModal')) {
                this.closeModal();
            }
        });

        // Modal search
        document.getElementById('modalSearch').addEventListener('input', (e) => {
            this.filterTimezones(e.target.value);
        });

        // Main search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTimezones(e.target.value);
        });
    }

    loadFromStorage() {
        const stored = localStorage.getItem('selectedTimezones');
        this.selectedTimezones = stored ? JSON.parse(stored) : this.defaultTimezones;
    }

    saveToStorage() {
        localStorage.setItem('selectedTimezones', JSON.stringify(this.selectedTimezones));
    }

    openModal() {
        document.getElementById('timezoneModal').classList.add('active');
        this.renderTimezoneList('');
    }

    closeModal() {
        document.getElementById('timezoneModal').classList.remove('active');
        document.getElementById('modalSearch').value = '';
    }

    renderTimezoneList(searchTerm = '') {
        const list = document.getElementById('timezoneList');
        list.innerHTML = '';

        const filteredTimezones = TIMEZONES.filter(tz => {
            const searchLower = searchTerm.toLowerCase();
            return tz.name.toLowerCase().includes(searchLower) ||
                   tz.timezone.toLowerCase().includes(searchLower);
        });

        filteredTimezones.forEach(tzData => {
            const item = document.createElement('div');
            item.className = 'timezone-item';
            if (this.selectedTimezones.includes(tzData.timezone)) {
                item.classList.add('active');
            }
            item.innerHTML = `<strong>${tzData.name}</strong><br><small>${tzData.timezone}</small>`;
            item.addEventListener('click', () => this.toggleTimezone(tzData.timezone));
            list.appendChild(item);
        });
    }

    filterTimezones(searchTerm) {
        this.renderTimezoneList(searchTerm);
    }

    searchTimezones(searchTerm) {
        const container = document.getElementById('clocksContainer');
        const searchLower = searchTerm.toLowerCase();

        const clocks = container.querySelectorAll('.clock-card');
        clocks.forEach(clock => {
            const location = clock.querySelector('.clock-location').textContent.toLowerCase();
            const timezone = clock.querySelector('.clock-timezone').textContent.toLowerCase();

            if (location.includes(searchLower) || timezone.includes(searchLower) || searchTerm === '') {
                clock.style.display = '';
            } else {
                clock.style.display = 'none';
            }
        });
    }

    toggleTimezone(timezone) {
        const index = this.selectedTimezones.indexOf(timezone);
        if (index > -1) {
            this.selectedTimezones.splice(index, 1);
        } else {
            this.selectedTimezones.push(timezone);
        }
        this.saveToStorage();
        this.renderClocks();
        this.renderTimezoneList(document.getElementById('modalSearch').value);
    }

    removeTimezone(timezone) {
        this.selectedTimezones = this.selectedTimezones.filter(tz => tz !== timezone);
        this.saveToStorage();
        this.renderClocks();
    }

    reset() {
        if (confirm('Reset to default time zones?')) {
            this.selectedTimezones = [...this.defaultTimezones];
            this.saveToStorage();
            this.renderClocks();
        }
    }

    renderClocks() {
        const container = document.getElementById('clocksContainer');
        container.innerHTML = '';

        if (this.selectedTimezones.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <h3>📋 No Time Zones Selected</h3>
                    <p>Add time zones to start viewing clocks</p>
                    <button onclick="clock.openModal()">+ Add Time Zone</button>
                </div>
            `;
            return;
        }

        this.selectedTimezones.forEach(timezone => {
            const tzData = TIMEZONES.find(tz => tz.timezone === timezone);
            if (tzData) {
                const card = document.createElement('div');
                card.className = 'clock-card';
                card.innerHTML = `
                    <button class="clock-remove" title="Remove">&times;</button>
                    <div class="clock-location">${tzData.name}</div>
                    <div class="clock-timezone">${timezone}</div>
                    <div class="clock-time" id="time-${timezone}">--:--:--</div>
                    <div class="clock-date" id="date-${timezone}">--</div>
                    <div class="clock-info">
                        <div class="info-item">
                            <div class="info-label">UTC Offset</div>
                            <div id="offset-${timezone}">--</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Day</div>
                            <div id="day-${timezone}">--</div>
                        </div>
                    </div>
                `;
                card.querySelector('.clock-remove').addEventListener('click', () => {
                    this.removeTimezone(timezone);
                });
                container.appendChild(card);
                this.updateClock(timezone);
            }
        });
    }

    updateClock(timezone) {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        const timeStr = formatter.format(now);
        const timeElement = document.getElementById(`time-${timezone}`);
        if (timeElement) {
            timeElement.textContent = timeStr;
        }

        // Date
        const dateFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        const dateStr = dateFormatter.format(now);
        const dateElement = document.getElementById(`date-${timezone}`);
        if (dateElement) {
            dateElement.textContent = dateStr;
        }

        // Day of week
        const dayFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'short'
        });
        const dayStr = dayFormatter.format(now);
        const dayElement = document.getElementById(`day-${timezone}`);
        if (dayElement) {
            dayElement.textContent = dayStr;
        }

        // UTC Offset
        const offsetElement = document.getElementById(`offset-${timezone}`);
        if (offsetElement) {
            const offset = this.getUTCOffset(timezone, now);
            offsetElement.textContent = offset;
        }
    }

    getUTCOffset(timezone, date) {
        const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
        const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
        const offset = (tzDate - utcDate) / (1000 * 60 * 60);
        const sign = offset >= 0 ? '+' : '-';
        const hours = Math.floor(Math.abs(offset));
        const minutes = Math.round((Math.abs(offset) % 1) * 60);
        return `UTC ${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    }

    startClock() {
        setInterval(() => {
            this.selectedTimezones.forEach(timezone => {
                this.updateClock(timezone);
            });
        }, 1000);
    }
}

// Initialize
const clock = new TimeZoneClock();