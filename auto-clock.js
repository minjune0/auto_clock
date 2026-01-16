        
        let batteryLevel = 100;
        let alarms = [];
        let batteryInterval;
        let isAlarmRunning = false;

        const batteryDisplay = document.getElementById('batteryDisplay');
        const timeText = document.getElementById('timeText');
        const clockScreen = document.getElementById('clockScreen');
        const alarmList = document.getElementById('alarmList');
        const mainContainer = document.getElementById('mainContainer');
        const alarmModal = document.getElementById('alarmModal');

        function init() {
            updateTime();
            setInterval(updateTime, 1000);
            startBatteryDrain();
        }

        function updateTime() {
            const now = new Date();
            const yyyy = now.getFullYear();
            const mm = String(now.getMonth() + 1).padStart(2, '0');
            const dd = String(now.getDate()).padStart(2, '0');
            const hh = String(now.getHours()).padStart(2, '0');
            const min = String(now.getMinutes()).padStart(2, '0');
            const ss = String(now.getSeconds()).padStart(2, '0');

            const currentTime = `${hh}:${min}:${ss}`;
            // FR1: 날짜 포맷 준수 
            timeText.innerText = `${yyyy}-${mm}-${dd} ${currentTime}`;

            if (batteryLevel > 0 && alarms.includes(currentTime) && !isAlarmRunning) {
                triggerAlarm();
            }
        }
           
        function triggerAlarm() {
            isAlarmRunning = true;
            document.body.classList.add('alarm-active-bg');
            mainContainer.classList.add('shake-me');
            alarmModal.style.display = 'block'; 
        }

        function stopAlarm() {
            isAlarmRunning = false;
            document.body.classList.remove('alarm-active-bg');
            mainContainer.classList.remove('shake-me');
            alarmModal.style.display = 'none';
        }
          // FR1 : 1초에 1%씩 배터리 감소 
        function startBatteryDrain() {
            if (batteryInterval) clearInterval(batteryInterval);
            batteryInterval = setInterval(() => {
                if (batteryLevel > 0) {
                    batteryLevel--;
                    batteryDisplay.innerText = `배터리 : ${batteryLevel}%`;
                }
                // FR2 : 배터리가 0%가 되면 시계 화면이 검정색 배경으로 변함
                if (batteryLevel === 0) {
                    clockScreen.classList.add('dead');
                    stopAlarm();
                    clearInterval(batteryInterval);
                }
            }, 1000); 
        }
         // FR3 : 시/분/초 설정 및 알람 추가 기능
        function addAlarm() {
            const h = document.getElementById('inputHour').value;
            const m = document.getElementById('inputMin').value;
            const s = document.getElementById('inputSec').value;

            if (h === '' || m === '' || s === '') return;
            // FR4: 최대 3개 알람 제한
            if (alarms.length >= 3) { alert("최대 3개까지만 가능합니다!"); return; }

            const formattedTime = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
            if (!alarms.includes(formattedTime)) {
                alarms.push(formattedTime);
                renderAlarms();
            }
        }
            // FR4 : 알람 현황 리스트 업데이트
        function deleteAlarm(timeToDelete) {
            alarms = alarms.filter(time => time !== timeToDelete);
            renderAlarms();
        }

        function renderAlarms() {
            alarmList.innerHTML = '';
            alarms.forEach(time => {
                const item = document.createElement('div');
                item.className = 'alarm-item';
                item.innerHTML = `<span>⏰ ${time}</span>`;
                item.onclick = () => deleteAlarm(time);
                alarmList.appendChild(item);
            });
        }
        // FR5 적용 : 본인만의 기능: 배터리 충전 기능
        function chargeBattery() {
            batteryLevel = 100;
            batteryDisplay.innerText = `배터리 : ${batteryLevel}%`;
            clockScreen.classList.remove('dead');
            startBatteryDrain();
        }

        init();