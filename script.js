document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const searchInput = document.getElementById('category-search');
    let talksData = [];

    fetch('talks.json')
        .then(response => response.json())
        .then(data => {
            talksData = data;
            renderSchedule(talksData);
        });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTalks = talksData.filter(talk => {
            return talk.category.some(category => category.toLowerCase().includes(searchTerm));
        });
        renderSchedule(filteredTalks);
    });

    function renderSchedule(talks) {
        scheduleContainer.innerHTML = '';
        let startTime = new Date();
        startTime.setHours(10, 0, 0, 0);

        talks.forEach((talk, index) => {
            const talkElement = createTalkElement(talk, startTime);
            scheduleContainer.appendChild(talkElement);

            startTime.setHours(startTime.getHours() + 1);

            if (index === 2) { // Lunch break after the 3rd talk
                const breakElement = createBreakElement('Lunch Break', startTime);
                scheduleContainer.appendChild(breakElement);
                startTime.setHours(startTime.getHours() + 1);
            } else if (index < talks.length - 1) {
                startTime.setMinutes(startTime.getMinutes() + 10);
            }
        });
    }

    function createTalkElement(talk, time) {
        const talkDiv = document.createElement('div');
        talkDiv.classList.add('talk');

        const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const endTime = new Date(time);
        endTime.setHours(endTime.getHours() + 1);
        const endTimeString = endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        talkDiv.innerHTML = `
            <div class="time">${timeString} - ${endTimeString}</div>
            <h2>${talk.title}</h2>
            <div class="speakers">${talk.speakers.join(', ')}</div>
            <p>${talk.description}</p>
            <div class="categories">
                ${talk.category.map(cat => `<span class="category">${cat}</span>`).join('')}
            </div>
        `;
        return talkDiv;
    }

    function createBreakElement(title, time) {
        const breakDiv = document.createElement('div');
        breakDiv.classList.add('break');

        const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const endTime = new Date(time);
        endTime.setHours(endTime.getHours() + 1);
        const endTimeString = endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        breakDiv.innerHTML = `
            <div class="time">${timeString} - ${endTimeString}</div>
            <div>${title}</div>
        `;
        return breakDiv;
    }
});
