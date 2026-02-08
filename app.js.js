// Telegram Web Apps initialization
const tg = window.Telegram.WebApp;
tg.expand();
tg.setHeaderColor('#007AFF');
tg.setBackgroundColor('#FFFFFF');

// User data
const initDataUnsafe = tg.initDataUnsafe;
const userId = initDataUnsafe.user?.id || 'demo_user';
const userName = initDataUnsafe.user?.first_name || 'Пользователь';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  // Set user avatar
  const avatar = document.getElementById('userAvatar');
  avatar.textContent = userName.charAt(0).toUpperCase();

  // Navigation tabs
  const navItems = document.querySelectorAll('.nav-item');
  const tabContents = document.querySelectorAll('.tab-content');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetTab = item.getAttribute('data-tab');
      
      // Update active tab
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Show target content
      tabContents.forEach(content => content.classList.remove('active'));
      document.getElementById(`${targetTab}-tab`).classList.add('active');
      
      // Refresh chart if needed
      if (targetTab === 'dashboard') {
        initChart();
      }
    });
  });

  // Initialize chart
  initChart();

  // Load history
  loadHistory();

  // Modal for sending readings
  const sendReadingsBtn = document.getElementById('sendReadings');
  const readingsModal = document.getElementById('readingsModal');
  const closeModalBtns = document.querySelectorAll('.close-modal');
  const submitReadingsBtn = document.getElementById('submitReadings');

  sendReadingsBtn.addEventListener('click', () => {
    readingsModal.classList.add('active');
    tg.MainButton.hide();
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      readingsModal.classList.remove('active');
      tg.MainButton.show();
    });
  });

  submitReadingsBtn.addEventListener('click', () => {
    const water = document.getElementById('waterReading').value;
    const electricity = document.getElementById('electricityReading').value;
    const gas = document.getElementById('gasReading').value;
    
    // Simulate sending data
    showToast('✅ Показания успешно переданы!');
    readingsModal.classList.remove('active');
    
    // Update dashboard
    document.querySelector('.card-primary .value').textContent = water;
    document.querySelector('.card-secondary .value').textContent = electricity;
    document.querySelector('.card-tertiary .value').textContent = gas;
    
    // Reload history
    loadHistory();
  });

  // Settings save
  document.getElementById('saveSettings').addEventListener('click', () => {
    showToast('✅ Настройки сохранены!');
  });

  // Logout
  document.getElementById('logout').addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите выйти?')) {
      tg.close();
    }
  });

  // Period buttons
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Update chart based on period
      initChart();
    });
  });

  // Setup Telegram Main Button (optional)
  tg.MainButton.text = 'Передать показания';
  tg.MainButton.color = '#007AFF';
  tg.MainButton.textColor = '#FFFFFF';
  tg.MainButton.onClick(() => {
    readingsModal.classList.add('active');
  });
});

// Chart initialization
let chartInstance = null;

function initChart() {
  const ctx = document.getElementById('myChart');
  
  // Destroy existing chart
  if (chartInstance) {
    chartInstance.destroy();
  }

  // Sample data
  const labels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const waterData = [120, 121, 122, 123, 123.5, 124, 124.5];
  const electricityData = [330, 332, 335, 338, 340, 341, 342.8];
  const gasData = [85, 85.5, 86, 86.3, 86.8, 87, 87.2];

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Вода (м³)',
          data: waterData,
          borderColor: '#5AC8FA',
          backgroundColor: 'rgba(90, 200, 250, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#5AC8FA'
        },
        {
          label: 'Электричество (кВт·ч)',
          data: electricityData,
          borderColor: '#FFCC00',
          backgroundColor: 'rgba(255, 204, 0, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#FFCC00'
        },
        {
          label: 'Газ (м³)',
          data: gasData,
          borderColor: '#FF9500',
          backgroundColor: 'rgba(255, 149, 0, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#FF9500'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            font: {
              size: 11
            },
            padding: 15
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            font: {
              size: 10
            }
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              size: 10
            }
          }
        }
      },
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false
      }
    }
  });
}

// Load history data
function loadHistory() {
  const historyBody = document.getElementById('historyBody');
  
  // Sample history data
  const historyData = [
    { date: '01.02.2026', water: '124.5', electricity: '342.8', gas: '87.2', cost: '452.50' },
    { date: '15.01.2026', water: '122.2', electricity: '358.0', gas: '86.4', cost: '468.20' },
    { date: '01.01.2026', water: '120.8', electricity: '365.5', gas: '85.6', cost: '475.80' },
    { date: '15.12.2025', water: '118.5', electricity: '370.2', gas: '84.8', cost: '482.30' },
    { date: '01.12.2025', water: '116.2', electricity: '375.8', gas: '84.0', cost: '490.10' },
    { date: '15.11.2025', water: '114.0', electricity: '380.5', gas: '83.2', cost: '498.50' }
  ];

  historyBody.innerHTML = historyData.map(item => `
    <tr>
      <td>${item.date}</td>
      <td>💧 ${item.water} м³</td>
      <td>⚡ ${item.electricity} кВт·ч</td>
      <td>${item.cost} BYN</td>
    </tr>
  `).join('');
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

// Handle Telegram theme changes
tg.onEvent('themeChanged', () => {
  console.log('Theme changed');
});