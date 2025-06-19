<template>
  <div class="bg-element"></div>
  <div class="bg-element"></div>
  <div class="bg-element"></div>

  <div class="container">

    <div class="stats-overview">
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-number">2,847</div>
        <div class="stat-label">Teilnehmende</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📈</div>
        <div class="stat-number">67%</div>
        <div class="stat-label">Ø Erfolgsrate</div>
      </div>
    </div>

    <div class="learning-modes-breakdown">
      <div class="mode-card visual">
        <div class="mode-icon">👁️</div>
        <div class="mode-name">Visuell</div>
        <div class="mode-score" style="color: #667eea;">62%</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 62%;"></div>
        </div>
        <div class="mode-participants">734 Teilnehmer</div>
      </div>
      <div class="mode-card auditive">
        <div class="mode-icon">🎧</div>
        <div class="mode-name">Auditiv</div>
        <div class="mode-score" style="color: #ed8936;">58%</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 58%;"></div>
        </div>
        <div class="mode-participants">681 Teilnehmer</div>
      </div>
      <div class="mode-card verbal">
        <div class="mode-icon">💬</div>
        <div class="mode-name">Verbal</div>
        <div class="mode-score" style="color: #48bb78;">64%</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 64%;"></div>
        </div>
        <div class="mode-participants">703 Teilnehmer</div>
      </div>
      <div class="mode-card mixed">
        <div class="mode-icon">🌟</div>
        <div class="mode-name">Gemischt</div>
        <div class="mode-score" style="color: #9f7aea;">84%</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 84%;"></div>
        </div>
        <div class="mode-participants">729 Teilnehmer</div>
      </div>
    </div>

    <div class="charts-section">
      <div class="chart-container">
        <h3 class="chart-title">Erfolgsrate nach Lernmodus</h3>
        <canvas id="barChart"></canvas>
      </div>
    </div>

    <div class="insights-section">
      <h2 class="insights-title">
        <span>💡</span>
        Wissenschaftliche Erkenntnisse
      </h2>
      <div class="insight-grid">
        <div class="insight-card success">
          <div class="insight-icon">🎯</div>
          <div class="insight-text">
            <strong>Gemischte Lernmethoden sind überlegen:</strong> Mit 84% Erfolgsrate zeigen kombinierte Ansätze eine
            deutlich höhere Effektivität als einzelne Lernstile.
          </div>
        </div>
        <div class="insight-card warning">
          <div class="insight-icon">⚠️</div>
          <div class="insight-text">
            <strong>Lernstil-Mythos bestätigt:</strong> Die Unterschiede zwischen einzelnen "Lernstilen" sind marginal
            (±6%), was die wissenschaftliche Kritik stützt.
          </div>
        </div>
        <div class="insight-card">
          <div class="insight-icon">📊</div>
          <div class="insight-text">
            <strong>Statistische Signifikanz:</strong> Mit über 2.800 Teilnehmern zeigen die Daten eine klare Präferenz
            für multimodale Lernansätze.
          </div>
        </div>
        <div class="insight-card success">
          <div class="insight-icon">🧠</div>
          <div class="insight-text">
            <strong>Neuroplastizität in Aktion:</strong> Das Gehirn profitiert von verschiedenen Eingabekanälen, was die
            Gedächtnisbildung verstärkt.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import Chart from 'chart.js/auto';

const scores = ref([]);
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

socket.on("connect", () => {
  //   console.log("Connected to Socket.IO server");
});

socket.on("new-scores", (newScores) => {
  scores.value = newScores;
});

onMounted(() => {
  // Bar Chart for Learning Mode Success Rates
  const barCtx = document.getElementById('barChart').getContext('2d');
  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ['Visuell', 'Auditiv', 'Verbal', 'Gemischt'],
      datasets: [{
        label: 'Erfolgsrate (%)',
        data: [62, 58, 64, 84],
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(237, 137, 54, 0.8)',
          'rgba(72, 187, 120, 0.8)',
          'rgba(159, 122, 234, 0.8)'
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(237, 137, 54, 1)',
          'rgba(72, 187, 120, 1)',
          'rgba(159, 122, 234, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function (value, index, values) {
              return value + '%';
            }
          }
        }
      },
      animation: {
        delay: 500,
        duration: 2000,
        easing: 'easeOutBounce'
      }
    }
  });
  // Animate stat numbers
  animateStatsNumbers();
});

function animateStatsNumbers() {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach((stat, index) => {
    setTimeout(() => {
      const finalValue = stat.textContent;
      if (finalValue.includes('%')) {
        const num = parseInt(finalValue);
        animateNumber(stat, 0, num, '%');
      } else if (finalValue.includes(',')) {
        const num = parseInt(finalValue.replace(',', ''));
        animateNumberWithComma(stat, 0, num);
      } else if (!isNaN(parseInt(finalValue))) {
        const num = parseInt(finalValue);
        animateNumber(stat, 0, num, '');
      }
    }, index * 200);
  });
}

function animateNumber(element, start, end, suffix) {
  const duration = 2000;
  const increment = (end - start) / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + suffix;
  }, 16);
}

function animateNumberWithComma(element, start, end) {
  const duration = 2000;
  const increment = (end - start) / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    const formatted = Math.floor(current).toLocaleString('de-DE');
    element.textContent = formatted;
  }, 16);
}
</script>
<style lang="css">
.bg-element {
  position: absolute;
  border-radius: 50%;
  opacity: 0.1;
  animation: float 10s ease-in-out infinite;
}

.bg-element:nth-child(1) {
  width: 120px;
  height: 120px;
  background: #fff;
  top: 10%;
  left: 8%;
  animation-delay: 0s;
}

.bg-element:nth-child(2) {
  width: 160px;
  height: 160px;
  background: #ffd700;
  top: 65%;
  right: 12%;
  animation-delay: 4s;
}

.bg-element:nth-child(3) {
  width: 90px;
  height: 90px;
  background: #ff6b6b;
  bottom: 20%;
  left: 20%;
  animation-delay: 8s;
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }

  50% {
    transform: translateY(-40px) rotate(180deg);
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  padding: 2em;
}

.header-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 32px;
  padding: 48px;
  text-align: center;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.15);
  margin-bottom: 32px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: slideIn 0.6s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin: 32px 0;
}

.stat-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 32px;
  text-align: center;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
  animation: slideIn 0.8s ease-out;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0% {
    left: -100%;
  }

  100% {
    left: 100%;
  }
}

.stat-icon {
  font-size: 32px;
  margin-bottom: 16px;
}

.stat-number {
  font-size: 36px;
  font-weight: 900;
  margin-bottom: 8px;
  color: #667eea;
}

.stat-label {
  font-size: 16px;
  color: #4a5568;
  font-weight: 600;
}

.charts-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin: 32px 0;
}

.chart-container {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: slideIn 1s ease-out;
}

.chart-title {
  font-size: 22px;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 24px;
  text-align: center;
}

.insights-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin: 32px 0;
  animation: slideIn 1.2s ease-out;
}

.insights-title {
  font-size: 28px;
  font-weight: 800;
  color: #2d3748;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.insight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.insight-card {
  background: linear-gradient(135deg, #e6fffa 0%, #b2f5ea 100%);
  border: 2px solid #4fd1c7;
  border-radius: 16px;
  padding: 24px;
  position: relative;
}

.insight-card.warning {
  background: linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%);
  border-color: #fc8181;
}

.insight-card.success {
  background: linear-gradient(135deg, #c6f6d5 0%, #9ae6b4 100%);
  border-color: #48bb78;
}

.insight-icon {
  font-size: 32px;
  margin-bottom: 12px;
}

.insight-text {
  font-size: 16px;
  line-height: 1.6;
  color: #2d3748;
  font-weight: 500;
}

.learning-modes-breakdown {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 32px 0;
}

.mode-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 24px;
  text-align: center;
  position: relative;
  transition: all 0.3s ease;
  cursor: pointer;
}

.mode-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.mode-card.visual {
  border-left: 6px solid #667eea;
}

.mode-card.auditive {
  border-left: 6px solid #ed8936;
}

.mode-card.verbal {
  border-left: 6px solid #48bb78;
}

.mode-card.mixed {
  border-left: 6px solid #9f7aea;
}

.mode-icon {
  font-size: 28px;
  margin-bottom: 12px;
}

.mode-name {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #2d3748;
}

.mode-score {
  font-size: 32px;
  font-weight: 900;
  margin-bottom: 4px;
}

.mode-participants {
  font-size: 14px;
  color: #718096;
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin: 12px 0;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 2s ease-out;
  animation: progressFill 2s ease-out;
}

@keyframes progressFill {
  from {
    width: 0%;
  }
}

.visual .progress-fill {
  background: linear-gradient(90deg, #667eea, #764ba2);
}

.auditive .progress-fill {
  background: linear-gradient(90deg, #ed8936, #dd6b20);
}

.verbal .progress-fill {
  background: linear-gradient(90deg, #48bb78, #38a169);
}

.mixed .progress-fill {
  background: linear-gradient(90deg, #9f7aea, #805ad5);
}

@media (max-width: 768px) {
  .charts-section {
    grid-template-columns: 1fr;
  }

  .header-section,
  .chart-container,
  .insights-section {
    padding: 24px;
  }

  .analysis-title {
    font-size: 32px;
  }

  .learning-modes-breakdown {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
