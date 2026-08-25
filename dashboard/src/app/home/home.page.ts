import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements AfterViewInit {
  lineChart: any;
  donutChart: any;

  constructor() {}

  ngAfterViewInit() {
    this.createLineChart();
    this.createDonutChart();
  }

  createLineChart() {
    const canvas = document.getElementById('lineChart') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Create gradient
    let gradient = null;
    if (ctx) {
      gradient = ctx.createLinearGradient(0, 0, 0, 150);
      gradient.addColorStop(0, 'rgba(209, 138, 103, 0.4)'); // Primary color with opacity
      gradient.addColorStop(1, 'rgba(209, 138, 103, 0)');
    }

    this.lineChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['May 1', 'May 8', 'May 15', 'May 22', 'May 31'],
        datasets: [{
          label: 'Total Followers',
          data: [1000, 1200, 1500, 1800, 2680],
          borderColor: '#8b5a41', // Dark brown line
          backgroundColor: gradient || 'rgba(209, 138, 103, 0.2)',
          borderWidth: 2,
          pointBackgroundColor: '#8b5a41',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          fill: true,
          tension: 0.4 // Curve
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 10, family: "'Inter', sans-serif" }, color: '#8b796d' }
          },
          y: {
            border: { display: false },
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: {
              font: { size: 10, family: "'Inter', sans-serif" },
              color: '#8b796d',
              callback: function(value) {
                if (typeof value === 'number') {
                  if (value >= 1000) return (value / 1000) + 'K';
                  return value;
                }
                return value;
              }
            }
          }
        }
      }
    });
  }

  createDonutChart() {
    const canvas = document.getElementById('donutChart') as HTMLCanvasElement;
    if (!canvas) return;

    this.donutChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Likes', 'Comments', 'Shares', 'Saves'],
        datasets: [{
          data: [71, 14, 9, 6], // Approximate percentages based on values
          backgroundColor: [
            '#8b5a41', // Likes
            '#d18a67', // Comments
            '#eac9b8', // Shares
            '#f5ede6'  // Saves
          ],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%', // Make it thin
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        }
      }
    });
  }
}
